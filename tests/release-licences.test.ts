import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

it('distributed notices retain upstream attribution and each installed runtime licence', () => {
  const notices = readFileSync('public/third-party-notices.txt', 'utf8');
  expect(notices).toContain(readFileSync('LICENSE', 'utf8'));
  for (const name of ['react', 'react-dom', 'scheduler', 'lucide-react', 'zod']) {
    const root = `node_modules/${name}`;
    const { version } = JSON.parse(readFileSync(`${root}/package.json`, 'utf8'));
    expect(notices).toContain(`${name} ${version}`);
    expect(notices).toContain(readFileSync(`${root}/LICENSE`, 'utf8'));
  }
});
