const { chromium } = require('playwright');
const [url, pre, W, swap] = process.argv.slice(2);
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: +W, height: 844 }, deviceScaleFactor: 2 });
 if (swap) await p.route(url, async r => { const res = await r.fetch(); let t = await res.text(); t = t.replace(/data-theme="[a-z]+"/, 'data-theme="' + swap + '"'); await r.fulfill({ response: res, body: t }); });
 await p.goto(url, { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
 const emb = p.locator('.padel-embed').first(); await emb.scrollIntoViewIfNeeded();
 const info = await emb.evaluate(e => { const st = e.querySelector('.stage'); const cv = e.querySelector('canvas'); const sr = st.getBoundingClientRect(), cr = cv.getBoundingClientRect(); const kids = [...st.children].map(k => { const r = k.getBoundingClientRect(); return k.tagName + '.' + String(k.className).slice(0, 20) + ' ' + Math.round(r.top - sr.top) + '+' + Math.round(r.height) + ' bg=' + getComputedStyle(k).backgroundColor + ' txt=' + (k.textContent || '').trim().slice(0, 15); }); return { theme: e.dataset.theme, stageTop: 0, canvasTop: Math.round(cr.top - sr.top), canvasH: Math.round(cr.height), stageBg: getComputedStyle(st).backgroundColor, kids }; });
 console.log(pre, JSON.stringify(info));
 const step = emb.locator('button').filter({ hasText: /Step ▶/ });
 for (let k = 0; k < 60; k++) { if (!(await step.count())) break; await step.click(); await p.waitForTimeout(80); }
 await emb.screenshot({ path: pre + '.png' }); await b.close(); })();
