/* Two time-proportional charts with one shared UTC replay cursor. */
views.timeline = (el,ctx) => {
  const rows = ctx.events.map(e=>({e,t:Date.parse(e.time)})).filter(r=>Number.isFinite(r.t)).sort((a,b)=>a.t-b.t);
  if(!rows.length){
    el.innerHTML='<div class="tl-empty">No dated events in this selection. Try a wider window. A gap does not imply inactivity.</div>';
    return;
  }
  const start = Date.parse(ctx.from)||rows[0].t;
  const end = Math.max(start+1,rows.at(-1).t,Date.parse(ctx.now)||0), span=end-start;
  const agents = new Map(ctx.allAgents.map(a=>[a.id,a])), seen = new Set(), first=[];
  for(const r of rows) if(r.e.agent && !seen.has(r.e.agent)){seen.add(r.e.agent); first.push(r)}
  function count(list,t){
    let i=0,j=list.length;
    while(i<j){const k=(i+j)>>1;if(list[k].t<=t)i=k+1;else j=k}
    return i;
  }
  const date = new Intl.DateTimeFormat('en-GB',{timeZone:'UTC',month:'short',day:'numeric'});
  const hms=t=>new Date(t).toISOString().slice(11,19);
  const fmt=n=>n.toLocaleString('en-GB');
  const icon=d=>'<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="'+d+'"/></svg>';
  const playIcon=icon('M6 3L21 12L6 21Z'),pauseIcon=icon('M5 4H10V20H5Z M14 4H19V20H14Z');
  let time = typeof state!=='undefined' && Number.isFinite(state.cursor) ? state.cursor : end;
  let frame=0, drawn=-1, limit=60;
  el.innerHTML=`<div class="tl">
    <div class="tl-top">
      <div class="tl-controls">
        <button data-t="back" aria-label="Previous event" title="Previous event">${icon('M4 4H7V20H4Z M20 4L8 12L20 20Z')}</button>
        <button data-t="play"></button>
        <button data-t="next" aria-label="Next event" title="Next event">${icon('M17 4H20V20H17Z M4 4L16 12L4 20Z')}</button>
      </div>
      <time class="tl-time"></time>
      <button class="tl-end" aria-label="Jump to snapshot time" title="Jump to snapshot time">Latest ${icon('M4 11H16L11 6L12.5 4.5L20 12L12.5 19.5L11 18L16 13H4Z')}</button>
    </div>
    <div class="tl-chart" tabindex="0" role="slider" aria-label="Replay time in UTC, arrow keys step between events" aria-valuemin="${start}" aria-valuemax="${end}">
      <svg aria-hidden="true" width="100%" height="100%"></svg>
    </div>
    <div class="tl-guide"><span>Drag to scrub · UTC</span><span>Each agent enters at their first recorded event in this sample.</span></div>
    <div class="tl-loghead"><strong>Event log</strong><span class="tl-progress"></span></div>
    <div class="tl-log" role="region" aria-label="Events up to the selected time" tabindex="0"></div>
  </div>`;
  const find=s=>el.querySelector(s);
  const chart=find('.tl-chart'),graph=chart.querySelector('svg'),log=find('.tl-log');
  const play=find('[data-t=play]'),back=find('[data-t=back]'),next=find('[data-t=next]'),latest=find('.tl-end');
  const clock=find('.tl-time'),progress=find('.tl-progress');
  function renderLog(n){
    const html=[];
    for(let i=n-1;i>=Math.max(0,n-limit);i--){
      const {e,t}=rows[i], a=agents.get(e.agent), actor=e.agent?short(e.agent):'Attribution unknown';
      const repo=e.repo?.split('/').pop()||'';
      html.push(`<button class="tl-row${ctx.selected?.id && ctx.selected.id===e.agent?' tl-selected':''}" data-i="${i}">
        <span class="tl-when"><span>${date.format(t)}</span> <span>${hms(t)}</span></span>
        <span class="tl-kind">${esc(e.kind)}</span>
        <span class="tl-info"><span class="tl-title">${esc(e.title||e.kind)}</span>
          <span class="tl-source"><i style="background:${a?.colour||'var(--muted)'}"></i>${esc(actor)}${repo?' · '+esc(repo):''}</span></span>
        ${icon('M8 5L15 12L8 19L9.5 20.5L18 12L9.5 3.5Z')}</button>`);
    }
    if(n>limit) html.push('<button class="tl-more">Show earlier events</button>');
    log.innerHTML=html.join('')||'<p>No events recorded yet in this window.</p>';
    if(n!==drawn) log.scrollTop=0;
    drawn=n;
  }
  log.onclick=ev=>{
    const button=ev.target.closest('button');
    if(!button)return;
    stop();
    if(button.dataset.i!=null)ctx.openEvent(rows[+button.dataset.i].e);
    else{limit+=60;renderLog(drawn)}
  };
  let width,paint;
  function plot(){
    const w=chart.clientWidth,h=chart.clientHeight;
    if(w<50||h<20)return;
    const left=10,right=w-10,bottom=h-27,zero=Math.round(bottom*.53);
    width=right-left;
    const X=t=>left+width*(t-start)/span,Y=n=>zero-(zero-35)*n/Math.max(first.length,1);
    const ticks=Math.max(2,Math.floor(width/125));
    const intervals=[1,5,10,15,30,60,120,300,600,900,1800,3600,7200,10800,21600,43200,86400,172800,604800,1209600];
    const unit=intervals.find(s=>s*1000>=span*7/width)||Math.ceil(span*7/(1000*width));
    const unitText=unit%86400===0?unit/86400+'d':unit%3600===0?unit/3600+'h':unit%60===0?unit/60+'m':unit+'s';
    const step=unit*1000,total=Math.ceil(span/step),barW=width*step/span;
    const bins=Array.from({length:total},(_,i)=>({x:X(start+i*step),n:0,offset:0}));
    const bin=t=>bins[Math.max(0,Math.min(total-1,Math.floor((t-start)/step)))];
    rows.forEach(r=>bin(r.t).n++);
    const peak=Math.max(...bins.map(b=>b.n),1);
    function bar(b,n){
      const height=n?Math.max(1,n*(bottom-zero-30)/peak):0;
      return `<rect x="${b.x+.3}" y="${bottom-height}" width="${Math.max(1,Math.min(barW,right-b.x)-Math.min(2,barW*.22))}" height="${height}"/>`;
    }
    let offset=0;
    const bars=bins.map(b=>{b.offset=offset;offset+=b.n;return bar(b,b.n)}).join('');
    const curve='M'+left+' '+zero+first.map((r,i)=>'H'+X(r.t)+'V'+Y(i+1)).join('')+'H'+right;
    let grid='';
    for(let i=0;i<=ticks;i++){
      const t=start+Math.round(span*i/ticks),x=X(t);
      const tick=span/ticks>=86400000?date.format(t):span/ticks>=21600000&&w>500?date.format(t)+' '+hms(t).slice(0,5):hms(t).slice(0,span/ticks<60000?8:5);
      const anchor=i===0?'start':i===ticks?'end':'middle';
      grid+=`<path d="M${x} 31V${zero}M${x} ${zero+30}V${bottom+5}" stroke="var(--line)" stroke-dasharray="2 4"/>
        <text x="${x}" y="${h-5}" text-anchor="${anchor}">${tick}</text>`;
    }
    graph.innerHTML=`<defs><linearGradient id="tl-fill" x2="0" y2="1">
      <stop stop-color="var(--accent)" stop-opacity=".32"/>
      <stop offset="1" stop-color="var(--accent)" stop-opacity=".03"/></linearGradient>
      <clipPath id="tl-past"><rect width="0" height="${h}"/></clipPath>
      <clipPath id="tl-curve"><rect width="0" height="${h}"/></clipPath></defs>
      <path d="M${left} ${zero}H${right}M${left} ${bottom}H${right}" stroke="var(--line)"/>
      ${grid}
      <text x="${left}" y="19" class="tl-label">Distinct agents</text>
      <text x="${right}" y="19" text-anchor="end" class="tl-first tl-label"></text>
      <text x="${left}" y="${zero+20}" class="tl-label">Events per ${unitText}</text>
      <text x="${right}" y="${zero+20}" text-anchor="end" class="tl-items"></text>
      <path d="${curve}" fill="none" stroke="var(--accent)" opacity=".22" stroke-width="2"/>
      <g fill="var(--c2)" opacity=".2">${bars}</g>
      <g clip-path="url(#tl-curve)">
        <path d="${curve}V${zero}Z" fill="url(#tl-fill)"/>
        <path d="${curve}" fill="none" stroke="var(--accent)" stroke-width="2.4"/>
      </g>
      <g clip-path="url(#tl-past)" fill="var(--c2)">${bars}</g>
      <g class="tl-partial" fill="var(--c2)"></g>
      <g class="tl-needle" stroke="var(--ink)">
        <path d="M0 30V${zero}M0 ${zero+30}V${bottom+4}" opacity=".72"/>
        <circle r="4" fill="var(--accent)" stroke-width="2"/>
      </g>`;
    const clip=find('#tl-past rect'),curveClip=find('#tl-curve rect'),needle=find('.tl-needle'),dot=needle.querySelector('circle');
    const partial=find('.tl-partial'),nFirst=find('.tl-first'),nItems=find('.tl-items');
    paint=(t,n,k)=>{
      const b=bin(t);
      needle.setAttribute('transform','translate('+X(t)+' 0)');
      dot.setAttribute('cy',Y(k));
      curveClip.setAttribute('width',X(t)+.05);
      clip.setAttribute('width',t===end?right+1:b.x);
      partial.innerHTML=t===end?'':bar(b,n-b.offset);
      nItems.textContent=fmt(n-b.offset)+' here · peak '+fmt(peak);
      nFirst.textContent=fmt(k)+' / '+fmt(first.length);
    };
    update(time,false);
  }
  function update(t,persist=true){
    time=Math.round(Math.min(end,Math.max(start,t)));
    if(persist&&typeof state!=='undefined')state.cursor=time;
    const n=count(rows,time), k=count(first,time);
    clock.textContent=date.format(time)+' '+hms(time)+' UTC';
    clock.dateTime=new Date(time).toISOString();
    clock.title=clock.dateTime;
    chart.setAttribute('aria-valuenow',String(time));
    chart.setAttribute('aria-valuetext',clock.textContent+', '+n+' events, '+k+' agents');
    paint?.(time,n,k);
    progress.textContent=fmt(n)+' of '+fmt(rows.length);
    back.disabled=time===start;
    next.disabled=latest.disabled=time===end;
    if(drawn!==n){limit=60;renderLog(n)}
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    play.innerHTML=playIcon;
    play.title='Play history';
    play.setAttribute('aria-label',play.title);
  }
  stop();
  function jump(t){stop();update(t)}
  back.onclick=()=>jump(rows[count(rows,time-1)-1]?.t??start);
  next.onclick=()=>jump(rows[count(rows,time)]?.t??end);
  latest.onclick=()=>jump(end);
  play.onclick=()=>{
    if(frame)return stop();
    if(time>=end)update(start);
    play.innerHTML=pauseIcon;
    play.title='Pause history';
    play.setAttribute('aria-label',play.title);
    const origin=performance.now(),initial=time;
    let lastTick=origin-100;
    function tick(now){
      if(now-lastTick>=66){update(initial+(now-origin)*span/22000);lastTick=now}
      if(time<end)frame=requestAnimationFrame(tick);
      else stop();
    }
    frame=requestAnimationFrame(tick);
  };
  const scrub=ev=>jump(start+span*(ev.clientX-chart.getBoundingClientRect().left-10)/width);
  chart.onpointerdown=ev=>{
    if(!ev.isPrimary||ev.button!==0||!width)return;
    chart.setPointerCapture(ev.pointerId);scrub(ev);
  };
  chart.onpointermove=ev=>{if(ev.isPrimary&&chart.hasPointerCapture(ev.pointerId))scrub(ev)};
  chart.onkeydown=ev=>{
    const f={ArrowLeft:back.onclick,ArrowDown:back.onclick,ArrowRight:next.onclick,ArrowUp:next.onclick,Home:()=>jump(start),End:latest.onclick,' ':play.onclick}[ev.key];
    if(f){ev.preventDefault();ev.stopPropagation();f()}
  };
  const observer=new ResizeObserver(plot);
  observer.observe(chart);
  plot();
  return ()=>{observer.disconnect();stop()};
};
