// Quick screen: the five phone first screens and d5's desktop first screen, compared with the 466526e captures.
const { chromium } = require('playwright'); const { execSync } = require('child_process');
const B = 'https://oscar.padel.sport.sovereignweb.site'; const P = ['/', '/d/2/', '/d/3/', '/d/4/', '/d/5/'];
(async () => { const b = await chromium.launch();
 for (let i = 0; i < 5; i++) { const c = await b.newContext({ viewport: { width: 390, height: 844 } }); const p = await c.newPage(); await p.goto(B + P[i], { waitUntil: 'networkidle' }); await p.waitForTimeout(1500); await p.screenshot({ path: `d${i + 1}-phone.png` }); await c.close(); }
 const c = await b.newContext({ viewport: { width: 1366, height: 900 } }); const p = await c.newPage(); await p.goto(B + '/d/5/', { waitUntil: 'networkidle' }); await p.waitForTimeout(1500); await p.screenshot({ path: 'd5-desktop.png' }); await c.close();
 await b.close(); })();
