// Linking: hover and keyboard focus on each link part; list elements whose look changes. Usage: U=... node link.js
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1366, height: 900 } });
 await p.goto(process.env.U, { waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
 const snap = () => p.evaluate(() => { const m = {}; document.querySelectorAll('main *').forEach((e, i) => { if (!e.dataset.li) e.dataset.li = i; const c = getComputedStyle(e); m[e.dataset.li] = [e.className && String(e.className), c.backgroundColor, c.outlineStyle, c.boxShadow, c.borderColor, c.color, e.getAttribute('aria-current'), e.getAttribute('data-active')].join('|'); }); return m; });
 const label = id => p.evaluate(id => { const e = document.querySelector(`[data-li="${id}"]`); return e.tagName + '.' + String(e.className).slice(0, 25) + (e.dataset.part ? '[' + e.dataset.part + ']' : '') + (e.closest('[id]') ? ' in #' + e.closest('[id]').id : '') + ' :' + (e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 30); }, id);
 const parts = await p.evaluate(() => [...document.querySelectorAll('[data-part]')].map(e => { e.dataset.lp = e.tagName + ':' + e.dataset.part; return e.dataset.lp; }));
 const base = await snap(); const out = {};
 for (const how of ['hover', 'focus']) for (const id of [...new Set(parts)]) { const el = p.locator(`[data-lp="${id}"]`).first(); if (how === 'focus' && !(await el.evaluate(e => e.tabIndex >= 0))) continue;
  await p.mouse.move(1, 1); await p.evaluate(() => document.activeElement && document.activeElement.blur()); await p.waitForTimeout(100);
  if (how === 'hover') await el.hover(); else { await p.keyboard.press('Escape'); await el.evaluate(e => e.focus()); await p.keyboard.press('Shift+Tab'); await p.keyboard.press('Tab'); }
  await p.waitForTimeout(250); const s = await snap(); const changed = Object.keys(s).filter(k => s[k] !== base[k]);
  out[how + ' ' + id] = { focused: await p.evaluate(() => document.activeElement.tagName + ':' + (document.activeElement.dataset.part || '')), changed: await Promise.all(changed.slice(0, 8).map(label)), n: changed.length }; }
 console.log(JSON.stringify(out, null, 1)); await b.close(); })();
