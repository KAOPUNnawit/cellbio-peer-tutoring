/* node tools/figlist.js: print every course figure as JSON lines [name, source key, page],
   by loading the deck data with CVS.fig recording its calls. Read by tools/slides.py. */
const fs = require('fs');
global.window = global;
const seen = {};
JSON.parse(fs.readFileSync('data/sections.json', 'utf8')).forEach(f => {
  eval(fs.readFileSync('data/' + f + '.js', 'utf8'));
  if (f === 'lib') {
    const orig = CVS.fig;
    CVS.fig = function (name, cap, pdf, page, cls) {
      const k = name + '|' + pdf + '|' + page;
      if (!seen[k]) { seen[k] = 1; console.log(JSON.stringify([name, pdf, page])); }
      return orig.apply(this, arguments);
    };
  }
});
