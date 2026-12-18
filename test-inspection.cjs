const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const canvas=createCanvas(1280,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
vm.runInContext(`
home();skip66();cfg.cash=2000000;buy20(revId);
for(const id of [42,43])for(const hz of [30,60,90,120]){
 select20(id);open64('garage');animate68(0);
 const controls=rows64().find(row=>row[0]==='Осмотр');
 const step=()=>{let prev=orbit;updateLook(1/hz);animate68(1/hz);assert(abs(orbit-prev)<6/hz)};
 for(let i=0;i<4;i++){
  const start=orbit;controls[i+1].fn();assert.equal(orbit,start);
  for(let j=0;j<hz;j++)step();
  assert(abs(delta(orbit+.84-[1.23,-1.23,2.45,.58][i]))<1e-6);
  assert(!inspectionMove);rendering(1/hz);
 }
 controls[5].fn();
 for(const i of [1,2,3,4]){let start=orbit;controls[i].fn();assert.equal(orbit,start);for(let j=0;j<hz*.2;j++)step()}
 orbitBy(.12,.22);assert(!inspectionMove);
 for(let i=0;i<hz*3;i++)step();
 focusPanel(PI);home();animate68(0);updateLook(.016);assert(!inspectionMove)
}
console.log('PASS both cars, 4 panels, retarget, drag and exit, 30/60/90/120Hz')
`,env)
