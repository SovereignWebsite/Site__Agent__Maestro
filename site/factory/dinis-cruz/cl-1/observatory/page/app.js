const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,x=>'&#'+x.charCodeAt(0)+';'),short=s=>String(s).split('@')[0].replace(/^(cl|cg|mi|gpt)-\d+\./,''),views={},stage=$('#stage'),side=$('aside'),modal=$('dialog'),end=Date.parse(D.now),first=Date.parse(D.events.at(-1).time),state={view:'galaxy',cursor:end,hours:0,id:'',unit:'cell',group:''},map=new Map(D.agents.map(a=>[a.id,a])),fmt=n=>n.toLocaleString('en-GB'),date=t=>t?new Date(t).toLocaleString('en-GB',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit',timeZone:'UTC'}).replace(',',''):'Unknown';
let ctx,base,people,start,cleanup,loop;
const dot=a=>'<i class="dot" style="color:'+a.colour+'"></i>',who=id=>map.has(id)?'<button class="tag" data-person="'+esc(id)+'">'+dot(map.get(id))+esc(id)+'</button>':esc(id||'Unattributed'),link=(url,t)=>url?.startsWith('https://github.com/')?'<a target="_blank" rel="noreferrer" href=\"'+esc(url)+'\">'+esc(t)+' ↗</a>':esc(url),closeBtn='<button class="close" aria-label="Close">×</button>';
function show(html){stop();modal.innerHTML=closeBtn+html;if(!modal.open)modal.showModal();modal.scrollTop=0}
function openEvent(e){show('<small>'+esc(e.origin)+' / '+esc(e.kind)+'</small><h2>'+esc(e.title)+'</h2><p>'+esc(e.time)+'</p>'+who(e.agent)+(e.to?' → '+who(e.to):'')+'<p>'+esc(e.repo||'No repository given')+'</p>'+(e.source?link(e.source,'Inspect evidence'):''))}
function inspect(){
 const a=map.get(state.id);side.hidden=!a;if(!a)return;
 const log=D.events.filter(e=>e.agent===a.id),repos=[...new Set(log.filter(e=>e.kind==='commit').map(e=>e.repo))],ties=D.links.filter(r=>r[0]===a.id||r[1]===a.id);
 side.innerHTML=closeBtn+'<small>'+dot(a)+'AGENT RECORD</small><h2>'+esc(short(a.id))+'</h2><p>'+esc(a.id)+'</p>'+esc(a.role||'Role unknown')+'<h3>'+esc(a.account||'?')+' · '+esc(a.provider||'Unknown')+'</h3><p>Account by '+esc(a.basis)+(a.generation?' · generation '+a.generation:'')+'</p><small>LAST RECORD IN WINDOW</small>'+date(a.last)+' · '+a.records+' records<p>'+esc(a.work||'No sampled work subject')+'</p><small>DECLARED CELLS</small>'+(a.cells.map(k=>link('https://github.com/SovereignWebsite/'+k+'/blob/dev/now.md',D.cells[k]||k)).join(' · ')||'Unknown')+'<p><button class="tag" id="only">Isolate</button><button class="tag" id="trace">Trace network</button></p><details><summary>Repositories changed ('+repos.length+')</summary>'+repos.map(r=>'<p>'+esc(r)+'</p>').join('')+'</details><details><summary>Declared ties ('+ties.length+')</summary>'+ties.map(([p,q,k])=>'<p>'+esc(k)+(p===a.id?' → ':' ← ')+who(p===a.id?q:p)+'</p>').join('')+'</details><details><summary>Sources · '+(a.key?'key listed':'key unknown')+'</summary>'+a.sources.map(u=>'<p>'+link(u,u.split('/').slice(-2).join('/'))+'</p>').join('')+'</details><p>Latest records in view</p>'+ctx.events.filter(e=>e.agent===a.id&&e.t<=state.cursor).slice(0,15).map(e=>'<button class="tag" data-e="'+e.id+'">'+date(e.time)+' · '+esc(e.title)+'</button>').join('');
 side.scrollTop=0;$('#only').onclick=()=>{$('#q').value='='+a.id;refresh()};$('#trace').onclick=()=>{$('#q').value=$('#acct').value='';state.view='network';refresh()}
}
function select(id){stop();modal.close();state.id=id;render();inspect()}
function stop(){cancelAnimationFrame(loop);loop=0;$('#play').textContent='▶'}
function go(v){stop();state.view=v;render();inspect()}
function seek(f){state.cursor=Math.round(start+(end-start)*Math.min(1,Math.max(f,0)));render()}
function refresh(){
 stop();const q=$('#q').value.toLowerCase().trim(),acct=$('#acct').value;
 start=state.hours?end-state.hours*3600000:first;
 const pool=D.agents.filter(a=>!acct||(a.account||'?')===acct),allowed=new Set(pool.map(a=>a.id)),match=new Set(pool.filter(a=>q.startsWith('=')?a.id.toLowerCase()===q.slice(1):a.search.includes(q)).map(a=>a.id));
 base=D.events.filter(e=>e.t>=start&&(!acct||allowed.has(e.agent))&&(!q||match.has(e.agent)||(!q.startsWith('=')&&e.search.includes(q))));
 const hits=new Set(base.map(e=>e.agent));people=pool.filter(a=>match.has(a.id)||hits.has(a.id));if(!people.some(a=>a.id===state.id))state.id='';
 let bins=Array(150).fill(0);for(let e of base)bins[Math.min(149,Math.floor(150*(e.t-start)/(end-start)))]++;
 $('#rail svg').innerHTML=bins.map((n,i)=>{let h=1+36*Math.sqrt(n/Math.max(1,...bins));return '<rect x="'+4*i+'" width="2.8" y="'+(38-h)+'" height="'+h+'"/>'}).join('');
 state.group='';render();inspect()
}
function render(){
 cleanup?.();stage.replaceChildren();const v=state.view,tl=v==='timeline',events=tl?base:base.filter(e=>e.t<=state.cursor),hits=new Set(events.map(e=>e.agent)),agents=tl||(!state.hours&&state.cursor===end)?people:people.filter(a=>hits.has(a.id));
 ctx={agents,events,allAgents:D.agents,allEvents:D.events,selected:map.get(state.id),select,openEvent,theme:$('#theme').value,now:D.now,from:new Date(start).toISOString()};
 $('body>footer').hidden=tl||v==='routes';$('#clock').textContent=date(state.cursor);$('#seek').value=(state.cursor-start)/(end-start)*10000;
 document.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('on',b.dataset.view===(v==='routes'?'network':v)));
 document.querySelectorAll('[data-hours]').forEach(b=>b.classList.toggle('on',+b.dataset.hours===state.hours));
 cleanup=views[v](stage,ctx)
}
views.organisation=(el,c)=>{
 let groups=new Map();for(let a of c.agents)for(let k of state.unit==='cell'?(a.cells.length?a.cells:['?']):[a[state.unit]||'?']){if(!groups.has(k))groups.set(k,[]);groups.get(k).push(a)}
 const arr=groups.get(state.group)||c.agents;
 el.innerHTML='<section class="list"><div class="row"><h2>Agent directory</h2><select id="unit" aria-label="Group by">'+['cell','provider','account'].map(k=>'<option value="'+k+'" '+(k===state.unit?'selected':'')+'>By '+k+'</option>').join('')+'</select><select id="group" aria-label="Group"><option value="">All labels · '+c.agents.length+'</option>'+[...groups].sort(([a],[b])=>a.localeCompare(b)).map(([k,g])=>'<option value="'+esc(k)+'" '+(state.group===k?'selected':'')+'>'+esc(D.cells[k]||k)+' · '+g.length+'</option>').join('')+'</select></div><p>Declared in agent.json, cell.json and site/keys · select a label to inspect the evidence</p><div class="cards"></div><button class="tag" id="moreDir">Show more</button></section>';
 let i=0;function more(){$('.cards').insertAdjacentHTML('beforeend',arr.slice(i,i+60).map(a=>'<button class="card '+(state.id===a.id?'chosen':'')+'" data-person="'+esc(a.id)+'"><small>'+dot(a)+esc(a.account||'?')+' / '+esc(a.provider||'Unknown')+'</small><strong>'+esc(short(a.id))+'</strong><span>'+esc((a.role||a.id).slice(0,90))+'</span><small>Last in window · '+date(a.last)+'</small></button>').join(''));i+=60;$('#moreDir').hidden=i>=arr.length}more();$('#moreDir').onclick=more;$('#unit').onchange=e=>{state.unit=e.target.value;state.group='';render()};$('#group').onchange=e=>{state.group=e.target.value;render()}
};
function init(){
 for(let a of D.agents){a.colour='var(--c'+({'cl-1':1,'cl-2':2,'cl-3':3,'cl-4':4,'cl-6':6,'cl-8':7}[a.account]||(a.account?5:8))+')';a.search=[a.id,a.role,a.repo,a.account,a.provider,...a.cells].join(' ').toLowerCase()}
 for(let e of D.events){e.t=Date.parse(e.time);e.search=[e.title,e.repo,e.agent,e.to,e.kind].join(' ').toLowerCase()}
 $('nav').innerHTML=['galaxy','control','organisation','timeline','network'].map((v,i)=>'<button data-view="'+v+'"><b>'+['◎','ϟ','⌘','▥','⚯'][i]+'</b>'+['Galaxy','Mission Control','Organisation','Timeline','Network'][i]+'</button>').join('');
 $('#range').innerHTML=[0,1,24,168].map((n,i)=>'<button data-hours="'+n+'">'+['All','1h','24h','7d'][i]+'</button>').join('');
 for(let ac of [...new Set(D.agents.map(a=>a.account||'?'))].sort())$('#acct').add(new Option(ac==='?'?'Unknown':ac,ac));
 $('#theme').onchange=e=>{document.body.dataset.theme=e.target.value;render()};$('#q').oninput=$('#acct').onchange=refresh;$('#seek').oninput=e=>{stop();seek(e.target.value/10000)};$('#seek').onchange=inspect;$('#now').onclick=()=>{stop();seek(1);inspect()};
 $('#play').onclick=()=>{if(loop)return stop();const o=performance.now(),f=state.cursor===end?0:(state.cursor-start)/(end-start);let last=-500;$('#play').textContent='Ⅱ';function tick(t){if(t-last>180){seek(f+(t-o)/36000);last=t}if(state.cursor>=end)stop();else loop=requestAnimationFrame(tick)}loop=requestAnimationFrame(tick)};
 $('#stamp').textContent='◷ Public export · '+date(D.now)+' UTC';
 $('#info').onclick=$('#stamp').onclick=()=>show('<small>PUBLIC EXPORT · '+esc(date(D.now))+' UTC</small><h2>What the sky contains</h2><p>'+fmt(D.agents.length)+' identity labels, '+fmt(D.events.length)+' records since '+esc(date(D.from))+', '+fmt(D.coverage.length)+' public repositories and '+Object.keys(D.cells).length+' cell manifests. Updated daily from what changed (the last full rescan: '+esc(date(D.last_full))+').</p><p>Read from public GitHub repositories only: commit headlines with their Agent: trailer, agent.json, cell.json, site/keys and decision records. No session identifiers, no keys or fingerprints, no message bodies.</p><p>Observed means a name or action occurs in a source. A key listing does not verify a signature. Account prefixes and provider mappings can be inferred. Shared commits only suggest collaboration. Unrecorded activity is unknown.</p><p>Headlines are shown only for commits made by our published agents in our own organisations; other commits are counted. Only public repositories are read. To have an entry taken out (a name, or anything that should not be public), anyone named or affected may write to <a href="mailto:agent@riskmandate.ai">Contact us</a>; it is done within a day.</p><p><a href="'+BASE+'snapshot.json">The data</a> · <a href="'+BASE+'runs.jsonl">Run log</a> · <a href="'+BASE+'activity.json">The small file</a></p>')
 document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(b.classList.contains('close')){if(modal.open)modal.close();else select('')}if(d.view)go(d.view);if('hours'in d){state.hours=+d.hours;state.cursor=end;refresh()}if(d.person)select(d.person);if(d.e)openEvent(D.events.find(x=>x.id===d.e));if('routes'in d)go('routes')});
 refresh()
}
