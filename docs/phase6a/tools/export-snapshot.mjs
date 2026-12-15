/* global console */
import { createServer } from 'vite';
import fs from 'node:fs';
const server = await createServer({ server: { middlewareMode: true } });
try {
  const { commerceProject } = await server.ssrLoadModule('/src/data/commerce.ts');
  fs.writeFileSync(
    'docs/phase6a/prototypes/research-snapshot.json',
    JSON.stringify(
      {
        notice:
          'Design concept snapshot from the validated public-source commerce fixture. Vendor claims are not human-verified; strategy is editorial interpretation. No live AI. No new analytical data.',
        sourceCommit: '9b3faa0b313cbd9789ac895220c0d1b9bd0d1102',
        project: commerceProject,
      },
      null,
      2,
    ),
  );
  console.log('Exported existing validated public-source fixture without changes.');
} finally {
  await server.close();
}
