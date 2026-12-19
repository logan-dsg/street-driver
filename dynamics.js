'use strict';
// Four damped suspension corners and a simplified weight transfer model.
// Order: rear left, rear right, front left, front right. Positive = compression.
// Balance parameters are for gameplay, independent of engine swaps.
function chassis70(c){
 const coupe=c.id===4||c.id===37,heavy=c.suv||c.mass>2240;
 const front=coupe?.395:heavy?.533:c.drive==='FWD'?.61:[1,2].includes(c.id)?.565:c.base===0?.435:.504;
 let inertia=clamp(c.mass/1610*(c.size/.99)**2,.68,1.85);
 return {front,inertia,travel:heavy?1.48:coupe?.83:1.08,
   torque:c.motor==='Электро'?1.16:c.motor==='V8'?1.07:coupe?1.03:.99,
   aero:[0,4,15,17,19,37,38,39,40].includes(c.id)}
}
function air70(p,dt,u,t){
 let active=t.aero;
 p.raised70=active&&u>(p.raised70?26:35);
 const brake=active?p.pedal*ease((u-17)/16):0;
 p.flap70=damp(p.flap70||0,brake,brake>.1?8:4,dt);
 p.wing70=damp(p.wing70||0,p.raised70?1:brake,brake>.1?7:3.7,dt);
 return p.wing70*min(1.35,(u/66)**2)
}
function suspension(p,c,dt,accel,lateral){
 const rate=[1,.78,1.29][cfg.spring60]*[12,16,20][cfg.profile]*sqrt(1600/c.mass);
 const t=chassis70(c),height=c.height*.39;
 let pitch=clamp(accel*height/((c.axles[1]-c.axles[0])*c.size*9.81),-.32,.32);
 let roll=clamp(lateral*height/(1.77*9.81),-.42,.42);
 const travel=.133*t.travel*[1.23,1,.81][cfg.profile];
 // Vertical speed at a crest. Detach when the road falls faster than gravity.
 const roadRate=slope(p.s)*p.v*cos(p.yaw);
 if(landscape()&&!p.tumbling&&p.previousGrade!=null&&abs(p.v)>19){
  const curvature=(slope(p.s+3)-slope(p.s-3))/6;
  if(curvature*(p.v*cos(p.yaw))**2 < -10.5&&p.previousGrade>roadRate&&time>(p.nextCrest||0)){
   p.tumbling=true;p.riseSpeed=clamp(-curvature*p.v*p.v*.12,.7,3.3);
   p.bankSpeed=p.nodSpeed=0;p.nextCrest=time+1;
   if(vehiclePhysics)vehiclePhysics.startFlight(p,c)
  }
 }
 p.previousGrade=roadRate;
 let springs=p.springs||(p.springs=new Float32Array(8));
 for(let i=0;i<4;i++){
  let side=i%2?1:-1,z=c.axles[i>>1]*c.size;
  let offset=p.s+z*cos(p.yaw)-side*.84*sin(p.yaw);
  let joint=layout===1?abs(wrap(offset,30)-15):20;
  const paving=landscape()?(isJourney()?passWear(distanceBase+offset):cfg.pave63):0;
  let ripple=(paving===2?2.6:1+.7*paving)*.0031*sin(offset*1.78+side*1.6)+.0016*sin(offset*3.68+p.x);
  ripple+=.012*exp(-joint*joint/.094)*min(1,abs(p.v)*.13);
  const seam=wrap(offset+distanceBase+side*.22,97)-46;
  const patch=layout===1?.024*exp(-seam*seam*2.8)*(.65+.35*sin(p.x+side)):0;
  const bump=ripple+patch;
  let target=p.tumbling?-.044:travel*((i<2?1:-1)*pitch-side*roll)*1.36-bump;
  if(abs(seam)<.18&&patch>.01&&abs(p.v)>8&&!p.tumbling&&time>(p.thumpAt||0)){
   p.thumpAt=time+.15;if(ac&&cfg.sound)tone(84,.105,.07,'sine',39)
  }
  let v=springs[i+4]+dt*(rate*rate*(target-springs[i])-(springs[i+4]>0?1.27:1.61)*rate*springs[i+4]);
  springs[i+4]=v;springs[i]=clamp(springs[i]+v*dt,-.094,.094)
 }
 let [a,b,d,e]=springs;
 p.tilt=(a+b-d-e)/((c.axles[1]-c.axles[0])*c.size*2);
 p.roll=(a-b+d-e)/3.43;
 p.bounce=-(a+b+d+e)*.25;
 if(!p.off62&&!p.tumbling)p.bounce+=.0017*(1-ease(abs(p.v)/5))*sin(time*TAU*p.rpm/30);
 p.transfer=damp(p.transfer,pitch,10/t.inertia,dt);
 p.cross70=damp(p.cross70||0,roll,11/t.inertia,dt);
 let f=clamp(t.front-p.transfer,.12,.88),l=.5+p.cross70;
 const loads=p.loads70??=new Float32Array(4);
 let sum=0;
 for(let i=0;i<4;i++){
  loads[i]=max(.015,(i<2?1-f:f)*(i%2?1-l:l)+clamp(springs[4+i]*.042,-.064,.064));sum+=loads[i]
 }
 for(let i=0;i<4;i++)loads[i]/=sum
}
function speedTest(p,before,dt){
 if(!cfg.timer)return;
 if(p.v<=.08){p.run=null;return}
 if(!p.run&&before<.1)p.run={start:time-dt,steps:[],next:0};
 let r=p.run;if(!r||r.next>2)return;
 let goal=[100,200,300][r.next]/3.6;
 if(p.v>=goal&&before<goal){
 let at=time-dt+dt*(goal-before)/(p.v-before);
 r.steps.push(at-(r.next===1?r.hundred:r.start));
 if(!r.next)r.hundred=at;
 r.next++
 }
}
function speedDisplay(x){
 let r=player.run;
 if(!cfg.timer||!r)return;
 box(x,231,220,92,panelBg,10);
 for(let i=0;i<3;i++){
 let y=249+i*27;
 text(['0–100','100–200','0–300'][i],x+14,y,16,muted);
 text(r.steps[i]?(r.steps[i].toFixed(2)+' с'):'—',x+200,y,18,r.steps[i]?white:muted,'right')
 }
}

// Independent two-axle road model. Like Bullet's vehicle friction in
// SuperTuxKart, each axle shares one budget for braking and cornering.
// No Bullet source is copied. Rapier still resolves impacts and rollovers.
function tireBudget71(limit,demand){return sqrt(max(0,limit*limit-min(demand,.97*limit)**2))}
function tireForce71(slip,stiff,cap){
 const force=slip*stiff;
 return cap>0?force/sqrt(1+(force/cap)**2):0
}
function roadTires71(p,c,t,requestedYaw,accel,grip,dt){
 const v=p.v,u=abs(v),start=p.yaw,dir=Math.sign(v);
 const out=p.tireMove71??={x:0,z:0};
 const l=max(1.55,(c.axles[1]-c.axles[0])*c.size);
 const nose=l*(1-t.front),tail=l*t.front;
 const dynamic=ease((u-2.2)/6);
 let lat=p.tireLat71||0,r=p.tireYaw71||0;
 if(p.tumbling||!dir){
  lat=damp(lat,0,p.tumbling?3.2:13,dt);
  r=damp(r,0,15,dt);
 }else{
  // Align steering with the existing assisted input and preserve reverse turn.
  const steer=clamp(Math.atan(l*requestedYaw/(dir*max(u,1.8))),-.53,.53);
  const speed=max(3.5,u);
  const frontSlip=dir*steer-Math.atan2(lat+nose*r,speed);
  const rearSlip=-Math.atan2(lat-tail*r,speed);
  const loads=p.loads70;
  const front=clamp(loads?loads[2]+loads[3]:t.front,.16,.84);
  const rear=1-front;
  const mu=clamp(.99*sqrt(max(.3,c.grip))*grip,.26,1.65);
  const hand=clamp(p.hand69||0,0,1);
  const frontDrive=c.drive==='FWD'?1:c.drive==='AWD'?.49:0;
  const braking=accel<0,brakeBias=.63;
  const frontDemand=abs(accel)*(braking?brakeBias:frontDrive);
  const rearDemand=abs(accel)*(braking?1-brakeBias:1-frontDrive);
  const frontLimit=9.81*mu*front;
  const rearLimit=9.81*mu*rear*(1-.63*hand);
  const frontCap=tireBudget71(frontLimit,frontDemand),rearCap=tireBudget71(rearLimit,rearDemand);
  const f=tireForce71(frontSlip,84*front*mu,frontCap);
  const b=tireForce71(rearSlip,89*rear*mu*(1-.58*hand),rearCap);
  const iz=max(.9,l*l*.28*sqrt(t.inertia));
  const physical=clamp((f*nose-b*tail)/iz,-9,9);
  // Damping is weaker with the rear locked. At crawl speed use the stable
  // steering geometry; at speed preserve body inertia and sideways velocity.
  const esp=(t.esp===false?0:1)*(1-hand)**2;
  const loose=ease((abs(lat)/speed-.07)/.15);
  const yawError=r-requestedYaw;
  const rescue=esp*clamp(yawError*(2*loose+6*ease((abs(yawError)-.18)/.34)),-5.8,5.8);
  const nextR=clamp(r+(physical-r*(.64+.17*hand)-rescue)*dt,-2.35,2.35);
  const nextLat=clamp(lat+(f+b-v*r-esp*loose*lat*2.1)*dt,-max(2,u*.28),max(2,u*.28));
  // Blend only the normal driving response back toward the old steering.
  // Fade out as deliberate rear slip builds; impacts retain their own momentum.
  const planted=(1-hand)**2*(1-.76*loose);
  const assist=planted*(.52+.26*ease((mu-.48)/.48));
  r=mix(damp(r,requestedYaw,19,dt),nextR,dynamic);
  r=damp(r,requestedYaw,10*assist,dt);
  lat=mix(damp(lat,0,14,dt),nextLat,dynamic);
  lat*=exp(-dt*6*assist);
 }
 p.tireYaw71=r;p.tireLat71=lat;
 const rotate=p.tumbling?0:r*dt;
 const mid=start+rotate*.5;
 p.yaw=delta(start+rotate);
 if(!p.tumbling&&u>4){
  const slipDrag=1.75*ease((abs(lat)/max(u,1)-.055)/.21);
  p.v=dir*max(0,u-slipDrag*dt)
 }
 out.x=dt*(v*sin(mid)+lat*cos(mid));
 out.z=dt*(v*cos(mid)-lat*sin(mid));
 return out
}
