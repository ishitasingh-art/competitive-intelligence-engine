"""Summarize retained three-sample lab profiles; does not claim significance."""
import json
import statistics
from pathlib import Path

rows = []
for p in sorted(Path('docs/phase7/results').glob('performance-*.json')):
    if p.name == 'performance-summary.json':
        continue
    data = json.loads(p.read_text())
    for run in data['runs']:
        run['initialLongTaskTotalMs'] = sum(run['longTasks'])
        run['initialLongestTaskMs'] = max(run['longTasks'], default=0)
    row = {'file': p.name, 'profile': data['profile'], 'metrics': {}}
    paths = {'initialLongTaskTotalMs': ['initialLongTaskTotalMs'], 'initialLongestTaskMs': ['initialLongestTaskMs'], 'fcp': ['fcp'], 'lcp': ['lcp'], 'cls': ['cls'], 'sourcePaintMs': ['sourcePaintMs'], 'competitorSelectionPaintMs': ['competitorSelectionPaintMs'], 'strategicNavigationMs': ['strategicNavigationMs'], 'presentationEntryMs': ['presentation', 'entryMs'], 'storySelectionMs': ['interaction', 'selectionPaintMs'], 'readingEntryMs': ['interaction', 'readingEntryPaintMs']}
    for name, path in paths.items():
        values = {}
        for label in ['before', 'after']:
            samples = []
            for run in data['runs']:
                if run['label'] != label:
                    continue
                value = run
                for key in path:
                    value = value.get(key) if isinstance(value, dict) else None
                if value is not None:
                    samples.append(value)
            if samples:
                values[label] = {'samples': samples, 'median': statistics.median(samples), 'min': min(samples), 'max': max(samples)}
        if values:
            if set(values) == {'before', 'after'}:
                delta = values['after']['median'] - values['before']['median']
                values['delta'] = delta
                values['percentChange'] = 100 * delta / values['before']['median'] if values['before']['median'] else None
            row['metrics'][name] = values
    rows.append(row)
Path('docs/phase7/results/performance-summary.json').write_text(json.dumps(rows, indent=2)+'\n')
for row in rows:
    print(row['profile']['route'], row['profile']['viewport'])
    for metric, values in row['metrics'].items():
        print(metric, *(f'{label}={values[label]["median"]:.1f} [{values[label]["min"]:.1f}, {values[label]["max"]:.1f}]' for label in ['before', 'after']), f'delta={values["delta"]:.1f}')
