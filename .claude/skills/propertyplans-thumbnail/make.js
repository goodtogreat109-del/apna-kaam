#!/usr/bin/env node
// Usage: node make.js spec.json out.jpg     (spec fields: see SKILL.md)
// Writes out.jpg (1280x720) and out-phone.png (small preview for the readability check).
const fs = require('fs'), path = require('path'), { execSync } = require('child_process');
const { chromium } = require('playwright');
const [specFile, out] = process.argv.slice(2);
if (!specFile || !out) { console.error('Usage: node make.js spec.json out.jpg'); process.exit(1); }
if (!execSync('fc-list').toString().includes('Jameel Noori Nastaleeq')) {
  console.error('Jameel Noori Nastaleeq is not installed. Run install-font.sh first.'); process.exit(1);
}
const s = JSON.parse(fs.readFileSync(specFile, 'utf8')), dir = path.dirname(path.resolve(specFile));
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
let art = '';
if (s.photo) {
  const f = path.resolve(dir, s.photo), mime = /\.png$/i.test(f) ? 'png' : /\.webp$/i.test(f) ? 'webp' : 'jpeg';
  art = `<img src="data:image/${mime};base64,${fs.readFileSync(f).toString('base64')}">`;
} else if (s.svg) art = fs.readFileSync(path.resolve(dir, s.svg), 'utf8');
const side = s.textSide === 'left' ? 'left' : 'right';
const html = `<!doctype html><meta charset="utf-8"><style>
*{margin:0;box-sizing:border-box}
body{width:1280px;height:720px;overflow:hidden;position:relative;background:${s.background || '#0b3d2e'};font-family:"Jameel Noori Nastaleeq"}
#art,#art>*{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
#shade{position:absolute;inset:0;background:linear-gradient(to ${side},transparent 30%,${s.shade || 'rgba(0,0,0,.6)'} 80%)}
#text{position:absolute;${side}:50px;top:0;width:${s.textWidth || 660}px;height:610px;display:flex;flex-direction:column;justify-content:center;direction:rtl;text-align:center}
.l{line-height:1.12;white-space:nowrap;paint-order:stroke fill;-webkit-text-stroke:14px #000;filter:drop-shadow(0 6px 8px rgba(0,0,0,.6))}
.l span{display:inline-block}
#badge{position:absolute;${side}:50px;top:34px;padding:2px 30px 12px;border-radius:12px;background:${s.badgeColor || '#d90429'};color:#fff;font-size:46px;line-height:1.7;direction:rtl}
</style><div id="art">${art}</div><div id="shade"></div>
<div id="text">${s.lines.map(l => `<div class="l" style="color:${l.color || '#fff'}"><span>${esc(l.text)}</span></div>`).join('')}</div>
${s.badge ? `<div id="badge">${esc(s.badge)}</div>` : ''}`;
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  await p.setContent(html); await p.evaluate(() => document.fonts.ready);
  // Fit each line to the text column; two or more lines share the height.
  const sizes = await p.evaluate(n => [...document.querySelectorAll('.l')].map(l => {
    let z = Math.min(400, 590 / n / 1.12); l.style.fontSize = z + 'px';
    while (l.firstChild.offsetWidth > l.clientWidth - 20 && z > 20) l.style.fontSize = --z + 'px';
    return Math.round(z);
  }), s.lines.length);
  let q = 92, buf; do { buf = await p.screenshot({ type: 'jpeg', quality: q }); q -= 6; } while (buf.length > 2e6 && q > 40);
  fs.writeFileSync(out, buf);
  await p.setViewportSize({ width: 168, height: 94 });
  await p.setContent(`<body style="margin:0"><img width=168 height=94 src="data:image/jpeg;base64,${buf.toString('base64')}">`);
  await p.screenshot({ path: out.replace(/\.\w+$/, '') + '-phone.png' });
  await b.close();
  console.log(`${out} ${(buf.length / 1024).toFixed(0)} KB, font sizes ${sizes.join(', ')}`);
  if (Math.min(...sizes) < 150) console.warn('WARNING: text is small for a phone. Use fewer words.');
})().catch(e => { console.error(e); process.exit(1); });
