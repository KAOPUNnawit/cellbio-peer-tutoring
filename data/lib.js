/* Shared registry for both pages (deck + tutor notes) and print.js.
   Concept-card HTML may mark key details as {{blanks}}: they render as click-to-reveal cloze spans.
   CVS.fig(name, caption, pdf, page[, cls]) builds a click-to-zoom course figure from img/<name>.jpg
   (sizes from data/figs.js). */
window.CVS = {
  sections: [],
  dims: {},
  SRC: {
    macro: 'Macromolecules of life slides',
    chem: 'Chemical foundation slides',
    enz: 'Enzyme slides',
    org: 'Organelles slides',
    mem1: 'Cell membrane & transport Pt.1 slides',
    mem2: 'Cell membrane & transport Pt.2 slides',
    cyto: 'Cytoskeleton & cell motility slides',
    sig: 'Cell signaling slides',
    adh: 'Cell-cell & cell-matrix adhesion slides',
    ge1: 'Gene Expression I slides',
    ge2: 'Gene Expression II slides',
    ge3: 'Gene Expression III slides',
    ge4: 'Gene Expression IV slides',
    ge5: 'Control of Gene Expression (V) slides',
    sort: 'Protein sorting & trafficking slides',
    cyc: 'Cell cycle slides',
    mt1: 'Molecular Technology I slides',
    mt2: 'Molecular Technology II slides',
    case1: 'Case Discussion 1 (TTX & Cholera)',
    case2: 'Case Discussion 2 (Ehlers-Danlos)',
    case3: 'Case Discussion 3 (Thalassemia)',
    ac81: 'ACetaldehyde81 Part I (AC81)'
  },
  cloze: function (h) { return String(h).replace(/\{\{([\s\S]*?)\}\}/g, '<span class="cz">$1</span>'); },
  fig: function (name, cap, pdf, page, cls) {
    var d = this.dims[name];
    if (!d) throw new Error('no image ' + name);
    var alt = String(cap).replace(/<[^>]+>/g, '').replace(/"/g, '&quot;');
    return '<figure class="scan' + (cls ? ' ' + cls : '') + '"><div class="paperimg"><img src="img/' + name + '.jpg" width="' + d[0] + '" height="' + d[1] + '" alt="' + alt + '" loading="lazy" decoding="async"></div><figcaption>' + cap + ' <span class="src">' + (this.SRC[pdf] || pdf) + ', p.' + page + '</span></figcaption></figure>';
  },
  shuffle: function (it) {
    if (it.t !== 'q' || it.keep) return;
    var h = 2166136261, i;
    for (i = 0; i < it.id.length; i++) { h ^= it.id.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    var rnd = function () { h = (h + 0x6D2B79F5) >>> 0; var t = h; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    var idx = it.o.map(function (o, k) { return k; });
    var free = idx.filter(function (k) { return !/^(None|All |Both |Neither )/.test(it.o[k]); });
    var tail = idx.filter(function (k) { return free.indexOf(k) < 0; });
    for (i = free.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var x = free[i]; free[i] = free[j]; free[j] = x; }
    var ord = free.concat(tail);
    it.o = ord.map(function (k) { return it.o[k]; });
    it.a = Array.isArray(it.a) ? it.a.map(function (k) { return ord.indexOf(k); }).sort(function (a, b) { return a - b; }) : ord.indexOf(it.a);
  },
  add: function (s) { s.items.forEach(this.shuffle); this.sections.push(s); }
};
