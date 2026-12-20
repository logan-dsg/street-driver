const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const canvas=createCanvas(1280,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
vm.runInContext(`
home();skip66();cfg.cash=2000000;cfg.rims=0;
for(let id of [cfg.model,revId]){
home();if(id===revId)buy20(id);start(4);count=0;input.gas=1;
for(let i=0;i<300;i++)drive(1/120);rendering(.016);
let frames=[],out=[];
if(id===revId){for(let k of [5,6]){let fn=revMesh(k);revBuffers[k]=(o,r)=>{out.push([...r]);fn(o,r)}}}
else {let f=vazMesh(1),old=f.instances35;f.instances35=(o,r,more,n)=>{out.push([...r]);for(let j=0;j<3;j++)out.push([...more.slice(j*16,j*16+12)]);old(o,r,more,n)}}
for(let i=0;i<2;i++){out=[];drawCar(player,true);frames.push(out);drive(1/120);drive(1/120)}
assert.equal(frames[0].length,4);
frames[0].forEach((a,j)=>assert(Math.hypot(...a.map((v,k)=>v-frames[1][j][k]))>.01))
const c=spec(),probe={spin:2,driveSpin:0};
const front=wheelPhase(probe,c,true,true),rear=wheelPhase(probe,c,false,true);
probe.spin=-2;assert.equal(wheelPhase(probe,c,true,true),-front);
probe.driveSpin=.75;
assert.equal(wheelPhase(probe,c,false,true),-rear+.75);
assert.equal(wheelPhase(probe,c,true,true),-front+(c.drive==='AWD'?.75:0));
for(let rims of [1,2,3,4,0]){cfg.rims=rims;drawCar(player,true)}
console.log('PASS',id,'four wheels, reverse, slip and rim swaps')
}`,env)
