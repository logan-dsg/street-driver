const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const canvas=createCanvas(1280,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
vm.runInContext(`
assert.equal(cfg.auto60,false);
const fixed=new PerformanceManager();
for(const quality of [1,2,3]){
 cfg.quality=quality;cfg.fpsCap=4;cfg.eco=false;
 for(const scene of ['home','play','pause','play']){
  state=scene;
  for(let i=0;i<60;i++){
   assert.equal(fixed.tick((fixed.last||0)+220),120);
   fixed.observe(i<30?4:104);
   assert.equal(fixed.level,0);assert.equal(fixed.scale,1);assert(!fixed.compact);
  }
 }
}
cfg.auto60=true;cfg.quality=1;cfg.eco=false;cfg.fpsCap=0;state='home';
let manager=new PerformanceManager();
for(let t of [0,200,400,600])manager.tick(t);
assert(manager.compact);
state='play';assert.equal(manager.tick(620),30);
for(let i=0;i<33;i++)manager.observe(30);
assert(!manager.compact);
manager.observe(4);for(let i=0;i<90;i++)manager.observe(30);
assert(manager.compact);
cfg.auto60=false;cfg.quality=0;assert.equal(manager.tick(640),30);assert(manager.compact);
cfg.quality=3;cfg.fpsCap=4;assert.equal(manager.tick(660),120);assert(!manager.compact);
assert.equal(compactRev.length,revData.length);
assert.equal(compactVaz.length,vazData.length);
for(const [vs,ix] of compactRev.concat(compactVaz)){
 const count=atob(vs).length/14, indices=new Uint16Array(Uint8Array.from(atob(ix),c=>c.charCodeAt(0)).buffer);
 assert(Number.isInteger(count)&&count>0&&indices.length>0&&indices.length%3===0);
 for(const i of indices)assert(i<count);
}
console.log('PASS compact fallback, recovery, manual settings, all model indices')
`,env)
