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
