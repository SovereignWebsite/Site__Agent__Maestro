// Studio frame check: step a play and screenshot the court. Usage: node frame.js <url> <prefix>
const { chromium } = require('playwright');
const [url, pre] = process.argv.slice(2);
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
 await p.goto(url, { waitUntil: 'networkidle' }); await p.waitForTimeout(1000);
 const cv = p.locator('canvas').first(); await cv.scrollIntoViewIfNeeded();
 const host = await cv.evaluateHandle(c => c.closest('figure, section, .studio, [class*=play]') || c.parentElement);
 const step = p.locator('button').filter({ hasText: /Step ▶|Step$/ }).last();
 const info = await p.evaluate(() => [...document.querySelectorAll('button')].map(b => b.textContent.trim()).filter(t => /step|play|trail|view/i.test(t)).slice(0, 12));
 console.log(info);
 const trails = p.locator('label, button').filter({ hasText: /trails/i }).first(); if (await trails.count()) { const cb = await trails.evaluate(e => { const i = e.querySelector('input') || document.getElementById(e.htmlFor); return i ? i.checked : e.getAttribute('aria-pressed'); }); console.log('trails', cb); }
 for (let i = 0; i < 4; i++) { await host.asElement().screenshot({ path: `${pre}-f${i}.png` }); for (let k = 0; k < 3; k++) { if (await step.count()) await step.click(); await p.waitForTimeout(250); } }
 await b.close(); })();
