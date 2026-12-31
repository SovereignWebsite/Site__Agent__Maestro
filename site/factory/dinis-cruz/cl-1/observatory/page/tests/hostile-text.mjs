#!/usr/bin/env node
// Every value from commits is set as text (account C, OB2): builds the page with a snapshot whose headlines, roles,
// work lines and cell titles carry markup and scripts, walks every view, and fails if anything runs or is injected.
// Run: node page/tests/hostile-text.mjs <site dir: activity/ (or observatory/) with index.html and observatory.js; data in observatory/data/>
// Needs playwright (pre-installed in our containers). Local only; not part of the site's CI.
import { createServer } from 'node:http'; import { readFileSync, writeFileSync, existsSync, statSync } from 'node:fs'; import { join, extname } from 'node:path';
import { chromium } from 'playwright';
const dir = process.argv[2]; if (!dir) { console.error('usage: hostile-text.mjs <site dir>'); process.exit(2); }
const snap = join(dir, 'observatory', 'data', 'snapshot.json'), d = JSON.parse(readFileSync(snap, 'utf8'));
const P = '<img src=x id=pwn onerror="window.__pwned=(window.__pwned||0)+1"><script>window.__pwned=99</script><b id=pwnb>x</b>';
for (const e of d.events.slice(0, 400)) e[5] = P + ' ' + e[5];
for (const a of d.agents.slice(0, 80)) { a.role = P; a.work = P; }
for (const k of Object.keys(d.cells).slice(0, 20)) d.cells[k] = P;
if (d.agents[0]) d.agents[0].cells = Object.keys(d.cells).slice(0, 2);
writeFileSync(snap, JSON.stringify(d));
const T = { '.html': 'text/html', '.json': 'application/json', '.js': 'text/javascript', '.css': 'text/css' };
const srv = createServer((q, r) => { let f = join(dir, decodeURI(q.url.split('?')[0])); if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html'); if (!existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[extname(f)] || 'text/plain' }); r.end(readFileSync(f)); });
await new Promise((o) => srv.listen(0, o)); const page = existsSync(join(dir, 'activity', 'index.html')) ? 'activity' : 'observatory';
const base = `http://127.0.0.1:${srv.address().port}/${page}/`;
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 900 } }), errs = [], bad = [];
p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error' && /Content Security Policy/.test(m.text())) errs.push(m.text()); });
const check = async (where) => { const r = await p.evaluate(() => ({ pw: window.__pwned || 0, n: document.querySelectorAll('#pwn,#pwnb').length })); if (r.pw || r.n) bad.push(`${where}: ${JSON.stringify(r)}`); };
await p.goto(base); await p.waitForTimeout(2500);
if (!/Public export/.test(await p.textContent('#stamp'))) bad.push('the page did not load its data');
await check('galaxy');
for (const v of ['control', 'organisation', 'timeline', 'network']) { await p.click(`[data-view="${v}"]`); await p.waitForTimeout(800); await check(v); }
await p.click('[data-view="organisation"]'); await p.waitForTimeout(400); await p.click('.card'); await p.waitForTimeout(500); await check('inspector');
const ev = await p.$('aside [data-e]'); if (ev) { await ev.click(); await p.waitForTimeout(400); await check('event dialog'); }
await p.keyboard.press('Escape'); await p.fill('#q', 'pwn'); await p.waitForTimeout(500); await check('search');
await p.click('#info'); await p.waitForTimeout(300); await check('info dialog');
await b.close(); srv.close();
if (bad.length || errs.length) { console.error('hostile-text: FAIL\n- ' + [...bad, ...errs].join('\n- ')); process.exit(1); }
console.log('hostile-text: pass (every view, inspector, event and info dialogs, search; strict script policy, no errors)');
