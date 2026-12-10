// Overlap of fixed and sticky bars with controls (five scroll positions), and focus obscured while tabbing. Usage: WIDTH=390 node ov2.js <base> <path>...
const { chromium } = require('playwright');
const [base, ...paths] = process.argv.slice(2); const W = +(process.env.WIDTH || 390), H = W > 600 ? 900 : 844;
(async () => { const b = await chromium.launch(); const out = {};
 for (const path of paths) { const p = await b.newPage({ viewport: { width: W, height: H } });
  try { await p.goto(new URL(path, base).href, { waitUntil: 'networkidle', timeout: 40000 }); } catch (e) { out[path] = 'load error'; await p.close(); continue; }
  const r = out[path] = {};
  r.overlay = await p.evaluate(() => { const bars = () => [...document.querySelectorAll('body *')].filter(e => { const cs = getComputedStyle(e); return (cs.position === 'fixed' || (cs.position === 'sticky' && e.getBoundingClientRect().top <= 1)) && e.getClientRects().length && e.getBoundingClientRect().height > 0 && e.getBoundingClientRect().height < 300 && e.getBoundingClientRect().width > 20; });
   const hits = [], states = []; const ys = [0, 0.25, 0.5, 0.75, 1].map(f => Math.round((document.documentElement.scrollHeight - innerHeight) * f));
   for (const y of ys) { scrollTo(0, y); const bs = bars(); states.push(bs.map(f => { const a = f.getBoundingClientRect(); return (f.innerText || f.getAttribute('aria-label') || f.tagName).trim().replace(/\s+/g, ' ').slice(0, 18) + `[${Math.round(a.left)},${Math.round(a.top)} ${Math.round(a.width)}x${Math.round(a.height)}]`; }).join(' + '));
    for (const f of bs) { const a = f.getBoundingClientRect(); for (const e of document.querySelectorAll('a, button, summary, input, select, video, canvas, [role=button]')) { if (f.contains(e) || e.contains(f) || !e.getClientRects().length || e.closest('details:not([open]) > :not(summary)') || getComputedStyle(e).visibility === 'hidden') continue; if (bs.some(g => g.contains(e))) continue; const q = e.getBoundingClientRect(); if (q.width < 2) continue; const ix = Math.min(a.right, q.right) - Math.max(a.left, q.left), iy = Math.min(a.bottom, q.bottom) - Math.max(a.top, q.top); if (ix > 4 && iy > 4) { const k = (f.innerText || f.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 14) + ' over ' + e.tagName + ':' + (e.textContent || e.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 28); if (!hits.find(h => h.k === k)) hits.push({ k, y }); } } } }
   scrollTo(0, 0); return { hits: hits.slice(0, 10), states }; });
  // focus obscured: Tab through, check the focused element's centre is not under another element
  const obs = []; let n = 0;
  for (let i = 0; i < 120; i++) { await p.keyboard.press('Tab'); const f = await p.evaluate(() => { const e = document.activeElement; if (!e || e === document.body) return null; const q = e.getBoundingClientRect(); if (!q.width) return { off: true }; const pts = [[q.left + q.width / 2, q.top + q.height / 2], [q.left + 3, q.top + 3], [q.right - 3, q.bottom - 3]].filter(([x, y]) => x >= 0 && y >= 0 && x < innerWidth && y < innerHeight);
     let covered = 0, by = ''; for (const [x, y] of pts) { const t = document.elementFromPoint(x, y); if (t && t !== e && !e.contains(t) && !t.contains(e)) { covered++; by = (t.closest('[class]')?.className || t.tagName).toString().slice(0, 20); } }
     return { t: (e.textContent || e.getAttribute('aria-label') || e.tagName).trim().replace(/\s+/g, ' ').slice(0, 24), covered, total: pts.length, by }; });
   if (!f) break; n++; if (f.total && f.covered === f.total) obs.push(f.t + ' (by ' + f.by + ')'); }
  r.tabStops = n; r.focusFullyHidden = [...new Set(obs)].slice(0, 8);
  r.brand = await p.evaluate(() => [...document.querySelectorAll('header a, .hd a, nav a')].filter(a => a.getClientRects().length).slice(0, 6).map(a => (a.textContent.trim().replace(/\s+/g, ' ').slice(0, 22) || a.getAttribute('aria-label')) + ' -> ' + a.getAttribute('href')));
  r.slashLinks = await p.evaluate(() => [...document.querySelectorAll('a[href="/"]')].map(a => ({ text: (a.textContent.trim().replace(/\s+/g, ' ') || a.getAttribute('aria-label') || '').slice(0, 30), where: (a.closest('[class]')?.className || '').toString().slice(0, 30), visible: !!a.getClientRects().length && getComputedStyle(a).visibility !== 'hidden' && !a.closest('details:not([open]) > :not(summary)') })));
  await p.close(); }
 console.log(JSON.stringify(out, null, 1)); await b.close(); })();
