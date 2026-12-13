/* Event counts share the same UTC buckets and source window. */
views.control = (el,ctx)=>{
  const agents=new Map(ctx.allAgents.map(a=>[a.id,a]));
  const rows=ctx.events;
  const kinds={commit:'Commits',decision:'Decisions',handover:'Handovers',pr:'Pull requests',issue:'Issues',workflow:'Workflows',report:'Reports'};
  const dates=new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',timeZone:'UTC'});
  const fmt=n=>n.toLocaleString('en-GB');
  const end=Date.parse(ctx.now)||Date.parse(rows[0]?.time)||Date.now();
  const start=Date.parse(ctx.from)||Date.parse(rows.at(-1)?.time)||end-3600000;
  const span=Math.max(end-start,1);
  const label=r=>r.split('/').pop().replace(/^(AgileCell|Site)__/,'').replaceAll('__',' / ').replaceAll('-',' ');
  const types=[...new Set(['commit','decision','handover',...rows.map(e=>e.kind)])];
  const size=30;
  let kind='',repo='',page=0,list=[];
  el.innerHTML=`<div class="mc">
    <div class="mc-totals"></div>
    <div class="mc-grid">
      <section class="mc-feed">
        <div class="mc-head"><strong>Event log</strong><span class="mc-count"></span>
          <select aria-label="Filter by event type"><option value="">All events</option>${types.map(k=>'<option value="'+esc(k)+'">'+esc(kinds[k]||k)+'</option>').join('')}</select>
        </div>
        <button class="mc-clear"></button>
        <div class="mc-rows" tabindex="0" role="region" aria-label="Filtered evidence"></div>
        <div class="mc-nav"><span>UTC</span><button data-move="-1">‹ Previous</button><span class="mc-page"></span><button data-move="1">Next ›</button></div>
      </section>
      <section class="mc-rank"><div class="mc-head"><strong>Repositories</strong><span class="mc-num"></span></div>
        <div class="mc-bars"></div>
      </section>
    </div></div>`;
  const q=s=>el.querySelector('.mc '+s);
  const totals=q('.mc-totals'),bars=q('.mc-bars'),log=q('.mc-rows'),select=q('select'),clear=q('.mc-clear');
  function metric(k,i,subset){
    const points=new Array(32).fill(0);
    let n=0;
    for(const e of subset){
      if(k&&e.kind!==k)continue;
      n++;
      const t=Date.parse(e.time);
      if(Number.isFinite(t))points[Math.max(0,Math.min(31,Math.floor((t-start)*32/span)))]++;
    }
    const peak=Math.max(1,...points);
    const d=points.map((v,j)=>(j?'L':'M')+(j*5)+' '+(32-30*v/peak)).join('');
    const title=kinds[k]||'Records';
    return `<button data-kind="${k}" style="--tone:var(--c${i+1})" aria-pressed="${kind===k}" title="${title} in 32 equal time intervals. Peak ${fmt(peak===1&&!n?0:peak)}.">
      <span>${title}</span><b>${fmt(n)}</b>
      <svg viewBox="0 0 155 34" preserveAspectRatio="none" aria-hidden="true">
        <path d="${d}L155 34H0Z" fill="currentColor" opacity=".14"/>
        <path d="${d}" fill="none" stroke="currentColor" stroke-width="1.8" vector-effect="non-scaling-stroke"/>
      </svg></button>`;
  }
  function render(){
    const byRepo=rows.filter(e=>!repo||e.repo===repo);
    totals.innerHTML=['','commit','decision','handover'].map((k,i)=>metric(k,i,byRepo)).join('');
    const matching=rows.filter(e=>!kind||e.kind===kind),counts=new Map();
    for(const e of matching)if(e.repo)counts.set(e.repo,(counts.get(e.repo)||0)+1);
    const ranked=[...counts.entries()].sort((a,b)=>b[1]-a[1]);
    q('.mc-num').textContent=fmt(ranked.length);
    bars.innerHTML=ranked.map(([r,n])=>`<button data-repo="${esc(r)}" aria-pressed="${r===repo}" title="${esc(r)}"><span>${esc(label(r))}</span><b>${fmt(n)}</b><i style="--p:${n*100/ranked[0][1]}%"></i></button>`).join('')||'<p>No recorded repositories.</p>';
    select.value=kind;
    clear.hidden=!repo;
    clear.textContent=repo?'×  '+repo:'';
    clear.title='Clear repository filter';
    list=matching.filter(e=>!repo||e.repo===repo);
    page=0;
    show();
  }
  function show(){
    const pages=Math.max(1,Math.ceil(list.length/size));
    page=Math.max(0,Math.min(page,pages-1));
    q('.mc-count').textContent=fmt(list.length);
    q('.mc-page').textContent=(page+1)+' / '+pages;
    q('[data-move="-1"]').disabled=page===0;
    q('[data-move="1"]').disabled=page===pages-1;
    log.innerHTML=list.slice(page*size,(page+1)*size).map((e,i)=>{
      const t=Date.parse(e.time),a=agents.get(e.agent);
      return `<button data-event="${i}" class="${ctx.selected?.id&&ctx.selected.id===e.agent?'mc-chosen':''}">
        <time>${Number.isFinite(t)?dates.format(t)+'<br>'+new Date(t).toISOString().slice(11,19):'Unknown'}</time>
        <span class="mc-body"><span>${esc(e.title||e.kind)}</span>
        <small><i style="background:${a?.colour||'var(--muted)'}"></i>${esc(e.agent?short(e.agent):'Attribution unknown')}${e.repo?' · '+esc(label(e.repo)):''}</small></span>
        <span class="mc-type">${esc(e.kind)}</span></button>`;
    }).join('')||'<p>No matching records. Try another filter or a wider time window.</p>';
    log.scrollTop=0;
  }
  select.onchange=()=>{kind=select.value;render()};
  q('.mc-grid').parentElement.onclick=ev=>{
    const b=ev.target.closest('button');
    if(!b)return;
    const d=b.dataset;
    if(d.event!=null){ctx.openEvent(list[page*size+Number(d.event)]);return}
    if(d.move){page+=Number(d.move);show();return}
    if(d.kind!=null)kind=d.kind===kind?'':d.kind;
    if(d.repo)repo=d.repo===repo?'':d.repo;
    if(b===clear)repo='';
    render();
  };
  render();
  return ()=>{};
};
