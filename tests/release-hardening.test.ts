import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { demoProject } from '../src/data/demo';
import { commerceProject } from '../src/data/commerce';
import { demoReport, formatDate } from '../src/lib/analysis';

it('retains exact calendar-day, UK label and UTC formatting across repeated source dates', () => {
  for (let i = 0; i < 5; i++) {
    expect(formatDate('2026-12-09')).toBe('9 Dec 2026');
    expect(formatDate('2024-02-29')).toBe('29 Feb 2024');
    expect(formatDate('2025-01-01')).toBe('1 Jan 2025');
  }
});
it('retains invalid-date rejection rather than silently manufacturing a date', () => {
  expect(() => formatDate('not-a-date')).toThrow(RangeError);
});
it('preserves the original report digests except the three authorized Phase 7C wording corrections', () => {
  const baseline = JSON.parse(
    readFileSync('docs/phase7b/results/accepted-export-digests.json', 'utf8'),
  );
  const corrections = JSON.parse(readFileSync('docs/phase7c/corrections.json', 'utf8')).corrections;
  for (const [key, project] of Object.entries({ demo: demoProject, research: commerceProject })) {
    let report = demoReport(project);
    if (key === 'research') {
      // Keep the original digest expectation: reverse only the approved content changes.
      for (const correction of corrections) {
        expect(report.split(correction.new)).toHaveLength(2);
        report = report.replace(correction.new, correction.old);
      }
    }
    expect(Buffer.byteLength(report)).toBe(baseline.projects[key].bytes);
    expect(createHash('sha256').update(report).digest('hex')).toBe(baseline.projects[key].sha256);
  }
});
