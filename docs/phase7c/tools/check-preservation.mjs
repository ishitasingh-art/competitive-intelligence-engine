/* global structuredClone */
import assert from 'node:assert/strict';
import { Buffer } from 'node:buffer';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import { createServer } from 'vite';
const baseline = '01c3f4b02d347d8a7e249cf8ac4612a619103cb5';
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();
const originalSource = execFileSync('git', ['show', baseline + ':src/data/commerce.ts'], {
  encoding: 'utf8',
}).replace("from '../lib/models'", "from '/src/lib/models'");
fs.mkdirSync('work/phase7c', { recursive: true });
fs.writeFileSync('work/phase7c/baseline-commerce.ts', originalSource);
const server = await createServer({
  optimizeDeps: { entries: [], noDiscovery: true },
  server: { middlewareMode: true },
  appType: 'custom',
});
try {
  const { commerceProject: before } = await server.ssrLoadModule(
    '/work/phase7c/baseline-commerce.ts',
  );
  const { commerceProject: after } = await server.ssrLoadModule('/src/data/commerce.ts');
  const { demoReport } = await server.ssrLoadModule('/src/lib/analysis.ts');
  const corrections = JSON.parse(
    fs.readFileSync('docs/phase7c/corrections.json', 'utf8'),
  ).corrections;
  const normalized = structuredClone(after);
  normalized.battlecards
    .find((c) => c.competitorId === 'shopify')
    .objections.find((o) => o.question === 'Is Shopify missing serious B2B capabilities?').answer =
    corrections[0].old;
  normalized.competitors
    .find((c) => c.id === 'adobe')
    .claims.find((c) => c.label === 'Integrations').value = corrections[1].old;
  normalized.competitors
    .find((c) => c.id === 'shopify')
    .claims.find((c) => c.label === 'Account pricing').value = corrections[2].old;
  assert.deepEqual(normalized, before, 'Unapproved project-record change');
  const beforeReport = demoReport(before),
    afterReport = demoReport(after);
  let reversed = afterReport;
  for (const c of corrections) {
    assert.equal(reversed.split(c.new).length, 2);
    reversed = reversed.replace(c.new, c.old);
  }
  assert.equal(reversed, beforeReport, 'Unapproved export change');
  assert.notEqual(afterReport, beforeReport);
  const protectedPaths = [
    'src/lib',
    'src/components',
    'src/modules',
    'server',
    'config',
    'evaluation',
    'package.json',
    'package-lock.json',
    '.github',
    'LICENSE',
    'docs/COMMERCE-SOURCE-REGISTER.md',
  ];
  const protectedDiff = git('diff', '--name-only', baseline, '--', ...protectedPaths)
    .split('\n')
    .filter(Boolean);
  assert.deepEqual(protectedDiff, []);
  const originalTests = git('ls-tree', '-r', '--name-only', baseline, 'tests').split('\n');
  const changedTests = git('diff', '--name-only', baseline, '--', ...originalTests)
    .split('\n')
    .filter(Boolean);
  assert.deepEqual(changedTests, ['tests/release-hardening.test.ts']);
  const staticBefore = execFileSync(
    'git',
    ['show', baseline + ':docs/COMMERCE-RESEARCH-REPORT.md'],
    { encoding: 'utf8' },
  );
  let staticExpected = staticBefore;
  for (const c of corrections) staticExpected = staticExpected.replace(c.old, c.new);
  assert.equal(
    fs.readFileSync('docs/COMMERCE-RESEARCH-REPORT.md', 'utf8'),
    staticExpected,
    'Unrelated generated-report difference',
  );
  const digest = (s) => ({
    bytes: Buffer.byteLength(s),
    sha256: crypto.createHash('sha256').update(s).digest('hex'),
  });
  const result = {
    baseline,
    branch: git('branch', '--show-current'),
    main: git('rev-parse', 'main'),
    projectIdenticalAfterReversingOnlyThreeStrings: true,
    evidenceRegisterAndMetadataUnchanged: true,
    protectedDiff,
    originalTestFiles: originalTests.length,
    changedOriginalTests: changedTests,
    testChange:
      'Original digest expectations retained; only reverse approved commerce wording before comparison. Synthetic report expectation unchanged.',
    commerceReport: {
      before: digest(beforeReport),
      after: digest(afterReport),
      byteIdentical: false,
      onlyThreeAuthorizedChanges: true,
    },
    staticReportOnlyThreeAuthorizedChanges: true,
  };
  fs.writeFileSync(
    'docs/phase7c/results/retained-evidence.json',
    JSON.stringify(
      before.evidence.filter((e) =>
        ['SF-02', 'SF-03', 'SP-01', 'SP-02', 'SP-03', 'AC-02'].includes(e.id),
      ),
      null,
      2,
    ) + '\n',
  );
  fs.writeFileSync(
    'docs/phase7c/results/preservation.json',
    JSON.stringify(result, null, 2) + '\n',
  );
  fs.writeFileSync(
    'docs/phase7c/results/export-changes.txt',
    corrections.map((c) => `${c.location}\n- ${c.old}\n+ ${c.new}`).join('\n\n') + '\n',
  );
} finally {
  await server.close();
}
