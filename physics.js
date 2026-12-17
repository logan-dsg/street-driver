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
