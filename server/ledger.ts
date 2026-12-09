import { DatabaseSync } from 'node:sqlite';
import { existsSync, mkdirSync, chmodSync, openSync, closeSync } from 'node:fs';
import { dirname } from 'node:path';
import { randomUUID, createHash } from 'node:crypto';
import { ServiceError, dollars, type ServerConfig } from './config.ts';
const month = (now: number) => new Date(now).toISOString().slice(0, 7);
export function initializeLedger(path: string) {
  if (existsSync(path))
    throw new ServiceError('EXISTS', 'Ledger already exists. It was not reset.');
  mkdirSync(dirname(path), { recursive: true, mode: 0o700 });
  closeSync(openSync(path, 'wx', 0o600));
  const db = new DatabaseSync(path);
  try {
    db.exec(`PRAGMA synchronous=FULL;
      CREATE TABLE meta (id TEXT PRIMARY KEY, version INTEGER NOT NULL, halted INTEGER NOT NULL DEFAULT 0);
      CREATE TABLE runs (id TEXT PRIMARY KEY, fingerprint TEXT NOT NULL, started INTEGER NOT NULL,
        month TEXT NOT NULL, reservation INTEGER NOT NULL, charged INTEGER NOT NULL DEFAULT 0,
        held INTEGER NOT NULL DEFAULT 1, active INTEGER NOT NULL DEFAULT 1, state TEXT NOT NULL,
        input_tokens INTEGER, output_tokens INTEGER);
      CREATE INDEX recent_runs ON runs(started);`);
    const id = randomUUID();
    db.prepare('INSERT INTO meta (id,version) VALUES (?,1)').run(id);
    chmodSync(path, 0o600);
    return id;
  } finally {
    db.close();
  }
}
export class UsageLedger {
  db: DatabaseSync;
  config: ServerConfig;
  constructor(config: ServerConfig) {
    this.config = config;
    if (!existsSync(config.ledgerPath) || !config.ledgerId)
      throw new ServiceError(
        'LEDGER',
        'Usage ledger is unavailable. Live analysis is blocked.',
        503,
      );
    this.db = new DatabaseSync(config.ledgerPath, { readOnly: false });
    try {
      this.db.exec('PRAGMA busy_timeout=1000; PRAGMA synchronous=FULL;');
      const meta = this.db.prepare('SELECT id,version FROM meta').get();
      if (meta?.id !== config.ledgerId || meta?.version !== 1) throw new Error('identity');
    } catch {
      this.db.close();
      throw new ServiceError(
        'LEDGER',
        'Usage ledger identity or schema is invalid. Live analysis is blocked.',
        503,
      );
    }
  }
  close() {
    this.db.close();
  }
  private total(now: number) {
    const row = this.db
      .prepare(
        'SELECT COALESCE(SUM(CASE WHEN held=1 THEN reservation WHEN month=? THEN charged ELSE 0 END),0) AS total FROM runs',
      )
      .get(month(now));
    return Number(row?.total);
  }
  snapshot(now = Date.now()) {
    const total = this.total(now);
    const held = Number(
      this.db.prepare('SELECT COALESCE(SUM(reservation),0) AS n FROM runs WHERE held=1').get()?.n,
    );
    const active = Number(
      this.db.prepare('SELECT COUNT(*) AS n FROM runs WHERE active=1').get()?.n,
    );
    return {
      month: month(now),
      accountedUsd: dollars(total),
      uncertainOrReservedUsd: dollars(held),
      monthlyLimitUsd: dollars(this.config.monthlyNanos),
      remainingUsd: dollars(Math.max(0, this.config.monthlyNanos - total)),
      active,
    };
  }
  reserve(id: string, request: unknown, cost: number, now = Date.now()) {
    try {
      this.db.exec('BEGIN IMMEDIATE');
      if (this.db.prepare('SELECT halted FROM meta').get()?.halted !== 0)
        throw new ServiceError(
          'HALTED',
          'Usage accounting requires operator review. No provider call was made.',
          503,
        );
      if (cost > this.config.perRunNanos)
        throw new ServiceError(
          'RUN_BUDGET',
          'Worst-case run cost exceeds the per-run ceiling.',
          429,
        );
      if (this.total(now) + cost > this.config.monthlyNanos)
        throw new ServiceError(
          'BUDGET',
          'Monthly budget is exhausted or reserved. No new provider call was made.',
          429,
        );
      const active = Number(
        this.db.prepare('SELECT COUNT(*) AS n FROM runs WHERE active=1').get()?.n,
      );
      if (active >= this.config.concurrency)
        throw new ServiceError(
          'BUSY',
          'Analysis capacity is in use. Try again after the current run completes.',
          429,
        );
      const recent = Number(
        this.db.prepare('SELECT COUNT(*) AS n FROM runs WHERE started>?').get(now - 60000)?.n,
      );
      if (recent >= this.config.ratePerMinute)
        throw new ServiceError(
          'RATE',
          'Request rate limit reached. Wait at least a minute before trying again.',
          429,
        );
      const hash = createHash('sha256').update(JSON.stringify(request)).digest('hex');
      this.db
        .prepare(
          'INSERT INTO runs (id,fingerprint,started,month,reservation,state) VALUES (?,?,?,?,?,?)',
        )
        .run(id, hash, now, month(now), cost, 'reserved');
      this.db.exec('COMMIT');
    } catch (error) {
      try {
        this.db.exec('ROLLBACK');
      } catch {
        /* no open transaction */
      }
      if (error instanceof ServiceError) throw error;
      throw new ServiceError(
        'LEDGER',
        'Usage ledger could not reserve this run. No provider call was made.',
        503,
      );
    }
  }
  isHalted() {
    return this.db.prepare('SELECT halted FROM meta').get()?.halted !== 0;
  }
  halt() {
    this.db.exec('UPDATE meta SET halted=1');
  }
  settle(
    id: string,
    usage: { inputTokens: number; outputTokens: number; cost: number } | null,
    state: string,
    now = Date.now(),
  ) {
    // Unknown failures and month-crossing runs retain their full hold in EVERY future month.
    // There is deliberately no automatic expiry/release after a crash or uncertain timeout.
    const row = this.db
      .prepare('SELECT month,reservation FROM runs WHERE id=? AND active=1')
      .get(id);
    if (!row)
      throw new ServiceError(
        'LEDGER',
        'Run accounting is unavailable. Live analysis must stop.',
        503,
      );
    if (usage && usage.cost > Number(row.reservation)) {
      this.db.prepare('UPDATE runs SET reservation=? WHERE id=?').run(usage.cost, id);
      this.halt();
    }
    const definite =
      usage !== null && row.month === month(now) && usage.cost <= Number(row.reservation);
    this.db
      .prepare(
        'UPDATE runs SET active=0,held=?,charged=?,state=?,input_tokens=?,output_tokens=? WHERE id=?',
      )
      .run(
        definite ? 0 : 1,
        definite ? usage.cost : 0,
        state,
        usage?.inputTokens ?? null,
        usage?.outputTokens ?? null,
        id,
      );
  }
}
