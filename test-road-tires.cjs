const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const M=Math,clamp=(x,a,b)=>M.max(a,M.min(b,x)), mix=(a,b,k)=>a+(b-a)*k,delta=x=>M.atan2(M.sin(x),M.cos(x)),damp=(a,b,k,dt)=>mix(a,b,1-M.exp(-k*dt)),ease=x=>{const a=clamp(x,0,1);return a*a*(3-2*a)};
const sandbox={...Object.fromEntries(['abs','min','max','sqrt','sin','cos','atan2','hypot','exp'].map(k=>[k,M[k]])),Math,clamp,mix,delta,ease,damp,levels20:()=>Array(10).fill(0),time:2,console};
vm.createContext(sandbox);
const simulate=vm.runInContext(fs.readFileSync('dynamics.js','utf8')+'\nroadTires71',sandbox);
const car={grip:1,axles:[-1.22,1.29],size:1,height:1.45,width:.95,mass:1500,drive:'RWD'}, tune={front:.52,inertia:1};
function run({v=23,target=.21,mu=1,acc=0,hand=0,seconds=3,steps=120,tumbling=false}={}){
 const p={v,yaw:0,hand69:hand,tumbling};let x=0,z=0;
 for(let i=0;i<seconds*steps;i++){const b=simulate(p,car,tune,target,acc,mu,1/steps);x+=b.x;z+=b.z;}
 assert([x,z,p.yaw,p.tireLat71,p.tireYaw71].every(Number.isFinite));
 return {x,z,p};
}
const dry=run(),wet=run({mu:.48}),straight=run({target:0}),brake=run({acc:-9}),reverse=run({v:-3,target:-.27}),slide=run({hand:1,mu:.78}),roll=run({tumbling:true}),crawl=run({v:2.8,target:.31,seconds:1});
for (const [name,r] of Object.entries({dry,wet,straight,brake,reverse,slide,roll,crawl})) console.log(name,...[r.x,r.z,r.p.yaw,r.p.tireLat71,r.p.tireYaw71].map(x=>x.toFixed(3)));
assert(dry.x>10&&dry.p.yaw>.4&&dry.p.yaw<.85);
assert(wet.x<dry.x&&wet.p.yaw<dry.p.yaw);
assert(brake.x<dry.x);
assert(straight.x===0&&straight.p.yaw===0&&straight.z>68);
assert(reverse.p.yaw<0&&reverse.z<0);
assert(Math.abs(slide.p.tireLat71)>Math.abs(dry.p.tireLat71)+.5);
assert(roll.x===0&&roll.p.yaw===0);
assert(crawl.p.yaw>.15&&crawl.p.yaw<.40);
function frameRun(fps){
 const p={v:24,yaw:0,hand69:0};let steps=0,x=0,z=0;
 for(let f=0;f<fps*4;f++){
  for(let i=0;i<120/fps;i++){
   const turn=steps<150?.22:steps<245?-.16:0;
   const m=simulate(p,car,tune,turn,steps>380?-5:0,steps<360?1:.73,1/120);
   x+=m.x;z+=m.z;steps++;
  }
 }
 return [x,z,p.yaw,steps];
}
assert.deepStrictEqual(frameRun(30),frameRun(120));assert.deepStrictEqual(frameRun(60),frameRun(120));
const {p}=run({hand:1,mu:.72});p.hand69=0;
for(let i=0;i<240;i++) simulate(p,car,tune,0,0,1,1/120);
console.log("recovery",p.tireLat71,p.tireYaw71);
assert(Math.abs(p.tireLat71)<.5&&Math.abs(p.tireYaw71)<.07);
for(const drive of ['RWD','FWD','AWD'])for(const v of [-12,.001,1,2,3,7,22,48,95])for(const grip of [.24,.6,1,1.7]){
 const p={v,yaw:0,hand69:.2};
 for(let i=0;i<280;i++){let m=simulate(p,{...car,drive},tune,i%100<50?.32:-.32,i%160<80?-11:13,grip,1/120);assert(Number.isFinite(m.x+m.z+p.yaw));assert(Math.abs(p.tireLat71)<=Math.max(2,Math.abs(v)*.28)+1e-6)}
}
(async()=>{
 const R=await import('./rapier.mjs');await R.init();
 const Physics=vm.runInContext(fs.readFileSync('physics.js','utf8')+'\nVehiclePhysics',sandbox);
 const engine=new Physics(R);
 const w=engine.contacts;assert(w&&engine.pair.length===2);
 const a={v:15,yaw:0,slip:0,twist:0,spinRate:0,kx:0,kz:0},b={v:0,yaw:0,slip:0,twist:0,spinRate:0,kx:0,kz:0};
 sandbox.player=a;a.sway=0;
 const A={a,w:.95,l:2.2,im:1/1500},B={a:b,w:.95,l:2.2,im:1/1500};
 assert(engine.solve(A,B,0,3.95,0,15,0,0)>0);assert(a.v<15&&b.kz>0);
 console.log('PASS: dry/wet braking, steering, low speed, reverse, drift recovery, fixed step, Rapier contact');
})().catch(e=>{console.error(e);process.exitCode=1})

{
 const hits=[];
 const world={...sandbox,layout:1,wet:0,wx:{snow:0},input:{},cfg:{failure60:false,esp:true},time:10,delay:0,vehiclePhysics:null,vehicle:a=>a.car,spec:()=>car,visual67:()=>true,half63:()=>9,hit:(...args)=>hits.push(args),journey:0,wrap:(x,m)=>((x%m)+m)%m,lengthM:800};
 vm.createContext(world);
 const contact=fs.readFileSync('contact.js','utf8');
 const city=fs.readFileSync('expansion.js','utf8');
 const cityBounds=city.slice(city.indexOf('function atCity'),city.indexOf('function siteDist'));
 const cityDrive=city.slice(city.indexOf('function cityDrive'),city.indexOf('function driveExtra'));
 const {collide58,solidHit71,bound58,impactVelocity,launchImpact,contactImpulse71,cityMove}=vm.runInContext(contact+'\n'+cityBounds+'\n'+cityDrive+'\n({collide58,solidHit71,bound58,impactVelocity,launchImpact,contactImpulse71,cityMove:cityDrive})',world);
 const make=(x,s,v,yaw=0,mass=1500)=>({x,s,v,yaw,car:{...car,mass},slip:0,twist:0,spinRate:0,kx:0,kz:0,ox:0,oz:0,sway:0,tireLat71:0,lift:0,hazard:0,impactTime:0,dentF:0,dentB:0,dentL:0,dentR:0});
 const energy=(a,b)=>a.car.mass*M.hypot(...impactVelocity(a))**2/2+b.car.mass*M.hypot(...impactVelocity(b))**2/2;
 let a=world.player=make(0,0,20), b=make(0,4.55,0,0,2150);
 let before=energy(a,b);collide58(a,b);
 assert(a.v<20&&b.kz>0&&energy(a,b)<before);
 assert(Math.abs(a.v*1500+b.kz*2150-30000)<1e-7);
 assert(Math.abs(a.spinRate)+Math.abs(b.spinRate)<1e-8,'centred bump must not spin');
 assert(a.lastImpact.dv>0&&a.lastImpact.closing===20);
 a=world.player=make(0,0,20);b=make(.80,4.45,5);
 before=energy(a,b);collide58(a,b);
 assert(a.v<20&&b.kz>0&&Math.abs(a.spinRate)>.15&&Math.abs(b.spinRate)>.15&&energy(a,b)<before,'off-centre contact transfers momentum with twist');
 a=world.player=make(0,0,20);b=make(0,4.55,21);
 collide58(a,b);assert(a.v===20&&b.kz===0,'no new impulse on separating vehicles');
 a=world.player=make(0,0,20);a.tireLat71=3;
 solidHit71(a,1,0);const [vx,vz]=impactVelocity(a);
 assert(vx<.01&&vz>18&&vz<=20,'wall scrape keeps motion along wall');
 a=world.player=make(0,0,20);solidHit71(a,0,1);
 assert(a.v<0&&a.v>-2&&Math.abs(a.spinRate)<1e-8,'front barrier stops, minor rebound, no spin');
 a=world.player=make(8.4,0,15);a.tireLat71=2;bound58(a);assert(a.x<8.4&&a.lastImpact.dv>0);
 world.layout=2;a=world.player=make(9.08,40,20);a.tireLat71=4;
 cityMove(1/120,.10,.16);
 assert(a.s>40.15&&a.x<9.15&&impactVelocity(a)[1]>18,'city corner blocks across-wall move without reversing');
 a=world.player=make(0,0,20);launchImpact(a,8,.7,1.9);assert(!a.tumbling);
 launchImpact(a,13,0,2);assert(!a.tumbling);
 launchImpact(a,18,.8,1);assert(a.tumbling&&a.bankSpeed!==0&&a.riseSpeed>0);
 for(const angle of [-.8,-.3,0,.3,.8]){
  const kn=1.2,kt=1.3;
  for(const rub of [-16,-2,0,2,16]){
   const {j,jt}=contactImpulse71(8,rub,.06,.31,kn,kt,angle);
   assert(j>0&&Math.abs(jt)<=.31*j+1e-9&&Math.abs(j*kn+jt*angle-8*1.06)<1e-8);
  }
 }
 console.log('PASS: head-on and offset collisions, momentum/energy, separation, wall slide, city barrier, rollover thresholds');
}

;(async()=>{
 const ctx={...sandbox,PI:Math.PI,rollClock73:30,layout:1,wet:0,wx:{snow:0},input:{gas:1,turn:1},shake:0,vehiclePhysics:null};
 vm.createContext(ctx);
 const source=fs.readFileSync('contact.js','utf8');
 const api=vm.runInContext(source+'\n({recoveryDeadline73,stepImpact,settleRoll,finishRoll})',ctx);
 const c={width:.9,height:1.35,size:1,mass:1300};
 const build=()=>({bank:2,nod:0,lift:.55,riseSpeed:0,bankSpeed:0,nodSpeed:0,v:13,sway:2,tumbling:true,rightAt73:null,righting:null,roofTime:0});
 for(const fps of [5,30,60,120]){
  const p=build();ctx.rollClock73=30;
  api.recoveryDeadline73(p,c,1/120);assert.equal(p.rightAt73,33);
  for(let f=1;f<fps*3;f++){
   ctx.rollClock73=30+f/fps;api.stepImpact(p,c,1/120);
   assert(p.tumbling,'cannot finish before deadline');
  }
  ctx.rollClock73=33;api.stepImpact(p,c,1/120);
  assert(!p.tumbling&&p.bank===0&&p.nod===0&&p.lift===0&&p.rightAt73===null);
 }
 const hop=build();Object.assign(hop,{bank:.04,lift:0,v:18});
 for(let i=0;i<12;i++)api.settleRoll(hop,c,1/120,true,true);
 assert(!hop.tumbling&&hop.rightAt73===null,'small jump lands without three-second delay');
 const R=await import('./rapier.mjs');
 // The previous suite initializes the shared Wasm module before this microtask.
 await R.init();
 const Ph=vm.runInContext(fs.readFileSync('physics.js','utf8')+'\nVehiclePhysics',ctx);
 const engine=ctx.vehiclePhysics=new Ph(R);
 let seen=null;
 const p=build();Object.assign(p,{bank:0,lift:0,bankSpeed:7,riseSpeed:3});
 engine.startFlight(p,c);
 for(let i=0;i<700&&p.tumbling;i++){
  ctx.rollClock73=50+i/120;api.stepImpact(p,c,1/120);
  if(p.rightAt73!=null&&seen==null)seen=p.rightAt73;
  if(seen!=null&&ctx.rollClock73<seen-1e-8)assert(p.tumbling);
 }
 assert(seen!=null&&!p.tumbling&&Math.abs(ctx.rollClock73-seen)<1/120+1e-6&&engine.flying===null);
 console.log('PASS: exact 3-second rollover at 5/30/60/120 FPS, held controls, normal jumps, and Rapier flight');
})().catch(e=>{console.error(e);process.exitCode=1});
