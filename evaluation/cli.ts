import { readFileSync, writeFileSync, mkdirSync, statSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { createHash } from 'node:crypto';
import { loadScenario, scenarioIds } from './scenarios.ts';
import { evaluateResponse, type Evaluation } from './evaluate.ts';
import { renderWorksheet } from './worksheet.ts';
import { offlinePlan } from './plan.ts';
import { DeterministicMockProvider, runAnalysis } from '../src/lib/ai/provider.ts';
import { exportDraft, blankDraft } from '../src/lib/ai/draft.ts';
// Evaluation CLI is offline even if inherited server variables are set. No .env loading.
globalThis.fetch = async () => {
  throw new Error('Network execution is forbidden in the evaluation CLI.');
};
const [command, ...args] = process.argv.slice(2);
function options() {
  const values: Record<string, string> = {};
  for (let i = 0; i < args.length; i += 2) {
    const flag = args[i];
    if (
      !['--scenario', '--response', '--mode', '--format', '--out'].includes(flag) ||
      !args[i + 1] ||
      args[i + 1].startsWith('--') ||
      Object.hasOwn(values, flag)
    )
      throw new Error('Unknown, duplicated or incomplete option.');
    values[flag] = args[i + 1];
  }
  return values;
}
const hash = (value: string) => createHash('sha256').update(value).digest('hex');
function write(
  out: string,
  scenario: ReturnType<typeof loadScenario>,
  evaluation: Evaluation,
  raw: string,
) {
  mkdirSync(out, { recursive: true });
  const report = {
    ...evaluation.report,
    requestSha256: hash(JSON.stringify(scenario.request)),
    responseSha256: hash(raw),
  };
  writeFileSync(join(out, 'evaluation.json'), JSON.stringify(report, null, 2) + '\n');
  writeFileSync(join(out, 'human-review.md'), renderWorksheet(scenario, evaluation));
  console.log(
    `Scenario ${scenario.id}: automated gate ${report.automatedGate}; human review REQUIRED. ${out}`,
  );
  for (const c of [...report.checks, ...report.scenarioChecks].filter((c) => c.status !== 'pass'))
    console.log(`  ${c.status}: ${c.id}`);
}
try {
  const opts = options();
  const root = resolve(opts['--out'] ?? 'work/evaluation');
  if (command === 'validate') {
    for (const id of scenarioIds) {
      const s = loadScenario(id);
      console.log(
        `${id}: validated SYNTHETIC fixture; ${s.request.evidence.length} records; ${s.expectations.unknowns.length} unknown probes; ${s.expectations.conflicts.length} conflict pairs.`,
      );
    }
  } else if (command === 'prepare') {
    mkdirSync(root, { recursive: true });
    for (const id of scenarioIds) {
      const s = loadScenario(id);
      const out = join(root, id);
      mkdirSync(out, { recursive: true });
      writeFileSync(join(out, 'request.json'), JSON.stringify(s.request, null, 2) + '\n');
      writeFileSync(
        join(out, 'complete-draft.json'),
        exportDraft({
          ...blankDraft(),
          project: s.request.project,
          evidence: s.request.evidence,
          step: 1,
        }),
      );
    }
    writeFileSync(join(root, 'live-test-plan.json'), JSON.stringify(offlinePlan(), null, 2) + '\n');
    console.log(
      `Offline request/draft files and estimated test plan prepared in ${root}. No provider call or approval.`,
    );
  } else if (command === 'mock') {
    let all = true;
    for (const id of scenarioIds) {
      const s = loadScenario(id);
      const result = await runAnalysis(new DeterministicMockProvider(), s.request);
      const raw = JSON.stringify(result, null, 2);
      const e = evaluateResponse(raw, s, 'simulated');
      const out = join(root, id);
      write(out, s, e, raw);
      writeFileSync(join(out, 'mock-analysis.json'), raw + '\n');
      all &&= e.report.automatedGate === 'pass';
    }
    console.log(
      'SIMULATOR BASELINE ONLY. C is expected to fail conflict-pair probes because the existing mock does not detect semantic contradictions. No human quality scores or live-model results were produced.',
    );
    if (!all) process.exitCode = 1;
  } else if (command === 'check') {
    const scenario = loadScenario(opts['--scenario'] ?? '');
    const file = opts['--response'];
    if (!file) throw new Error('Provide --response FILE.');
    const mode = opts['--mode'] ?? 'ai-generated';
    const format = opts['--format'] ?? 'report';
    if (!['simulated', 'ai-generated'].includes(mode) || !['analysis', 'report'].includes(format))
      throw new Error('Mode must be simulated/ai-generated; format must be analysis/report.');
    if ([join(root, 'evaluation.json'), join(root, 'human-review.md')].includes(resolve(file)))
      throw new Error('Output would overwrite the candidate; choose a separate --out directory.');
    if (statSync(file).size > 1100000) throw new Error('Response file exceeds the 1.1 MB limit.');
    const raw = readFileSync(file, 'utf8');
    const evaluation = evaluateResponse(
      raw,
      scenario,
      mode as 'simulated' | 'ai-generated',
      format as 'analysis' | 'report',
    );
    write(root, scenario, evaluation, raw);
    if (evaluation.report.automatedGate === 'fail') process.exitCode = 1;
  } else throw new Error('Commands: validate, prepare, mock, check. See evaluation/README.md.');
} catch {
  console.error(
    'Evaluation command refused. Check command/options, scenario, file size/path and fixture validity. No network request was made. See evaluation/README.md.',
  );
  process.exitCode = 2;
}
