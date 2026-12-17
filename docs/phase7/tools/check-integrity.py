"""Bounded local review. Reports paths/counts, never credential values; no network."""
import datetime
import json
import re
import subprocess
from pathlib import Path


def git(*args):
    return subprocess.check_output(['git', *args], text=True).strip()


baseline = git('rev-parse', '0f3e7a8')
protected = ['src/data', 'src/lib/analysis.ts', 'src/lib/models.ts', 'src/lib/ai', 'server', 'config', 'evaluation', 'package.json', 'package-lock.json', '.github', 'LICENSE']
old_tests = git('ls-tree', '-r', '--name-only', baseline, 'tests').splitlines()
tracked = git('ls-files').splitlines()
patterns = [r'sk-(?:proj-)?[A-Za-z0-9_-]{24,}', r'gh[pousr]_[A-Za-z0-9]{20,}', r'-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----', r'AKIA[0-9A-Z]{16}']
hits = []
private = []
for name in tracked:
    p = Path(name)
    if p.name.startswith('.env') and p.name != '.env.example' or p.suffix in ['.sqlite', '.pem', '.key']:
        private.append(name)
    try:
        value = p.read_text()
    except (UnicodeDecodeError, OSError):
        continue
    if any(re.search(pattern, value) for pattern in patterns):
        hits.append(name)
# Scope: final README + new release docs; historical docs remain dated records.
broken = []
checked = 0
for p in [Path('README.md'), *Path('docs/phase7').glob('*.md')]:
    for target in re.findall(r'\]\(([^\s)]+)(?:\s+[^)]*)?\)', p.read_text()):
        if target.startswith(('https:', 'http:', '#', 'mailto:')):
            continue
        checked += 1
        path = target.split('#')[0]
        if not (p.parent / path).exists():
            broken.append({'file': str(p), 'target': target})
report = {
    'utc': datetime.datetime.now(datetime.timezone.utc).isoformat(),
    'baseline': baseline,
    'branch': git('branch', '--show-current'),
    'main': git('rev-parse', 'main'),
    'protectedPaths': protected,
    'mainToWorkingProtectedDiff': git('diff', '--name-only', 'main', '--', *protected).splitlines(),
    'baselineToWorkingProtectedDiff': git('diff', '--name-only', baseline, '--', *protected).splitlines(),
    'originalTestFiles': len(old_tests),
    'originalTestsChanged': git('diff', '--name-only', baseline, '--', *old_tests).splitlines(),
    'trackedTextCredentialPatternMatches': hits,
    'trackedPrivateFileMatches': private,
    'localDocumentationTargetsChecked': checked,
    'brokenLocalDocumentationTargets': broken,
    'limitations': 'Bounded patterns and README/Phase7 local links only. No guarantee of all-secret detection, external URL freshness or anchor correctness.'
}
Path('docs/phase7/results/integrity.json').write_text(json.dumps(report, indent=2)+'\n')
print(json.dumps(report, indent=2))
if any(report[k] for k in ['mainToWorkingProtectedDiff', 'baselineToWorkingProtectedDiff', 'originalTestsChanged', 'trackedTextCredentialPatternMatches', 'trackedPrivateFileMatches', 'brokenLocalDocumentationTargets']):
    raise SystemExit(1)
