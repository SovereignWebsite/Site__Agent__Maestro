const { chromium } = require('playwright');
const B = 'https://oscar.padel.sport.sovereignweb.site';
(async () => { const b = await chromium.launch(); const out = {};
 for (const n of [2, 3, 4, 5]) { const p = await b.newPage({ viewport: { width: 390, height: 844 } }); await p.goto(`${B}/d/${n}/`, { waitUntil: 'networkidle' });
  const links = await p.evaluate(() => [...new Set([...document.querySelectorAll('a')].map(a => a.href).filter(u => u.startsWith(location.origin) && !u.includes('#')))]);
  out['d' + n] = {};
  for (const u of links) { const path = new URL(u).pathname; if (/\.(json|xml)$/.test(path)) continue; await p.goto(u, { waitUntil: 'domcontentloaded' }); out['d' + n][path] = await p.evaluate(() => document.body.className.slice(0, 12) || '(none)'); }
  await p.close(); }
 console.log(JSON.stringify(out)); await b.close(); })();
