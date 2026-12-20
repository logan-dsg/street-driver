const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const canvas=createCanvas(1280,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
vm.runInContext(`
home();start(4);count=0;traffic.length=0;
function roofCase(p,sign,speed){
 const dt=1/120,c=spec(),startAt=50;
 rollClock73=startAt;
 Object.assign(p,{tumbling:true,bank:sign*PI,v:sign*speed,sway:2,lift:0,nod:0,roofTime:0,rightAt73:null,righting:null});
 if(vehiclePhysics){
  vehiclePhysics.startFlight(p,c);
  vehiclePhysics.hull.body.setRotation({x:0,y:0,z:sign,w:0},true);
 }
 input.gas=1;input.left=false;
 stepImpact(p,c,dt);
 assert.equal(p.rightAt73,startAt+3,'timer starts when overturned with gas held');
 let peak=0;
 for(let k=1;k<=360;k++){
  rollClock73=startAt+k*dt;
  const previous=p.bank;
  stepImpact(p,c,dt);peak=max(peak,p.lift);
  assert(Number.isFinite(p.bank)&&p.lift>=0);
  if(k===120)assert(abs(p.v)>speed*.5&&abs(p.v)<speed&&p.sway>0);
  if(k===300){assert(p.righting,'visible righting before the deadline');assert(abs(delta(p.bank-previous))<.1)}
  assert.equal(p.tumbling,k<360,'no premature or late recovery');
 }
 assert.equal(input.gas,1);assert(peak>.23);
 assert.equal(p.bank,0);assert.equal(p.nod,0);assert.equal(p.lift,0);assert.equal(p.rightAt73,null);
 if(vehiclePhysics)assert.equal(vehiclePhysics.flying,null);
 input.gas=0;
 console.log('PASS roof slide and 3-second recovery without steering input',sign,speed)
}
for(const sign of [-1,1]){
 home();start(4);count=0;traffic.length=0;roofCase(player,sign,26)
}
home();cfg.cash=2000000;assert(buy20(revId));cfg.flow=0;cfg.bend63=0;cfg.hill63=0;start(4);count=0;traffic.length=0;
roofCase(player,1,35);
`,env)
