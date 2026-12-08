"""Render every course figure as one whole handout slide (never a crop).

usage (from the repo root):  node tools/figlist.js > figs.jsonl && python -P tools/slides.py figs.jsonl [name ...]

Each figure [name, source key, page] from tools/figlist.js is rendered from handouts/<file> (tools/handouts.json)
at 2x (144 dpi) and saved as img/<name>.jpg. The handouts hold one slide per page, so the whole page is the slide:
only blank white margin outside the slide is trimmed, never anything on it. Figures whose source is not a handout
(past-paper or case figures) are left as they are. Needs PyMuPDF, Pillow and numpy.
"""
import json, os, sys
import fitz, numpy as np
from PIL import Image

SCALE = 2.0
WHITE = 246      # a pixel is blank when all channels are at least this light
PAD = 6          # px of margin kept around the slide after trimming

def trim(im):
    a = np.asarray(im.convert('RGB'))
    ink = (a < WHITE).any(axis=2)
    rows, cols = np.where(ink.sum(axis=1) > 2)[0], np.where(ink.sum(axis=0) > 2)[0]
    if not len(rows) or not len(cols):
        return im
    y0, y1 = max(0, rows[0] - PAD), min(a.shape[0], rows[-1] + 1 + PAD)
    x0, x1 = max(0, cols[0] - PAD), min(a.shape[1], cols[-1] + 1 + PAD)
    return im.crop((x0, y0, x1, y1))

def main():
    src = json.load(open('tools/handouts.json', encoding='utf-8'))
    only = set(sys.argv[2:])
    docs = {}
    for line in open(sys.argv[1], encoding='utf-8'):
        if not line.strip():
            continue
        name, key, page = json.loads(line)
        if only and name not in only:
            continue
        if key not in src:
            print('skip %-14s %s p.%s (not a handout)' % (name, key, page))
            continue
        if key not in docs:
            docs[key] = fitz.open(os.path.join('handouts', src[key]))
        d = docs[key]
        if not 1 <= int(page) <= len(d):
            sys.exit('%s: %s has no page %s' % (name, src[key], page))
        pm = d[int(page) - 1].get_pixmap(matrix=fitz.Matrix(SCALE, SCALE), alpha=False)
        im = trim(Image.frombytes('RGB', (pm.width, pm.height), pm.samples))
        im.save(os.path.join('img', name + '.jpg'), quality=86, optimize=True)
        print('%-14s %s p.%-3s %dx%d (page %dx%d)' % (name, key, page, im.width, im.height, pm.width, pm.height))

if __name__ == '__main__':
    main()
