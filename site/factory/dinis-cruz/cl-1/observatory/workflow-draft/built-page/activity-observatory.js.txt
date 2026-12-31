// Loads data/snapshot.json (the public export), expands its compact events, then runs the views (CODE_HERE).
const BASE='/observatory/data/';
fetch(BASE+'snapshot.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return r.json()}).then(S=>{
 const GH='https://github.com/',kinds=['commit','decision'];
 const D={now:S.now,from:S.from,last_full:S.last_full,agents:S.agents,links:S.links,coverage:S.coverage,cells:S.cells,
  events:S.events.map((x,i)=>{const repo=S.repos[x[3]]||'',k=kinds[x[1]];return {id:String(i),time:x[0],kind:k,agent:x[2]<0?'':S.agents[x[2]].id,repo,title:x[5],
   source:x[4]?GH+repo+(x[1]?'/blob/dev/':'/commit/')+x[4]:'',session:'',to:'',origin:x[1]?'Decisions':'GitHub'}})};
 if(!D.events.length)D.events.push({id:'0',time:S.now,kind:'note',agent:'',repo:'',title:'No records yet',source:'',session:'',to:'',origin:'Observatory'});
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

;
const cam={x:0,y:0,z:1};
let dust;
function makeDust(){
 const canvas=document.createElement('canvas'),gl=canvas.getContext('webgl',{preserveDrawingBuffer:true});if(!gl)return null;
 const prog=gl.createProgram();
 for(let [kind,code] of [[gl.VERTEX_SHADER,'attribute vec3 p;attribute vec4 c;varying vec4 col;void main(){gl_Position=vec4(p.xy,0.,1.);gl_PointSize=p.z;col=c;}'],[gl.FRAGMENT_SHADER,'precision mediump float; varying vec4 col; void main(){vec2 d=gl_PointCoord-.5;float a=col.a*exp(-dot(d,d)*21.);gl_FragColor=vec4(col.rgb*a,a);}']]){
 let sh=gl.createShader(kind);gl.shaderSource(sh,code);gl.compileShader(sh);gl.attachShader(prog,sh)}
 gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))return null;gl.useProgram(prog);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());for(let [k,n,offset] of [['p',3,0],['c',4,12]]){let i=gl.getAttribLocation(prog,k);gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,28,offset)}
 gl.enable(gl.BLEND);return (w,h,data,light)=>{canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT);gl.blendFunc(gl.ONE,light?gl.ONE_MINUS_SRC_ALPHA:gl.ONE);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STREAM_DRAW);gl.drawArrays(gl.POINTS,0,data.length/7);return canvas}
}
views.galaxy=(el,c)=>{
 if(!c.agents.length){el.innerHTML='<div class="list"><h2>No matching labels</h2><p>Clear the search or try a wider time window. A gap does not establish inactivity.</p></div>';return}
 el.innerHTML=`<canvas id="sky" aria-label="Galaxy by account"></canvas><div id="groups"></div><div class="census"><small>ACCOUNT ATLAS</small><strong>${fmt(c.agents.length)}</strong>　agent labels<p>${fmt(c.events.length)} records · ${new Set(c.agents.map(a=>a.account).filter(Boolean)).size} accounts</p></div><div class="zoom"><button aria-label="Zoom in">+</button><button aria-label="Zoom out">−</button><button aria-label="Reset">⊙</button></div><div class="hint">Size reflects records · Hollow stars have no dated record · Drag to pan</div><button class="tag" id="cross" data-routes>Replay exchanges　›</button><div id="tip" hidden></div>`;
 const sky=$('#sky'),g=sky.getContext('2d'),tip=$('#tip'),groups=$('#groups'),style=getComputedStyle(document.body),col=k=>style.getPropertyValue(k).trim(),light=['Daylight','Sand'].includes(c.theme);
 if(dust===undefined)dust=makeDust();
 let points=[],width,height,active=true;
 const layout={'cl-2':[.49,.48,.265,-.29,.47,.47],'cl-1':[.745,.215,.157,.4,.71,.17],'cl-8':[.194,.46,.192,.40,.23,.28],'cl-4':[.29,.796,.155,-.42,.245,.687],'cl-3':[.63,.803,.144,.3,.59,.832],'cl-6':[.84,.56,.17,-.56,.805,.615],Unknown:[.37,.154,.114,-.12,.82,.35],Other:[.095,.77,.065,.35,.16,.865]};
 const buckets=new Map(),counts=new Map();for(let e of c.events)counts.set(e.agent,(counts.get(e.agent)||0)+1);
 for(let a of c.agents){let k=layout[a.account]?a.account:a.account?'Other':'Unknown';if(!buckets.has(k))buckets.set(k,[]);buckets.get(k).push(a)}
 function draw(){
 if(!active)return;let w=width=el.clientWidth,h=height=el.clientHeight;if(!w||!h)return;
 let d=Math.min(devicePixelRatio||1,2),z=cam.z,tall=h>w*.94,unit=Math.min(w/1.48,h)*(tall?1.42:1),scale=Math.max(.72,Math.min(1.5,unit/690));
 sky.width=w*d;sky.height=h*d;g.setTransform(d,0,0,d,0,0);groups.replaceChildren();points=[];let arr=[],centres=[],seed=712;
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const star=(x,y,size,rgb,o)=>arr.push(x/w*2-1,1-y/h*2,size*d,...rgb,o);
 for(let j=0;j<2800;j++)star(rand()*w,rand()*h,1+rand()*2.7,[.78,.86,1],rand()*.63);
 for(let [k,members] of buckets){
 let [u,v,r,t,p,q]=layout[k];if(tall){u=p;v=q}if(buckets.size===1){u=v=.5;r=.47}
 let x=w*(.5+(u-.5)*z)+cam.x,y=h*(.5+(v-.5)*z)+cam.y,R=r*unit*z,color=col(members[0].colour.slice(4,-1)),rgb=[1,3,5].map(j=>parseInt(color.slice(j,j+2),16)/255);
 centres.push({x,y,R,t,color});
 const project=(a,b)=>[x+R*(a*Math.cos(t)-b*Math.sin(t)),y+R*(a*Math.sin(t)+b*Math.cos(t))];
 for(let j=1;j<=6;j++)star(x,y,R*j*.75,rgb,light?.034:.088);
 for(let j=0;j<Math.min(7400,500+members.length*31);j++){let r=rand()**.75,a=j%3*2.094+r*5+(rand()+rand()-1)*.9;star(...project(r*Math.cos(a),r*.58*Math.sin(a)+(rand()-.5)*.11),(1+rand()**2*3.6)*scale*Math.sqrt(z),rgb,.09+rand()**2*.57)}
 members.forEach((a,i)=>{let l=.12+.88*Math.sqrt((i+.4)/(members.length+1)),angle=i*2.39996+l*4.7+rand()*.43,[px,py]=project(Math.cos(angle)*l,Math.sin(angle)*l*.59+(rand()-.5)*.15),n=counts.get(a.id)||0,s=(1.55+.39*Math.log2(1+n))*scale*Math.sqrt(z);points.push({a,x:px,y:py,n,s,color});if(n)star(px,py,s*8,rgb,.7)});
 const b=document.createElement('button');b.className='cluster';b.style.cssText='--tone:'+color+';left:'+Math.min(w-52,Math.max(52,x))+'px;top:'+Math.max(19,y-R*(.63+Math.abs(Math.sin(t))*.18)-20)+'px';b.hidden=x<0||x>w||y<0||y>h;b.innerHTML=dot(members[0])+esc(k)+' <span>'+members.length+'</span>';b.onclick=()=>show('<small>ACCOUNT GROUP</small><h2>'+esc(k)+' · '+members.length+'</h2>'+members.map(a=>who(a.id)).join(''));groups.append(b)
 }
 if(dust)g.drawImage(dust(sky.width,sky.height,arr,light),0,0,w,h);
 for(let {x,y,R,t,color} of centres){
 g.strokeStyle=color+'43';g.lineWidth=.75;for(let s of [.6,.9,1.12,1.27]){g.beginPath();g.ellipse(x,y,R*s,R*s*.59,t,0,7);g.stroke()}
 const r=R*.36,grad=g.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,light?color:'#ffffff');grad.addColorStop(.13,color+'cc');grad.addColorStop(1,color+'00');g.fillStyle=grad;g.fillRect(x-r,y-r,r*2,r*2)}
 const pos=new Map(points.map(p=>[p.a.id,p]));for(let e of c.events){if(!e.to)continue;let a=pos.get(e.agent),b=pos.get(e.to);if(!a||!b||a.color===b.color)continue;g.strokeStyle=a.color+'66';g.beginPath();g.moveTo(a.x,a.y);g.quadraticCurveTo(a.x,(a.y+b.y)/2,b.x,b.y);g.stroke()}
 for(let {x,y,s,color,n,a} of points){g.strokeStyle=g.fillStyle=color;g.lineWidth=1;g.beginPath();g.arc(x,y,s,0,7);if(n)g.fill();else g.stroke();if(n>5&&!light){g.fillStyle='#fafaff';g.beginPath();g.arc(x,y,s*.53,0,7);g.fill()}if(a.id===state.id){g.strokeStyle=col('--ink');g.beginPath();g.arc(x,y,s+7,0,7);g.stroke()}}
 }
 const near=(x,y)=>{let best,dist=16;for(let p of points){let d=Math.hypot(x-p.x,y-p.y);if(d<dist){dist=d;best=p}}return best};
 function zoom(f,x=width/2,y=height/2){let z=cam.z;cam.z=Math.min(6,Math.max(.65,z*f));cam.x=(cam.x-x+width/2)*cam.z/z+x-width/2;cam.y=(cam.y-y+height/2)*cam.z/z+y-height/2;draw()}
 $('.zoom').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{if(i===2){Object.assign(cam,{x:0,y:0,z:1});draw()}else zoom(i?1/1.4:1.4)});
 let touch=new Map(),moved=false,span=()=>{let [a,b]=touch.values();return Math.hypot(a.x-b.x,a.y-b.y)};
 sky.onpointerdown=e=>{sky.setPointerCapture(e.pointerId);touch.set(e.pointerId,{x:e.offsetX,y:e.offsetY});moved=touch.size>1;tip.hidden=true};
 sky.onpointermove=e=>{let x=e.offsetX,y=e.offsetY,p=touch.get(e.pointerId);if(!p){let n=near(x,y);tip.hidden=!n;if(n){tip.style.left=Math.max(0,Math.min(width-220,x+14))+'px';tip.style.top=Math.max(0,y-62)+'px';tip.textContent=n.a.id+' · '+n.n+' records'}return}
 let d=touch.size===2?span():0;if(!moved&&Math.hypot(p.x-x,p.y-y)<5)return;moved=true;touch.set(e.pointerId,{x,y});if(d)zoom(span()/d,x,y);else{cam.x+=x-p.x;cam.y+=y-p.y;draw()}};
 sky.onpointerup=e=>{touch.delete(e.pointerId);if(!moved){let p=near(e.offsetX,e.offsetY);if(p)c.select(p.a.id)}};sky.onpointercancel=e=>touch.delete(e.pointerId);sky.onpointerleave=()=>tip.hidden=true;sky.onwheel=e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.0015),e.offsetX,e.offsetY)};
 const ro=new ResizeObserver(()=>{if(width!==el.clientWidth||height!==el.clientHeight)draw()});ro.observe(el);draw();return ()=>{active=false;ro.disconnect()}
}

;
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

;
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

;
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

;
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
;init()
}).catch(e=>{const s=document.getElementById('stage');if(s)s.innerHTML='<div class="list"><h2>The data could not be loaded</h2><p>'+String(e.message||e).replace(/[<>&]/g,'')+'</p></div>';const b=document.getElementById('stamp');if(b)b.textContent='◷ No data'});
