const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const canvas=createCanvas(1280,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
vm.runInContext(`
home();start(4);count=0;traffic.length=0;
for(const sign of [-1,1]){
 const p=player,c=spec(),dt=1/120;
 Object.assign(p,{tumbling:true,bank:sign*PI,v:sign*26,sway:2,lift:0,nod:0,roofTime:0});
 if(vehiclePhysics){
  vehiclePhysics.startFlight(p,c);
  vehiclePhysics.hull.body.setRotation({x:0,y:0,z:sign,w:0},true)
 }
 input.gas=1;
 for(let i=0;i<120;i++)stepImpact(p,c,dt);
 assert(abs(p.v)>14&&abs(p.v)<26&&p.sway>0);
 for(let i=0;i<2400;i++)stepImpact(p,c,dt);
 assert(p.tumbling&&!p.righting&&p.v===0);
 input.gas=0;
 for(let i=0;i<150;i++)stepImpact(p,c,dt);
 assert(!p.righting);input.left=true;stepImpact(p,c,dt);input.left=false;
 let ticks=0,peak=0;
 while(p.tumbling&&ticks<450){
  let prev=p.bank;stepImpact(p,c,dt);ticks++;
  assert(abs(delta(p.bank-prev))<.06&&p.lift>=0);peak=max(peak,p.lift)
 }
 assert(!p.tumbling&&ticks>=320&&peak>.23&&p.lift===0);
 console.log('PASS roof slide and recovery',sign,ticks,peak)
}
home();cfg.cash=2000000;assert(buy20(revId));cfg.flow=0;cfg.bend63=0;cfg.hill63=0;start(4);count=0;traffic.length=0;
Object.assign(player,{tumbling:true,v:35,bank:PI});
if(vehiclePhysics){vehiclePhysics.startFlight(player,spec());vehiclePhysics.hull.body.setRotation({x:0,y:0,z:1,w:0},true)}
for(let i=0;i<120;i++)drive(1/120);
console.log("Revuelto after 1s",player.s,player.v);assert(player.s>25&&player.v>18&&player.v<35&&player.tumbling);
for(let i=0;i<2400&&player.tumbling;i++)drive(1/120);assert(!player.tumbling);
`,env)
