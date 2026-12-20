const {readFileSync}=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=readFileSync('index.html','utf8'),race=readFileSync('race.js','utf8');
const snippets=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
const loadCode=snippets.find(([,s])=>s.includes('window.streetLoad={')).at(1);
const declared=Number(html.match(/data-startup-count="(\d+)"/)[1]);
const scripts=[...html.matchAll(/<script data-startup src="([^"]+)"/g)];
assert.equal(declared,scripts.length);
assert.equal(new Set(scripts.map(([,s])=>s)).size,declared);
assert(html.indexOf('window.streetLoad={')<html.indexOf('<script data-startup'));
assert(html.includes('<progress')&&html.includes('id="load-portrait-percent"')&&html.includes('max="100"'));
function harness(){
 const ids=new Map(['load-percent','load-portrait-percent','load-line','load-phase','loading'].map(id=>[id,{style:{},remove(){this.removed=true}}]));
 const listeners={},queue=[];
 const document={documentElement:{dataset:{startupCount:String(declared)}},getElementById:id=>ids.get(id),addEventListener:(type,fn,capture)=>{assert(capture);listeners[type]=fn}};
 const context=vm.createContext({document,window:{},setTimeout:(fn,ms)=>queue.push({fn,ms}),ready:false});
 vm.runInContext(loadCode,context);
 const meter=ids.get('load-line'),percent=ids.get('load-percent'),portrait=ids.get('load-portrait-percent');
 return {meter,percent,portrait,ids,context,queue,api:context.window.streetLoad, fire:(type,target)=>listeners[type]({target})};
}
const script=()=>({tagName:'SCRIPT',hasAttribute:n=>n==='data-startup'});
const h=harness();h.api.screen();assert.equal(h.percent.textContent,'4%');
const one=script();h.fire('load',one);assert(h.meter.value>4);const mark=h.meter.value;
h.fire('load',one);h.fire('load',{tagName:'IMG'});assert.equal(h.meter.value,mark);
let previous=mark;
for(let i=1;i<declared;i++){
 h.fire('load',script());assert(h.meter.value>=previous&&h.meter.value<100);
 previous=h.meter.value;
}
assert.equal(h.meter.value,83);
h.api.assets();assert.equal(h.meter.value,88);assert.equal(h.portrait.textContent,'88%');
h.fire('load',script());assert.equal(h.meter.value,88);
assert.equal(h.queue.length,0,'do not fake progress with timers');
const firstFrame=race.split('\n').find(l=>l.includes('window.streetLoad.finish(load)')).trim();
assert(race.indexOf('window.streetLoad.finish(load)')>race.indexOf('drawUI(menu,dusk)'));
vm.runInContext(firstFrame,h.context);
assert.equal(h.meter.value,100);assert.equal(h.percent.textContent,'100%');assert.equal(h.portrait.textContent,'100%');
assert(h.context.ready&&h.queue[0].ms>=100);assert.equal(h.ids.get('loading').style.pointerEvents,'none');
h.queue.shift().fn();assert.equal(h.ids.get('loading').style.opacity,'0');assert(h.portrait.hidden);
h.queue.shift().fn();assert(h.ids.get('loading').removed);
const err=harness();err.api.screen();err.fire('error',script());err.api.assets();
assert.equal(err.meter.value,4);assert.match(err.ids.get('load-phase').textContent,/Не удалось/);
console.log('PASS tracked resources, monotonic % in portrait/landscape, failed-load state, 100% only at first frame');
