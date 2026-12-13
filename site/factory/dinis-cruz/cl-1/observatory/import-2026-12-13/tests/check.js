try{
let n=0;
function test(ok,msg){if(!ok)throw Error(msg);n++}
for(let theme of ['Midnight','Twilight','Daylight','Sand','Lagoon']){
 $('#theme').value=theme;$('#theme').dispatchEvent(new Event('change'));
 for(let v of ['galaxy','network','organisation','timeline','control','routes']){go(v);test(stage.childElementCount,v);test(document.documentElement.scrollWidth<=innerWidth,'width '+v)}
}
go('galaxy');$('#cross').click();seekExchange(12.5);test(state.view==='routes','routes');go('organisation');$('.card').click();const id=state.id;test(!side.hidden,'inspector');go('timeline');test(state.id===id,'identity');select('');seek(.65);const time=state.cursor;go('control');test(state.cursor===time&&ctx.events.length<D.events.length,'time');$('#now').click();test(ctx.events.length===11713,'restore');$('#info').click();test(modal.open,'coverage');modal.close();go('galaxy');document.title='PASS '+n+' width '+innerWidth
}catch(e){document.title='FAIL '+e.message+e.stack.slice(0,140)}
