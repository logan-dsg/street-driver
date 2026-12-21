'use strict';
// Planar contact solver. Road coordinates (x,s), metres, seconds, kg.
// AI follows its original path with a separate inertial displacement.
const contacts58=new WeakMap();
function collisionBody(a){
 let c=vehicle(a),t=a.yaw+a.slip+a.twist;
 let w=c.width*.958,l=2.39*c.size;
 const mass=c.mass*(a===player?1-.02*levels20()[7]:1);
 return {a,w,l,rx:cos(t),rz:-sin(t),fx:sin(t),fz:cos(t),im:1/mass,ii:3/(mass*(w*w+l*l))}
}
function impactVelocity(a){
 if(a===player){
  const side=a.sway+(a.tireLat71||0);
  return [sin(a.yaw)*a.v+cos(a.yaw)*side,cos(a.yaw)*a.v-sin(a.yaw)*side]
 }
 let speed=a.sign?a.v*a.sign:a.v;
 return [sin(a.yaw)*speed+a.kx,cos(a.yaw)*speed+a.kz]
}
function lever(x,z,nx,nz){return z*nx-x*nz}
function projected58(b,x,z){
 return abs(b.rx*x+b.rz*z)*b.w+abs(b.fx*x+b.fz*z)*b.l
}
// Clip the incident edge to the width of the reference face. A centred
// bumper contact consequently generates no torque.
function collisionPatch(A,B,dx,dz){
 let depth=1e6,nx,nz,owner;
 for(let b of [A,B])for(let i=0;i<2;i++){
  let x=i?b.fx:b.rx,z=i?b.fz:b.rz,d=dx*x+dz*z;
  let gap=projected58(A,x,z)+projected58(B,x,z)-abs(d);
  if(gap<=0)return null;
  if(gap<depth){depth=gap;nx=d<0?-x:x;nz=d<0?-z:z;owner=b}
 }
 let other=owner===A?B:A,tx=nz,tz=-nx,along=dx*tx+dz*tz;
 let tc=owner===A?0:along,half=projected58(owner,tx,tz);
 let lateral=abs(nx*other.rx+nz*other.rz)>abs(nx*other.fx+nz*other.fz);
 let hx=lateral?other.rx:other.fx,hz=lateral?other.rz:other.fz;
 let sign=(owner===A?-1:1)*Math.sign(hx*nx+hz*nz);
 let centre=(owner===A?along:0)+sign*(lateral?other.w:other.l)*(hx*tx+hz*tz);
 let span=(lateral?other.l:other.w)*abs(hx*nx+hz*nz);
 let tangent=clamp((max(tc-half,centre-span)+min(tc+half,centre+span))*.5,tc-half,tc+half);
 let plane=projected58(A,nx,nz)-depth*.5;
 return {depth,nx,nz,ax:nx*plane+tx*tangent,az:nz*plane+tz*tangent}
}
// Solve normal and tangent together. If the ideal tangent exceeds the
// friction cone, clamp it and recalculate the normal at the cone boundary.
function contactImpulse71(closing,rub,e,mu,kn,kt,knt){
 const target=(1+e)*closing;
 const det=max(1e-12,kn*kt-knt*knt);
 let j=(target*kt-rub*knt)/det,jt=(rub*kn-target*knt)/det;
 if(j>=0&&abs(jt)<=mu*j)return {j,jt};
 const slip=Math.sign(rub-knt*target/kn);
 j=max(0,target/max(kn*.05,kn+mu*slip*knt));
 return {j,jt:mu*slip*j}
}
function offset58(a,x,z){
 a.x+=x;a.s+=z;
 if(a!==player){a.ox+=x;a.oz+=z}
}
function impulse58(b,x,z,jx,jz){
 let a=b.a,dx=jx*b.im,dz=jz*b.im;
 if(a===player){
  a.v+=dx*sin(a.yaw)+dz*cos(a.yaw);
  a.sway+=dx*cos(a.yaw)-dz*sin(a.yaw);
 }else{a.kx+=dx;a.kz+=dz}
 a.spinRate=clamp(a.spinRate+lever(x,z,jx,jz)*b.ii,-4.5,4.5)
}
function damage58(b,x,z,dv){
 let a=b.a,localX=x*b.rx+z*b.rz,localZ=x*b.fx+z*b.fz;
 let side=abs(localX/b.w)>abs(localZ/b.l);
 let part=side?(localX>0?'dentR':'dentL'):(localZ>0?'dentF':'dentB');
 let intensity=clamp((dv-1.1)/26,0,1);
 if(a===player&&cfg.failure60&&part==="dentF")a.engine67=min(1,(a.engine67||0)+intensity);
 if(a!==player||visual67())a[part]=min(1,a[part]+intensity);
 if(dv>6)a.hazard=max(a.hazard,min(4,dv*.16));
 if(dv>1.5)a.impactTime=max(a.impactTime,min(1.25,dv*.047));
 if(a!==player){a.wait=max(a.wait||0,1.3);a.recover58=max(a.recover58||0,2.2)}
 return [localX,localZ]
}
function collide58(a,b){
 let dx=b.x-a.x,dz=b.s-a.s;
 if(!layout)dz=wrap(dz+lengthM/2)-lengthM/2;
 if(abs(dx)>6.7||abs(dz)>6.7||a.lift>vehicle(b).height)return;
 let A=collisionBody(a),B=collisionBody(b),p=collisionPatch(A,B,dx,dz);
 if(!p)return;
 let {nx,nz,ax,az,depth}=p,bx=ax-dx,bz=az-dz;
 let inv=A.im+B.im,correction=max(0,depth-.002)*.84/inv;
 offset58(a,-nx*correction*A.im,-nz*correction*A.im);
 offset58(b,nx*correction*B.im,nz*correction*B.im);
 let [au,av]=impactVelocity(a),[bu,bv]=impactVelocity(b);
 let vx=au+az*a.spinRate-bu-bz*b.spinRate,vz=av-ax*a.spinRate-bv+bx*b.spinRate;
 let closing=vx*nx+vz*nz;
 if(closing<=0)return;
 // Resolve at the clipped contact patch, not at the centre of either car.
 // Friction is bounded by the normal impulse, preserving a glancing hit.
 const tx=nz,tz=-nx,rub=vx*tx+vz*tz;
 const la=lever(ax,az,nx,nz),lb=lever(bx,bz,nx,nz);
 const ta=lever(ax,az,tx,tz),tb=lever(bx,bz,tx,tz);
 const e=closing<1.2?0:.075;
 const {j,jt}=contactImpulse71(closing,rub,e,.32,
   inv+A.ii*la*la+B.ii*lb*lb,
   inv+A.ii*ta*ta+B.ii*tb*tb,
   A.ii*la*ta+B.ii*lb*tb);
 impulse58(A,ax,az,-j*nx-jt*tx,-j*nz-jt*tz);
 impulse58(B,bx,bz,j*nx+jt*tx,j*nz+jt*tz);
 const mag=hypot(j,jt);
 let dv=j*A.im;
 if(closing<.65&&abs(rub)<4)return;
 let last=contacts58.get(b);
 if(last&&last.a===a&&time-last.t<.32&&mag<last.j*1.8)return;
 contacts58.set(b,{a,t:time,j:mag});
 let [cx,cz]=damage58(A,ax,az,dv);
 damage58(B,bx,bz,j*B.im);
 if(a!==player)return;
 let severity=dv+.13*min(abs(rub),14)*min(1,dv);
 if(severity<.48)return;
 let side=Math.sign(cx)||1;
 // A collision ends the drift, not the held boost. An actual tumble is
 // handled separately by launchImpact and the grounded driving step.
 if(dv>2.5)a.driftTime=0
 if(a.springs){
  for(let i=0;i<4;i++)a.springs[i+4]+=clamp(.033*dv,-.95,.95)*((i%2?1:-1)*cx*.53+(i<2?-1:1)*cz*.31)
 }
 a.lastImpact={dv,closing,impulse:mag,x:cx,z:cz,at:time};
 hit(a,severity,side,cx,cz,abs(rub))
}
function aiBase58(a){
 a.x-=a.ox;a.s-=a.oz
}
function settle58(a,dt){
 a.impactTime=max(0,a.impactTime-dt);a.hazard=max(0,a.hazard-dt);
 let rate=a.impactTime>0?2.8:4.1;
 a.spinRate+=(-rate*rate*a.twist-rate*1.66*a.spinRate)*dt;
 a.twist=clamp(a.twist+a.spinRate*dt,-1.33,1.33);
 if(a===player){
  let x=cos(a.yaw)*a.sway*dt,z=-sin(a.yaw)*a.sway*dt;
  if(layout===2&&(abs(x)+abs(z)>1e-5))cityDrive(dt,x,z,false);
  else{a.x+=x;a.s+=z}
  if(!a.tumbling)a.sway*=exp(-dt*(a.lift>.02?.08:2.65-1.1*wet)*(cfg.esp?1:.81));
  return
 }
 // Recover gradually. No snapping to a lane after a hit or lane change.
 let lateral=a.impactTime>0||a.recover58>0?.25:1.55;
 a.kx+=(-lateral*lateral*a.ox-(lateral+1.45)*a.kx)*dt;
 a.kz+=(-.36*a.oz-1.52*a.kz)*dt;
 a.ox+=a.kx*dt;a.oz+=a.kz*dt;
 a.x+=a.ox;a.s+=a.oz;
 if(abs(a.kx)+abs(a.kz)>1)a.brake=true
}
// Fixed obstacle: cancel approach into its face; preserve the velocity
// along the wall except for a bounded scrape impulse at the contact point.
function solidHit71(a,nx,nz,scrapeGrip=.26){
 const b=collisionBody(a);
 const overlap=b.w*(b.rx*nx+b.rz*nz),along=b.l*(b.fx*nx+b.fz*nz);
 // A face-on hit uses its centre; at an angle the leading corner carries torque.
 const px=b.rx*b.w*clamp(overlap/(b.w*.30),-1,1)+b.fx*b.l*clamp(along/(b.l*.30),-1,1);
 const pz=b.rz*b.w*clamp(overlap/(b.w*.30),-1,1)+b.fz*b.l*clamp(along/(b.l*.30),-1,1);
 const [u,v]=impactVelocity(a);
 const tx=nz,tz=-nx,ln=lever(px,pz,nx,nz),lt=lever(px,pz,tx,tz);
 const closing=u*nx+v*nz+ln*a.spinRate;
 if(closing<=0)return 0;
 const rub=u*tx+v*tz+lt*a.spinRate;
 const {j,jt}=contactImpulse71(closing,rub,closing>2?.06:0,scrapeGrip,
   b.im+b.ii*ln*ln,b.im+b.ii*lt*lt,b.ii*ln*lt);
 impulse58(b,px,pz,-j*nx-jt*tx,-j*nz-jt*tz);
 const dv=j*b.im;
 if(a!==player||closing<.85||dv<.45)return dv;
 const cx=px*b.rx+pz*b.rz,cz=px*b.fx+pz*b.fz;
 if(a.wallHit71!=null&&time-a.wallHit71<.24&&dv<(a.wallForce71||0)*1.65)return dv;
 a.wallHit71=time;a.wallForce71=dv;
 a.lastImpact={dv,closing,impulse:hypot(j,jt),x:cx,z:cz,at:time};
 if(dv>2.5)a.driftTime=0
 hit(a,dv,Math.sign(cx)||Math.sign(nx)||1,cx,cz,abs(rub));
 return dv
}
function bound58(a){
 if(layout===2||abs(a.x)<half63(a.s)-3.9)return;
 const b=collisionBody(a),edge=max(.2,half63(a.s)-.12-projected58(b,1,0)),x=clamp(a.x,-edge,edge);
 if(x===a.x)return;
 const side=Math.sign(a.x);
 offset58(a,x-a.x,0);
 if(a.lift<.95)solidHit71(a,side,0,.23)
}
function resolveCars58(cars){
 for(let a of cars)collide58(player,a);
 for(let i=0;i<cars.length;i++){
  let a=cars[i];
  if(a.impactTime<=0){
   // Limit nearby independent traffic contacts to 30 Hz per car.
   if(!duo&&mode===4&&a.sign&&abs(a.s-player.s)<115&&time>=(a.nextContactScan||0)){
    a.nextContactScan=time+1/30;
    for(let k=i+1;k<cars.length;k++){
     const b=cars[k];
     if(b.sign===a.sign&&b.impactTime<=0&&abs(a.s-b.s)<6.7&&abs(a.x-b.x)<2.4)collide58(a,b)
    }
   }
   continue
  }
  for(let k=0;k<cars.length;k++){
   if(k===i||k<i&&cars[k].impactTime>0)continue;
   collide58(a,cars[k])
  }
 }
 for(let a of cars)bound58(a);
 bound58(player)
}
// Transfer the longitudinal impulse to actual traffic speed. A recovering
// vehicle yields to a blocked lane; its controller cannot tow the player.
function recoverTraffic58(a,p,dt){
 if(a.cruise58===undefined)a.cruise58=a.v;
 a.v+=a.kz;a.kz=0;
 a.s+=a.oz;a.oz=0;
 let gap=(p.s-a.s)*a.sign,dx=a.x+a.ox-p.x;
 let block=gap>0&&gap<10&&abs(dx)<2.46&&a.recover58>0;
 if(block){
  let side=abs(p.x)>5?-Math.sign(p.x):Math.sign(dx)||1;
  let goal=p.x+side*2.77-a.x;
  let pull=clamp((goal-a.ox)*6-a.kx*2.6,-9,9);
  a.kx+=pull*dt;
  a.recover58=max(a.recover58,.92);
 }
 // As the wreck rolls backwards with the player, let it coast until clear.
 let goal=block?(a.sign<0?max(0,p.v*cos(p.yaw)):min(0,p.v*cos(p.yaw))):a.cruise58;
 let force=block||a.v*a.sign<0?12:abs(a.v)>abs(goal)?6.7:3.8;
 a.v+=clamp(goal-a.v,-force*dt,force*dt);
 if(block&&abs(a.v-goal)<.9)a.v=goal;
 a.brake=block||abs(a.v)>abs(a.cruise58)+2;
 a.recover58=max(0,(a.recover58||0)-dt)
}
function collisionSummary58(x){
 const a=player.lastImpact;
 if(!a)return;
 const lng=cfg.lang,units=['км/ч','km/h','км/с'][lng],at=x-299;
 const direction=abs(a.z)/(spec().size*2.39)>abs(a.x)/spec().width?(a.z>0?0:1):(a.x<0?2:3);
 let face=[['Спереди','Сзади','Слева','Справа'],['Front','Rear','Left','Right'],['Пеш','Қафо','Чап','Рост']][lng][direction];
 box(at,215,271,349,'#091320ed',16,'#ffffff32');
 text(['Последний удар','Last impact','Бархӯрди охир'][lng],at+20,247,22,white);
 text(face,at+20,279,19,orange);
 let data=[
 [['Скорость сближения','Closing speed','Суръати наздикшавӣ'][lng],Math.round(a.closing*3.6)+' '+units],
 [['Изменение скорости','Velocity change','Тағйири суръат'][lng],(a.dv*3.6).toFixed(1)+' '+units],
 [['Импульс','Impulse','Импулс'][lng],(a.impulse/1000).toFixed(1)+(lng===1?' kN·s':' кН·с')]];
 data.forEach(([label,val],i)=>{
  let y=317+i*78;
  text(label,at+20,y,16,muted);text(val,at+20,y+31,26,white)
 })
}

// Longitudinal car following in the lane's own direction. Speeds in m/s.
function followPlayer(car,speed,lead,along,across,dt){
 const gap=along-2.39*(vehicle(car).size+spec().size);
 if(along<=0||abs(across)>2.35||lead< -1.5||car.recover58>0||player.lift>1.5){
  car.followBrake=car.followTimer=0;car.followSpeed=null;return speed
 }
 // Stable driver differences, without frame-by-frame random braking.
 const style=car.followStyle??=(.5+.5*sin(17.7*(car.serial62??car.model??0)+1.2));
 const front=max(0,lead),buffer=2.1+style*1.55,room=max(.1,gap-buffer);
 const v=car.followSpeed==null?speed:min(speed,car.followSpeed);
 const closing=max(0,v-front),reaction=.24+.34*style;
 const needed=closing*closing/(2*room);
 const headway=v*(1.12+.52*style);
 const start=headway+closing*reaction+closing*closing/(6.8+style*1.6);
 if(room>start+2&&needed<1.8){
  car.followTimer=0;car.followSpeed=null;car.followBrake=0;return speed
 }
 car.followTimer=(car.followTimer||0)+dt;
 const urgent=needed>5.4||closing>3&&room/closing<.68;
 const demand=urgent?min(11,max(needed*1.12,6)):
  car.followTimer<reaction&&needed<3.6?0:
  clamp(needed*1.06+max(0,headway-room)*.09+(v-front)*.025,0,5.4);
 const jerk=urgent?42:needed>3.6?11:4.2+style*2;
 const previous=car.followBrake||0;
 const brake=car.followBrake=previous+clamp(demand-previous,-6*dt,jerk*dt);
 const allowed=front+max(0,room-.1)*.55;
 const next=front<.01&&v<.029&&room<.55?0:
  max(0,min(speed,v+dt*clamp(allowed-v,0,closing>.01?0:2.5))-brake*dt);
 if(brake>.35||gap<4&&next<1)car.brake=true;
 car.followSpeed=next;return next
}

// Vertical centre of mass, angular momentum about the longitudinal axis,
// and a rectangular support envelope for tyre, side and roof contact.
function launchImpact(p,dv,side,end){
 if(p.tumbling)return;
 const c=spec(),lateral=clamp(side/c.width,-1,1);
 // A nudge, scrape or square frontal collision should not launch the car.
 const threshold=abs(lateral)>.34?12.5:21;
 if(dv<threshold)return;
 p.tumbling=true;p.riseSpeed=min(7,(dv-threshold)*(.24+.09*abs(lateral)));
 p.bankSpeed=clamp(lateral*(dv-threshold)*.53,-9,9);
 p.nodSpeed=clamp(end*(dv-threshold)*.018,-1.65,1.65);
 p.boost=false;p.jet=0;p.cornerRate=0;
 if(vehiclePhysics)vehiclePhysics.startFlight(p,c)
}
function stepImpact(p,c,dt){
 if(!p.tumbling)return;
 if(p.righting)return rightCar(p,c,dt);
 if(p.rapierFlight&&vehiclePhysics?.flying===p){
  vehiclePhysics.updateFlight(p,c,dt);
  return recoveryDeadline73(p,c,dt)
 }
 const h=c.height*.5,w=c.width*.94;
 p.riseSpeed-=9.81*dt;p.lift+=p.riseSpeed*dt;
 p.bank+=p.bankSpeed*dt;p.nod+=p.nodSpeed*dt;
 const support=h*abs(cos(p.bank))+w*abs(sin(p.bank));
 const floorY=support*cos(p.nod)+2.1*c.size*abs(sin(p.nod))-h;
 if(p.lift<floorY&&p.riseSpeed>0)p.lift=floorY;
 if(p.lift<=floorY&&p.riseSpeed<=0){
  const impact=max(0,-p.riseSpeed);
  p.lift=max(0,floorY);p.riseSpeed=impact>2?impact*.19:0;
  if(impact>.4)p.v*=exp(-impact*.034);
  p.bankSpeed*=exp(-dt*4-impact*.08);
  const rest=Math.round(p.bank/PI)*PI;
  p.bankSpeed-=(p.bank-rest)*38*dt;
  p.nodSpeed+=(-70*p.nod-14*p.nodSpeed)*dt;
  if(impact>1.8)shake=max(shake,min(.8,impact*.08));
  const settled=abs(p.bank-rest)<.08&&abs(p.bankSpeed)<.4&&abs(p.nod)<.035&&abs(p.nodSpeed)<.25&&p.riseSpeed===0;
  settleRoll(p,c,dt,settled,true)
 }else p.roofTime=p.scraping=0;
 recoveryDeadline73(p,c,dt)
}
// Conservative road clearance for the rotated hull.
function crashSupport(p,c){
 return (c.height*.5*abs(cos(p.bank))+c.width*.93*abs(sin(p.bank)))*abs(cos(p.nod))+2.1*c.size*abs(sin(p.nod))
}
function slideBody(p,dt){
 const speed=hypot(p.v,p.sway);
 const friction=clamp(.61-.2*wet-.28*wx.snow,.16,.61);
 const factor=speed?max(0,1-(9.81*friction+.0015*speed*speed)*dt/speed):0;
 p.v*=factor;p.sway*=factor
}
function finishRoll(p){
 if(vehiclePhysics?.flying===p)vehiclePhysics.flying=null;
 p.tumbling=p.rapierFlight=false;p.righting=null;p.rightAt73=null;
 p.roofTime=p.bank=p.nod=p.lift=p.riseSpeed=p.nodSpeed=p.bankSpeed=p.scraping=0;
 p.slip=p.twist=p.spinRate=p.tireYaw71=p.tireLat71=0
}
function settleRoll(p,c,dt,settled,contact){
 const tipped=cos(p.bank)*cos(p.nod)<.6;
 p.scraping=contact&&tipped?hypot(p.v,p.sway):0;
 if(contact&&tipped)slideBody(p,dt);
 // Small jumps land normally. A car that genuinely tipped has a deadline.
 if(!settled||!contact||tipped||p.rightAt73!=null){p.roofTime=0;return}
 p.roofTime+=dt;
 if(p.roofTime>=.09)finishRoll(p)
}
function recoveryDeadline73(p,c,dt){
 if(!p.tumbling)return;
 const now=rollClock73;
 if(p.rightAt73==null&&cos(p.bank)*cos(p.nod)<.6)p.rightAt73=now+3;
 if(p.rightAt73==null||now<p.rightAt73-.72-1e-8)return;
 p.righting={roll:delta(p.bank),nod:p.nod,height:p.lift};
 if(vehiclePhysics?.flying===p)vehiclePhysics.flying=null;
 p.rapierFlight=false;p.scraping=0;
 rightCar(p,c,dt)
}
function rightCar(p,c,dt){
 const r=p.righting;
 slideBody(p,dt);
 const left=p.rightAt73-rollClock73;
 const t=clamp(1-left/.72,0,1);
 const k=t*t*t*(10+t*(-15+6*t));
 p.bank=r.roll*(1-k);p.nod=r.nod*(1-k);
 p.lift=max(0,crashSupport(p,c)-c.height*.5,r.height*(1-k));
 if(left<=1e-8)finishRoll(p)
}
