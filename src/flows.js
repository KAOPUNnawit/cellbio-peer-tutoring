/* Interactive Cell Biology flowcharts on concept cards.
   Placed via @flow:kinetics (E-C3), @flow:transport (B-C2), @flow:repair (G-C4), @flow:sorting (P-C2), @flow:moltech (T-C3).
   Click any box to read why that step exists; load a case (or enter your own numbers) and press Next step.
   print.js calls FLOWS.printHtml(name) for a static copy of each chart. */
(function () {
  var F = window.FLOWS = {};
  var ST = {}, DEFS = {}, ROUTES = {};
  function r1(x) { return Math.round(x * 10) / 10; }
  function ul(a) { return '<ul>' + a.map(function (x) { return CVS.li(x); }).join('') + '</ul>'; }

  /* ---------- SVG drawing ---------- */
  function wrapText(x, y, lines, cls, lh) {
    return lines.map(function (t, i) { return '<text class="' + cls + '" x="' + x + '" y="' + (y + i * lh) + '" text-anchor="middle">' + t + '</text>'; }).join('');
  }
  function drawNode(n, st) {
    var cls = 'fx-node k-' + n.k + (st.on[n.id] ? ' on' : '') + (st.cur === n.id ? ' cur' : '') + (st.sel === n.id ? ' sel' : '') + (st.dim && !st.on[n.id] ? ' dim' : '');
    var cx = n.x + n.w / 2, t = n.t, s = n.s || [];
    var top = n.ty ? n.y + n.ty : n.y + n.h / 2 - ((t.length - 1) * 18 + (s.length ? 6 + s.length * 15 : 0)) / 2 + 6;
    var h = '<g class="' + cls + '" data-n="' + n.id + '" tabindex="0" role="button" aria-label="' + (t.join(' ') + ' ' + s.join(' ')).replace(/<[^>]+>/g, '') + '">';
    h += '<rect x="' + n.x + '" y="' + n.y + '" width="' + n.w + '" height="' + n.h + '" rx="' + (n.k === 'q' ? 6 : 12) + '"/>';
    h += wrapText(cx, top, t, 'fx-t', 18) + wrapText(cx, top + (t.length - 1) * 18 + 19, s, 'fx-s', 15);
    var v = st.val[n.id];
    if (v) {
      var w = Math.max(52, v.replace(/&[a-z#0-9]+;/gi, 'x').length * 7.2 + 16), px = n.x + n.w - w - 6, py = n.y - 11;
      h += '<g class="fx-pill"><rect x="' + px + '" y="' + py + '" width="' + w + '" height="20" rx="10"/><text x="' + (px + w / 2) + '" y="' + (py + 14.5) + '" text-anchor="middle">' + v + '</text></g>';
    }
    return h + '</g>';
  }
  function drawEdge(e, st) {
    var key = e.f + '>' + e.to, on = st.onE[key];
    var d = 'M' + e.p.map(function (p) { return p[0] + ' ' + p[1]; }).join(' L');
    var h = '<g class="fx-edge' + (on ? ' on' : '') + (st.dim && !on ? ' dim' : '') + (e.dash ? ' dash' : '') + '"><path d="' + d + '" marker-end="url(#fxa-' + st.name + (on ? '-on' : '') + ')"/>';
    if (e.l) h += '<text x="' + e.l[0] + '" y="' + e.l[1] + '" text-anchor="middle">' + e.l[2] + '</text>';
    return h + '</g>';
  }
  function svg(def, st) {
    var h = '<svg class="fx-svg" viewBox="0 0 ' + def.W + ' ' + def.H + '" role="img" aria-label="' + def.label + '"><defs>' +
      ['', '-on'].map(function (sfx) { return '<marker id="fxa-' + st.name + sfx + '" class="fx-mk' + sfx + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z"/></marker>'; }).join('') + '</defs>';
    def.E.forEach(function (e) { h += drawEdge(e, st); });
    def.N.forEach(function (n) { h += drawNode(n, st); });
    return h + '</svg>';
  }

  function addRouteMap(name, o) {
    ROUTES[name] = o.R;
    DEFS[name] = {
      def: o.def,
      cases: Object.keys(o.R).map(function (k) { return { k: k, b: o.R[k].b, src: o.R[k].src || o.src, v: { r: k } }; }),
      fields: [],
      path: function (v) {
        var r = o.R[v.r];
        if (!r) return { steps: [], err: 'Pick a case.' };
        return { steps: r.s.map(function (x) { return { n: x[0], e: x[1] || undefined, val: x[3] || undefined, why: x[2] }; }), dx: r.dx };
      },
      txt: o.txt, title: o.title, hint: o.hint, idle: o.idle, dxLabel: o.dxLabel || 'Result'
    };
  }

  /* ================= 1. KINETICS: Michaelis–Menten & kcat Calculator (E-C3) ================= */
  var KIN = { name: 'kinetics', W: 960, H: 400, label: 'Michaelis-Menten kcat and Km enzyme kinetics solver',
    N: [
      { id: 'k1', k: 'q', x: 250, y: 14, w: 460, h: 62, t: ['① Read Vmax &amp; [E]total from kinetics table'], s: ['Vmax = saturating plateau (2 × rate at [S] = Km)'] },
      { id: 'k2', k: 'q', x: 100, y: 126, w: 340, h: 66, t: ['② Compute turnover number kcat'], s: ['kcat = Vmax ÷ [E]total (sec⁻¹)'] },
      { id: 'k3', k: 'q', x: 520, y: 126, w: 340, h: 66, t: ['② Check substrate affinity (Km)'], s: ['Km = [S] giving ½ Vmax (lower Km = higher affinity)'] },
      { id: 'fast', k: 'leaf', x: 40, y: 258, w: 210, h: 78, t: ['High turnover'], s: ['kcat ≥ 500 sec⁻¹', 'rapid catalysis'] },
      { id: 'slow', k: 'leaf', x: 274, y: 258, w: 210, h: 78, t: ['Moderate turnover'], s: ['kcat &lt; 500 sec⁻¹', 'slower per active site'] },
      { id: 'hi_aff', k: 'leaf', x: 508, y: 258, w: 204, h: 78, t: ['High affinity'], s: ['Km ≤ 5 mM', 'saturates easily'] },
      { id: 'lo_aff', k: 'leaf', x: 734, y: 258, w: 204, h: 78, t: ['Low affinity'], s: ['Km &gt; 5 mM', 'needs higher [S]'] }
    ],
    E: [
      { f: 'k1', to: 'k2', p: [[390, 76], [390, 102], [270, 102], [270, 126]], l: [310, 96, 'Vmax / [E]total'] },
      { f: 'k1', to: 'k3', p: [[570, 76], [570, 102], [690, 102], [690, 126]], l: [650, 96, '½ Vmax check'] },
      { f: 'k2', to: 'fast', p: [[210, 192], [210, 224], [145, 224], [145, 258]], l: [150, 218, '≥ 500 s⁻¹'] },
      { f: 'k2', to: 'slow', p: [[330, 192], [330, 224], [379, 224], [379, 258]], l: [388, 218, '&lt; 500 s⁻¹'] },
      { f: 'k3', to: 'hi_aff', p: [[630, 192], [630, 224], [610, 224], [610, 258]], l: [586, 218, 'Km ≤ 5'] },
      { f: 'k3', to: 'lo_aff', p: [[750, 192], [750, 224], [836, 224], [836, 258]], l: [828, 218, 'Km &gt; 5'] }
    ]
  };
  var KIN_CASES = [
    { k: 'ac81', b: 'AC81 E8 ([E]=3)', src: 'AC81 Ch II Q3 · [S]=10→1500, [S]=1000→2970, [E]=3 mM', v: { vmax: 3000, et: 3, km: 10 } },
    { k: 'ac82', b: 'AC82 E9 ([E]=5)', src: 'AC82 draft Ch 2 · same table with [E]=5 mM', v: { vmax: 3000, et: 5, km: 10 } },
    { k: 'hk', b: 'Hexokinase (low Km)', src: 'Enzyme slides p.18, 42 · high glucose affinity', v: { vmax: 200, et: 1, km: 0.1 } },
    { k: 'gk', b: 'Glucokinase (high Km)', src: 'Enzyme slides p.42 · liver glucose sensor', v: { vmax: 2400, et: 2, km: 10 } }
  ];
  var KIN_FIELDS = [['vmax', 'Vmax (mM/sec)'], ['et', '[E]total (mM)'], ['km', 'Km (mM)']];
  function kinPath(v) {
    var has = function (k) { return typeof v[k] === 'number' && !isNaN(v[k]) && v[k] > 0; };
    if (!has('vmax') || !has('et') || !has('km')) return { steps: [], err: 'Enter positive numbers for Vmax, [E]total, and Km.' };
    var kcat = r1(v.vmax / v.et), eff = r1(kcat / v.km);
    var isFast = kcat >= 500, isHiAff = v.km <= 5;
    var P = [
      { n: 'k1', e: 'k2', e2: ['k3'], val: 'Vmax ' + v.vmax, why: 'Saturating plateau gives <b>Vmax = ' + v.vmax + ' mM/sec</b> with <b>[E]total = ' + v.et + ' mM</b> and <b>Km = ' + v.km + ' mM</b>.' },
      { n: 'k2', e: isFast ? 'fast' : 'slow', val: kcat + ' s⁻¹', why: 'Turnover number <b>kcat = Vmax / [E]total = ' + v.vmax + ' / ' + v.et + ' = ' + kcat + ' sec⁻¹</b>.' },
      { n: isFast ? 'fast' : 'slow', why: isFast ? '<b>High turnover (' + kcat + ' sec⁻¹)</b>: each active site converts ' + kcat + ' substrate molecules per second.' : '<b>Moderate turnover (' + kcat + ' sec⁻¹)</b>: slower catalytic turnover per active site.' },
      { n: 'k3', e: isHiAff ? 'hi_aff' : 'lo_aff', val: 'Km ' + v.km, why: 'At [S] = Km = <b>' + v.km + ' mM</b>, velocity is ½ Vmax = <b>' + r1(v.vmax / 2) + ' mM/sec</b>.' },
      { n: isHiAff ? 'hi_aff' : 'lo_aff', why: (isHiAff ? '<b>High affinity</b> (low Km = ' + v.km + ' mM).' : '<b>Low affinity</b> (high Km = ' + v.km + ' mM).') + ' Catalytic efficiency kcat/Km = <b>' + eff + ' mM⁻¹·sec⁻¹</b>.' }
    ];
    return { steps: P, dx: ['kcat = ' + kcat + ' sec⁻¹', 'Km = ' + v.km + ' mM', 'kcat/Km = ' + eff + ' mM⁻¹·sec⁻¹'] };
  }
  var KIN_TXT = {
    k1: { h: '① Read Vmax &amp; [E]total', b: ['Look at saturating [S] (e.g., 1,000 mM → 2,970 ≈ 3,000 mM/sec)', 'Double-check: at [S] = Km (10 mM), v₀ = 1,500 = ½ Vmax → Vmax = 3,000'], th: 'หา Vmax จากจุดอิ่มตัว (หรือ 2 × ค่าที่ [S] = Km) แล้วหารด้วย [E]total' },
    k2: { h: '② Turnover number (kcat)', b: ['Formula: <b>kcat = Vmax / [E]total</b> (units: sec⁻¹)', 'AC81 E8: 3,000 / 3 = 1,000 sec⁻¹', 'AC82 E9: 3,000 / 5 = 600 sec⁻¹'], th: 'สูตรออกสอบซ้ำทุกปี: kcat = Vmax ÷ [E]total (หน่วย sec⁻¹)' },
    k3: { h: '② Substrate affinity (Km)', b: ['Km = substrate concentration giving ½ Vmax (units: mM)', 'Lower Km = higher affinity for substrate'], th: 'Km ต่ำ = จับ substrate แน่น (affinity สูง)\n- เช่น Hexokinase vs Glucokinase' },
    fast: { h: 'High catalytic turnover', b: ['Fast conversion once enzyme–substrate complex forms'], th: 'เร่งปฏิกิริยาต่อ 1 active site ได้เร็วมาก' },
    slow: { h: 'Moderate catalytic turnover', b: ['Lower kcat per active site; physiological rate still depends on [E]total and Km'], th: 'อัตราต่อ 1 active site ต่ำกว่า แต่ต้องดูคู่กับ Km' },
    hi_aff: { h: 'High substrate affinity (low Km)', b: ['Reaches ½ Vmax even at very low [S] (e.g., hexokinase in muscle/brain)'], th: 'ทำงานได้เต็มที่แม้น้ำตาลต่ำ (Hexokinase)' },
    lo_aff: { h: 'Low substrate affinity (high Km)', b: ['Needs high [S] to reach ½ Vmax — acts as a concentration sensor (e.g., liver glucokinase)'], th: 'ต้องอาศัย [S] สูงจึงทำงานเต็มที่ (Glucokinase ตับ)' }
  };
  DEFS.kinetics = {
    def: KIN, cases: KIN_CASES, fields: KIN_FIELDS, path: kinPath, txt: KIN_TXT,
    title: 'Michaelis–Menten kcat &amp; Km Solver',
    hint: 'Click any box, load AC81/AC82 presets, or type your own Vmax, [E]total &amp; Km.',
    dxLabel: 'Kinetics',
    idle: 'In both AC81 E8 and AC82 E9, read Vmax from the saturation plateau (3,000 mM/sec) and divide by [E]total to get kcat.'
  };

  /* ================= 2. TRANSPORT: Membrane Transport Classifier (B-C2) ================= */
  addRouteMap('transport', {
    title: 'Membrane Transport &amp; Clinical Toxins Classifier',
    src: 'Membrane Pt.2 p.2–33 · Case 1 · AC81 B3, B4, B6 · AC82 B5, B7',
    hint: 'Click a box or pick an exam case to trace ATP requirement, direction, and transporter.',
    idle: 'Ask two questions first: (1) Downhill or uphill? (2) Does it directly split ATP, ride a Na⁺ gradient, or open a passive pore?',
    dxLabel: 'Transport type',
    def: { name: 'transport', W: 960, H: 410, label: 'Membrane transport classification flowchart',
      N: [
        { id: 't0', k: 'q', x: 300, y: 12, w: 360, h: 58, t: ['① Moves DOWN or UP gradient?'], s: ['check electrochemical driving force'] },
        { id: 'pas', k: 'q', x: 80, y: 120, w: 320, h: 60, t: ['② Passive (no ATP): needs protein?'], s: ['simple bilayer vs channel/carrier'] },
        { id: 'act', k: 'q', x: 560, y: 120, w: 320, h: 60, t: ['② Active (uphill): direct ATP?'], s: ['ATPase pump vs coupled Na⁺ gradient'] },
        { id: 'simp', k: 'leaf', x: 16, y: 244, w: 196, h: 86, t: ['Simple diffusion'], s: ['O₂, CO₂, steroids', 'no protein needed'] },
        { id: 'fac', k: 'leaf', x: 234, y: 244, w: 224, h: 86, t: ['Facilitated diffusion'], s: ['GLUT2, Na⁺ channel (TTX)', 'CFTR Cl⁻ uniport (Cholera)'] },
        { id: 'prim', k: 'leaf', x: 486, y: 244, w: 220, h: 86, t: ['Primary active'], s: ['Direct ATP', 'H⁺/K⁺-ATPase', '(Omeprazole = antiport)'] },
        { id: 'sec', k: 'leaf', x: 728, y: 244, w: 216, h: 86, t: ['Secondary active'], s: ['Rides Na⁺ gradient', 'SGLT1 symport (ORS)'] }
      ],
      E: [
        { f: 't0', to: 'pas', p: [[400, 70], [400, 94], [240, 94], [240, 120]], l: [305, 88, 'Downhill'] },
        { f: 't0', to: 'act', p: [[560, 70], [560, 94], [720, 94], [720, 120]], l: [655, 88, 'Uphill'] },
        { f: 'pas', to: 'simp', p: [[170, 180], [170, 212], [114, 212], [114, 244]], l: [110, 206, 'No'] },
        { f: 'pas', to: 'fac', p: [[310, 180], [310, 212], [346, 212], [346, 244]], l: [365, 206, 'Channel/carrier'] },
        { f: 'act', to: 'prim', p: [[650, 180], [650, 212], [596, 212], [596, 244]], l: [590, 206, 'Direct ATP'] },
        { f: 'act', to: 'sec', p: [[790, 180], [790, 212], [836, 212], [836, 244]], l: [848, 206, 'Ion gradient'] }
      ]
    },
    txt: {
      t0: { h: '① Electrochemical gradient check', b: ['Downhill (high → low) = passive (no ATP)', 'Uphill (low → high) = active (requires energy)'], th: 'ดูทิศทางก่อน:\n- ไหลตาม gradient = passive\n- สวน gradient = active' },
      pas: { h: '② Passive transport', b: ['Small nonpolar molecules cross bilayer directly', 'Ions and polar glucose need channels or uniport carriers'], th: 'สารมีขั้ว/ไอออนต้องอาศัย channel หรือ carrier (facilitated)' },
      act: { h: '② Active transport', b: ['Primary = directly hydrolyzes ATP', 'Secondary = borrows Na⁺ gradient built by Na⁺/K⁺-ATPase'], th: '\n- Primary ใช้ ATP ตรงๆ\n- Secondary อาศัยแรง Na⁺ ที่ Na⁺/K⁺-ATPase ปั๊มไว้' },
      simp: { h: 'Simple diffusion', b: ['O₂, CO₂, N₂, steroid hormones, ethanol — linear rate, no saturation'], th: 'แพร่ผ่านชั้นไขมันโดยตรง ไม่ต้องใช้โปรตีน' },
      fac: { h: 'Facilitated diffusion', b: ['Channels: voltage-gated Na⁺ (blocked by TTX, AC81 B6) &amp; CFTR Cl⁻ uniport (Cholera, AC82 B7)', 'Carriers: basolateral GLUT2 uniport (AC81 B4 / AC82 B5)'], th: '\n- TTX ปิด Na⁺ channel\n- Cholera เปิด CFTR Cl⁻ uniport\n- GLUT2 ส่งกลูโคสเข้าเลือด' },
      prim: { h: 'Primary active transport', b: ['Na⁺/K⁺-ATPase (3 Na⁺ out / 2 K⁺ in) &amp; gastric H⁺/K⁺-ATPase (blocked by omeprazole, AC81 B3)'], th: 'Omeprazole ยับยั้ง H⁺/K⁺-ATPase = primary active antiport' },
      sec: { h: 'Secondary active transport', b: ['Apical intestinal SGLT1 (2 Na⁺ + 1 glucose symport) — basis of Oral Rehydration Salt (ORS)'], th: 'SGLT1 ด้าน apical ดึง Na⁺ พร้อม glucose เข้าเซลล์ (กลไก ORS)' }
    },
    R: {
      ppi: { b: 'Omeprazole (AC81 B3)', src: 'AC81 Ch IV Q2 · gastric parietal cell', dx: ['Uphill H⁺ secretion', 'Direct ATP pump', 'Primary active antiport (H⁺/K⁺-ATPase)'], s: [
        ['t0', 'act', 'Parietal cells pump H⁺ into the acidic stomach lumen AGAINST a massive gradient.'],
        ['act', 'prim', 'H⁺/K⁺-ATPase directly hydrolyzes ATP to pump H⁺ out and K⁺ in (opposite directions).'],
        ['prim', '', 'Omeprazole blocks <b>primary active transport (antiport)</b> (AC81 B3).']
      ] },
      ors: { b: 'ORS / GLUT2 (AC81 B4)', src: 'AC81 Ch IV Q3 · AC82 B5', dx: ['Apical SGLT1 concentrates glucose', 'Basolateral exit downhill', 'Facilitated uniport via GLUT2'], s: [
        ['t0', 'pas', 'After apical SGLT1 raises intracellular glucose, basolateral exit into blood goes DOWN its gradient.'],
        ['pas', 'fac', 'Polar glucose cannot cross lipids directly — it exits through a uniport carrier.'],
        ['fac', '', 'Basolateral export into bloodstream = <b>facilitated diffusion (uniport) via GLUT2</b> (AC81 B4, AC82 B5).']
      ] },
      ttx: { b: 'Pufferfish TTX (AC81 B6)', src: 'AC81 Ch IV Q4 · Case 1', dx: ['Na⁺ flows downhill into neuron', 'Voltage-gated Na⁺ channel', 'Facilitated diffusion blocked'], s: [
        ['t0', 'pas', 'During depolarization, extracellular Na⁺ rushes into the neuron DOWN its electrochemical gradient.'],
        ['pas', 'fac', 'Charged Na⁺ ions cross through voltage-gated Na⁺ channels (no ATP consumed).'],
        ['fac', '', 'Tetrodotoxin plugs voltage-gated Na⁺ channels → blocks <b>facilitated diffusion</b> &amp; action potentials (AC81 B6).']
      ] },
      cholera: { b: 'Cholera CFTR (AC82 B7)', src: 'AC82 draft · Case 1', dx: ['cAMP ↑↑ opens apical CFTR', 'Downhill Cl⁻ efflux', 'Cl⁻ uniport → secretory diarrhea'], s: [
        ['t0', 'pas', 'PKA phosphorylates apical CFTR, letting intracellular Cl⁻ flow out DOWN its electrochemical gradient.'],
        ['pas', 'fac', 'CFTR is an ATP-gated anion channel mediating passive single-solute flow.'],
        ['fac', '', 'Cholera locks open <b>CFTR Cl⁻ uniport</b>, pulling Na⁺ + H₂O into the gut lumen (AC82 B7).']
      ] }
    }
  });

  /* ================= 3. REPAIR: DNA Damage → Repair Pathway (G-C4) ================= */
  addRouteMap('repair', {
    title: 'DNA Damage &amp; Repair Pathway Selector',
    src: 'Gene Expression II p.20–28 · AC81 G6 · AC82 G7, G9',
    hint: 'Click any box or pick a DNA lesion / exam case to match the exact repair pathway.',
    idle: 'First check whether ONE strand or BOTH strands are broken; for double-strand breaks, check cell-cycle phase (S/G2 = HR vs G1 = NHEJ).',
    dxLabel: 'Repair pathway',
    def: { name: 'repair', W: 960, H: 410, label: 'DNA damage to repair pathway decision tree',
      N: [
        { id: 'r0', k: 'q', x: 300, y: 12, w: 360, h: 58, t: ['① Single-strand or Double-strand?'], s: ['inspect lesion type on DNA duplex'] },
        { id: 'ssb', k: 'q', x: 100, y: 122, w: 380, h: 58, t: ['② Single-strand: what kind of lesion?'], s: ['small base change, bulky distortion, mismatch'] },
        { id: 'dsb', k: 'q', x: 580, y: 122, w: 320, h: 58, t: ['② DSB (ionizing rad): cell-cycle phase?'], s: ['is a sister chromatid available?'] },
        { id: 'ber', k: 'leaf', x: 14, y: 248, w: 184, h: 92, t: ['BER'], s: ['Deamination (G→A)', 'Depurination (AP)', 'glycosylase'] },
        { id: 'ner', k: 'leaf', x: 214, y: 248, w: 176, h: 92, t: ['NER'], s: ['UV pyrimidine', 'dimers / bulky', 'XP defect'] },
        { id: 'mmr', k: 'leaf', x: 406, y: 248, w: 158, h: 92, t: ['MMR'], s: ['Replication', 'base mismatch', 'Lynch/HNPCC'] },
        { id: 'hr', k: 'leaf', x: 584, y: 248, w: 174, h: 92, t: ['HR (S &amp; G2)'], s: ['Sister chromatid', 'error-free', 'BRCA1/2'] },
        { id: 'nhej', k: 'leaf', x: 774, y: 248, w: 172, h: 92, t: ['NHEJ (G1)'], s: ['No template', 'fast, error-prone', 'indels'] }
      ],
      E: [
        { f: 'r0', to: 'ssb', p: [[400, 70], [400, 96], [290, 96], [290, 122]], l: [330, 90, 'One strand'] },
        { f: 'r0', to: 'dsb', p: [[560, 70], [560, 96], [740, 96], [740, 122]], l: [665, 90, 'Both strands (DSB)'] },
        { f: 'ssb', to: 'ber', p: [[190, 180], [190, 214], [106, 214], [106, 248]], l: [110, 208, 'Single base'] },
        { f: 'ssb', to: 'ner', p: [[290, 180], [290, 248]], l: [290, 208, 'Bulky/UV'] },
        { f: 'ssb', to: 'mmr', p: [[390, 180], [390, 214], [485, 214], [485, 248]], l: [472, 208, 'Mismatch'] },
        { f: 'dsb', to: 'hr', p: [[680, 180], [680, 214], [671, 214], [671, 248]], l: [634, 210, 'S / G2'] },
        { f: 'dsb', to: 'nhej', p: [[800, 180], [800, 214], [860, 214], [860, 248]], l: [868, 210, 'G1'] }
      ]
    },
    txt: {
      r0: { h: '① Lesion severity check', b: ['Intact opposite strand = single-strand repair (BER / NER / MMR)', 'Both backbones broken = double-strand break (HR / NHEJ)'], th: 'แยกก่อนว่าพัง 1 สาย (BER/NER/MMR) หรือขาด 2 สายพร้อมกัน (HR/NHEJ)' },
      ssb: { h: '② Single-strand lesion types', b: ['Non-bulky single base (deamination, depurination, oxidation) → BER', 'Helix-distorting bulky adduct / UV dimer → NER', 'Post-replication mispair → MMR'], th: '\n- เบสเดียว = BER\n- ก้อนใหญ่/UV = NER\n- ใส่เบสผิดตอนจำลอง = MMR' },
      dsb: { h: '② Double-strand break (DSB)', b: ['Caused by ionizing radiation (X-rays, γ-rays) or collapsed forks', 'S/G2 has an intact sister chromatid → HR; G1 lacks one → NHEJ'], th: 'รังสีไอออไนซ์ทำให้ขาด 2 สาย → ซ่อม:\n- ใน S/G2 ใช้ HR\n- ใน G1 ใช้ NHEJ' },
      ber: { h: 'Base Excision Repair (BER)', b: ['DNA glycosylase removes damaged base → AP endonuclease cuts backbone → Pol + ligase fill', 'Repairs deamination (G→A, AC81 G6) and depurination AP sites (AC82 G7)'], th: 'ซ่อม deamination (AC81 G6) และ depurination / AP site (AC82 G7)' },
      ner: { h: 'Nucleotide Excision Repair (NER)', b: ['Excises a short oligonucleotide containing UV-induced pyrimidine dimers', 'Defect causes Xeroderma pigmentosum (extreme UV skin cancer sensitivity)'], th: '\n- ซ่อม UV pyrimidine dimer\n- เสียแล้วเกิด Xeroderma pigmentosum' },
      mmr: { h: 'Mismatch Repair (MMR)', b: ['Fixes base mismatches and small loops missed by Pol 3\'→5\' proofreading', 'Defect causes Lynch syndrome (HNPCC)'], th: '\n- ซ่อมเบสผิดคู่หลัง replication\n- เสียแล้วเสี่ยงมะเร็งลำไส้ (Lynch)' },
      hr: { h: 'Homologous Recombination (HR)', b: ['Uses identical sister chromatid in S and G2 phases → error-free (AC82 G9)', 'Requires BRCA1/2; also drives crossing over in meiosis I (AC81 G8)'], th: '\n- ใช้ sister chromatid ใน S/G2 (ไม่พลาด)\n- ออกสอบ AC82 G9' },
      nhej: { h: 'Non-Homologous End Joining (NHEJ)', b: ['Direct ligation of broken ends mainly in G1 → fast but error-prone (indels)'], th: 'ต่อปลายตรงๆ ใน G1 เร็วแต่มักเกิด indel' }
    },
    R: {
      deam: { b: 'G→A Deamination (AC81 G6)', src: 'AC81 Ch IX Q3', dx: ['Single base C→U (G→A)', 'Deamination', 'Repaired by BER'], s: [
        ['r0', 'ssb', 'Sanger sequencing finds a single G→A point transition on one strand.'],
        ['ssb', 'ber', 'Deamination turns cytosine into uracil (pairing with A next cycle → C:G becomes T:A / G→A).'],
        ['ber', '', '<b>Deamination</b> is excised by uracil-DNA glycosylase in <b>BER</b> (AC81 G6).']
      ] },
      depur: { b: 'Base lost / AP site (AC82 G7)', src: 'AC82 draft Ch 9', dx: ['Missing base (AP site)', 'Depurination', 'Repaired by BER'], s: [
        ['r0', 'ssb', 'A single nitrogenous base is hydrolyzed off the deoxyribose backbone.'],
        ['ssb', 'ber', 'This leaves an abasic (AP) site without distorting the helix like a bulky dimer.'],
        ['ber', '', '<b>Depurination / depyrimidination</b> → AP endonuclease initiates <b>BER</b> (AC82 G7).']
      ] },
      uv: { b: 'UV Thymine Dimer', src: 'GE II slides p.20, 23', dx: ['Bulky pyrimidine dimer', 'Helix distortion', 'NER (XP defect)'], s: [
        ['r0', 'ssb', 'UV light crosslinks adjacent pyrimidines on one strand.'],
        ['ssb', 'ner', 'The bulky dimer bends the DNA double helix, requiring multi-nucleotide excision.'],
        ['ner', '', '<b>Nucleotide Excision Repair (NER)</b> excises the damaged oligomer (defective in XP).']
      ] },
      hr: { b: 'Ionizing Rad in S/G2 (AC82 G9)', src: 'AC82 draft Ch 9', dx: ['Ionizing radiation → DSB', 'S &amp; G2 phase', 'Homologous Recombination (HR)'], s: [
        ['r0', 'dsb', 'Ionizing radiation snaps both strands of the DNA backbone (double-strand break).'],
        ['dsb', 'hr', 'Repair occurs in S and G2 phases, when a replicated sister chromatid is present.'],
        ['hr', '', 'Error-free <b>Homologous Recombination (HR)</b> repairs the DSB using the sister chromatid (AC82 G9).']
      ] },
      nhej: { b: 'DSB in G1 (NHEJ)', src: 'GE II slides p.26–27', dx: ['DSB in G1 phase', 'No sister chromatid', 'NHEJ (error-prone)'], s: [
        ['r0', 'dsb', 'A double-strand break occurs before DNA replication (G1 phase).'],
        ['dsb', 'nhej', 'No sister chromatid template exists yet, so ends must be rejoined directly.'],
        ['nhej', '', '<b>NHEJ</b> quickly ligates the broken ends at the cost of small indels.']
      ] }
    }
  });

  /* ================= 4. SORTING: Protein Sorting & Trafficking Router (P-C2) ================= */
  addRouteMap('sorting', {
    title: 'Protein Sorting &amp; Vesicular Trafficking Router',
    src: 'Protein Sorting slides p.9–42 · AC81 P4–P6 · AC82 O5, P1, P3',
    hint: 'Click any box or pick a cargo/defect to trace its transport mode and coat protein.',
    idle: 'Every newly synthesized cytosolic protein takes one of 3 roads: Gated (nucleus/peroxisome), Transmembrane (mitochondria/ER), or Vesicular (ER↔Golgi↔PM/lysosome).',
    dxLabel: 'Trafficking route',
    def: { name: 'sorting', W: 960, H: 420, label: 'Intracellular protein sorting and vesicular trafficking router',
      N: [
        { id: 'cyt', k: 'st', x: 340, y: 12, w: 280, h: 56, t: ['Cytosolic Ribosome'], s: ['reads sorting signal peptide'] },
        { id: 'gat', k: 'q', x: 24, y: 120, w: 270, h: 62, t: ['① Gated Transport'], s: ['folded cargo via pore/phase', 'Nucleus (NLS), Peroxisome (PEX)'] },
        { id: 'tm', k: 'q', x: 345, y: 120, w: 270, h: 62, t: ['② Transmembrane'], s: ['unfolded via translocon', 'Mito (TOM/TIM), ER (SRP/Sec61)'] },
        { id: 'ves', k: 'q', x: 666, y: 120, w: 270, h: 62, t: ['③ Vesicular Traffic'], s: ['ER ↔ Golgi ↔ Lysosome / PM', 'COPI, COPII, Clathrin'] },
        { id: 'pex', k: 'leaf', x: 24, y: 260, w: 220, h: 86, t: ['Peroxisome / Nucleus'], s: ['PEX defect → ↑ VLCFA', 'NLS → importin + Ran'] },
        { id: 'mito', k: 'leaf', x: 266, y: 260, w: 196, h: 86, t: ['Mitochondria'], s: ['Arg/Lys MTS → TOM', 'outer → TIM23 inner'] },
        { id: 'cop2', k: 'leaf', x: 484, y: 260, w: 220, h: 86, t: ['COPII &amp; M6P/COPI'], s: ['COPII: ER→Golgi (procollagen)', 'cis-Golgi M6P → Lysosome'] },
        { id: 'cme', k: 'leaf', x: 726, y: 260, w: 210, h: 86, t: ['Clathrin &amp; Retrograde'], s: ['LDL/PCSK9 = CME', 'PM → Golgi = Retrograde'] }
      ],
      E: [
        { f: 'cyt', to: 'gat', p: [[390, 68], [390, 94], [159, 94], [159, 120]], l: [250, 88, 'Folded'] },
        { f: 'cyt', to: 'tm', p: [[480, 68], [480, 120]], l: [528, 96, 'Translocon'] },
        { f: 'cyt', to: 'ves', p: [[570, 68], [570, 94], [801, 94], [801, 120]], l: [705, 88, 'Secretory/Endo'] },
        { f: 'gat', to: 'pex', p: [[134, 182], [134, 260]], l: [184, 224, 'NPC / PEX13'] },
        { f: 'tm', to: 'mito', p: [[415, 182], [415, 222], [364, 222], [364, 260]], l: [358, 214, 'Post-transl.'] },
        { f: 'tm', to: 'ves', p: [[615, 151], [666, 151]], l: [640, 142, 'via ER'] },
        { f: 'ves', to: 'cop2', p: [[730, 182], [730, 222], [594, 222], [594, 260]], l: [628, 214, 'ER ↔ Golgi'] },
        { f: 'ves', to: 'cme', p: [[831, 182], [831, 260]], l: [884, 224, 'PM ↔ Endo'] }
      ]
    },
    txt: {
      cyt: { h: 'Cytosolic synthesis', b: ['All nuclear-encoded proteins start on free cytosolic ribosomes; signal peptides dictate destination'], th: 'โปรตีนทุกตัวเริ่มแปลรหัสใน cytosol แล้วแยกทางตาม signal sequence' },
      gat: { h: '① Gated transport', b: ['Moves folded proteins through gated pores/phases: Nucleus (NPC) AND Peroxisome (PEX13 YG phase, slide p.21–22)'], th: 'สไลด์จัดทั้ง Nucleus และ Peroxisome อยู่ใน Gated transport!' },
      tm: { h: '② Transmembrane transport', b: ['Threads unfolded polypeptides across membranes via translocons: TOM/TIM (mito) &amp; SRP/Sec61 (ER)'], th: 'ส่งสายโปรตีนที่คลายตัวผ่าน translocon (TOM/TIM ของ mito และ SRP/Sec61 ของ ER)' },
      ves: { h: '③ Vesicular transport', b: ['Buds and fuses coated vesicles between ER, Golgi, endosomes, lysosomes, and plasma membrane'], th: 'ขนส่งด้วยถุง vesicle (COPII, COPI, Clathrin) ระหว่าง ER–Golgi–PM' },
      pex: { h: 'Peroxisome (PEX) &amp; Nucleus', b: ['PEX defect → peroxisome fails to import enzymes → VLCFAs accumulate (AC82 P1 = Gated transport)'], th: 'PEX พัง → VLCFA คั่ง = ความผิดปกติของ Gated transport (AC82 P1)' },
      mito: { h: 'Mitochondrial import (TOM)', b: ['Positively charged Arg/Lys-rich amphipathic helix binds outer-membrane TOM complex (AC82 P3)'], th: 'TOM บน outer membrane จับสัญญาณที่มี Arg, Lys บวกสูง (AC82 P3)' },
      cop2: { h: 'COPII, COPI &amp; M6P', b: ['COPII carries procollagen ER → Golgi (AC81 P4); COPI returns KDEL Golgi → ER; cis-Golgi adds M6P tag (AC82 O5)'], th: '\n- COPII ขน procollagen ออกจาก ER\n- cis-Golgi ติด M6P ส่งไป lysosome' },
      cme: { h: 'Clathrin CME &amp; Retrograde', b: ['PCSK9 inhibitor spares LDLR → increases Clathrin-mediated endocytosis of LDL (AC81 P5)', 'PM → endosome → Golgi = Retrograde transport (AC81 P6)'], th: '\n- LDL/PCSK9 ใช้ Clathrin-mediated endocytosis\n- PM→Golgi คือ Retrograde' }
    },
    R: {
      pex: { b: 'PEX / VLCFA (AC82 P1)', src: 'AC82 draft · Sorting slides p.21–22, 29', dx: ['Peroxisome PEX defect', 'Folded cargo pore', 'Gated transport'], s: [
        ['cyt', 'gat', 'Peroxisomal matrix enzymes remain folded in the cytosol before import.'],
        ['gat', 'pex', 'Peroxisomal PEX13 forms a nuclear-pore-like YG phase classified under <b>Gated transport</b>.'],
        ['pex', '', 'PEX defect impairs <b>Gated transport</b> → VLCFA oxidation fails and VLCFAs accumulate (AC82 P1).']
      ] },
      tom: { b: 'Mito Arg/Lys (AC82 P3)', src: 'AC82 draft · Sorting p.25', dx: ['Positively charged MTS', 'Transmembrane', 'TOM outer-membrane complex'], s: [
        ['cyt', 'tm', 'Mitochondrial precursors stay unfolded (chaperones) for post-translational transmembrane import.'],
        ['tm', 'mito', 'The Arg/Lys-rich N-terminal targeting sequence binds the outer-membrane translocon.'],
        ['mito', '', '<b>TOM complex</b> imports cargo across the outer mitochondrial membrane before TIM23 (AC82 P3).']
      ] },
      cop2: { b: 'ER Procollagen (AC81 P4)', src: 'AC81 Ch XIII Q1 · Sorting p.38', dx: ['ER → cis-Golgi export', 'Vesicular coat', 'COPII defect'], s: [
        ['cyt', 'tm', 'Procollagen enters the ER lumen co-translationally via SRP and Sec61.'],
        ['tm', 'ves', 'To exit the ER for the Golgi, cargo must be packaged into anterograde coated vesicles.'],
        ['ves', 'cop2', '<b>COPII</b> forms ER-to-Golgi transport vesicles; COPII failure traps procollagen in the ER (AC81 P4).'],
        ['cop2', '', 'Defective vesicle coat = <b>COPII</b> (COPI goes backward Golgi→ER).']
      ] },
      pcsk9: { b: 'PCSK9 / LDL (AC81 P5)', src: 'AC81 Ch XIII Q2 · Sorting p.40–41', dx: ['PCSK9 blocked → LDLR spared', 'Surface uptake', 'Clathrin-mediated endocytosis'], s: [
        ['cyt', 'ves', 'Inhibiting PCSK9 keeps LDL receptors recycling to the plasma membrane instead of lysosomes.'],
        ['ves', 'cme', 'More LDL binds LDLR at coated pits and internalizes via clathrin coats.'],
        ['cme', '', 'Affected pathway = <b>Clathrin-mediated endocytosis (CME)</b> (AC81 P5).']
      ] },
      retro: { b: 'PM → Golgi (AC81 P6)', src: 'AC81 Ch XIII Q3 · Sorting p.42', dx: ['PM → Endosome → Golgi', 'Backward trafficking', 'Retrograde transport'], s: [
        ['cyt', 'ves', 'Vesicular trafficking moves both outward (anterograde) and inward (retrograde).'],
        ['ves', 'cme', 'Cargo traveling from plasma membrane → endosomes → Golgi moves opposite to secretion.'],
        ['cme', '', 'Defective pathway = <b>Retrograde transport</b> (AC81 P6).']
      ] }
    }
  });

  /* ================= 5. MOLTECH: Molecular Technology Picker (T-C3) ================= */
  addRouteMap('moltech', {
    title: 'Molecular Technology Method Selector',
    src: 'Molecular Technology I & II · AC81 T1, T2, T6, T7, T9–T12 · AC82 T3, T5, T8',
    hint: 'Click any box or pick a clinical/lab goal to select the exact assay from MT I &amp; II.',
    idle: 'Match the analyte first: DNA/gene, mRNA expression, or Protein — then pick the method matching throughput, resolution, or cost.',
    dxLabel: 'Best technique',
    def: { name: 'moltech', W: 960, H: 420, label: 'Molecular technology method selector flowchart',
      N: [
        { id: 'm0', k: 'q', x: 310, y: 12, w: 340, h: 56, t: ['① What molecule are you analyzing?'], s: ['DNA, mRNA expression, Protein'] },
        { id: 'dna', k: 'q', x: 30, y: 120, w: 280, h: 60, t: ['② DNA: mutation, sequence or edit?'], s: ['RFLP, Sanger, NGS, CRISPR'] },
        { id: 'rna', k: 'q', x: 340, y: 120, w: 280, h: 60, t: ['② mRNA: how many genes?'], s: ['few targets vs genome-wide'] },
        { id: 'pro', k: 'q', x: 650, y: 120, w: 280, h: 60, t: ['② Protein: separate or screen?'], s: ['charge/size vs 1,000s of samples'] },
        { id: 'rflp', k: 'leaf', x: 14, y: 254, w: 162, h: 90, t: ['PCR-RFLP /', 'CRISPR-Cas9'], s: ['allele cut pattern', 'Cas9 cuts DNA'] },
        { id: 'seq', k: 'leaf', x: 192, y: 254, w: 166, h: 90, t: ['Sanger /', 'PacBio NGS'], s: ['ddNTP no 3\'-OH', 'long + accurate'] },
        { id: 'qpcr', k: 'leaf', x: 374, y: 254, w: 196, h: 90, t: ['RT-qPCR /', 'Microarray'], s: ['3 genes = RT-qPCR', 'Cy5 red = ↑ tumor'] },
        { id: 'iec', k: 'leaf', x: 586, y: 254, w: 176, h: 90, t: ['Ion Exchange', '(Cation-EC)'], s: ['HbA1c vs HbA', '− beads bind + pro'] },
        { id: 'elisa', k: 'leaf', x: 778, y: 254, w: 168, h: 90, t: ['ELISA'], s: ['96-well plate', '1,000s HIV rapid'] }
      ],
      E: [
        { f: 'm0', to: 'dna', p: [[390, 68], [390, 94], [170, 94], [170, 120]], l: [265, 88, 'DNA'] },
        { f: 'm0', to: 'rna', p: [[480, 68], [480, 120]], l: [516, 96, 'mRNA'] },
        { f: 'm0', to: 'pro', p: [[570, 68], [570, 94], [790, 94], [790, 120]], l: [695, 88, 'Protein'] },
        { f: 'dna', to: 'rflp', p: [[110, 180], [110, 218], [95, 218], [95, 254]], l: [66, 214, 'Allele/Edit'] },
        { f: 'dna', to: 'seq', p: [[230, 180], [230, 218], [275, 218], [275, 254]], l: [288, 214, 'Sequence'] },
        { f: 'rna', to: 'qpcr', p: [[480, 180], [480, 254]], l: [534, 218, 'Quantify/Chip'] },
        { f: 'pro', to: 'iec', p: [[730, 180], [730, 218], [674, 218], [674, 254]], l: [664, 212, 'Charge'] },
        { f: 'pro', to: 'elisa', p: [[850, 180], [850, 218], [862, 218], [862, 254]], l: [894, 212, 'Screen'] }
      ]
    },
    txt: {
      m0: { h: '① Pick the target molecule', b: ['DNA (mutation, sequence, edit)', 'mRNA (expression level)', 'Protein (purify or immunoassay)'], th: 'ดูเป้าหมายก่อน: DNA, mRNA หรือ Protein' },
      dna: { h: '② DNA analysis &amp; editing', b: ['Known mutation cutting site → PCR-RFLP', 'Sequence → Sanger / PacBio', 'Edit → CRISPR/Cas9'], th: '\n- ตรวจ allele = PCR-RFLP\n- อ่านลำดับ = Sanger/PacBio\n- ตัดต่อ = CRISPR/Cas9' },
      rna: { h: '② mRNA expression profiling', b: ['Few genes (e.g., 3 genes) → Real-time RT-PCR', 'Thousands of genes → Microarray', 'Blot → Northern'], th: '\n- ไม่กี่ยีน = RT-qPCR\n- นับพันยีนพร้อมกัน = Microarray\n- Blot = Northern' },
      pro: { h: '② Protein separation &amp; detection', b: ['Charge difference (HbA1c) → Ion exchange', 'High-throughput screening → ELISA', 'MW → SDS-PAGE'], th: '\n- แยกตามประจุ (HbA1c) = Ion exchange\n- คัดกรองจำนวนมาก = ELISA' },
      rflp: { h: 'PCR-RFLP &amp; CRISPR/Cas9', b: ['PCR-RFLP detects gain/loss of restriction sites between normal &amp; mutant alleles (AC81/82 T2)', 'Cas9 is the DNA-cleaving scissor guided by gRNA (AC81/82 T11)'], th: '\n- PCR-RFLP แยก mutant/normal allele\n- Cas9 เป็นตัวตัด DNA' },
      seq: { h: 'Sanger &amp; PacBio NGS', b: ['Sanger ddNTP lacks 3\'-OH → chain termination (AC82 T5)', 'PacBio NGS = best combination of long reads + high accuracy (AC81 T6)'], th: '\n- Sanger ใช้ ddNTP ที่ไม่มี 3\'-OH\n- PacBio เด่นทั้งยาวและแม่นยำ' },
      qpcr: { h: 'RT-qPCR &amp; Microarray', b: ['3 target genes in liver → Real-time RT-PCR (AC81 T1)', 'Microarray Cy5 (red = tumor) vs Cy3 (green = normal): red spot = higher in tumor (AC82 T3)'], th: '\n- 3 ยีนใช้ RT-qPCR คุ้มสุด\n- Microarray สีแดง = แสดงออกสูงในมะเร็ง' },
      iec: { h: 'Ion Exchange Chromatography', b: ['Separates HbA1c from normal Hb by net charge (AC81 T7)', 'Negatively charged beads bind positively charged protein = Cation exchange (AC82 T8)'], th: '\n- HbA1c แยกด้วยประจุ (IEC)\n- เม็ดประจุลบจับโปรตีนบวก = Cation exchange' },
      elisa: { h: 'ELISA (High-Throughput)', b: ['96-well quantitative plate screens thousands of HIV samples within hours (AC81 T9)'], th: 'คัดกรอง HIV หลายพันตัวอย่างในไม่กี่ชั่วโมง = ELISA' }
    },
    R: {
      qpcr: { b: '3 Liver Genes (AC81 T1)', src: 'AC81 Ch XVI Q2', dx: ['mRNA expression', 'Only 3 genes', 'Real-time RT-PCR'], s: [
        ['m0', 'rna', 'Goal is gene expression pattern (mRNA abundance) in liver cells.'],
        ['rna', 'qpcr', 'Only 3 specific target genes — microarray is overkill; Western/ELISA measure protein.'],
        ['qpcr', '', 'Most efficient &amp; cost-effective choice = <b>Real-time RT-PCR (RT-qPCR)</b> (AC81 T1).']
      ] },
      rflp: { b: 'Mutant Allele (AC81/82 T2)', src: 'AC81 Ch XVI Q3 · AC82 draft', dx: ['DNA allele check', 'Restriction cut change', 'PCR-RFLP'], s: [
        ['m0', 'dna', 'Need to distinguish a known mutant allele from normal allele in genomic DNA.'],
        ['dna', 'rflp', 'Amplify the locus by PCR and digest with a restriction enzyme sensitive to the point mutation.'],
        ['rflp', '', '<b>PCR-RFLP</b> separates normal vs mutant fragment sizes on a gel (AC81/82 T2).']
      ] },
      pacbio: { b: 'Long+Accurate NGS (AC81 T6)', src: 'AC81 Ch XVI Q5', dx: ['DNA sequencing', 'Long reads + high accuracy', 'PacBio'], s: [
        ['m0', 'dna', 'Goal is next-generation DNA sequencing (NGS).'],
        ['dna', 'seq', 'Illumina is short-read; Nanopore has higher homopolymer errors; Sanger is not NGS.'],
        ['seq', '', '<b>PacBio</b> combines both long read length and ultra-high accuracy (AC81 T6).']
      ] },
      hba1c: { b: 'HbA1c Charge (AC81 T7)', src: 'AC81 Ch XVI Q1 · AC82 T8', dx: ['Protein separation', 'Charge shift (glycation)', 'Ion Exchange Chromatography'], s: [
        ['m0', 'pro', 'HbA1c and normal HbA are proteins of virtually identical molecular weight.'],
        ['pro', 'iec', 'Glycation alters net surface charge — size-exclusion cannot resolve them cleanly.'],
        ['iec', '', '<b>Ion exchange chromatography</b> separates HbA1c from HbA by charge (AC81 T7; − beads = Cation-EC, AC82 T8).']
      ] },
      hiv: { b: '1,000s HIV Screen (AC81 T9)', src: 'AC81 Ch XVI Q4', dx: ['Protein antigen/Ab', 'Thousands of samples fast', 'ELISA'], s: [
        ['m0', 'pro', 'Need rapid detection &amp; quantification of HIV antigen/antibody in patient sera.'],
        ['pro', 'elisa', 'Western blot is too slow/low-throughput for thousands of samples in a few hours.'],
        ['elisa', '', '<b>ELISA</b> (96-well microplate) delivers rapid quantitative high-throughput screening (AC81 T9).']
      ] }
    }
  });

  /* ================= widget ================= */
  function state(name) {
    return ST[name] || (ST[name] = { name: name, caseK: null, v: null, res: null, step: 0, sel: null, form: false });
  }
  function view(name, st) {
    var steps = st.res ? st.res.steps : [], shown = steps.slice(0, st.step);
    var vs = { name: name, on: {}, onE: {}, val: {}, cur: null, sel: st.sel, dim: !!st.res && steps.length > 0 };
    shown.forEach(function (s, i) {
      vs.on[s.n] = true; if (s.val) vs.val[s.n] = s.val;
      if (i < shown.length - 1 || st.step >= steps.length) { if (s.e) vs.onE[s.n + '>' + s.e] = true; (s.e2 || []).forEach(function (e) { vs.onE[s.n + '>' + e] = true; }); }
    });
    if (shown.length) vs.cur = shown[shown.length - 1].n;
    return vs;
  }
  function render(el) {
    var name = el.getAttribute('data-flow'), D = DEFS[name]; if (!D) return;
    var st = state(name), vs = view(name, st), steps = st.res ? st.res.steps : [];
    var h = '<div class="fx-head"><b>' + D.title + '</b><span>' + D.hint + '</span></div>';
    h += '<div class="fx-cases" role="group" aria-label="Load a case">' + D.cases.map(function (c) { return '<button type="button" class="fx-btn' + (st.caseK === c.k ? ' on' : '') + '" data-a="case" data-k="' + c.k + '">' + c.b + '</button>'; }).join('') +
      (D.fields && D.fields.length ? '<button type="button" class="fx-btn ghost' + (st.form ? ' on' : '') + '" data-a="form">Your numbers</button>' : '') + '</div>';
    if (st.form) {
      var cur = st.v || {};
      h += '<div class="fx-form">' + D.fields.map(function (f) { return '<label><span>' + f[1] + '</span><input type="number" step="any" inputmode="decimal" data-f="' + f[0] + '" value="' + (typeof cur[f[0]] === 'number' ? cur[f[0]] : '') + '"></label>'; }).join('') +
        '<button type="button" class="fx-btn go" data-a="run">Walk it</button></div>';
    }
    if (st.res) {
      var c = D.cases.filter(function (x) { return x.k === st.caseK; })[0];
      h += '<div class="fx-case"><span class="fx-src">' + (c ? c.src : 'Your numbers') + '</span>' + (D.fields || []).filter(function (f) { return typeof st.v[f[0]] === 'number'; }).map(function (f) { return '<span class="fx-chip">' + f[1].replace(/ \(.*\)/, '') + ' <b>' + st.v[f[0]] + '</b></span>'; }).join('') + '</div>';
    }
    h += '<div class="fx-scroll">' + svg(D.def, vs) + '</div>';
    if (st.res && steps.length) {
      h += '<div class="fx-ctl"><button type="button" class="fx-btn" data-a="back"' + (st.step <= 1 ? ' disabled' : '') + '>◀ Back</button><span class="fx-pos">Step ' + st.step + ' of ' + steps.length + '</span>' +
        '<button type="button" class="fx-btn go" data-a="next"' + (st.step >= steps.length ? ' disabled' : '') + '>Next step ▶</button><button type="button" class="fx-btn ghost" data-a="all"' + (st.step >= steps.length ? ' disabled' : '') + '>Whole path</button><button type="button" class="fx-btn ghost" data-a="clear">Clear</button></div>';
    }
    if (st.res && st.res.err) h += '<p class="fx-err">' + st.res.err + '</p>';
    h += '<div class="fx-panel">' + panel(name, st, vs) + '</div>';
    el.innerHTML = h;
  }
  function panel(name, st, vs) {
    var D = DEFS[name], steps = st.res ? st.res.steps : [], h = '';
    if (st.res && steps.length && st.step) {
      h += '<ol class="fx-trail">' + steps.slice(0, st.step).map(function (s, i) { return '<li' + (i === st.step - 1 ? ' class="now"' : '') + '>' + CVS.sub(s.why) + '</li>'; }).join('') + '</ol>';
      if (st.step >= steps.length && st.res.dx && st.res.dx.length) {
        h += '<p class="fx-dx"><span>' + (D.dxLabel || 'Result') + '</span>' + st.res.dx.join(' → ') + '</p>';
      }
    }
    var key = st.sel || vs.cur, t = key && D.txt[key];
    if (t) {
      h += '<div class="fx-explain"><h4>' + t.h + '</h4>' + ul(t.b) + (t.th ? '<div class="fx-th">' + CVS.sub(t.th) + '</div>' : '') + '</div>';
    } else if (!st.res) {
      h += '<p class="fx-idle">' + (D.idle || 'Click any box to read what it means, or load a case.') + '</p>';
    }
    return h;
  }
  function act(el, a, btn) {
    var name = el.getAttribute('data-flow'), D = DEFS[name], st = state(name);
    if (a === 'case') {
      var c = D.cases.filter(function (x) { return x.k === btn.getAttribute('data-k'); })[0];
      st.caseK = c.k; st.v = JSON.parse(JSON.stringify(c.v)); st.res = D.path(st.v); st.step = 1; st.sel = null;
    } else if (a === 'form') { st.form = !st.form; }
    else if (a === 'run') {
      var v = {}, ins = el.querySelectorAll('input[data-f]');
      for (var i = 0; i < ins.length; i++) { var x = parseFloat(ins[i].value); if (!isNaN(x)) v[ins[i].getAttribute('data-f')] = x; }
      st.caseK = null; st.v = v; st.res = D.path(v); st.step = st.res.steps.length ? 1 : 0; st.sel = null;
    }
    else if (a === 'next') { if (st.res) st.step = Math.min(st.res.steps.length, st.step + 1); st.sel = null; }
    else if (a === 'back') { st.step = Math.max(1, st.step - 1); st.sel = null; }
    else if (a === 'all') { if (st.res) st.step = st.res.steps.length; st.sel = null; }
    else if (a === 'clear') { st.caseK = null; st.v = null; st.res = null; st.step = 0; st.sel = null; }
    render(el);
    var again = el.querySelector('[data-a="' + a + '"]' + (a === 'case' ? '[data-k="' + st.caseK + '"]' : ''));
    if (again && !again.disabled) try { again.focus({ preventScroll: true }); } catch (e) { }
  }
  function pick(el, n) {
    var st = state(el.getAttribute('data-flow'));
    st.sel = st.sel === n ? null : n;
    render(el);
    var g = el.querySelector('.fx-node[data-n="' + n + '"]'); if (g) try { g.focus({ preventScroll: true }); } catch (e) { }
  }

  F.add = function (name, d) { DEFS[name] = d; };
  F.paths = { kinetics: kinPath, kineticsCases: KIN_CASES };
  F.routes = ROUTES;
  F.defs = DEFS;
  F.mount = function (root) {
    var els = (root || document).querySelectorAll('.flowx');
    for (var i = 0; i < els.length; i++) if (!els[i].getAttribute('data-on')) { els[i].setAttribute('data-on', '1'); render(els[i]); }
  };
  F.printHtml = function (name) {
    var D = DEFS[name], vs = { name: name + 'p', on: {}, onE: {}, val: {}, cur: null, sel: null, dim: false };
    return '<div class="fx fx-print"><div class="fx-scroll">' + svg(D.def, vs) + '</div></div>';
  };

  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('click', function (e) {
      var t = e.target && e.target.closest ? e.target : null; if (!t) return;
      var el = t.closest('.flowx'); if (!el) return;
      var b = t.closest('[data-a]'); if (b && !b.disabled) { act(el, b.getAttribute('data-a'), b); return; }
      var g = t.closest('.fx-node'); if (g) pick(el, g.getAttribute('data-n'));
    });
    document.addEventListener('keydown', function (e) {
      var t = e.target; if (!t || !t.closest) return;
      var el = t.closest('.flowx'); if (!el) return;
      if ((e.key === 'Enter' || e.key === ' ') && t.classList && t.classList.contains('fx-node')) { e.preventDefault(); pick(el, t.getAttribute('data-n')); }
      if (e.key === 'Enter' && t.tagName === 'INPUT') { e.preventDefault(); act(el, 'run', null); }
    });
    var go = function () { F.mount(document); };
    if (document.body) { go(); try { new MutationObserver(go).observe(document.body, { childList: true, subtree: true }); } catch (e) { } }
    else document.addEventListener('DOMContentLoaded', function () { go(); try { new MutationObserver(go).observe(document.body, { childList: true, subtree: true }); } catch (e) { } });
  }
})();
