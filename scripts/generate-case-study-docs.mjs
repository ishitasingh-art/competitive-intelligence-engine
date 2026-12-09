// Renders local, validated records only. Does not fetch or discover research sources.
import { writeFile } from 'node:fs/promises';
import { createServer } from 'vite';
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
try {
  const { commerceProject: p } = await server.ssrLoadModule('/src/data/commerce.ts');
  const { projectReport } = await server.ssrLoadModule('/src/lib/analysis.ts');
  const lines = [
    '# Commerce evidence and source register',
    '> Public official materials, retrieved 9 December 2026. Source-reviewed by the coding assistant; no human verification or independent product testing. Ellipses omit intervening text from the same page. URLs below are the exact requested URLs, some of which redirect as noted.',
    `Records: ${p.evidence.length}. Distinct requested URLs: ${new Set(p.evidence.map((e) => e.url)).size}.`,
    ...p.evidence.map(
      (e) =>
        `## ${e.id} — ${e.title}\n\n- Company: ${e.company}\n- Exact source URL: ${e.url}\n- Retrieval date: ${e.researchDate}\n- Publication date: ${e.publishedDate || 'Not reliably disclosed'}\n- Verification status: ${e.verificationStatus} (coding assistant review; not human verification)\n- Source type: ${e.sourceType}\n\n> ${e.excerpt}\n\nClaim supported: ${e.claimSupported}\n\nEvidence limitations: ${e.note}\n\nBenchmark references: ${
          p.competitors
            .flatMap((c) => c.claims)
            .filter((c) => c.evidenceIds.includes(e.id))
            .map((c) => c.id)
            .join(', ') || 'Editorial interpretation only'
        }`,
    ),
  ];
  await writeFile('docs/COMMERCE-SOURCE-REGISTER.md', lines.join('\n\n') + '\n');
  await writeFile('docs/COMMERCE-RESEARCH-REPORT.md', projectReport(p) + '\n');
  console.log(
    `Rendered ${p.evidence.length} local evidence records and the researched report; no network collection.`,
  );
} finally {
  await server.close();
}
