// Transfer size of each page without images and media: HTML, CSS, JS, fonts and other, encoded bytes over the wire (body plus headers).
const { chromium } = require('playwright'); const [base, ...paths] = process.argv.slice(2);
(async () => { const b = await chromium.launch(); const out = {};
 for (const path of paths) { const ctx = await b.newContext({ viewport: { width: 390, height: 844 } }); const p = await ctx.newPage(); const reqs = [];
  p.on('requestfinished', async r => { try { const s = await r.sizes(); reqs.push({ type: r.resourceType(), url: r.url(), body: s.responseBodySize, head: s.responseHeadersSize }); } catch (e) {} });
  await p.goto(new URL(path, base).href, { waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
  const by = {}; for (const r of reqs) { by[r.type] = (by[r.type] || 0) + r.body + r.head; }
  const noImg = Object.entries(by).filter(([t]) => !['image', 'media'].includes(t)).reduce((a, [, v]) => a + v, 0);
  out[path] = { kbNoImages: Math.round(noImg / 102.4) / 10, byType: Object.fromEntries(Object.entries(by).map(([k, v]) => [k, Math.round(v / 102.4) / 10])), biggest: reqs.filter(r => !['image', 'media'].includes(r.type)).sort((a, b) => (b.body + b.head) - (a.body + a.head)).slice(0, 5).map(r => r.type + ' ' + r.url.replace(/^https?:\/\/[^/]+/, '').split('?')[0] + ' ' + Math.round((r.body + r.head) / 102.4) / 10 + ' KB') };
  await ctx.close(); }
 console.log(JSON.stringify(out, null, 1)); await b.close(); })();
