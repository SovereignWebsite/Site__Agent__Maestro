// Loads data/snapshot.json (the public export), expands its compact events, then runs the views (CODE_HERE).
const BASE='DATA_URL_HERE';
fetch(BASE+'snapshot.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return r.json()}).then(S=>{
 const GH='https://github.com/',kinds=['commit','decision'];
 const D={now:S.now,from:S.from,last_full:S.last_full,agents:S.agents,links:S.links,coverage:S.coverage,cells:S.cells,
  events:S.events.map((x,i)=>{const repo=S.repos[x[3]]||'',k=kinds[x[1]];return {id:String(i),time:x[0],kind:k,agent:x[2]<0?'':S.agents[x[2]].id,repo,title:x[5],
   source:x[4]?GH+repo+(x[1]?'/blob/dev/':'/commit/')+x[4]:'',session:'',to:'',origin:x[1]?'Decisions':'GitHub'}})};
 if(!D.events.length)D.events.push({id:'0',time:S.now,kind:'note',agent:'',repo:'',title:'No records yet',source:'',session:'',to:'',origin:'Observatory'});
 /*CODE_HERE*/
}).catch(e=>{const s=document.getElementById('stage');if(s)s.innerHTML='<div class="list"><h2>The data could not be loaded</h2><p>'+String(e.message||e).replace(/[<>&]/g,'')+'</p></div>';const b=document.getElementById('stamp');if(b)b.textContent='◷ No data'});
