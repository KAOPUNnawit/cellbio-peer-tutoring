"""QR codes for the decks and PDFs, decoded back to prove they scan.

usage (from the repo root):  python tools/qr.py img/qr-site.svg https://example.org/ [img/qr-pdf.svg https://... ...]

Each code is written with segno (error correction M, 4-module quiet zone) as an SVG with a viewBox, so it scales.
Then the SVG file itself is rendered by headless Chrome (CHROME=..., else the usual install paths) and read back by
the small byte-mode decoder below: finder size -> module grid -> format bits -> unmask -> de-interleave -> bytes.
The run fails unless every code decodes to exactly its URL. Needs segno, Pillow and numpy.
"""
import os, subprocess, sys, tempfile
import numpy as np
import segno
from PIL import Image

# error-correction blocks, versions 1-10: level -> (EC codewords per block, [(blocks, data codewords per block), ...])
BLOCKS = {
    1: {'L': (7, [(1, 19)]), 'M': (10, [(1, 16)]), 'Q': (13, [(1, 13)]), 'H': (17, [(1, 9)])},
    2: {'L': (10, [(1, 34)]), 'M': (16, [(1, 28)]), 'Q': (22, [(1, 22)]), 'H': (28, [(1, 16)])},
    3: {'L': (15, [(1, 55)]), 'M': (26, [(1, 44)]), 'Q': (18, [(2, 17)]), 'H': (22, [(2, 13)])},
    4: {'L': (20, [(1, 80)]), 'M': (18, [(2, 32)]), 'Q': (26, [(2, 24)]), 'H': (16, [(4, 9)])},
    5: {'L': (26, [(1, 108)]), 'M': (24, [(2, 43)]), 'Q': (18, [(2, 15), (2, 16)]), 'H': (22, [(2, 11), (2, 12)])},
    6: {'L': (18, [(2, 68)]), 'M': (16, [(4, 27)]), 'Q': (24, [(4, 19)]), 'H': (28, [(4, 15)])},
    7: {'L': (20, [(2, 78)]), 'M': (18, [(4, 31)]), 'Q': (18, [(2, 14), (4, 15)]), 'H': (26, [(4, 13), (1, 14)])},
    8: {'L': (24, [(2, 97)]), 'M': (22, [(2, 38), (2, 39)]), 'Q': (22, [(4, 18), (2, 19)]), 'H': (26, [(4, 14), (2, 15)])},
    9: {'L': (30, [(2, 116)]), 'M': (22, [(3, 36), (2, 37)]), 'Q': (20, [(4, 16), (4, 17)]), 'H': (24, [(4, 12), (4, 13)])},
    10: {'L': (18, [(2, 68), (2, 69)]), 'M': (26, [(4, 43), (1, 44)]), 'Q': (24, [(6, 19), (2, 20)]), 'H': (28, [(6, 15), (2, 16)])},
}
ALIGN = {1: [], 2: [6, 18], 3: [6, 22], 4: [6, 26], 5: [6, 30], 6: [6, 34], 7: [6, 22, 38], 8: [6, 24, 42], 9: [6, 26, 46], 10: [6, 28, 50]}
ECL_BITS = {'L': 1, 'M': 0, 'Q': 3, 'H': 2}
MASKS = [lambda x, y: (x + y) % 2 == 0, lambda x, y: y % 2 == 0, lambda x, y: x % 3 == 0, lambda x, y: (x + y) % 3 == 0,
         lambda x, y: (x // 3 + y // 2) % 2 == 0, lambda x, y: x * y % 2 + x * y % 3 == 0,
         lambda x, y: (x * y % 2 + x * y % 3) % 2 == 0, lambda x, y: ((x + y) % 2 + x * y % 3) % 2 == 0]

def format_bits(ecl, mask):
    data = ECL_BITS[ecl] << 3 | mask
    rem = data
    for _ in range(10):
        rem = (rem << 1) ^ ((rem >> 9) * 0x537)
    return (data << 10 | rem) ^ 0x5412

def grid_from_png(path):
    a = np.asarray(Image.open(path).convert('L')) < 128
    ys, xs = np.where(a)
    y0, x0, y1, x1 = ys.min(), xs.min(), ys.max() + 1, xs.max() + 1
    run = 0
    while a[y0, x0 + run]:
        run += 1
    mod = run / 7.0                      # the finder pattern is 7 modules wide
    n = int(round((x1 - x0) / mod))
    mod = (x1 - x0) / n
    return [[bool(a[int(y0 + (r + .5) * mod), int(x0 + (c + .5) * mod)]) for c in range(n)] for r in range(n)]

def decode(m):
    n = len(m)
    ver = (n - 17) // 4
    if ver not in BLOCKS or n != 17 + 4 * ver:
        raise ValueError('unsupported size %d' % n)
    func = [[False] * n for _ in range(n)]
    def box(r0, c0, h, w):
        for r in range(max(0, r0), min(n, r0 + h)):
            for c in range(max(0, c0), min(n, c0 + w)):
                func[r][c] = True
    box(0, 0, 9, 9); box(0, n - 8, 9, 8); box(n - 8, 0, 8, 9)
    box(6, 0, 1, n); box(0, 6, n, 1)
    P = ALIGN[ver]
    for r in P:
        for c in P:
            if (r, c) in ((6, 6), (6, P[-1]), (P[-1], 6)):
                continue
            box(r - 2, c - 2, 5, 5)
    if ver >= 7:
        box(0, n - 11, 6, 3); box(n - 11, 0, 3, 6)
    # format bits, first copy (row/col 8 around the top-left finder)
    pos = [(i, 8) for i in range(6)] + [(7, 8), (8, 8), (8, 7)] + [(8, 14 - i) for i in range(9, 15)]
    got = sum(m[r][c] << i for i, (r, c) in enumerate(pos))
    ecl, mask = min(((e, k) for e in 'LMQH' for k in range(8)), key=lambda ek: bin(format_bits(*ek) ^ got).count('1'))
    if format_bits(ecl, mask) != got:
        raise ValueError('format bits do not match any level/mask')
    ec, groups = BLOCKS[ver][ecl]
    sizes = [d for cnt, d in groups for _ in range(cnt)]
    total = sum(sizes) + ec * len(sizes)
    bits = []
    right = n - 1
    while right >= 1:
        if right == 6:
            right = 5
        for vert in range(n):
            for j in range(2):
                x = right - j
                up = ((right + 1) & 2) == 0
                y = n - 1 - vert if up else vert
                if not func[y][x] and len(bits) < total * 8:
                    bits.append(m[y][x] ^ MASKS[mask](x, y))
        right -= 2
    cw = [int(''.join('1' if b else '0' for b in bits[i:i + 8]), 2) for i in range(0, total * 8, 8)]
    blocks, k = [[] for _ in sizes], 0
    for i in range(max(sizes)):
        for b, sz in enumerate(sizes):
            if i < sz:
                blocks[b].append(cw[k]); k += 1
    data = [x for b in blocks for x in b]
    s = ''.join(format(x, '08b') for x in data)
    if s[:4] != '0100':
        raise ValueError('not byte mode: ' + s[:4])
    cl = 8 if ver < 10 else 16
    count = int(s[4:4 + cl], 2)
    raw = bytes(int(s[4 + cl + 8 * i:12 + cl + 8 * i], 2) for i in range(count))
    return raw.decode('utf-8'), ver, ecl, mask

def chrome():
    c = os.environ.get('CHROME')
    for p in [c, r'C:\Program Files\Google\Chrome\Application\chrome.exe', r'C:\Program Files (x86)\Google\Chrome\Application\chrome.exe',
              '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium']:
        if p and os.path.exists(p):
            return p
    sys.exit('Chrome not found: set CHROME')

def render(svg, png):
    with tempfile.TemporaryDirectory() as t:
        html = os.path.join(t, 'qr.html')
        uri = 'file:///' + os.path.abspath(svg).replace('\\', '/').lstrip('/')
        open(html, 'w').write('<html><body style="margin:0;background:#fff"><img src="%s" width="450" height="450"></body></html>' % uri)
        subprocess.run([chrome(), '--headless=new', '--disable-gpu', '--hide-scrollbars', '--window-size=480,480',
                        '--screenshot=' + os.path.abspath(png), 'file:///' + html.replace('\\', '/').lstrip('/')],
                       check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

def main():
    args = sys.argv[1:]
    if not args or len(args) % 2:
        sys.exit(__doc__)
    bad = 0
    for out, url in zip(args[::2], args[1::2]):
        segno.make(url, error='m', micro=False, boost_error=False).save(out, kind='svg', border=4, xmldecl=False, omitsize=True, dark='#000', light='#fff')
        with tempfile.TemporaryDirectory() as t:
            png = os.path.join(t, 'qr.png')
            render(out, png)
            try:
                text, ver, ecl, mask = decode(grid_from_png(png))
            except Exception as e:
                text, ver, ecl, mask = 'DECODE FAILED: %s' % e, 0, '-', 0
        ok = text == url
        bad += not ok
        print('%s %s  v%d-%s mask %d  %s' % ('ok  ' if ok else 'FAIL', out, ver, ecl, mask, text))
    sys.exit(1 if bad else 0)

if __name__ == '__main__':
    main()
