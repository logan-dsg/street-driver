const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const canvas=createCanvas(1280,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
vm.runInContext(`
for(let m=0;m<=10;m++){
 home();Object.assign(cfg,{assist:true,weather:0,highWeather:1,lanes63:2,flow:0,run60:0});
 start(m);count=0;bots.length=traffic.length=0;
 const p=player;p.x=-4.4;p.v=5;input.right=1;
 for(let i=0;i<500&&Math.abs(p.yaw)<3.02;i++){
   p.v=5;drive(1/120);
 }
 input.right=0;
 console.log(m,p.yaw.toFixed(2),p.x.toFixed(2),state);
 assert(Math.cos(p.yaw)<-.98);
 for(let i=0;i<120;i++){p.v=5;drive(1/120)}
 const s=p.s,heading=angle(s)+p.yaw;
 for(let i=0;i<240;i++){p.v=5;drive(1/120)}
 assert(p.s<s-9);
 assert(Math.abs(delta(angle(p.s)+p.yaw-heading))<.002);
 assert(state==='play');
}
console.log('PASS turns, opposing travel and heading');
`,env);
