from datetime import datetime, timedelta, timezone
from html import escape
from pathlib import Path
import subprocess

OUTPUT = Path('public/assets/changelog.md')
BRT = timezone(timedelta(hours=-3))
BOT = 'regenerate changelog [skip]'


def safe(text):
    return escape(text, quote=False)


def ordinal(day):
    return f'{day:02d}' + ('th' if 11 <= day <= 13 else {1: 'st', 2: 'nd', 3: 'rd'}.get(day % 10, 'th'))


raw = subprocess.check_output(['git', 'log', 'HEAD', '--format=%ct%x00%s%x00%b%x00', '-z']).decode('utf-8', errors='replace')
fields = raw.split('\0')
commits = []
for i in range(0, len(fields) - 3, 4):
    stamp, subject, body, _ = fields[i:i+4]
    if "[skip]" in subject.lower():
        continue
    commits.append((int(stamp), subject, body))

lines = []
previous = None
for stamp, subject, body in sorted(commits, key=lambda item: item[0], reverse=True):
    date = datetime.fromtimestamp(stamp, BRT)
    if date.date() != previous:
        if lines:
            lines.append('')
        lines.append(f'## {date:%B} {ordinal(date.day)}, {date:%Y}')
        previous = date.date()
    lines.append(f'- {safe(subject)} <small>({date:%I:%M %p} BRT)</small>')
    for line in body.splitlines():
        if line.strip():
            lines.append(f'    - <small>{safe(line.strip())}</small>')
OUTPUT.write_text('\n'.join(lines) + '\n', encoding='utf-8')
