"""PDF checks for tools/pdf.sh (PyMuPDF; works on Windows, macOS and Linux).

  python tools/pdftool.py text   <pdf>                  page<TAB>text per line (whitespace collapsed), for tools/pages.js
  python tools/pdftool.py fonts  <pdf> <family>...      exit 4 unless every family is embedded
  python tools/pdftool.py images <pdf> data/figs.js     every embedded slide must keep its full pixel size (exit 6 if not)
"""
import json, re, sys
import warnings; warnings.filterwarnings("ignore"); import fitz

def text(pdf):
    for i, p in enumerate(fitz.open(pdf)):
        t = re.sub(r'\s+', ' ', p.get_text()).strip()
        sys.stdout.buffer.write(('%d\t%s\n' % (i + 1, t)).encode('utf-8'))

def fonts(pdf, fams):
    d, seen = fitz.open(pdf), set()
    for p in d:
        for f in p.get_fonts():
            seen.add(f[3].split('+')[-1].replace(' ', ''))
    # IBMPlexSans must be found on its own, not only as the prefix of IBMPlexSansThai
    has = lambda f: any(s.startswith(f) and not (f == 'IBMPlexSans' and s.startswith('IBMPlexSansThai')) for s in seen)
    miss = [f for f in fams if not has(f)]
    if miss:
        print('fonts not embedded in %s: %s (found: %s)' % (pdf, ' '.join(sorted(set(miss))), ' '.join(sorted(seen))), file=sys.stderr)
        sys.exit(4)

def images(pdf, figs):
    dims = {tuple(v) for v in json.loads(re.search(r'\{[\s\S]*\}', open(figs, encoding='utf-8').read().replace(',\n}', '\n}')).group(0)).values()}
    d, seen, small = fitz.open(pdf), {}, []
    for p in d:
        for im in p.get_images(full=True):
            seen[im[0]] = (im[2], im[3])
    qr = 0
    for x, (w, h) in seen.items():
        if (w, h) in dims: continue
        if w == h and w < 200: qr += 1; continue   # QR codes and icons
        small.append('%dx%d' % (w, h))
    full = len(seen) - len(small) - qr
    print('%s: %d embedded images, %d slides at full pixel size%s' % (pdf, len(seen), full, (', %d other (QR/icons)' % qr) if qr else ''))
    if small:
        print('images not at a figure\'s full size: ' + ' '.join(small), file=sys.stderr)
        sys.exit(6)

if __name__ == '__main__':
    cmd = sys.argv[1]
    if cmd == 'text': text(sys.argv[2])
    elif cmd == 'fonts': fonts(sys.argv[2], sys.argv[3:])
    elif cmd == 'images': images(sys.argv[2], sys.argv[3])
    else: sys.exit(__doc__)
