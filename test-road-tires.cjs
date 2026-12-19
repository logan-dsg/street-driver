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
