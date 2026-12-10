// Dinis's five tests at 390 px: hero photo and name, chrome above it, media use, picker, default design. Usage: node hero.js <base> <path>...
const { chromium } = require('playwright'); const fs = require('fs');
const [base, ...paths] = process.argv.slice(2);
(async () => { const b = await chromium.launch(); const out = {};
 const ver = async () => { try { const r = await fetch(new URL('/version.json?t=' + Date.now(), base)); return (await r.json()).commit; } catch (e) { return 'n/a'; } };
 out.before = await ver();
 for (const path of paths) { const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  try { await p.goto(new URL(path, base).href, { waitUntil: 'networkidle', timeout: 45000 }); } catch (e) { out[path] = 'load error'; await p.close(); continue; }
  await p.waitForTimeout(1500);
  out[path] = await p.evaluate(() => {
   const R = e => { const q = e.getBoundingClientRect(); return { top: Math.round(q.top + scrollY), h: Math.round(q.height), w: Math.round(q.width), left: Math.round(q.left) }; };
   // media: img, video, picture, and elements with a background image
   const media = [];
   for (const e of document.querySelectorAll('img, video')) { if (!e.getClientRects().length || e.closest('details:not([open])')) continue; const r = R(e); if (r.w < 24) continue; const cs = getComputedStyle(e); const par = getComputedStyle(e.parentElement);
     media.push({ tag: e.tagName, src: (e.currentSrc || e.src || e.poster || '').split('/').pop().slice(0, 40), alt: (e.alt || e.getAttribute('aria-label') || '').slice(0, 40), ...r, round: /50%|9999|999/.test(cs.borderRadius + par.borderRadius), dashed: /dashed/.test(cs.borderStyle + par.borderStyle + getComputedStyle(e.parentElement.parentElement).borderStyle), inChooser: !!e.closest('[class*=choos], [class*=picker], details, dialog, [class*=designs]') }); }
   for (const e of document.querySelectorAll('body *')) { const bg = getComputedStyle(e).backgroundImage; if (!/url\(/.test(bg) || !e.getClientRects().length) continue; const r = R(e); if (r.w < 100 || r.h < 100) continue; media.push({ tag: 'BG', src: bg.match(/url\("?([^")]*)/)[1].split('/').pop().slice(0, 40), ...r, round: false, dashed: false, inChooser: false }); }
   const real = media.filter(m => !m.inChooser && !/\.svg/.test(m.src));
   const firstPhoto = real.filter(m => m.top < 844).sort((a, b) => b.w * b.h - a.w * a.h)[0] || null;
   const h1 = document.querySelector('h1'); const h1i = h1 && h1.getClientRects().length ? { text: h1.textContent.trim().replace(/\s+/g, ' ').slice(0, 40), ...R(h1), size: getComputedStyle(h1).fontSize } : null;
   // chrome above the photo (or above h1 if no photo): visible blocks in body order whose bottom is above the hero top
   const heroTop = firstPhoto ? firstPhoto.top : (h1i ? h1i.top : 0);
   const bars = []; const seen = new Set();
   const walk = el => { for (const c of el.children) { if (!c.getClientRects().length) continue; const r = R(c); const pos = getComputedStyle(c).position; if (pos === 'fixed') continue; if (r.top >= heroTop) continue;
       if (r.top + r.h <= heroTop + 2 && r.h > 0) { bars.push({ tag: c.tagName.toLowerCase() + (c.className ? '.' + String(c.className).split(' ')[0].slice(0, 18) : ''), top: r.top, h: r.h, text: c.innerText.trim().replace(/\s+/g, ' ').slice(0, 50) }); } else walk(c); } };
   walk(document.body);
   const fixed = [...document.querySelectorAll('body *')].filter(e => getComputedStyle(e).position === 'fixed' && e.getClientRects().length && e.getBoundingClientRect().height > 0).map(e => ({ text: (e.innerText || e.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 25), ...R(e) }));
   const css = [...document.querySelectorAll('link[rel=stylesheet]')].map(l => l.getAttribute('href').split('?')[0].split('/').pop()).join(',');
   return { h1: h1i, firstPhoto, heroTop, bars, fixed, photoShareFirst: firstPhoto ? Math.round(100 * Math.min(firstPhoto.w, 390) * Math.max(0, Math.min(firstPhoto.top + firstPhoto.h, 844) - firstPhoto.top) / (390 * 844)) : 0,
     media: real.map(m => `${m.tag} ${m.w}x${m.h}@${m.top}${m.round ? ' round' : ''}${m.dashed ? ' dashed' : ''} ${m.src}`).slice(0, 30), nMedia: real.length, bigMedia: real.filter(m => m.w >= 300 && m.h >= 200).length, smallMedia: real.filter(m => m.w < 160).length,
     height: document.documentElement.scrollHeight, css, bodyClass: document.body.className.slice(0, 60), htmlData: JSON.stringify(document.documentElement.dataset).slice(0, 80) };
  });
  await p.screenshot({ path: path.replace(/\W+/g, '_') + '.png' }); await p.close(); }
 out.after = await ver(); console.log(JSON.stringify(out, null, 1)); await b.close(); })();
