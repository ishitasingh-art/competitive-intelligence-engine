"""Bounded release comparison; never contacts providers or prints credential values."""
import datetime
import json
import re
import subprocess
from pathlib import Path


def git(*args):
    return subprocess.check_output(['git', *args], text=True).strip()


baseline = '87520f971818d59ba7325d1682f2835528d9dd57'
protected = ['src/data', 'src/lib/models.ts', 'src/lib/ai', 'server', 'config', 'evaluation', 'package.json', 'package-lock.json', '.github', 'LICENSE']
old = subprocess.check_output(['git', 'show', baseline + ':src/lib/analysis.ts'], text=True)
new = Path('src/lib/analysis.ts').read_text()
old_start, old_end = old.index('export function formatDate'), old.index('export function filterEvidence')
new_start, new_end = new.index('// Formatting is shared'), new.index('export function filterEvidence')
unchanged = old[:old_start] == new[:new_start] and old[old_end:] == new[new_end:]
original_tests = git('ls-tree', '-r', '--name-only', baseline, 'tests').splitlines()
paths = git('ls-files').splitlines()
patterns = [r'sk-(?:proj-)?[A-Za-z0-9_-]{24,}', r'gh[pousr]_[A-Za-z0-9]{20,}', r'-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----', r'AKIA[0-9A-Z]{16}']
hits = []
for name in paths:
    try:
        value = Path(name).read_text()
    except (UnicodeDecodeError, OSError):
        continue
    if any(re.search(pattern, value) for pattern in patterns):
        hits.append(name)
broken = []
for p in Path('docs/phase7b').glob('*.md'):
    for target in re.findall(r'\]\(([^\s)]+)\)', p.read_text()):
        if not target.startswith(('https:', 'http:', '#', 'mailto:')) and not (p.parent / target.split('#')[0]).exists():
            broken.append({'file': str(p), 'target': target})
report = {'utc': datetime.datetime.now(datetime.timezone.utc).isoformat(), 'baseline': baseline, 'branch': git('branch', '--show-current'), 'main': git('rev-parse', 'main'), 'protectedDiff': git('diff', '--name-only', baseline, '--', *protected).splitlines(), 'originalTestFiles': len(original_tests), 'originalTestsChanged': git('diff', '--name-only', baseline, '--', *original_tests).splitlines(), 'analysisOutsideDateFormatterByteIdentical': unchanged, 'credentialPatternMatches': hits, 'brokenLocalReleaseLinks': broken, 'limits': 'Bounded tracked-text patterns, explicit protected paths and local release links only. Compressed isolated synthetic/public browser traces are not a comprehensive secret scan. Formatting helper is the sole expected production change.'}
Path('docs/phase7b/results/preservation.json').write_text(json.dumps(report, indent=2)+'\n')
print(json.dumps(report, indent=2))
if report['protectedDiff'] or report['originalTestsChanged'] or not unchanged or hits or broken:
    raise SystemExit(1)
