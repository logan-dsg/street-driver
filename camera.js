'use strict';
// Old camera IDs 0–4 remain stable. Existing saves from the brief release
// that offered a sixth camera fall back to the ordinary chase camera.
function normalizeCamera(){
 if(!Number.isInteger(cfg.cam)||cfg.cam<0||cfg.cam>=cams.length)cfg.cam=0;
}
normalizeCamera();
const externalCamera=id=>id<2;
const reduceCameraMotion=matchMedia('(prefers-reduced-motion: reduce)');
const cameraFeel={owner:null,x:0,distance:0};
function resetCameraFeel(){cameraFeel.owner=null}
function chaseFeel(p,speed,dt){
 const f=cameraFeel;
 if(f.owner!==p||f.mode!==cfg.cam){
  f.owner=p;f.mode=cfg.cam;f.x=p.x;f.distance=0
 }
 const motion=reduceCameraMotion.matches?.36:1;
 const load=clamp(p.load||0,0,1),brake=clamp(p.pedal||0,0,1);
 const pull=(.56*ease(speed/46)+.40*load*ease(speed/27)+.61*(p.jet||0)-.61*brake*ease(speed/10))*motion;
 f.distance=damp(f.distance,p.tumbling?0:pull,5.1,dt);
 f.x=p.tumbling||abs(p.x-f.x)>3?p.x:damp(f.x,p.x,5.25,dt);
 return f
}
// All orientation offsets are relative to a live chase frame or a chosen studio preset.
const isInspecting=()=>['career','home','garage','shop','paint'].includes(state);
let lookLift=0,garageHome=0;
const roadReturn={active:false},studioReturn={active:false};
// Pointer coordinates describe a target, never an instantaneous render pose.
// Integrate a critically damped yaw/lift spring in seconds, not event counts.
const roadOrbitView={},studioOrbitView={},photoOrbitView={};
function orbitSpring(view,owner,context,yaw,lift,dt,snap=false){
 yaw=delta(yaw);
 if(snap||reduceCameraMotion.matches||view.owner!==owner||view.context!==context||!Number.isFinite(view.yaw)){
  Object.assign(view,{owner,context,yaw,lift,yawRate:0,liftRate:0,aim:yaw,error:0,pending:0});
  return view
 }
 dt=max(0,min(.15,dt));
 const rate=24,decay=exp(-rate*dt);
 // Preserve the direction of a fast swipe even when several events span
 // more than half a turn between two rendered frames.
 const pending=view.pending||0;
 const yawStep=pending+delta(yaw-view.aim-pending),yawGap=view.error-yawStep;
 const liftGap=view.lift-lift;
 view.pending=0;view.aim=yaw;
 const turn=dt*(view.yawRate+rate*yawGap),rise=dt*(view.liftRate+rate*liftGap);
 view.error=(yawGap+turn)*decay;view.yaw=delta(yaw+view.error);view.lift=lift+(liftGap+rise)*decay;
 view.yawRate=(view.yawRate-rate*turn)*decay;view.liftRate=(view.liftRate-rate*rise)*decay;
 // End on the exact logical pose, including zero, rather than drifting.
 if(abs(view.error)+abs(view.yawRate)<.00015){view.error=0;view.yaw=yaw;view.yawRate=0}
 if(abs(liftGap)+abs(view.liftRate)<.00015){view.lift=lift;view.liftRate=0}
 return view
}

// A single reversible timeline keeps the orbit continuous on rapid taps.
let rearPhase=0,rearYaw=0,rearLift=0,rearAnchor=0;
function animateRear(dt,yaw=lookYaw,lift=lookLift){
 if(backLook&&rearPhase===0)rearAnchor=yaw;
 rearPhase=clamp(rearPhase+(backLook?1:-1)*min(.05,max(0,dt))/(backLook?.235:.28),0,1);
 const blend=rearPhase*rearPhase*(3-2*rearPhase);
 const front=rearAnchor+delta(yaw-rearAnchor),rear=rearAnchor+delta(PI-rearAnchor);
 rearYaw=delta(mix(front,rear,blend));
 rearLift=lift*(1-blend)
}
function resetDriveLook(){
 rearPhase=rearYaw=rearLift=rearAnchor=0;
 lookYaw=lookLift=0;backLook=false;roadReturn.active=false;roadOrbitView.owner=null;
 if(state==='play')drag=null
}
let inspectionMove=null;
function focusPanel(yaw){
 studioOrbitView.pending=0;
 const arc=delta(yaw-orbit);
 const duration=.46+.53*abs(arc)/PI;
 // Retain angular velocity on a second tap, braking before reversing.
 const velocity=inspectionMove?.velocity||0;
 inspectionMove={start:orbit,arc,lift:garageLift,elapsed:0,duration,velocity,tangent:clamp(velocity*duration,-3,3)};
 garageHome=yaw;studioReturn.active=false
}
function advanceInspection(dt){
 const move=inspectionMove;
 if(!move)return;
 const t=min(1,(move.elapsed+=dt)/move.duration),k=t*t*(3-2*t);
 orbit=move.start+move.arc*k+move.tangent*t*(1-t)*(1-t);
 move.velocity=(6*t*(1-t)*move.arc+move.tangent*(1-t)*(1-3*t))/move.duration;
 garageLift=move.lift*(1-k);
 if(t===1){garageHome=orbit;inspectionMove=null}
}
function garagePreset(yaw){
 inspectionMove=null;studioOrbitView.pending=0;
 garageHome=orbit=yaw;garageLift=0;studioReturn.active=false
}
function orbitBy(dx,dy){
 if(!Number.isFinite(dx)||!Number.isFinite(dy)||!dx&&!dy||state==='play'&&(backLook||rearPhase>0))return;
 if(state==='photo'){
  photoOrbitView.pending=(photoOrbitView.pending||0)+dx;
  orbit=delta(orbit+dx);photoHeight=clamp(photoHeight+dy*1.38,.27,9);
  return
 }
 const race=state==='play';
 if(!race&&!isInspecting())return;
 const ret=race?roadReturn:studioReturn,view=race?roadOrbitView:studioOrbitView;
 view.pending=(view.pending||0)+dx;
 if(state==='home')homeIdle=-1.5;
 if(state==='garage')inspectionMove=null;
 if(race){
  lookYaw=delta(lookYaw+dx);lookLift=clamp(lookLift+dy,-4.4,4.3)
 }else{
  orbit=garageHome+delta(orbit-garageHome+dx);garageLift=clamp(garageLift+dy,-1.45,5.45)
 }
 ret.elapsed=0;ret.active=true;
 ret.yaw=race?lookYaw:orbit-garageHome;
 ret.lift=race?lookLift:garageLift;
 // At most half a turn, even after several complete revolutions.
 let distance=max(abs(ret.yaw)/PI,abs(ret.lift)/5.45);
 ret.duration=race?.44+.49*distance:.67+.58*distance
}
// Main menu only. Keep the last horizontal angle after a drag.
let homeIdle=0;
function advanceHomeOrbit(dt){
 if(drag||desk64.modal||cine66.active||(pad.active&&(pad.look||pad.lift))){
  homeIdle=-1.5;
  return
 }
 homeIdle=min(1.2,homeIdle+dt);
 orbit=delta(orbit+TAU/36*dt*ease(homeIdle/1.2))
}
function updateLook(dt){
 if(state!=='garage')inspectionMove=null;
 if(state==='home')advanceHomeOrbit(dt);
 else homeIdle=0;
 const race=state==='play';
 if(!race&&!isInspecting()&&state!=='photo')return;
 if(race&&(backLook||rearPhase>0))return;
 if(drag)return;
 if(pad.active&&(pad.look||pad.lift)){
  orbitBy(pad.look*dt*(race?3.82:2.98),pad.lift*dt*4.5);
  return
 }
 if(inspectionMove){advanceInspection(dt);return}
 if(state==='photo')return;
 const ret=race?roadReturn:studioReturn;
 if(!ret.active)return;
 ret.elapsed+=dt;
 const t=clamp((ret.elapsed-(race?.45:1.3))/ret.duration,0,1);
 if(!t)return;
 // Zero endpoint speed prevents a kick at the start or end of recentering.
 const k=1-t*t*(3-2*t);
 if(race){lookYaw=ret.yaw*k;lookLift=ret.lift*k}
 else{if(state!=='home')orbit=garageHome+ret.yaw*k;garageLift=ret.lift*k}
 if(t===1)ret.active=false
}
// Rotate the current chase boom. Pitch follows the slope of the track, even
// when looking backwards. Blend out the forward aim as the car turns broadside.
function chaseOrbit(p,pose,a,from,target,yaw=rearPhase?rearYaw:lookYaw,lift=rearPhase?rearLift:lookLift){
 if(!yaw&&!lift)return [from,target];
 const relative=sub(from,pose),baseYaw=atan2(-relative[0],-relative[2]);
 const range=hypot(relative[0],relative[2]), grade=slope(p.s);
 const focus=ease(hypot(yaw*1.34,lift*.62));
 const center=spec().height*.51+.07,base=relative[1]+range*cos(baseYaw-a)*grade;
 const h=clamp(base+lift+.13*sin(yaw)**2,.51,6.15);
 const dist=sqrt(max(3.55**2,range*range+(base-center)**2-(h-center)**2));
 const theta=baseYaw+yaw;
 let offset=[-dist*sin(theta),h-grade*dist*cos(theta-a),-dist*cos(theta)];
 let aim=add(mul(sub(target,pose),1-focus),[0,center*focus,0]);
 return [add(pose,offset),add(pose,aim)]
}
// Keep the camera inside the track envelope. When the guardrail blocks
// a side view, look down over the car rather than entering the door.
function protectView(p,pose,a,from,target){
 if(layout===2)return [from,target];
 const forward=[sin(a),0,cos(a)];
 let s=p.s+dot(sub(from,pose),forward);
 if(landscape())for(let i=0;i<2;i++){
  let a=angle(s),v=sub(from,xyz(s));
  s+=clamp(v[0]*sin(a)+v[2]*cos(a),-4,4)
 }
 const side=[cos(angle(s)),0,-sin(angle(s))];
 const lateral=dot(sub(from,xyz(s)),side);
 const edge=tunnel(s)?9.03:half63(s)-(landscape()&&covered58(s)?1.1:.54);
 const excess=lateral-clamp(lateral,-edge,edge);
 if(excess){
  from=add(from,mul(side,-excess));
  const clearance=hypot(from[0]-pose[0],from[2]-pose[2]);
  // Fade at first contact: the collision envelope must not move the eye
  // or aim vertically the instant an orbit crosses the road edge.
  const lift=ease((5.7-clearance)/4.7)*ease(abs(excess)/.85);
  from[1]=mix(from[1],max(from[1],pose[1]+5.33),lift);
  target=add(mul(target,1-lift),mul(add(pose,[0,spec().height*.51,0]),lift))
 }
 return [from,target]
}
function localLook(from,target,yaw=rearPhase?rearYaw:lookYaw,lift=rearPhase?rearLift:lookLift){
 if(!yaw&&!lift)return target;
 const dir=sub(target,from),az=atan2(dir[0],dir[2])+yaw;
 const pitch=clamp(atan2(dir[1],hypot(dir[0],dir[2]))+lift*.25,-1.23,1.23);
 return add(from,[sin(az)*cos(pitch),sin(pitch),cos(az)*cos(pitch)])
}

// Keep the horizon independent of the body's crash rotation.
let lastView=null,cameraBlend=null;
function viewMount(p){
 if(!p.tumbling)return {origin:road(p.s,p.x,p.bounce),frame:frameFor(p)};
 return {origin:road(p.s,p.x,.65*p.lift),
  frame:rot(angle(p.s)+p.yaw+p.slip+clamp(p.twist,-.2,.2),slope(p.s)*cos(p.yaw))};
}
function cameraCanFollow(old,p,dt){
 // A floating-origin rebase is not actual motion. A genuine teleport or
 // route/layout change, however, must not inherit the old view.
 const scenic=layout===1&&landscape();
 const absolute=p.s+(layout===1?distanceBase:0);
 return old&&old.p===p&&old.layout===layout&&old.scenic===scenic&&
  abs(old.x-p.x)<12&&abs(old.absolute-absolute)<max(20,(abs(p.v)+8)*dt*3)
}
function steadyView(p,from,target,fov,dt,liftedAnchor){
 const prev=lastView;
 const looping=layout===1,scenic=looping&&landscape(),base=looping?distanceBase:0;
 const absolute=p.s+base;
 const frameZ=prev&&prev.base===base&&prev.scenic===scenic?prev.frameZ:scenic?z70(base):base;
 const active=p.tumbling||p.impactTime>0||p.hit>0;
 const same=prev?.mode===cfg.cam&&cameraCanFollow(prev,p,dt);
 const hold=active?.48:same?max(0,prev.hold-dt):0;
 let dir=unit(sub(target,from));
 if(same&&hold>0&&dt>0){
  const blend=ease(hold/.48);
  const k=1-blend*exp(-dt*13);
  const a=angle(p.s)+p.yaw;
  const advance=clamp((absolute-prev.absolute)*cos(p.yaw)+(p.x-prev.x)*sin(p.yaw),-abs(p.v*dt),abs(p.v*dt));
  // Convert the cached eye to the current world frame before blending.
  from=add(mul(from,k),mul(add(prev.from,[advance*sin(a),0,advance*cos(a)+prev.frameZ-frameZ]),1-k));
  const rate=1-blend*exp(-dt*10);
  const yaw=atan2(prev.dir[0],prev.dir[2]);
  const diff=delta(atan2(dir[0],dir[2])-yaw);
  const next=yaw+clamp(diff*rate,-dt*3.2,dt*3.2);
  const pitch=Math.asin(clamp(mix(prev.dir[1],dir[1],rate),-.99,.99));
  dir=[sin(next)*cos(pitch),sin(pitch),cos(next)*cos(pitch)];
  target=add(from,dir);fov=mix(prev.fov,fov,rate)
 }
 const b=cameraBlend;
 if(b&&b.old.p===p&&b.old.layout===layout&&b.old.scenic===scenic&&!backLook){
  const u=clamp((b.age+=dt)/.36,0,1),k=u*u*(3-2*u);
  // Only accept normal movement across a blend frame (including rebases).
  const gap=hypot(absolute-b.absolute,p.x-b.x);
  b.absolute=absolute;b.x=p.x;
  if(gap>=max(20,(abs(p.v)+8)*dt*3))cameraBlend=null;
  else{
   const anchor=liftedAnchor?[liftedAnchor[0],liftedAnchor[1]-.65*p.lift,liftedAnchor[2]]:road(p.s,p.x);
   from=add(mul(add(anchor,b.offset),1-k),mul(from,k));
   if(externalCamera(b.old.mode)!==externalCamera(cfg.cam))from[1]+=sin(PI*k)*.85;
   const y=atan2(b.old.dir[0],b.old.dir[2]),a=y+delta(atan2(dir[0],dir[2])-y)*k;
   const pitch=Math.asin(clamp(mix(b.old.dir[1],dir[1],k),-.999,.999));
   dir=[sin(a)*cos(pitch),sin(pitch),cos(a)*cos(pitch)];
   target=add(from,dir);fov=mix(b.old.fov,fov,k);
   if(u>=1)cameraBlend=null
  }
 }else cameraBlend=null;
 // For camera switches the eye offset is local to the car, not the origin.
 const anchor=liftedAnchor||road(p.s,p.x);
 const offset=[from[0]-anchor[0],from[1]-anchor[1]+(liftedAnchor ? .65*p.lift : 0),from[2]-anchor[2]];
 lastView={p,mode:cfg.cam,rear:backLook,from,dir,fov,hold,s:p.s,x:p.x,base,absolute,layout,scenic,frameZ,offset};
 return [from,target,fov]
}
