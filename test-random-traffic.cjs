const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const canvas=createCanvas(1280,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
vm.runInContext(`{
home();skip66();
const map=()=>JSON.stringify(traffic.filter(a=>a.sign).map(a=>[a.s,a.x,a.v]));
const seed=Math.random,signatures=new Set();
let checks=0,minGap=Infinity;
for(const lanes63 of [0,1,2,3,4,5])for(const flow of [false,true])for(const mix63 of [0,2])for(const journey of [false,true])for(let i=1;i<=12;i++){
 Math.random=()=>i/31;home();
 Object.assign(cfg,{lanes63,flow,mix63,density:40,trafficSpeed:180,patrol80:false,rush63:false,day:1});
 start(4,null,journey);
 const pool=traffic.filter(a=>a.sign);
 assert.equal(pool.length,count63());
 signatures.add(map());
 for(let j=0;j<pool.length;j++){
  const a=pool[j];
  assert(a.trafficPace58>=.76&&a.trafficPace58<=1.24,'unplaced '+[lanes63,flow,mix63,journey,i,j]);
  assert(a.v*a.sign>0&&abs(a.s-player.s)>=34);
  assert(abs(a.x)<=half63(a.s)-1.3);
  for(const b of pool.slice(j+1))if(abs(a.x-b.x)<3.15){
   minGap=min(minGap,abs(a.s-b.s));
   assert(abs(a.s-b.s)>=16,'overlap at initial placement')
  }
 }
 checks++
}
assert(signatures.size>120);
Math.random=()=>.119;
home();Object.assign(cfg,{lanes63:4,flow:true,mix63:0,density:22,trafficSpeed:112,patrol80:false,rush63:false});
start(4);const before=map();home();Math.random=()=>.327;start(4);assert.notEqual(before,map());
const a=traffic[1],model=a.model,rest=traffic.slice();traffic=[a];const seen=new Set(),paces=new Set();
for(let i=0;i<70;i++){
 player.s=0;const fromBehind=i%2===0;
 a.s=fromBehind?-330:690;const speed=a.trafficPace58;time+=.5;
 driveExtra(1/120);
 assert.equal(a.model,model);assert.notEqual(speed,a.trafficPace58);
 assert(fromBehind?a.s>305&&a.s<410:a.s>-310&&a.s< -268);
 assert(a.v*a.sign>0&&abs(a.x)<=half63(a.s)-1.3);
 seen.add(a.s.toFixed(1));paces.add(a.trafficPace58)
}
assert(seen.size>=60&&paces.size===70);traffic=rest;
const lead=traffic[0],follower=traffic[2];traffic=[lead,follower];follower.sign=lead.sign=-1;follower.s=61;lead.s=48;lead.x=follower.x=2;follower.v=-39;lead.v=-14;
for(let i=0;i<120;i++){time+=1/120;keepTrafficRoom58(follower,1/120)}
assert(follower.v> -30&&follower.brake);
home();Math.random=()=>.111;start(9);const city=mapCity();
home();Math.random=()=>.888;start(9);assert.notEqual(city,mapCity());
assert(traffic.every(a=>(abs(a.x)>15||abs(a.s)>15)&&Number.isFinite(a.v)));
function mapCity(){return JSON.stringify(traffic.map(a=>[a.s,a.x,a.v]))}
Math.random=seed;
console.log('PASS '+checks+' highway lineups, minimum in-lane gap '+minGap.toFixed(1)+' m, 70 varied recycling events, spacing and city');
}`,env);
