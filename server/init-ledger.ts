import { loadConfig } from './config.ts';
import { initializeLedger } from './ledger.ts';
try {
  const config = loadConfig();
  if (config.enabled) throw new Error('Disable live mode before initializing a ledger.');
  console.log(
    `Ledger initialized. Set AI_LEDGER_ID=${initializeLedger(config.ledgerPath)} in the server-only .env. Never reset an active ledger.`,
  );
} catch {
  console.error(
    'Ledger initialization refused. Confirm live mode is disabled and the path does not already exist.',
  );
  process.exitCode = 1;
}
