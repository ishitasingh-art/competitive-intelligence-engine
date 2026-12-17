import { readFileSync, writeFileSync } from 'node:fs';

// Exact installed runtime licences; rerun after an approved dependency update.
const notices = [
  'MarketLens AI — distributed software notices',
  '',
  'Application / upstream',
  readFileSync('LICENSE', 'utf8'),
];
for (const name of ['react', 'react-dom', 'scheduler', 'lucide-react', 'zod']) {
  const root = `node_modules/${name}`;
  const { version } = JSON.parse(readFileSync(`${root}/package.json`, 'utf8'));
  notices.push(`${name} ${version}`, readFileSync(`${root}/LICENSE`, 'utf8'));
}
writeFileSync('public/third-party-notices.txt', notices.join('\n\n').trimEnd() + '\n');
