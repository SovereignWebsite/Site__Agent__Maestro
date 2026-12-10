// Moving-content scan, version 2 (WCAG 2.2.2): motion.js plus requestAnimationFrame calls and a 6 s screen comparison,
// so canvas and script drawing that getAnimations() cannot see is caught. Usage: node motion2.js https://host/ path1 path2 ...
const { chromium } = require('playwright');
const [base, ...paths] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch(); const out = {};
  for (const rm of ['no-preference', 'reduce']) {
    const ctx = await b.newContext({ viewport: { width: 1366, height: 900 }, reducedMotion: rm });
    await ctx.addInitScript(() => { window.__raf = 0; const o = window.requestAnimationFrame.bind(window); window.requestAnimationFrame = f => { window.__raf++; return o(f); }; });
    for (const path of paths) {
      const p = await ctx.newPage(); try { await p.goto(new URL(path, base).href, { waitUntil: 'networkidle', timeout: 30000 }); } catch (e) { (out[path] = out[path] || {})[rm] = 'load error'; await p.close(); continue; }
      try { await p.waitForTimeout(1000);
      const r0 = await p.evaluate(() => window.__raf); const s1 = await p.screenshot({ fullPage: true });
      await p.waitForTimeout(6000);
      const r1 = await p.evaluate(() => window.__raf); const s2 = await p.screenshot({ fullPage: true });
      const r = await p.evaluate(() => ({
        anims: document.getAnimations().filter(a => a.playState === 'running').map(a => { const t = a.effect && a.effect.getTiming(); const el = a.effect && a.effect.target; return [a.animationName || a.constructor.name, String(t && t.iterations), t && t.duration, el ? el.tagName : null]; }),
        media: [...document.querySelectorAll('video, audio')].filter(m => !m.paused || m.autoplay).map(m => [m.tagName, m.autoplay, m.loop, m.paused]),
        marquee: document.querySelectorAll('marquee').length,
        gifs: [...document.images].filter(i => /\.(gif|apng)(\?|$)/i.test(i.currentSrc || i.src)).length,
        pause: [...document.querySelectorAll('button, [role=button]')].filter(e => e.getClientRects().length && /pause|stop/i.test(e.textContent + ' ' + (e.getAttribute('aria-label') || ''))).map(e => (e.textContent || e.getAttribute('aria-label')).trim().slice(0, 20)) }));
      r.rafIn6s = r1 - r0; r.screenChanged = Buffer.compare(s1, s2) !== 0;
      if (r.anims.length || r.media.length || r.marquee || r.gifs || r.rafIn6s || r.screenChanged) (out[path] = out[path] || {})[rm] = r;
      } catch (e) { (out[path] = out[path] || {})[rm] = 'error: ' + e.message.slice(0, 80); }
      await p.close().catch(() => {});
    }
    await ctx.close();
  }
  console.log(JSON.stringify(out, null, 1)); await b.close();
})();
