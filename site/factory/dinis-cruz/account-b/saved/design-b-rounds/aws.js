// Idle-state check of /poc/grant/. Presses only Tab, and Enter/Escape on <summary> elements. Never activates links or buttons.
const { chromium } = require('playwright'); const fs = require('fs');
const axeSrc = fs.readFileSync(process.env.SP + '/kate/tools/node_modules/axe-core/axe.min.js', 'utf8');
const U = process.env.U || 'https://aws.platform.sovereignweb.site/poc/grant/'; const out = {};
(async () => { const b = await chromium.launch();
 for (const [v, w, h, s] of [['phone-light', 390, 844, 'light'], ['phone-dark', 390, 844, 'dark'], ['desktop-light', 1366, 900, 'light'], ['desktop-dark', 1366, 900, 'dark']]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, colorScheme: s, bypassCSP: true }); const p = await ctx.newPage();
  const reqs = []; p.on('request', r => reqs.push(r.method() + ' ' + new URL(r.url()).host + new URL(r.url()).pathname));
  const errs = []; p.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 120)); });
  await p.goto(U, { waitUntil: 'networkidle' }); await p.waitForTimeout(2000);
  const r = out[v] = await p.evaluate(() => { const small = {}; for (const e of document.querySelectorAll('body *')) { if (!e.getClientRects().length || e.closest('svg') || e.closest('details:not([open])') || ![...e.childNodes].some(x => x.nodeType === 3 && x.textContent.trim())) continue; const f = parseFloat(getComputedStyle(e).fontSize); if (f < 16) { const k = (e.closest('main') ? 'main' : e.closest('header,nav') ? 'header' : e.closest('footer') ? 'footer' : 'other') + '@' + Math.round(f * 10) / 10; small[k] = (small[k] || []); if (small[k].length < 3) small[k].push(e.textContent.trim().slice(0, 30)); } }
    const wide = [...document.querySelectorAll('body *')].filter(e => e.getBoundingClientRect().right > innerWidth + 1 && e.getClientRects().length).slice(0, 5).map(e => e.tagName + '.' + String(e.className).slice(0, 20) + ':' + (e.textContent || '').trim().slice(0, 30));
    const scrollers = [...document.querySelectorAll('body *')].filter(e => /auto|scroll/.test(getComputedStyle(e).overflowX) && e.scrollWidth > e.clientWidth + 1).map(e => e.tagName + '.' + String(e.className).slice(0, 20) + ' ' + e.scrollWidth + '>' + e.clientWidth + ' tabindex=' + e.getAttribute('tabindex'));
    return { height: document.documentElement.scrollHeight, overflow: document.documentElement.scrollWidth > innerWidth ? document.documentElement.scrollWidth : 0, wide, scrollers, small }; });
  await p.screenshot({ path: `${v}-first.png` }); if (v.endsWith('light')) await p.screenshot({ path: `${v}-full.png`, fullPage: true });
  if (v === 'desktop-light') await p.screenshot({ path: 'linkedin-1200x630.png', clip: { x: 83, y: 0, width: 1200, height: 630 } });
  r.requests = reqs; r.consoleErrors = errs;
  await p.addScriptTag({ content: axeSrc });
  r.axe = await p.evaluate(async () => (await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } })).violations.map(x => [x.id, x.impact, x.nodes.length, x.nodes[0].target.join(' ').slice(0, 60)]));
  if (v === 'phone-light') {
   r.firstScreen = await p.evaluate(() => { const h1 = document.querySelector('h1'); const R = e => e ? Math.round(e.getBoundingClientRect().top) + '-' + Math.round(e.getBoundingClientRect().bottom) : null; return { h1: h1 && h1.textContent.trim() + ' ' + R(h1) + ' ' + getComputedStyle(h1).fontSize, firstParas: [...document.querySelectorAll('main p')].slice(0, 3).map(x => x.textContent.trim().slice(0, 120) + ' @' + R(x)), steps: [...document.querySelectorAll('ol li, [class*=step]')].slice(0, 8).map(x => x.textContent.trim().replace(/\s+/g, ' ').slice(0, 40) + ' @' + R(x)) }; });
   fs.writeFileSync('text.txt', await p.evaluate(() => document.body.innerText));
  }
  if (v === 'desktop-light') r.firstScreen = await p.evaluate(() => { const h1 = document.querySelector('h1'); const R = e => e ? Math.round(e.getBoundingClientRect().top) + '-' + Math.round(e.getBoundingClientRect().bottom) : null; return { h1: h1 && h1.textContent.trim() + ' ' + R(h1), steps: [...document.querySelectorAll('ol li, [class*=step]')].slice(0, 8).map(x => x.textContent.trim().replace(/\s+/g, ' ').slice(0, 40) + ' @' + R(x)) }; });
  await ctx.close(); }
 // focus rings and Esc at 390 (Tab only; Enter and Escape only on summaries)
 const ctx = await b.newContext({ viewport: { width: 390, height: 844 } }); const p = await ctx.newPage(); await p.goto(U, { waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
 const stops = []; for (let i = 0; i < 80; i++) { await p.keyboard.press('Tab'); const f = await p.evaluate(() => { const e = document.activeElement; if (!e || e === document.body) return null; if (!e.dataset.rk) e.dataset.rk = String(window.__k = (window.__k || 0) + 1); const cs = getComputedStyle(e), q = e.getBoundingClientRect(); const ring = (cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0) || cs.boxShadow !== 'none'; const pts = [[q.left + q.width / 2, q.top + q.height / 2]]; const t = document.elementFromPoint(...pts[0]); return { k: e.dataset.rk, t: e.tagName + ':' + (e.textContent || e.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 30), ring, visible: q.width > 0 && q.height > 0, hidden: !!(t && t !== e && !e.contains(t) && !t.contains(e)) }; }); if (!f || stops.find(s => s.k === f.k)) break; stops.push(f); }
 out.tab = { n: stops.length, noRing: stops.filter(s => s.visible && !s.ring).map(s => s.t), invisible: stops.filter(s => !s.visible).map(s => s.t), hidden: stops.filter(s => s.hidden).map(s => s.t), all: stops.map(s => s.t) };
 out.esc = []; const sums = await p.evaluate(() => [...document.querySelectorAll('summary')].filter(e => e.getClientRects().length).map((e, i) => { e.dataset.sx = i; return e.textContent.trim().slice(0, 30); }));
 for (let i = 0; i < sums.length; i++) { const s = p.locator(`[data-sx="${i}"]`); await s.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(150); const o = await s.evaluate(e => e.parentElement.open); await p.keyboard.press('Escape'); await p.waitForTimeout(150); const c = await s.evaluate(e => e.parentElement.open); const f = await s.evaluate(e => document.activeElement === e); out.esc.push([sums[i], o, !c, f]); if (c) await p.keyboard.press('Enter'); }
 // Under the hood: open every details, read all text
 await p.evaluate(() => document.querySelectorAll('details').forEach(d => d.open = true)); await p.waitForTimeout(500);
 const all = await p.evaluate(() => document.body.innerText + '\n' + [...document.querySelectorAll('pre, code, textarea, input')].map(e => e.value || e.textContent).join('\n'));
 fs.writeFileSync('text-open.txt', all);
 const html = await p.content(); fs.writeFileSync('dom-open.html', html);
 out.scan = { acct12: [...new Set((all.match(/\b\d{12}\b/g) || []))], arn: [...new Set(all.match(/arn:aws[^\s"'<]*/g) || [])], email: [...new Set(all.match(/[\w.+-]+@[\w-]+\.[\w.]+/g) || [])], akid: [...new Set(all.match(/\b(AKIA|ASIA)[A-Z0-9]{12,}\b/g) || [])], longSecret: [...new Set(all.match(/\b[A-Za-z0-9/+]{40}\b/g) || [])].slice(0, 5), jwt: [...new Set(all.match(/eyJ[\w-]{10,}\.[\w-]{10,}/g) || [])].slice(0, 3),
  domAcct: [...new Set((html.match(/\b\d{12}\b/g) || []))].slice(0, 5), domArn: [...new Set(html.match(/arn:aws[^\s"'<]*/g) || [])].slice(0, 5), domEmail: [...new Set(html.match(/[\w.+-]+@[\w-]+\.[a-z]{2,}/g) || [])].slice(0, 5) };
 await ctx.close();
 console.log(JSON.stringify(out, null, 1)); await b.close(); })();
