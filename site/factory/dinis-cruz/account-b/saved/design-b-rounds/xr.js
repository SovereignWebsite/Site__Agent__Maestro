// Cross-review capture and checks for one site. Usage: node xr.js <key>
const { chromium } = require('playwright'); const fs = require('fs');
const axeSrc = fs.readFileSync(process.env.SP + '/kate/tools/node_modules/axe-core/axe.min.js', 'utf8');
const S = {
 richard2: ['https://richard.padel.sport.sovereignweb.site', ['/', '/designs/passport/', '/designs/scouting/', '/designs/draw/', '/designs/ticket/', '/plays/']],
 dima3: ['http://dima.padel.sport.sovereignweb.site', ['/designs/1/', '/designs/2/', '/designs/3/', '/designs/4/', '/designs/5/', '/', '/designs/2/plays/']],
 hub2: ['https://padel.sport.sovereignweb.site', ['/designs/1/', '/designs/2/', '/designs/3/', '/designs/4/', '/designs/5/', '/coaches/', '/admin/research/']],
 dima4: ['http://dima.padel.sport.sovereignweb.site', ['/designs/1/', '/designs/2/', '/designs/3/', '/designs/4/', '/designs/5/', '/', '/designs/1/plays/']],
 oscar3: ['https://oscar.padel.sport.sovereignweb.site', ['/', '/d/2/', '/d/3/', '/d/4/', '/d/5/', '/gallery/']],
 oscar: ['https://oscar.padel.sport.sovereignweb.site', ['/', '/d/2/', '/d/3/', '/d/4/', '/d/5/']],
 richard: ['https://richard.padel.sport.sovereignweb.site', ['/designs/board/', '/designs/passport/', '/designs/scouting/', '/designs/draw/', '/designs/ticket/']],
 dima: ['http://dima.padel.sport.sovereignweb.site', ['/designs/1/', '/designs/2/', '/designs/3/', '/designs/4/', '/designs/5/']],
 tpl: ['https://padel-coach.sport.template.sovereignweb.site', ['/designs/1/', '/designs/2/', '/designs/3/', '/designs/4/', '/designs/5/']],
};
const key = process.argv[2]; const [B, paths] = S[key]; fs.mkdirSync(key, { recursive: true });
const PICK = /choose a design|^\s*designs\s*$|all five|side by side/i;
(async () => { const b = await chromium.launch(); const out = {};
 for (let i = 0; i < paths.length; i++) { const n = 'd' + (i + 1), path = paths[i], r = out[n] = { path };
  for (const [v, w, h, s] of [['phone-light', 390, 844, 'light'], ['phone-dark', 390, 844, 'dark'], ['desktop-light', 1366, 900, 'light'], ['desktop-dark', 1366, 900, 'dark']]) {
   const ctx = await b.newContext({ viewport: { width: w, height: h }, colorScheme: s, bypassCSP: true }); const p = await ctx.newPage();
   try { await p.goto(B + path, { waitUntil: 'networkidle', timeout: 45000 }); } catch (e) { r[v] = 'load error'; await ctx.close(); continue; }
   await p.waitForTimeout(1500);
   const m = r[v] = await p.evaluate(() => { const small = {}; for (const e of document.querySelectorAll('body *')) { if (!e.getClientRects().length || e.closest('svg') || e.closest('details:not([open])') || ![...e.childNodes].some(x => x.nodeType === 3 && x.textContent.trim())) continue; const f = parseFloat(getComputedStyle(e).fontSize); if (f < 16) { const k = (e.closest('main') ? 'main' : e.closest('header,nav') ? 'header' : e.closest('footer') ? 'footer' : 'other') + '@' + Math.round(f * 10) / 10; small[k] = (small[k] || 0) + 1; } }
     return { height: document.documentElement.scrollHeight, overflow: document.documentElement.scrollWidth > innerWidth ? document.documentElement.scrollWidth : 0, small, imgs: document.images.length, canvas: document.querySelectorAll('canvas').length }; });
   if (v.startsWith('phone')) { // picker visible after scrolling: halfway and at the end
     const vis = () => p.evaluate(src => { const re = new RegExp(src, 'i'); return [...document.querySelectorAll('a, button, summary')].some(e => { const bb = e.getBoundingClientRect(); return re.test(e.textContent.trim()) && bb.height > 0 && bb.bottom > 0 && bb.top < innerHeight && !e.closest('details:not([open]) > :not(summary)'); }); }, PICK.source);
     m.pickerTop = await vis();
     await p.evaluate(() => scrollTo(0, (document.documentElement.scrollHeight - innerHeight) / 2)); await p.waitForTimeout(400); m.pickerHalf = await vis();
     await p.evaluate(() => scrollTo(0, document.documentElement.scrollHeight)); await p.waitForTimeout(400); m.pickerEnd = await vis();
     await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(300);
     if (v === 'phone-light') m.visShare = await p.evaluate(() => { const els = [...document.querySelectorAll('img, svg, canvas, video, picture, iframe')].filter(e => e.getClientRects().length && !e.closest('svg svg') && !e.closest('details:not([open])')); const W = 390, H = 844, g = 10, grid = new Uint8Array(39 * 85); for (const e of els) { const q = e.getBoundingClientRect(); if (q.width < 24 || q.height < 24) continue; for (let y = Math.max(0, q.top); y < Math.min(H, q.bottom); y += g) for (let x = Math.max(0, q.left); x < Math.min(W, q.right); x += g) grid[Math.floor(y / g) * 39 + Math.floor(x / g)] = 1; } return Math.round(100 * grid.reduce((a, c) => a + c, 0) / grid.length); });
   }
   if (v !== 'desktop-dark') await p.screenshot({ path: `${key}/${n}-${v}-first.png` });
   if (v.endsWith('light')) await p.screenshot({ path: `${key}/${n}-${v}-full.png`, fullPage: true });
   if (v === 'phone-light') fs.writeFileSync(`${key}/${n}.txt`, await p.evaluate(() => document.body.innerText.slice(0, 8000)));
   await p.addScriptTag({ content: axeSrc });
   m.axe = await p.evaluate(async () => (await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } })).violations.map(x => [x.id, x.impact, x.nodes.length, x.nodes[0].target.join(' ').slice(0, 60)]));
   await ctx.close();
  }
  // keyboard and Esc at 1366
  const ctx = await b.newContext({ viewport: { width: 1366, height: 900 } }); const p = await ctx.newPage();
  await p.goto(B + path, { waitUntil: 'networkidle', timeout: 45000 }).catch(() => {});
  const stops = []; for (let k = 0; k < 40; k++) { await p.keyboard.press('Tab'); stops.push(await p.evaluate(() => { const e = document.activeElement; if (!e || e === document.body) return null; const cs = getComputedStyle(e), bb = e.getBoundingClientRect(); return { t: (e.textContent || e.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 25), ring: cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0 || cs.boxShadow !== 'none', on: bb.width > 0 && bb.height > 0 }; })); }
  r.kb = { noRing: stops.filter(s => s && s.on && !s.ring).map(s => s.t).slice(0, 5), offScreen: stops.filter(s => s && !s.on).map(s => s.t).slice(0, 5), distinct: new Set(stops.map(s => s && s.t)).size };
  r.esc = [];
  const opens = await p.evaluate(() => [...document.querySelectorAll('summary, button[aria-expanded]')].filter(e => e.getClientRects().length).map((e, i) => { e.dataset.xo = i; return (e.textContent || e.getAttribute('aria-label') || '').trim().slice(0, 25); }));
  for (let k = 0; k < opens.length && k < 6; k++) { try { const h = p.locator(`[data-xo="${k}"]`); await h.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(200);
    const st = () => p.evaluate(k => { const e = document.querySelector(`[data-xo="${k}"]`); return e.tagName === 'SUMMARY' ? e.parentElement.open : e.getAttribute('aria-expanded') === 'true'; }, k);
    const o = await st(); await p.keyboard.press('Escape'); await p.waitForTimeout(200); const c = await st();
    const f = await p.evaluate(k => document.activeElement === document.querySelector(`[data-xo="${k}"]`), k);
    r.esc.push([opens[k], o, !c, f]); if (c) { await p.keyboard.press('Enter'); } } catch (e) { r.esc.push([opens[k], 'err']); } }
  await ctx.close();
 }
 fs.writeFileSync(`${key}.json`, JSON.stringify(out, null, 1)); await b.close(); })();
