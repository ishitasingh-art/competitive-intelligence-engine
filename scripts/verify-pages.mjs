import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
const root = 'dist';
const base = '/competitive-intelligence-engine/';
function files(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? files(join(dir, e.name)) : [join(dir, e.name)],
  );
}
const list = files(root);
for (const file of list) {
  const relative = file.slice(root.length + 1);
  assert(
    /^(index\.html|favicon\.svg|third-party-notices\.txt|\.nojekyll|assets\/[A-Za-z0-9_-]+\.(js|css))$/.test(
      relative,
    ),
    `Unexpected publish artifact: ${relative}`,
  );
  const text = readFileSync(file, 'utf8');
  for (const forbidden of [
    /api\.openai\.com/i,
    /\/api\/ai\/(?:analyze|status)/,
    /OPENAI_API_KEY/,
    /AI_BILLING_APPROVAL/,
    /node:sqlite/,
    /You are a B2B product marketing research analyst/,
    /sk-(?:proj-)?[A-Za-z0-9_-]{24,}/,
    /gh[pousr]_[A-Za-z0-9]{20,}/,
  ])
    assert(!forbidden.test(text), `Server/credential marker in public artifact: ${relative}`);
}
assert.equal(
  readFileSync(join(root, 'third-party-notices.txt'), 'utf8'),
  readFileSync('public/third-party-notices.txt', 'utf8'),
  'Missing or changed runtime licence notices',
);
const html = readFileSync(join(root, 'index.html'), 'utf8');
assert(!html.includes('/src/main.tsx'), 'Unbuilt entry point');
const paths = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1]);
assert(paths.length >= 3, 'Missing script/style/favicon assets');
for (const path of paths) {
  assert(path.startsWith(base), `Asset lacks project base: ${path}`);
  assert(list.includes(join(root, path.slice(base.length))), `Missing asset: ${path}`);
}
console.log(
  `Pages artifact verified: ${list.length} allowlisted static files, project-prefixed assets, no API client/server/credential markers. This scan is not a complete secret-detection guarantee.`,
);
