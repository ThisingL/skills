#!/usr/bin/env python3
"""Inline canonical assets at explicit markers. Standard library only; no runtime build step."""
from pathlib import Path
import argparse
import tempfile
import os

ROOT = Path(__file__).resolve().parent.parent


def embed(html: str, key: str, payload: str) -> str:
    marker = f'<!-- adaptive-teach:{key} -->'
    begin = f'<!-- adaptive-teach:{key}:begin -->'
    end = f'<!-- adaptive-teach:{key}:end -->'
    block = f'{begin}\n{payload}\n{end}'
    if html.count(marker) == 1 and begin not in html and end not in html:
        return html.replace(marker, block, 1)
    if marker not in html and html.count(begin) == html.count(end) == 1 and html.index(begin) < html.index(end):
        start = html.index(begin)
        stop = html.index(end) + len(end)
        return html[:start] + block + html[stop:]
    raise ValueError(f'Expected one {key} marker or one matching managed block; no changes written.')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('html', type=Path)
    args = parser.parse_args()
    path = args.html.resolve(strict=True)
    with path.open('r', encoding='utf-8', newline='') as f:
        html = f.read()
    def read(name):
        with (ROOT / 'assets' / name).open('r', encoding='utf-8', newline='') as f:
            return f.read()
    css, extra, js = (read(n) for n in ('style.css', 'classroom.css', 'interactions.js'))
    result = embed(html, 'styles', '<style id="adaptive-teach-base">\n' + css + '\n</style>\n<style id="adaptive-teach-classroom">\n' + extra + '\n</style>')
    result = embed(result, 'scripts', '<script id="adaptive-teach-shared">\n' + js + '\n</script>')
    if result != html:
        # Preserve the existing file if either marker validation or a write fails.
        mode = path.stat().st_mode & 0o777
        tmp = None
        try:
            with tempfile.NamedTemporaryFile('w', encoding='utf-8', newline='', dir=path.parent, delete=False) as f:
                tmp = Path(f.name)
                f.write(result)
            os.chmod(tmp, mode)
            os.replace(tmp, path)
        finally:
            if tmp is not None and tmp.exists():
                tmp.unlink()
    print(f'Canonical assets embedded: {path}')


if __name__ == '__main__':
    main()
