#!/bin/sh
# Build BOTH PDFs with headless Chrome, re-printing until every page number in them settles:
#   cell-biology-part1-ac-based-learning.pdf  (AC-based learning: blanks empty, all lecture slides open, answers at the back)
#   cell-biology-part1-tutor.pdf              (Tutor guide: every blank, answer, SAY line and tutor note revealed)
# Runs in Git Bash on Windows, and on macOS / Linux. Needs node, Chrome and Python with PyMuPDF (tools/pdftool.py).
# CHROME / PYTHON can point at a specific binary.
set -e
cd "$(dirname "$0")/.."
SLUG="cellbio-peer-tutoring"
AC_PDF="cell-biology-part1-ac-based-learning.pdf"
TUTOR_PDF="cell-biology-part1-tutor.pdf"
CHROME="${CHROME:-}"
for c in "/c/Program Files/Google/Chrome/Application/chrome.exe" "/c/Program Files (x86)/Google/Chrome/Application/chrome.exe" \
         "${LOCALAPPDATA:-/nonexistent}/Google/Chrome/Application/chrome.exe" \
         "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" "$HOME/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
         "$(command -v google-chrome || true)" "$(command -v chromium || true)" "$(command -v chromium-browser || true)"; do
  [ -z "$CHROME" ] && [ -x "$c" ] && CHROME="$c"
done
[ -x "$CHROME" ] || { echo "Chrome not found: set CHROME=/path/to/chrome" >&2; exit 1; }
PYTHON="${PYTHON:-}"
for p in python python3 py; do   # the first one that has PyMuPDF (on Windows, python3 may be the Store stub)
  [ -z "$PYTHON" ] && command -v $p >/dev/null && $p -c "import fitz" 2>/dev/null && PYTHON="$p"
done
[ -n "$PYTHON" ] || { echo "need Python with PyMuPDF (pip install pymupdf)" >&2; exit 1; }
# Windows Chrome wants Windows paths; Git Bash has cygpath
if command -v cygpath >/dev/null; then winpath() { cygpath -m "$1"; }; else winpath() { printf '%s' "$1"; }; fi
url() { printf 'file:///%s' "$(winpath "$PWD/$1" | sed 's#^/##')"; }
sha() { if command -v sha1sum >/dev/null; then sha1sum "$@"; else shasum "$@"; fi; }
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
NOSANDBOX=""; [ "$(id -u)" = 0 ] && NOSANDBOX="--no-sandbox"
chrome() { "$CHROME" --headless=new $NOSANDBOX --disable-gpu --no-pdf-header-footer --virtual-time-budget=30000 "$@" 2>/dev/null; }
pdftext() { "$PYTHON" tools/pdftool.py text "$1"; }

tools/fonts.sh

build_one() {
  PDF="$1"; HTML="$2"; FLAG="$3"
  node print.js $FLAG
  chrome --print-to-pdf="$(winpath "$TMP/pass1.pdf")" "$(url "$HTML")"
  pdftext "$TMP/pass1.pdf" > "$TMP/pass1.txt"
  node tools/pages.js "$TMP/pass1.txt" $FLAG > "$TMP/pages.json"
  ok=""
  for round in 1 2 3 4; do
    node print.js $FLAG "$TMP/pages.json"
    chrome --print-to-pdf="$(winpath "$PWD/$PDF")" "$(url "$HTML")"
    pdftext "$PDF" > "$TMP/final.txt"
    if node tools/pages.js "$TMP/final.txt" $FLAG --check "$TMP/pages.json"; then ok=1; break; fi
    node tools/pages.js "$TMP/final.txt" $FLAG > "$TMP/pages.json"
  done
  [ -n "$ok" ] || { echo "$PDF: page numbers did not settle" >&2; exit 2; }
  # the fit script must have run; no table may be cut off; report pages where a slide moved under the text or stays under 80 mm
  chrome --dump-dom "$(url "$HTML")" > "$TMP/dom.html"
  grep -q 'data-fitted="1"' "$TMP/dom.html" || { echo "$HTML fit script did not run" >&2; exit 5; }
  if grep -q 'data-tclip="' "$TMP/dom.html"; then echo "a table is still cut off in $HTML" >&2; exit 5; fi
  perl -ne 'while (/<section class="cpage" ([^>]*)>/g) { my $a = $1; my ($id) = $a =~ /data-id="([^"]+)"/; my ($z) = $a =~ /data-zoom="([^"]+)"/;
    push @s, $id if $a =~ /data-fstack/; push @n, "$id(zoom $z)" if $a =~ /data-narrow/; }
    END { print "  slides moved full width under the text: ", scalar(@s), "\n"; print "  slides still under 80 mm wide: ", (@n ? join(" ", @n) : "none"), "\n"; }' "$TMP/dom.html"
  "$PYTHON" tools/pdftool.py fonts "$PDF" BaiJamjuree IBMPlexSans IBMPlexSansThai IBMPlexMono
  "$PYTHON" tools/pdftool.py images "$PDF" data/figs.js
  if [ -z "$FLAG" ]; then node tools/pdf-pages.js "$TMP/final.txt"; fi
  # stamp the README links with the PDF hash so browsers fetch the new file instead of a cached one
  V=$(sha "$PDF" | cut -c1-8)
  perl -pi -e "s#($SLUG/$PDF)(\?v=[0-9a-f]+)?#\$1?v=$V#g" README.md
  echo "$PDF: $(grep -c . "$TMP/final.txt") pages, version $V"
}

build_one "$AC_PDF" "dist/print.html" ""
build_one "$TUTOR_PDF" "dist/print-tutor.html" "--tutor"
