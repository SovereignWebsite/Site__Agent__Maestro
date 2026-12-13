/* A shot list in seconds. Each changing frame is sampled by the renderer.
   UI-filter controls and numerical counts come directly from the application. */
(() => {
  let view = '', routes = false;
  const clamp = x=>Math.min(1,Math.max(0,x));
  const ease = x=> (x=clamp(x), x*x*(3-2*x));
  const fail = m=>document.title='RENDER_ERROR '+String(m);
  window.addEventListener('error', e=>fail(e.message));
  window.addEventListener('unhandledrejection',e=>fail(e.reason));
  window.__tourFrame = async (frame,fps)=>{
    const t=frame/fps;
    const scene=t<3.8?'galaxy':t<6.2?'timeline':t<7.8?'control':
                t<9.4?'organisation':t<11.2?'network':'galaxy';
    const changed = view!==scene;
    try {
      if(changed) {
        await go(scene);
        view=scene;
        await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done())));
      }
      if(t<3.8) await seek(.12+.88*ease((t-.2)/3.0));
      else if(t<6.2) await seek(.08+.92*ease((t-3.8)/2.05));
      else if(t>=11.2) {
        if(!routes){
          let button=document.querySelector('[data-routes]');
          if(!button) throw Error('The Galaxy route control is missing');
          button.click();
          routes=true;
          await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done())));
        }
        await seekExchange(10*clamp((t-11.35)/3.25));
      }
      requestAnimationFrame(()=>requestAnimationFrame(()=>{
        if(!document.title.startsWith('RENDER_ERROR'))document.title='FRAME '+frame;
      }));
    } catch(e){fail(e)}
  };
  const ready=()=>{if(!document.title.startsWith('RENDER_ERROR'))document.title='FILM_READY'};
  window.addEventListener('load',()=>setTimeout(ready,350),{once:true});
})();
