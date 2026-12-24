#!/usr/bin/python3
"""Receive one static build via a forced SSH command as paceweb."""
import os
from pathlib import Path
import shutil
import sys
import tarfile
import tempfile
from urllib.request import urlopen

root = Path('/var/www/pace/releases')
release = Path(tempfile.mkdtemp(prefix='build-', dir=root))
current = root / 'current'
previous = current.resolve() if current.is_symlink() else None

def activate(path):
    link = root / ('.next-' + release.name)
    link.symlink_to(path)
    os.replace(link, current)

def static_only(member, destination):
    if not (member.isfile() or member.isdir()):
        raise ValueError('Only static site files are accepted')
    return tarfile.data_filter(member, destination)

try:
    with tarfile.open(fileobj=sys.stdin.buffer, mode='r|gz') as archive:
        archive.extractall(release, filter=static_only)
    pages = [lang + page for lang in ('', 'zh-CN/', 'zh-TW/', 'ja/')
             for page in ('', 'docs/', 'privacy/', 'support/')]
    for page in pages:
        html = (release / page / 'index.html').read_text()
        if 'https://pace.xiaoo.me/' + page + '"' not in html:
            raise ValueError('Unexpected site URL in ' + page)
    release.chmod(0o755)
    activate(release)
    try:
        for page in pages:
            with urlopen('http://127.0.0.1:9081/' + page, timeout=5) as response:
                if response.read() != (release / page / 'index.html').read_bytes():
                    raise ValueError('Unexpected response for ' + page)
    except Exception:
        if previous:
            activate(previous)
        else:
            current.unlink()
        raise
except Exception:
    if current.resolve() != release:
        shutil.rmtree(release)
    raise

print('Published', release.name, 'and verified', len(pages), 'pages')
for old in root.glob('build-*'):
    if old not in (release, previous) and old.is_dir():
        shutil.rmtree(old)
