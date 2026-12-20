const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const canvas=createCanvas(1280,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
vm.runInContext(`
home();start(4);count=0;traffic.length=0;const p=player;p.x=0;
for(let viewId=0;viewId<5;viewId++){
 cfg.cam=viewId;for(let sign of [-1,1]){
 p.cornerRate=sign*.7;p.turnView=0;p.v=14;p.yaw=p.slip=p.twist=0;resetCam();
 for(let k=0;k<8;k++)rendering(1/60);
 assert(p.turnView*sign>0);assert(delta(atan2(cam[6],cam[8])-angle(p.s))*sign>0)
 }}
for(let speed of [15,30,45]){
 p.v=0;let a=entity(-speed*speed/9-27,0,0);a.model=2;a.v=speed;a.sign=1;
 for(let k=0;k<2400;k++){
 a.v=followPlayer(a,a.v+3.8/120,0,-a.s,0,1/120);a.s+=a.v/120;
 }
 console.log(speed,a.s,a.v);assert(a.s< -5&&a.v<.1)
}
function observeImpact(p){
 const dt=1/120,startAt=60;
 let height=0,roll=0,deadline=null,frames=0,usedRapier=!!p.rapierFlight;
 for(;frames<=650&&p.tumbling;frames++){
  rollClock73=startAt+frames*dt;stepImpact(p,spec(),dt);
  height=max(height,p.lift);roll=max(roll,abs(p.bank));
  if(p.rightAt73!=null&&deadline===null)deadline=p.rightAt73;
  if(deadline!==null&&rollClock73<deadline-1e-8)assert(p.tumbling,'tip must not clear early');
  if(frames%60===0){rendering(1/60);assert(Number.isFinite(lastView.fov))}
 }
 assert(!p.tumbling,'collision eventually settles or uprights');
 if(deadline!==null)assert(abs(rollClock73-deadline)<dt+1e-6,'tip clears at the three-second deadline');
 assert.equal(p.bank,0);assert.equal(p.nod,0);assert.equal(p.lift,0);
 return {height,roll,deadline,usedRapier}
}
for(const dv of [5,13,20,28,34]){
 finishRoll(p);launchImpact(p,dv,.85,1);
 assert.equal(p.tumbling,dv>10,'weak impacts should not launch');
 const observed=observeImpact(p);
 console.log(dv,observed);
 assert(dv>10?observed.height>0:observed.height===0);
 if(dv>=28)assert(observed.deadline!==null&&observed.roll>1.5,'big oblique hit tips the car');
 if(dv>=28&&vehiclePhysics)assert(observed.usedRapier,'flight actually went through Rapier');
}
p.v=p.yaw=p.x=p.s=p.hit=0;
const striker=entity(0,0,0);striker.x=-1.5;striker.s=0;striker.model=2;striker.yaw=PI/2;striker.v=65;
collide58(p,striker);
assert(p.lastImpact?.dv>0&&p.tumbling);
const actual=observeImpact(p);
assert(actual.deadline!==null&&actual.roll>1.5);
if(vehiclePhysics)assert(actual.usedRapier);
console.log('PASS five views, following, lift and collision recovery');
`,env);
vm.runInContext(`
for(const sign of [-1,1]){
 home();cfg.smartCars=false;start(4);count=0;traffic.length=0;player.v=0;player.x=0;player.yaw=sign===1?0:PI;
 const car=entity(-90*sign,0,1);
 Object.assign(car,{v:sign*24,sign,model:2,lane:1,goal:1,yaw:sign<0?PI:0,serial62:1,temper90:1,moveAt:1000,slot80:1});
 cfg.lanes63=1;traffic.push(car);
 for(let k=0;k<1800;k++)drive(1/120);
 console.log('traffic',car.s,car.v,hits);assert(!hits&&abs(car.v)<.2&&abs(car.s)>5)
}
`,env)
