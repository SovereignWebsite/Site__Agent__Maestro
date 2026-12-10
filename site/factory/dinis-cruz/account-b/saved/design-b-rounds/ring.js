// Every Tab stop: visible focus ring (outline, box-shadow, or a focus-visible ::after/::before ring). Usage: WIDTH=390 node ring.js <base> <path>...
const { chromium } = require('playwright'); const [base, ...paths] = process.argv.slice(2); const W = +(process.env.WIDTH || 390);
(async () => { const b = await chromium.launch(); const out = {};
 for (const path of paths) { const p = await b.newPage({ viewport: { width: W, height: W > 600 ? 900 : 844 } }); await p.goto(new URL(path, base).href, { waitUntil: 'networkidle' });
  const no = []; let n = 0; const seen = new Set();
  for (let i = 0; i < 200; i++) { await p.keyboard.press('Tab'); const f = await p.evaluate(() => { const e = document.activeElement; if (!e || e === document.body) return null; if (!e.dataset.rk) e.dataset.rk = String(window.__rk = (window.__rk || 0) + 1); const id = e.tagName === 'VIDEO' ? 'v' + Math.random() : e.dataset.rk; const cs = getComputedStyle(e); const pa = getComputedStyle(e, '::after'), pb = getComputedStyle(e, '::before');
     const ring = (cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0) || cs.boxShadow !== 'none' || [pa, pb].some(s => s.content !== 'none' && ((s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) || s.boxShadow !== 'none' || parseFloat(s.borderTopWidth) > 1));
     return { id, ring, fv: e.matches(':focus-visible'), t: (e.textContent || e.getAttribute('aria-label') || e.tagName).trim().replace(/\s+/g, ' ').slice(0, 26), tag: e.tagName }; });
   if (!f) break; if (f.tag === 'BODY' || (seen.has(f.id) && f.tag !== 'VIDEO')) break; seen.add(f.id); n++; if (!f.ring) no.push(f.tag + ':' + f.t + (f.fv ? '' : ' [not focus-visible]')); }
  out[path] = { stops: n, noRing: no }; await p.close(); }
 console.log(JSON.stringify(out)); await b.close(); })();
