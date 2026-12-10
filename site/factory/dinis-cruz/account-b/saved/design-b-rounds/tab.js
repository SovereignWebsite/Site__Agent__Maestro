// Richard: at each of five scroll positions on each page, which picker form shows (full button or tab), and does it open the panel.
const { chromium } = require('playwright'); const [base, ...paths] = process.argv.slice(2);
(async () => { const b = await chromium.launch(); const out = {};
 for (const path of paths) { out[path] = [];
  for (const f of [0, 0.25, 0.5, 0.75, 1]) { const p = await b.newPage({ viewport: { width: 390, height: 844 } }); await p.goto(new URL(path, base).href, { waitUntil: 'networkidle' });
   await p.evaluate(f => scrollTo(0, (document.documentElement.scrollHeight - innerHeight) * f), f); await p.waitForTimeout(600);
   const st = await p.evaluate(() => { const c = [...document.querySelectorAll('summary, button')].filter(e => /design|^\s*5\s*$/i.test(e.textContent + (e.getAttribute('aria-label') || '')) && getComputedStyle(e.closest('[class]') || e).position !== 'static' || /fab|picker|pill/i.test((e.closest('[class]')?.className || '').toString())).filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth && getComputedStyle(e).visibility !== 'hidden' && +getComputedStyle(e).opacity > 0.1; });
     return c.map(e => { const r = e.getBoundingClientRect(); e.setAttribute('data-tt', '1'); return { text: (e.textContent || e.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 26), box: `${Math.round(r.left)},${Math.round(r.top)} ${Math.round(r.width)}x${Math.round(r.height)}` }; }); });
   let opened = null; if (st.length) { const h = p.locator('[data-tt]').last(); try { await h.click({ timeout: 3000 }); await p.waitForTimeout(400); opened = await p.evaluate(() => [...document.querySelectorAll('a')].filter(a => /^\s*\d\.\s/.test(a.textContent) && a.getClientRects().length && a.getBoundingClientRect().top >= 0 && a.getBoundingClientRect().top < innerHeight).length); } catch (e) { opened = 'click failed: ' + e.message.slice(0, 50); } }
   out[path].push({ at: f, shown: st, cardsVisibleAfterClick: opened }); await p.close(); } }
 console.log(JSON.stringify(out, null, 1)); await b.close(); })();
