const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const canvas=createCanvas(1280,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
vm.runInContext(`
home();skip66();
for(const fps of [30,60,90,120]){
 garagePreset(0);homeIdle=1.2;
 for(let i=0;i<36*fps;i++){
  const before=orbit;updateLook(1/fps);
  assert(Math.abs(delta(orbit-before)-TAU/36/fps)<1e-8)
 }
 assert(Math.abs(orbit)<1e-7);
 drag={};orbitBy(1,.3);const held=orbit;
 for(let i=0;i<fps*2;i++)updateLook(1/fps);
 drag=null;
 for(let i=0;i<fps*1.5;i++)updateLook(1/fps);
 assert(Math.abs(orbit-held)<1e-8);
 for(let i=0;i<fps*2;i++)updateLook(1/fps);
 assert(orbit>held&&garageLift===0);
}
for(let id of [42,43]){cfg.model=id;for(let i=0;i<8;i++){orbit=i*PI/4;rendering(1/60);assert(eye.every(Number.isFinite))}}
open64('garage');updateLook(.1);assert.equal(orbit,0)
`,env)
