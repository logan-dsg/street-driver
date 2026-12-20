const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const canvas=createCanvas(1280,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
vm.runInContext(`
home();start(4);count=0;traffic.length=0;inStudio=false;
function continuous(from,to){
 let prev;
 for(let m=from;m<=to;m+=3){
  const w=visualWeights31(m);
  assert(w.every(x=>Number.isFinite(x)&&x>=0&&x<=1));
  assert(abs(w.slice(0,5).reduce((a,b)=>a+b,0)-1)<1e-12);
  if(prev)for(let i=0;i<w.length;i++)assert(abs(w[i]-prev[i])<.021,'visual jump at '+m+' channel '+i);
  prev=w
 }
}
cfg.tour60=false;cfg.land=0;cfg.span=2;
continuous(0,18500);
for(const span of [0,1,2,3,4,7]){
 cfg.tour60=true;cfg.city60=0;cfg.span=span;
 continuous(0,16000)
}
cfg.tour60=true;cfg.city60=0;cfg.span=2;
const blend=visualWeights31(2400);assert(blend[5]>.35&&blend[5]<.65,'Tokyo neon blends at border');
const reference=visualWeights31(2425);distanceBase=1200;player.s=1225;
visualDistance31=NaN;
assert.deepEqual(visualFrameAt31(),reference);
distanceBase=2400;player.s=25;
assert.deepEqual(visualFrameAt31(),reference,'same look after 1.2 km rebase');
home();start(4,null,true);count=0;traffic.length=0;
continuous(0,12000);
const mesh=new Mesh();scenery56(mesh,1,20,1);
const data=mesh.data;
assert(data.length>0&&data.every(Number.isFinite));
let mixed=0;for(let n=0;n<data.length;n+=13)if(data[n+12]===30&&data[n+10]>0&&data[n+10]<1)mixed++;
assert(mixed>0,'terrain material receives continuously blended skin');
console.log('PASS visual continuity for regional, Tokyo and Journey boundaries; stable after world rebase; mixed terrain vertices');
`,env)
