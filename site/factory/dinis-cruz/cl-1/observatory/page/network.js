// Both agents contribute to a common venue. A path is evidence for investigation,
// never a claim they spoke to one another.
views.network = (el,ctx)=>{
  const agents=new Map(ctx.agents.map(a=>[a.id,a]))
  const wrap=document.createElement('section')
  wrap.className='net'
  wrap.setAttribute('aria-label','Agent network')
  el.replaceChildren(wrap)
  if(!agents.size){
    wrap.innerHTML='<p class="net-empty">No agents match these filters. Try a wider search.</p>'
    return ()=>{}
  }
  const repos=new Map(),cells=new Map(),links=new Map(),members=new Map()
  function record(index,id,venue,e){
    if(!venue || typeof venue!=='string' || /^(unknown|unassigned|unspecified|none|—)$/i.test(venue))return
    if(!index.has(venue))index.set(venue,new Map())
    const people=index.get(venue)
    if(!people.has(id))people.set(id,{n:0,event:e})
    people.get(id).n++
    const reverse=index===repos?links:members
    if(!reverse.has(id))reverse.set(id,new Set())
    reverse.get(id).add(venue)
  }
  for(const e of ctx.events)if(e.kind==='commit'&&agents.has(e.agent))record(repos,e.agent,e.repo,e)
  for(const a of agents.values()){
    const names=Array.isArray(a.cells)&&a.cells.length?a.cells:[a.cell]
    for(const c of new Set(names))record(cells,a.id,typeof c==='string'?c:c?.name||c?.cell||c?.id)
  }
  const venues=(id,mode=false)=>[...((mode?members:links).get(id)||[])]
  const breadth=(id,mode=false)=>venues(id,mode).reduce((n,r)=>n+(mode?cells:repos).get(r).size-1,0)
  const best=[...agents.keys()].sort((a,b)=>breadth(b)-breadth(a)||breadth(b,true)-breadth(a,true)||venues(b).length-venues(a).length)[0]
  const chosen=agents.has(ctx.selected?.id)
  const focus=agents.get(ctx.selected?.id)||agents.get(best)
  const self=focus.id
  let cellMode=views.network.next?.id===self ? views.network.next.cellMode :
    !breadth(self)&&members.has(self)&&(!venues(self).length||breadth(self,true)>0)
  delete views.network.next
  function pivot(id){views.network.next={id,cellMode};ctx.select(id)}
  let pin='',page=0,batch=0
  const plural=(n,w)=>n+' '+w+(n===1?'':'s')
  const tag=id=>id.split('.')[0]
  const name=id=>short(id).replace(/\./g,' · ')
  const label=v=>v.split('/').pop().replace(/^(AgileCell|Site)__/,'').replace(/__/g,' / ').replace(/-/g,' ')
  const stepper=(key,n,max)=>max<=1?'':`<span class="net-steps"><button data-step="${key}" data-dir="-1" aria-label="Previous ${key}" ${!n?'disabled':''}>‹</button>${n+1}/${max}<button data-step="${key}" data-dir="1" aria-label="Next ${key}" ${n===max-1?'disabled':''}>›</button></span>`
  const pager=(n,max)=>Math.max(0,Math.min(n,max-1))
  function draw(){
    const width=wrap.clientWidth,narrow=width<560,height=Math.max(420,wrap.clientHeight)
    const top=narrow?158:94, chartH=height-top-(narrow?68:64)
    const m=cellMode?cells:repos
    const all=venues(self,cellMode).sort((a,b)=>m.get(b).size-m.get(a).size||m.get(b).get(self).n-m.get(a).get(self).n)
    const limit=Math.max(2,Math.min(7,Math.floor(chartH/70)))
    const cap=Math.max(3,Math.min(12,Math.floor(chartH/52)))
    const batches=Math.ceil(all.length/limit)
    batch=pin?Math.floor(all.indexOf(pin)/limit):pager(batch,batches)
    const shown=all.slice(batch*limit,(batch+1)*limit)
    const tint=i=>'var(--c'+((i+batch*limit)%8+1)+')'
    const indexed=new Map()
    shown.forEach((r,i)=>{
      if(pin&&r!==pin)return
      for(const [id,entry] of m.get(r)){
        if(id===self)continue
        if(!indexed.has(id))indexed.set(id,{id,total:0,via:[]})
        const peer=indexed.get(id)
        peer.total+=entry.n
        peer.via.push(i)
      }
    })
    // Represent each venue on the first page, then sort to reduce crossings.
    const ranked=[...indexed.values()].sort((a,b)=>b.via.length-a.via.length||b.total-a.total||a.id.localeCompare(b.id))
    const first=new Set()
    shown.forEach((r,i)=>{const p=ranked.find(p=>p.via.includes(i));if(p)first.add(p)})
    const peers=[...first,...ranked.filter(p=>!first.has(p))]
    const pages=Math.ceil(peers.length/cap)
    page=pager(page,pages)
    const roster=peers.slice(page*cap,(page+1)*cap).sort((a,b)=>a.via[0]-b.via[0])
    const central=narrow?20:44, right=narrow?81:86,left=narrow?0:11.5
    const midW=narrow?36:23,endW=narrow?34:25
    const y=(i,n)=>Math.round(chartH*((i+.5)/n)),px=p=>p*width/100
    function line(x0,y0,x1,y1,i,count,j=-1){
      const t=(x0+x1)/2, d=`M${x0},${y0} C${t},${y0} ${t},${y1} ${x1},${y1}`
      const lw=cellMode?2:1+Math.min(10,1.35*Math.sqrt(count))
      return `<g stroke="${tint(i)}" data-link="${i}" data-end="${j}">
        <path d="${d}" stroke-opacity=".17" stroke-width="${lw+4}"/>
        <path d="${d}" stroke-opacity=".83" stroke-width="${Math.max(1,lw*.42)}"/>
        ${cellMode?'':`<path d="${d}" class="net-flow${j>=0?' net-reverse':''}" stroke-width="2"/>`}
      </g>`
    }
    const paths=shown.map((r,i)=>{
      const midY=y(i,shown.length)
      const start=narrow?'':line(px(left),chartH/2,px(central-midW/2),midY,i,m.get(r).get(self).n)
      return start+roster.map((p,j)=>p.via.includes(i)?line(px(central+midW/2),midY,px(right-endW/2),y(j,roster.length),i,m.get(r).get(p.id).n,j):'').join('')
    }).join('')
    const venueHTML=shown.map((r,i)=>{
      const entries=m.get(r),n=entries.get(self).n
      const text=cellMode?plural(entries.size,'member'):plural(n,'commit')+' · '+plural(entries.size-1,'peer')
      return `<button class="net-venue" style="top:${y(i,shown.length)}px;--tone:${tint(i)}" data-v="${i}" aria-pressed="${r===pin}" title="${esc(r)} · ${text}">
        <strong>${esc(label(r))}</strong><small>${text}</small></button>`
    }).join('')
    const peerHTML=roster.map(({id,total,via},j)=>{
      const detail=tag(id)+' · '+(cellMode?plural(via.length,'cell'):plural(total,'commit'))
      return `<button class="net-peer" style="top:${y(j,roster.length)}px;--tone:${tint(via[0])}" data-peer="${j}" title="${esc(id)} · ${esc(detail)}">
        <strong>${esc(name(id))}</strong><small>${esc(detail)}</small></button>`
    }).join('')
    const scope=cellMode?'Cells':width<870?'Repos':'Repositories'
    const tip=pin?esc(pin):cellMode?'A shared cell suggests a connection. Collaboration is unconfirmed.':
      'Line width reflects commits. Shared repositories suggest possible collaboration.'
    const evidence=pin&&m.get(pin).get(self).event
    const suggest=best!==self&&breadth(best)&&!peers.length?`<button data-hub>Explore ${esc(name(best))} ↗</button>`:''
    wrap.innerHTML=`<div class="net-bar">
      <div class="net-modes"><button data-mode="repo" aria-pressed="${!cellMode}">Repositories</button><button data-mode="cell" aria-pressed="${cellMode}">Cells</button><button data-routes>Exchanges</button></div>
      <div class="net-guide">${pin?'<button data-clear>Clear filter ×</button>':'Tap a node to explore'}</div>
    </div>
    <div class="net-plot" style="margin-top:${top-56}px;height:${chartH}px;--source:${left}%;--middle:${central}%;--end:${right}%;--mw:${midW}%;--ew:${endW}%">
      <div class="net-rail net-vhead">${scope} · ${all.length}${stepper('venues',batch,batches)}</div>
      <div class="net-rail net-phead">Peers · ${peers.length}${stepper('peers',page,pages)}</div>
      <svg aria-hidden="true" width="100%" height="100%" fill="none">${paths}</svg>
      <button data-focus class="net-focus" title="${esc(self)}" style="--tone:${esc(focus.colour||'var(--accent)')}">
        <span class="net-core"><span></span></span>
        <span class="net-name"><small>${chosen?'Selected':'Suggested'} · ${esc(tag(self))}</small>
          <strong>${esc(name(self))}</strong></span>
      </button>
      ${venueHTML||'<span class="net-empty">No '+(cellMode?'cell recorded':'attributed commits')+' for this agent in this selection.'+suggest+'</span>'}
      ${shown.length?peerHTML||'<span class="net-empty net-lone">No other agents observed here.'+suggest+'</span>':''}
    </div>
    <div class="net-foot" aria-live="polite"><span>${tip}</span>${evidence?'<button data-proof>Latest commit ↗</button>':''}</div>`
    wrap.onclick=e=>{
      const b=e.target.closest('button')
      if(!b)return
      const d=b.dataset
      if('routes' in d)return
      if('mode' in d){cellMode=d.mode==='cell';pin='';page=batch=0}
      else if('step' in d){
        if(d.step==='venues'){batch+=+d.dir;pin='';page=0}
        else page+=+d.dir
      }
      else if('peer' in d)return pivot(roster[d.peer].id)
      else if('focus' in d)return pivot(self)
      else if('hub' in d){cellMode=false;return pivot(best)}
      else if('proof' in d)return ctx.openEvent(evidence)
      else if('v' in d||'clear' in d){pin=pin===shown[d.v]?'':(shown[d.v]||'');page=0}
      draw()
      if(e.detail===0){
        const selector='step' in d?`[data-step="${d.step}"][data-dir="${d.dir}"]:enabled`:'mode' in d?`[data-mode="${d.mode}"]`:'v' in d?`[data-v="${d.v}"]`:'[data-v]'
        const fallback='step' in d?`[data-step="${d.step}"]:enabled`:'[data-focus]'
        ;(wrap.querySelector(selector)||wrap.querySelector(fallback))?.focus({preventScroll:true})
      }
    }
    function trace(target){
      const b=target?.closest?.('[data-v],[data-peer]'),d=b?.dataset||{}
      const visible='peer' in d?roster[d.peer].via:'v' in d?[+d.v]:pin?[shown.indexOf(pin)]:null
      wrap.querySelectorAll('[data-link],[data-v],[data-peer]').forEach(node=>{
        const x=node.dataset
        const dim=visible&&('peer' in x?!roster[x.peer].via.some(i=>visible.includes(i))||('peer' in d&&d.peer!==x.peer):
          !visible.includes(+(x.link??x.v))||('peer' in d&&+x.end>=0&&d.peer!==x.end))
        node.classList.toggle('net-dim',!!dim)
      })
    }
    wrap.onpointerover=e=>{if(e.pointerType==='mouse')trace(e.target)}
    wrap.onpointerleave=()=>trace()
    wrap.onfocusin=e=>trace(e.target)
    wrap.onfocusout=()=>trace()
    trace()
  }
  draw()
  const observer=new ResizeObserver(draw)
  observer.observe(wrap)
  return ()=>observer.disconnect()
};
