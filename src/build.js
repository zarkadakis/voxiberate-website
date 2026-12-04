// Builds the static site at the repo root from the sources in src/.
// - Inlines React 18.3.1 (production) so pages need no CDN.
// - Precompiles the .jsx components with Babel and inlines them.
// - Rewrites root-relative links (/privacy.html, /favicon.svg, /) to relative ones,
//   so the pages also work when opened straight from disk (file://).
// Usage: npm install && npm run rebuild
const fs = require('fs'), path = require('path');
const SRC = __dirname, OUT = path.join(__dirname, '..');
const Babel = require('@babel/standalone');
const rel = h => h
  .replace(/href="\/favicon\.svg"/g, 'href="favicon.svg"')
  .replace(/href="\/(privacy|terms|contact-us)\.html"/g, 'href="$1.html"')
  .replace(/href="\/"/g, 'href="index.html"');
const esc = s => s.replace(/<\/script/gi, '<\\/script');
const read = f => fs.readFileSync(path.join(SRC, f), 'utf8');

let idx = read('index.html');
const files = ['logo', 'swarm', 'mocks', 'sections-top', 'live-consensus', 'sections-mid', 'sections-bot'];
let jsx = files.map(f => `// ---- ${f}.jsx ----\n` + read(f + '.jsx')).join('\n');
jsx += '\n// ---- app ----\n' + idx.match(/<script type="text\/babel">([\s\S]*?)<\/script>/)[1];
// localStorage can throw on file:// in some browsers
jsx = jsx
  .replace("React.useState(() => localStorage.getItem('vxb_aud') || 'researcher')",
           "React.useState(() => { try { return localStorage.getItem('vxb_aud') || 'researcher'; } catch (e) { return 'researcher'; } })")
  .replace("localStorage.setItem('vxb_aud', aud);", "try { localStorage.setItem('vxb_aud', aud); } catch (e) {}");
jsx = rel(jsx);
const js = Babel.transform(jsx, { presets: ['react'], sourceType: 'script' }).code;
const react = fs.readFileSync(path.join(path.dirname(require.resolve('react/package.json')), 'umd/react.production.min.js'), 'utf8');
const rdom = fs.readFileSync(path.join(path.dirname(require.resolve('react-dom/package.json')), 'umd/react-dom.production.min.js'), 'utf8');
const start = idx.indexOf('  <script src="https://unpkg.com/react@');
const end = idx.lastIndexOf('</script>') + '</script>'.length;
idx = idx.slice(0, start) +
  `  <!-- React 18.3.1 (production build), inlined so the page needs no CDN -->\n  <script>${esc(react)}</script>\n  <script>${esc(rdom)}</script>\n\n  <!-- Site components, precompiled from src/*.jsx -->\n  <script>\n${esc(js)}\n  </script>` +
  idx.slice(end);
fs.writeFileSync(path.join(OUT, 'index.html'), rel(idx));
for (const p of ['privacy', 'terms', 'contact-us']) fs.writeFileSync(path.join(OUT, p + '.html'), rel(read(p + '.html')));
for (const f of ['styles.css', 'favicon.svg']) fs.copyFileSync(path.join(SRC, f), path.join(OUT, f));
console.log('Built index.html, privacy.html, terms.html, contact-us.html');
