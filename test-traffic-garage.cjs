const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const canvas=createCanvas(1280,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
vm.runInContext(`{
home();skip66();
const stock=new Set([grantaId,revId]);
const special=a=>a.utility63||a.taxi90||a.sport90||a.patrol80||a.cop;
const settings={land:1,lanes63:4,mix63:0,flow:true,density:22,patrol80:true,run60:0};
const random=Math.random,signatures=new Set();
for(let seed=1;seed<=12;seed++){
 Math.random=()=>seed/100;
 Object.assign(cfg,settings);
 start(4);
 const fresh=traffic.filter(a=>stock.has(a.model));
 assert.deepEqual(fresh.map(a=>vehicle(a).id).sort(),[grantaId,revId]);
 assert(fresh.every(a=>!special(a)));
 assert(traffic.some(a=>a.utility63)&&traffic.some(a=>a.taxi90)&&traffic.some(a=>a.patrol80));
 assert.equal(traffic.length,count63()+1);
 signatures.add(fresh.map(a=>a.serial62+':'+a.model).join(','));
}
assert(signatures.size>5,'traffic lineup is not varied');
Math.random=random;
for(const mix63 of [1,2]){
 Object.assign(cfg,settings,{mix63});start(4);
 if(mix63===2)assert(traffic.filter(a=>a.sign).every(a=>a.utility63));
 else assert(traffic.some(a=>a.model===grantaId)&&traffic.some(a=>a.model===revId));
}
Object.assign(cfg,settings);start(4,null,true);
assert(isJourney());assert(traffic.some(a=>a.model===grantaId)&&traffic.some(a=>a.model===revId));
home();Object.assign(cfg,settings);start(9);
assert(traffic.some(a=>a.model===grantaId)&&traffic.some(a=>a.model===revId));
for(let j=0;j<240;j++)driveExtra(1/120);
assert(traffic.every(a=>Number.isFinite(a.s+a.x+a.v)));
home();Object.assign(cfg,settings,{land:1});start(4);
for(const a of traffic.filter(a=>stock.has(a.model))){
 const startDraw=stats.draw;
 eye=bodyOrigin(a);drawCar(a,false);
 assert(stats.draw>startDraw);
 const detailedOrigin=eye;
 eye=[eye[0],eye[1],eye[2]+100];drawCar(a,false);
 assert(stats.draw>startDraw+1);eye=detailedOrigin;
 player.s=a.s+185;driveExtra(1/120);
 assert(stock.has(a.model)&&Number.isFinite(a.s+a.x+a.v));
}
home();start(5);assert.equal(traffic.length,1);assert.equal(traffic[0].model,5);
console.log('PASS random civilian garage models, density, filters, highway recycling, Journey, city and both model render paths');
}`,env);
