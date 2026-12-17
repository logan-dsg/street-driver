const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const canvas=createCanvas(1280,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
vm.runInContext(`
initAudio=()=>{};W=1280;H=720;home();state='options';const rows=rows64()[0];
rows[1].set(2);rows[2].set(2);rows[3].set(1);
const saved=JSON.parse(data.sv1);
assert.deepEqual([saved.touchMode,saved.touchGain,saved.touchPlacement],[2,2,1]);
home();start(4);count=0;hud.setPointerCapture=()=>{};
function sendSteer(type,id,x,y){
 hud['onpointer'+type]({clientX:x,clientY:y,pointerId:id,preventDefault(){}});
 readInput()
}
cfg.lanes63=4;cfg.flow=true;time=10;player.x=2;player.v=23;
const lead=Object.assign(entity(33,2,0),{v:21,slot80:1,sign:1,lane:4,goal:4,serial62:1,moveAt:999});
const other=Object.assign(entity(30,6,0),{v:22,slot80:2,sign:1});
traffic=[lead,other];drawUI(false,false);
function pushSignal(id){
 const h=holds.find(a=>a.id===id);assert(h);
 sendSteer('down',id,h.x+40,h.y+40)
}
pushSignal('beam');assert(high60(player)&&lead.request);
time+=.6;assert(high60(player));merge80(lead,.01);
assert.equal(lead.slot80,1);
sendSteer('up','beam',0,0);assert(!high60(player));
lead.request=0;traffic.pop();
let stops=0;
ac={currentTime:1,createGain:()=>({connect(){},gain:{linearRampToValueAtTime(){},setTargetAtTime(){}}}),createOscillator:()=>({frequency:{},connect(){},start(){},stop(){stops++}})};
cfg.sound=true;pushSignal('horn');assert(activeHorn&&lead.request);pushSignal('rear');assert(backLook);
time+=.6;merge80(lead,.01);assert.equal(lead.slot80,2);assert.equal(lead.x,2);
for(let i=0;i<420;i++){let x=lead.x;time+=1/120;merge80(lead,1/120);assert(abs(lead.x-x)<.034)}
assert(abs(lead.x-6)<.12);assert.equal(stops,0);
sendSteer('cancel','horn',0,0);assert(!activeHorn&&backLook);assert.equal(stops,2);
sendSteer('up','rear',0,0);assert(!backLook);
console.log('PASS beam, held horn, mirror, occupied lane, smooth yield')
`,env)
