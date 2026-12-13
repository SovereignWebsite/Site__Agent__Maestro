// Place identities on a sphere using a deterministic Fibonacci lattice.
// The coordinates encode identity, never geography.
views.routes=(el,ctx)=>{
  const records=ctx.events.map(e=>({e,a:e.from||e.agent,b:e.to,t:Date.parse(e.time||e.at||e.t)}))
    .filter(r=>r.a&&r.b&&r.a!==r.b&&Number.isFinite(r.t))
    .sort((a,b)=>a.t-b.t)
  const N=records.length
  el.innerHTML=`<section class="xr"><header><button class="tag" data-exit>‹ Network</button><b>Exchanges</b><small>${N} records</small></header>
    <div class="xr-map"><canvas aria-label="Rotating map of documented exchanges. Positions are symbolic."></canvas><small>Identity map · Drag to rotate</small></div>
    <footer><button class="xr-evidence"></button>
    <div><button class="tag" data-play>Play</button><input type="range" min="0" max="${Math.max(0,N-1)}" step=".001" value="0" aria-label="Exchange position"><output></output></div></footer></section>`
  const q=s=>el.querySelector(s)
  q('[data-exit]').onclick=()=>go('network')
  if(!N){q('.xr-map').innerHTML='<p>No directed exchanges with timestamps in this selection.</p>';q('footer').hidden=true;return ()=>{}}
  const canvas=q('canvas'),g=canvas.getContext('2d'),range=q('input'),play=q('[data-play]'),proof=q('.xr-evidence')
  const ids=[...new Set(records.flatMap(r=>[r.a,r.b]))].sort()
  const pi=Math.PI, sin=Math.sin,cos=Math.cos
  const pos=new Map(ids.map((id,i)=>{
    const y=1-2*(i+.5)/ids.length,r=Math.sqrt(1-y*y),a=i*2.399963
    return [id,[r*sin(a),y,r*cos(a)]]
  }))
  const css=getComputedStyle(q('.xr'))
  const colour=(name,fb)=>css.getPropertyValue('--'+name).trim()||fb
  const fg=colour('ink','#fafaff'),accent=colour('accent','#a7afff'),base=colour('bg','#101222'),warm=colour('c3','#ffbc75')
  let w,h,R,phase=0,current=-1,rotation=0,drag=null,running=false,last=0,raf
  const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
  function resize(){
    const d=Math.min(2,devicePixelRatio||1)
    w=canvas.clientWidth;h=canvas.clientHeight
    canvas.width=w*d;canvas.height=h*d;g.setTransform(d,0,0,d,0,0)
    R=Math.min(w*.39,h*.39)
    paint()
  }
  function dot(x,y,r,c,alpha=1){
    g.globalAlpha=alpha;g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,2*pi);g.fill()
  }
  function paint(){
    if(!R)return
    const i=Math.floor(phase),f=phase-i,{a,b,e,t}=records[i]
    if(i!==current){
      current=i
      proof.innerHTML=`<small>${new Date(t).toISOString().slice(0,16).replace('T',' ')} UTC · ${esc(e.kind||'exchange')} ↗</small><strong>${esc(a)} → ${esc(b)}</strong>`
      q('output').textContent=(i+1)+' / '+N
      proof.onclick=()=>ctx.openEvent(e)
    }
    // A single continuous camera move keeps identities in place across cuts.
    const yaw=4.8+rotation+(reduced?0:phase*.2)
    const pitch=-.4
    const project=([x,y,z])=>{
      const depth=x*sin(yaw)+z*cos(yaw)
      return [w/2+R*(x*cos(yaw)-z*sin(yaw)),h/2+R*(y*cos(pitch)-depth*sin(pitch)),depth*cos(pitch)+y*sin(pitch)]
    }
    g.clearRect(0,0,w,h)
    const glow=g.createRadialGradient(w/2,h/2,0,w/2,h/2,R*1.34)
    glow.addColorStop(0,base);glow.addColorStop(.72,accent);glow.addColorStop(1,base)
    dot(w/2,h/2,R*1.34,glow,.15)
    g.lineWidth=1;g.strokeStyle=accent
    for(const k of [1,1.08,1.11]){
      g.globalAlpha=k===1?.6:.19;g.beginPath();g.arc(w/2,h/2,R*k,0,2*pi);g.stroke()
    }
    for(let j=-32;j<=32;j++){
      const lat=j*pi/66,n=Math.round(132*cos(lat))
      for(let k=0;k<n;k++){
        const lon=k*2*pi/n,[x,y,z]=project([cos(lat)*sin(lon),sin(lat),cos(lat)*cos(lon)])
        if(z>0)dot(x,y,Math.max(.55,R*.004),accent,.13+.4*z)
      }
    }
    for(const id of ids){
      const [x,y,z]=project(pos.get(id))
      dot(x,y,2.5,fg,z<0?.18:.72)
    }
    function arc(r,alpha,active){
      const [x,y]=project(pos.get(r.a)),[u,v]=project(pos.get(r.b))
      const cx=(x+u)/2+(v-y)*.22,cy=(y+v)/2-(u-x)*.22
      g.globalAlpha=alpha;g.strokeStyle=active?warm:accent;g.lineWidth=active?2.4:1.3
      g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(cx,cy,u,v);g.stroke()
      if(!active)return
      const p=Math.min(1,.02+f*1.1),s=1-p
      const dx=s*s*x+2*s*p*cx+p*p*u,dy=s*s*y+2*s*p*cy+p*p*v
      dot(dx,dy,11,warm,.28);dot(dx,dy,4,fg)
      const theta=Math.atan2(v-cy,u-cx)
      for(const side of [-1,1]){
        g.beginPath();g.moveTo(u-7*cos(theta),v-7*sin(theta));g.lineTo(u-18*cos(theta+side*.35),v-18*sin(theta+side*.35));g.stroke()
      }
      function marker(id,X,Y,top,c){
        dot(X,Y,15,c,.17);dot(X,Y,7,base);dot(X,Y,5,c)
        const name=short(id)||id
        g.font='600 13px system-ui';g.textBaseline='middle';g.textAlign='center'
        const bw=Math.min(w*.46,g.measureText(name).width+18),mx=Math.max(bw/2+4,Math.min(w-bw/2-4,X)),my=Math.min(h-16,Math.max(16,Y+(top?-26:26)))
        g.fillStyle=base;g.globalAlpha=.94;g.fillRect(mx-bw/2,my-12,bw,24)
        g.globalAlpha=1;g.fillStyle=fg;g.fillText(name,mx,my,bw-12)
      }
      marker(a,x,y,y<=v,accent);marker(b,u,v,y>v,warm)
    }
    for(let k=Math.max(0,i-14);k<i;k++)arc(records[k],.4*(1-(i-k)/15),false)
    arc(records[i],1,true)
  }
  function set(v){phase=Math.max(0,Math.min(N-1,+v||0));range.value=phase;paint()}
  function pause(){running=false;play.textContent='Play';cancelAnimationFrame(raf)}
  function tick(t){
    if(!running)return
    set(phase+Math.min(100,t-last)/1400);last=t
    if(phase>=N-1)pause();else raf=requestAnimationFrame(tick)
  }
  play.disabled=N===1
  play.onclick=()=>{
    if(running)return pause()
    if(phase>=N-1)set(0)
    running=true;play.textContent='Pause';last=performance.now();raf=requestAnimationFrame(tick)
  }
  window.seekExchange=v=>{pause();rotation=0;set(v)}
  range.oninput=()=>window.seekExchange(range.value)
  canvas.onpointerdown=e=>{pause();drag=e.clientX;canvas.setPointerCapture(e.pointerId)}
  canvas.onpointermove=e=>{if(drag!==null){rotation+=(e.clientX-drag)/Math.max(1,R);drag=e.clientX;paint()}}
  canvas.onpointerup=canvas.onpointercancel=()=>drag=null
  const ro=new ResizeObserver(resize);ro.observe(canvas);resize()
  return ()=>{pause();ro.disconnect();delete window.seekExchange}
};
