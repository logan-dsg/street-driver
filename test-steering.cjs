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
for(const gain of [0,1,2])for(const modeId of [1,2])for(const sizeId of [0,1,2])for(const place of [0,1,2]){
 cfg.touchGain=gain;cfg.touchMode=modeId;cfg.buttonSize=sizeId;cfg.touchPlacement=place;
 drawUI(false,false);
 const z=holds.find(h=>h.id==='steerTouch'),{cx,cy,radius:r}=z;
 assert(z.x>=0&&z.y+z.h<=720);
 for(const id of ['gas','nitro']){
  const h=holds.find(v=>v.id===id);sendSteer('down',id,h.x+h.w/2,h.y+h.h/2)
 }
 sendSteer('down',1,cx,cy-(modeId===1?r:0));sendSteer('move',1,cx+r,cy);
 assert(input.gas&&input.nitro&&input.turn>.49);
 drawUI(false,false);
 sendSteer('move',1,cx,cy-r);sendSteer('move',1,cx-r,cy);
 assert(input.turn<-.49);
 sendSteer('cancel',1,cx,cy);assert(!input.turn&&input.gas&&input.nitro);
 clearInput()
}
console.log('PASS 54 layouts, multitouch, cancellation, saved settings')
`,env)
