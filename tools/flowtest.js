/* node tools/flowtest.js: verify every preset and route in all 5 Cell Biology interactive flowcharts. */
global.window = global;
require('../src/flows.js');
const P = FLOWS.paths, strip = h => String(h).replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
let bad = 0;

function checkChart(name, cases, fn) {
  const html = FLOWS.printHtml(name);
  const boxes = new Set((html.match(/data-n="([^"]+)"/g) || []).map(x => x.slice(8, -1)));
  cases.forEach(c => {
    const r = fn(c.v);
    if (!r.steps || !r.steps.length) { bad++; console.log('EMPTY', name, c.b); return; }
    r.steps.forEach(s => { if (!boxes.has(s.n)) { bad++; console.log('MISSING BOX', name, c.b, s.n); } });
    console.log(name.toUpperCase().padEnd(10), c.b.padEnd(26), r.steps.map(s => s.n + (s.val ? '[' + strip(s.val) + ']' : '')).join(' > '), '=>', (r.dx || []).join(' · '));
  });
}

checkChart('kinetics', P.kineticsCases, P.kinetics);

Object.keys(FLOWS.routes).forEach(name => {
  const html = FLOWS.printHtml(name);
  const boxes = new Set((html.match(/data-n="([^"]+)"/g) || []).map(x => x.slice(8, -1)));
  Object.entries(FLOWS.routes[name]).forEach(([k, r]) => {
    r.s.forEach(([n, e]) => {
      if (!boxes.has(n)) { bad++; console.log('MISSING BOX', name, k, n); }
      if (e && !boxes.has(e)) { bad++; console.log('MISSING TARGET', name, k, e); }
    });
    console.log(name.toUpperCase().padEnd(10), (name + '/' + k).padEnd(26), r.s.map(x => x[0]).join(' > '), '=>', r.dx.join(' → '));
  });
});

if (bad) { console.log(bad + ' problems'); process.exit(1); }
console.log('All 5 interactive Cell Biology flowcharts verified with 0 errors.');
