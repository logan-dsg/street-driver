'use strict';
// @dimforge/rapier3d-compat 0.17.3, Apache-2.0, see RAPIER-LICENSE.txt.
// Use local metres around each vehicle. Track curvature and elevation remain
// in the game's road coordinate system, so the endless track retains precision.
let vehiclePhysics=null;
class VehiclePhysics{
 constructor(R){
  this.R=R;
  const world=()=>new R.World({x:0,y:0,z:0});
  this.motion=world();this.contacts=world();
  this.chassis=this.body(this.motion);
  this.pair=[this.body(this.contacts),this.body(this.contacts)];
  this.owner=null;this.lateral=0;
 }
 // Simulate vertical translation and free roll/pitch in the local road frame.
 // Reuse the same ground and hull for the next contact.
 startFlight(p,c){
  const R=this.R,h=c.height/2;
  if(!this.flight){
   const w=this.flight=new R.World({x:0,y:-9.81,z:0});
   w.createCollider(R.ColliderDesc.cuboid(12,.2,12).setTranslation(0,-.2,0).setFriction(.47).setRestitution(.14));
   this.hull=this.body(w);
   this.hull.body.setEnabledRotations(true,false,true,true);
   this.hull.body.setEnabledTranslations(false,true,false,true);
   this.hull.body.setAngularDamping(.24);
   this.hull.body.enableCcd(true)
  }
  this.configure(this.hull,c.width*.93,h,2.1*c.size,c.mass);
  const b=this.hull.body;
  b.setTranslation({x:0,y:h+.003,z:0},true);
  b.setRotation({x:0,y:0,z:0,w:1},true);
  b.setLinvel({x:0,y:p.riseSpeed,z:0},true);
  b.setAngvel({x:-p.nodSpeed,y:0,z:p.bankSpeed},true);
  this.flying=p;p.flightAge=0;p.rapierFlight=true
 }
 updateFlight(p,c,dt){
  const b=this.hull.body;
  this.flight.timestep=dt;this.flight.step();p.flightAge+=dt;
  const q=b.rotation(),v=b.linvel(),omega=b.angvel();
  const roll=atan2(2*(q.w*q.z+q.x*q.y),1-2*(q.x*q.x+q.z*q.z));
  p.bank+=delta(roll-p.bank);
  p.nod=Math.asin(clamp(2*(q.y*q.z-q.w*q.x),-1,1));
  p.lift=max(0,b.translation().y-c.height*.5);
  const landing=max(0,v.y-p.riseSpeed);
  if(landing>.4)p.v*=exp(-.04*landing);
  p.riseSpeed=v.y;p.bankSpeed=omega.z;p.nodSpeed=-omega.x;
  if(abs(v.y)<.22&&p.flightAge>.16&&hypot(omega.x,omega.z)<.34){
   p.roofTime+=dt;
   if(abs(p.bank)>1&&cos(p.bank)<.6)p.v=p.sway=0
  }else p.roofTime=0;
  if(p.roofTime>(cos(p.bank)<.6?1.4:.09)||p.flightAge>6){
   p.tumbling=p.rapierFlight=false;p.roofTime=p.bank=p.nod=p.lift=p.riseSpeed=p.nodSpeed=p.bankSpeed=0;
   p.twist=p.slip=p.spinRate=0;this.flying=null
  }
 }
 body(world){
  const {RigidBodyDesc,ColliderDesc}=this.R;
  const body=world.createRigidBody(RigidBodyDesc.dynamic().setCanSleep(false));
  body.setEnabledRotations(false,true,false,true);
  const box=world.createCollider(ColliderDesc.cuboid(1,.65,2).setMass(1000).setFriction(.37).setRestitution(.07),body);
  return {body,box}
 }
 configure(slot,w,h,l,mass){
  if(slot.mass===mass&&slot.w===w&&slot.h===h&&slot.l===l)return;
  Object.assign(slot,{w,h,l,mass});
  slot.box.setHalfExtents({x:w,y:h,z:l});slot.box.setMass(mass);
  slot.body.recomputeMassPropertiesFromColliders()
 }
 step(p,c,rate,dt,grip){
  const slot=this.chassis,b=slot.body;
  this.configure(slot,c.width,c.height*.5,2.39*c.size,c.mass*(1-.02*levels20()[7]));
  const yaw=p.yaw;
  if(this.owner!==p||!time||time<=dt*1.1||p.tumbling||abs(p.v)<.4)this.lateral=0;
  this.owner=p;
  const side=this.lateral;
  b.setTranslation({x:0,y:0,z:0},true);
  b.setRotation({x:0,y:sin(yaw/2),z:0,w:cos(yaw/2)},true);
  b.setLinvel({x:p.v*sin(yaw)+side*cos(yaw),y:0,z:p.v*cos(yaw)-side*sin(yaw)},true);
  b.setAngvel({x:0,y:rate,z:0},true);
  // Limited lateral tyre impulse. Retain sideways momentum on low grip.
  const correction=clamp(-side*(1-exp(-dt*max(3,18*grip))),-13*grip*dt,13*grip*dt)*slot.mass;
  b.applyImpulse({x:correction*cos(yaw),y:0,z:-correction*sin(yaw)},true);
  this.motion.timestep=dt;this.motion.step();
  const q=b.rotation(),v=b.linvel();
  p.yaw=delta(2*atan2(q.y,q.w));
  this.lateral=clamp(v.x*cos(p.yaw)-v.z*sin(p.yaw),-3.5,3.5);
  return b.translation()
 }
 solve(A,B,dx,dz,au,av,bu,bv){
  // Elevation is checked in collide58. Extrude the footprint so even a deep
  // overlap resolves laterally. Lift and roll use the resulting impulse.
  const setup=(slot,info,x,z,u,v)=>{
   const a=info.a,b=slot.body,half=3;
   this.configure(slot,info.w,half,info.l,1/info.im);
   let theta=(a.yaw+a.slip+a.twist)*.5;
   b.setTranslation({x,y:0,z},true);
   b.setRotation({x:0,y:sin(theta),z:0,w:cos(theta)},true);
   b.setLinvel({x:u,y:0,z:v},true);
   b.setAngvel({x:0,y:a.spinRate,z:0},true)
  };
  const [left,right]=this.pair;
  setup(left,A,0,0,au,av);setup(right,B,dx,dz,bu,bv);
  this.contacts.timestep=1/120;this.contacts.step();
  const v=left.body.linvel(),jx=(v.x-au)/A.im,jz=(v.z-av)/A.im;
  if(!Number.isFinite(jx+jz)||hypot(jx,jz)<.01)return 0;
  const apply=(info,slot,x,z)=>{
   const a=info.a;
   if(a===player){
    a.v+=x*sin(a.yaw)+z*cos(a.yaw);a.sway+=x*cos(a.yaw)-z*sin(a.yaw)
   }else{a.kx+=x;a.kz+=z}
   a.spinRate=clamp(slot.body.angvel().y,-4.5,4.5)
  };
  apply(A,left,jx*A.im,jz*A.im);apply(B,right,-jx*B.im,-jz*B.im);
  this.impacts=(this.impacts||0)+1;return hypot(jx,jz)
 }
}
async function loadPhysics(load){
 try{
  const R=await load();await R.init();
  const engine=new VehiclePhysics(R);
  if(state!=='play'&&state!=='replay')vehiclePhysics=engine;
  else pendingPhysics=engine;
 }catch(error){console.warn('Rapier unavailable, using built-in physics',error)}
}
let pendingPhysics=null;
