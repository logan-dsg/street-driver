'use strict';
// Reusable dynamic billboard and trail batch
class Batch{
 constructor(cap){
 this.v=new Float32Array(cap*52);let id=new Uint16Array(cap*6);
 for(let i=0;i<cap;i++)id.set([0,1,2,0,2,3].map(j=>j+4*i),i*6);
 this.vao=gl.createVertexArray();gl.bindVertexArray(this.vao);
 this.buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,this.buf);gl.bufferData(gl.ARRAY_BUFFER,this.v.byteLength,gl.DYNAMIC_DRAW);
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,id,gl.STATIC_DRAW);
 let i=0,o=0;for(let n of [3,3,4,3]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i++,n,gl.FLOAT,false,52,o);o+=n*4}this.n=0
 }
 vertex(x,y,z,r,g,b,opacity,k,j){
  const n=this.n,v=this.v;
  v[n]=x;v[n+1]=y;v[n+2]=z;v[n+4]=1;v[n+6]=r;v[n+7]=g;v[n+8]=b;
  v[n+9]=opacity;v[n+10]=j===1||j===2?1:0;v[n+11]=j>1?1:0;v[n+12]=k;
  this.n=n+13
 }
 quad(a,b,c,d,col,opacity,k=10){
  if(this.n+52>this.v.length)return;
  const packed=typeof col==='number',r=packed?(col>>16&255)/255:col[0],g=packed?(col>>8&255)/255:col[1],b3=packed?(col&255)/255:col[2];
  this.vertex(a[0],a[1],a[2],r,g,b3,opacity,k,0);
  this.vertex(b[0],b[1],b[2],r,g,b3,opacity,k,1);
  this.vertex(c[0],c[1],c[2],r,g,b3,opacity,k,2);
  this.vertex(d[0],d[1],d[2],r,g,b3,opacity,k,3);
 }
 planeAxes(p,ux,uy,uz,vx,vy,vz,col,a,k){
  if(this.n+52>this.v.length)return;
  const x=p[0],y=p[1],z=p[2],packed=typeof col==='number',r=packed?(col>>16&255)/255:col[0],g=packed?(col>>8&255)/255:col[1],b=packed?(col&255)/255:col[2];
  this.vertex(x-ux-vx,y-uy-vy,z-uz-vz,r,g,b,a,k,0);
  this.vertex(x-vx+ux,y-vy+uy,z-vz+uz,r,g,b,a,k,1);
  this.vertex(x+ux+vx,y+uy+vy,z+uz+vz,r,g,b,a,k,2);
  this.vertex(x+vx-ux,y+vy-uy,z+vz-uz,r,g,b,a,k,3)
 }
 plane(p,x,y,c,a,k=10){this.planeAxes(p,x[0],x[1],x[2],y[0],y[1],y[2],c,a,k)}
 sprite(p,w,h,c,a,k=11){this.planeAxes(p,cam[0]*w,cam[1]*w,cam[2]*w,cam[3]*h,cam[4]*h,cam[5]*h,c,a,k)}
 flush(additive=false){
 if(!this.n)return;
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,additive?gl.ONE:gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);
 gl.uniform3fv(main.u.off,zero);gl.uniformMatrix3fv(main.u.basis,false,I);
 gl.bindVertexArray(this.vao);gl.bindBuffer(gl.ARRAY_BUFFER,this.buf);gl.bufferSubData(gl.ARRAY_BUFFER,0,this.v,0,this.n);
 gl.drawElements(gl.TRIANGLES,this.n/52*6,gl.UNSIGNED_SHORT,0);
 gl.disable(gl.BLEND);gl.depthMask(true);this.n=0
 }
}
const fx=new Batch(2600),glow=new Batch(1250),particles=Array.from({length:540},()=>({life:0,pos:[0,0,0],vel:[0,0,0]})),marks=Array.from({length:1320},()=>({life:0}));
let ti=0,mi=0,sprayClock=0,smokeWait=0,trail=null,trailX=0,trailS=0,trailYaw=0;
function clearFX(){smokeWait=sprayClock=0;for(let f of particles)f.life=0;for(let f of marks)f.life=0;trail=null}
function particle(pos,vel,ttl,kind){
 const f=particles[ti++%particles.length];
 for(let j=0;j<3;j++){f.pos[j]=pos[j];f.vel[j]=vel[j]}
 f.life=f.total=ttl;f.kind=kind
}
function local(p,x,y,z){return add(bodyOrigin(p,p.tumbling?0:p.bounce),trans(frameFor(p),[x,y,z]))}
function emitHit(p,side,severity=12,cx=side*1.02,cz=1.35,scrape=0){
 let factor=clamp((severity+.13*scrape)/19,.02,1),at=local(p,cx,.51,cz);
 let amount=Math.ceil((11+cfg.particles*17)*factor);
 for(let i=0;i<amount;i++){
  let kick=trans(frameFor(p),[(rnd()*2-1)*(1+factor*6),rnd()*(1+factor*6),p.v*.23+(rnd()-.5)*12]);
  particle(at,kick,.1+rnd()*(.13+.46*factor),1)
 }
 if(factor>.45)for(let i=0;i<3+cfg.particles;i++)particle(at,[rnd()*3-1.5,.5+rnd()*2,rnd()*4-2],.3+factor*.48,0)
}
// A padded, conservative sphere for the trail quad, calculated once at emission.
function boundMark53(mark){
 const a=mark.a,b=mark.b,c=mark.c,d=mark.d;
 const r=mark.bound??=[0,0,0,0,0];
 for(let i=0;i<3;i++)r[i]=(Math.min(a[i],b[i],c[i],d[i])+Math.max(a[i],b[i],c[i],d[i]))*.5;
 r[3]=1.2+Math.max(hypot(r[0]-a[0],r[1]-a[1],r[2]-a[2]),hypot(r[0]-b[0],r[1]-b[1],r[2]-b[2]),hypot(r[0]-c[0],r[1]-c[1],r[2]-c[2]),hypot(r[0]-d[0],r[1]-d[1],r[2]-d[2]));
 // Store a reference coordinate; highway rebasing shifts the shared vertices.
 r[4]=a[2];
}
function visibleMark53(mark){
 const bound=mark.bound;if(!bound)return true;
 const x=bound[0]-eye[0],y=bound[1]-eye[1],z=bound[2]+(mark.a[2]-bound[4])-eye[2],r=bound[3];
 const f=x*cam[6]+y*cam[7]+z*cam[8];
 if(f+r<0)return false;
 return abs(x*cam[0]+y*cam[1]+z*cam[2])*lens[0]<=f+r*(1+lens[0])&&
        abs(x*cam[3]+y*cam[4]+z*cam[5])*lens[1]<=f+r*(1+lens[1])
}
function effects(dt,p){
 if(landscape()&&cfg.particles>1&&perfManager.level<3&&time>(p.ventAt||0)&&inTokyo32()){
  p.ventAt=time+.14;const z=Math.ceil((p.s+distanceBase)/60)*60-distanceBase;
  particle(road(z,half63(z)+1.7,.2),[.35,1.73,.28],1.15,3)
 }
 smokeWait-=dt;
 if(p.scraping>5&&cfg.particles&&time>=(p.sparkAt||0)){
  p.sparkAt=time+(perfManager.level>2?.095:.045);
  const dir=Math.sign(p.v)||1,side=(rnd()-.5)*1.1;
  const at=add(road(p.s,p.x,.055),trans(rot(angle(p.s)+p.yaw),[side,0,-dir*.62]));
  for(let i=0;i<min(4,cfg.particles+1);i++)particle(at,trans(rot(angle(p.s)+p.yaw),[rnd()*3-1.5,.7+rnd()*2,p.v*.18-dir*rnd()*4]),.13+rnd()*.18,1)
 }
 if(wx.snow>.13&&!p.off62&&!p.tumbling&&cfg.particles&&time>(p.coldAt||0)){
  p.coldAt=time+.12;
  particle(local(p,-.52,.24,-2.12),trans(frameFor(p),[.05,.46,-1.3]),.58,3)
 }
 if(cfg.particles>1&&perfManager.level<3&&wet>.3&&time>(p.sprayAt||0)){
  p.sprayAt=time+.09;
  for(const car of traffic)if(abs(car.s-p.s)<39&&abs(car.v)>9)
   particle(local(car,0,.22,-vehicle(car).size*1.85),[0,.74,0],.42,3)
 }
 let slide=(p.skid||input.brake&&p.v>32&&abs(p.steer)>.7),dust=abs(p.x)>8.45&&abs(p.v)>9;
 if(!p.tumbling&&(slide||dust)&&smokeWait<0){
 smokeWait=[.054,.027,.014,.01][cfg.particles]*(1.7-1.06*ease(abs(p.slip)/.48));
 for(let side of [-1,1]){
 let at=local(p,.963*side,.16,(spec().axles[0]-.1)*spec().size);
 let flow=rot(angle(p.s)+p.yaw);
 particle(at,trans(flow,[rnd()*1.8-.9,.69+rnd()*.8,p.v*.34+rnd()-.5]),.65+rnd()*.61,dust?2:wet>.5?3:0);
 if(cfg.particles>1&&!wet&&!dust)particle(at,trans(flow,[side*rnd()*1.7,1.35+rnd(),p.v*.58]),.65+rnd()*.48,0)
 }}
 sprayClock-=dt;
 if(!p.tumbling&&cfg.particles&&sprayClock<=0){
 sprayClock=[1,.055,.029,.018][cfg.particles];
 const c=spec(),speed=abs(p.v),r=frameFor(p,true);
 for(let side of [-1,1]){
 if((wet>.15||wx.snow>.16)&&speed>7){
 let at=local(p,side*.94,.13,c.axles[0]*c.size-.12);
 let force=min(1,speed/46)*(wx.snow>.16?.65:1);
 particle(at,trans(r,[side*(1+rnd()*2),.5+force*rnd()*1.4,p.v*.48]),.35+.31*rnd(),3);
 for(let j=0;j<cfg.particles;j++)particle(at,trans(r,[side*(.7+rnd()*3.8),1+rnd()*3*force,p.v*(.55+.32*rnd())]),.15+.28*rnd(),4)
 }
 if(p.boost&&c.tips.length){
 let tip=c.tips[side===1?c.tips.length-1:0];
 for(let j=0;j<cfg.particles;j++)particle(local(p,tip[0],tip[1],c.revuelto?-2.34:-2.46*c.size),
 trans(r,[rnd()*3-1.5,rnd()*1.7-.44,p.v-14-rnd()*14]),.058+.105*rnd(),5)
 }
 }
 if(wet>.15)for(let a of traffic.concat(bots)){
 if(abs(a.s-p.s)>47||abs(a.v)<8)continue;
 let s=rnd()>.5?1:-1;
 for(let side of cfg.quality>0?[s,-s]:[s]){
  let at=local(a,side*.88,.14,-1.58);
  particle(at,trans(frameFor(a,true),[side*1.67,.64+rnd()*.83,abs(a.v)*.33]),.48+wet*.19,3);
  if(cfg.quality>1&&wx.rain>.35)particle(at,trans(frameFor(a,true),[side*3.,1.55,abs(a.v)*.59]),.25,4)
 }
 }
 }
 let powder=wx.snow>.14,washed=wet>.15;
 if(!p.tumbling&&(slide||washed||powder||p.pedal>.82&&p.v>21)&&abs(p.v)>2){
 let shade=powder?0x99b5ca:slide?0x080810:0x212a37;
 let alpha=powder?.51:slide?.68:washed?.35:.32;
 let life=powder?19:washed?4:28;
 const ds=p.s-trailS,dx=p.x-trailX;
 if(!trail||ds*ds+dx*dx>.1936||abs(p.yaw-trailYaw)>.19){
  const car=spec(),base=road(p.s,p.x),frame=frameFor(p,true),z=car.axles[0]*car.size;
  const edge=x=>add(base,trans(frame,[x,.045,z]));
  const ends=[edge(.28-car.width),edge(.012-car.width),edge(car.width-.28),edge(car.width-.012)];
  if(trail&&ds*ds+dx*dx<36)for(let j=0;j<4;j+=2){
   const mark=marks[mi++%marks.length];
   mark.a=trail[j];mark.b=trail[j+1];mark.c=ends[j+1];mark.d=ends[j];
   mark.life=life;mark.shade=shade;mark.alpha=alpha;boundMark53(mark)
  }
  trail=ends;trailX=p.x;trailS=p.s;trailYaw=p.yaw
 }
 }else trail=null;
 for(let f of particles)if(f.life>0){
 f.life-=dt;for(let j=0;j<3;j++)f.pos[j]+=f.vel[j]*dt;if(f.kind>=6||f.kind===1||f.kind===4)f.vel[1]-=13*dt
 }
 for(let m of marks)if(m.life>0)m.life-=dt
}
// Wet lamp highlights use a tapered, textured strip that follows the real
// road stations (rather than a flat plane passing through slopes and bends).
function tailReflection67(p,side,car,dusk){
 if(inStudio||p.tumbling||!cfg.reflect||cfg.quality<1||perfManager.compact)return;
 const water=visualWet67(wet,wx.snow),lamp=p.brake?1:.58;
 const energy=(.018+.52*water)*lamp*(.52+.63*dusk);
 if(energy<.023||hypot(...sub(eye,road(p.s,p.x)))>42)return;
 const reach=2.3+6.9*water+2.3*dusk*water,n=cfg.quality>1?5:3;
 const sy=sin(p.yaw),cy=cos(p.yaw),tail=2.23*car.size;
 const point=(along,lateral)=>{const s=p.s+along*cy-lateral*sy,x=p.x+lateral*cy+along*sy;
  const bound=layout===1?half63(s)-.24:layout===0?5.15:9.5;
  return road(s,clamp(x,-bound,bound),.047)
 };
 for(let j=0;j<n;j++){
  const a=j/n,b=(j+1)/n,near=-tail-reach*a,far=-tail-reach*b;
  const wa=.17+.23*water+a*.37,wb=.17+.23*water+b*.37,offset=side*.65;
  const opacity=energy*Math.pow(1-(a+b)*.5,1.25);
  glow.quad(point(near,offset-wa),point(near,offset+wa),point(far,offset+wb),point(far,offset-wb),0xff281d,opacity,38)
 }
}
function shadow(p,dusk){
 let car=vehicle(p),m=p.tumbling?rot(angle(p.s)+p.yaw):frameFor(p,true),pos=road(p.s,p.x,.053);
 let x=m.slice(0,3),z=m.slice(6,9);
 fx.plane(pos,mul(x,1.56),mul(z,3.45),0x060610,.87);
 fx.plane(pos,mul(x,1.32),mul(z,3.13),0x04040b,.87);
 fx.plane(add(pos,[-.41,0,-.81]),mul(x,1.65),mul(z,3.6),0x080816,.49);
 const lampBase=(car.revuelto||car.importedVaz)?bodyOrigin(p,(p.tumbling?0:p.bounce)-(p===player?cfg.lower*.021+[0,.034,-.047][cfg.airRide62]:0)):null;
 const lampFrame=(car.revuelto||car.importedVaz)?frameFor(p):null;
 for(let side of [-1,1]){
 for(let a of car.axles)fx.plane(add(pos,trans(m,[.92*side,0,a*car.size])),mul(x,.37),mul(z,.65),0x060610,.87);
 const lamp=(car.revuelto||car.importedVaz)?(x,y,z)=>add(lampBase,trans(lampFrame,[side*x,y,z])):null;
 let rear=car.revuelto?lamp(.66,.81,-2.23):car.importedVaz?lamp(.51,.64,-2.021):local(p,.674*side,car.tail,-2.387*car.size),front=car.revuelto?lamp(.72,.56,1.97):car.importedVaz?lamp(.528,.68,1.991):local(p,.73*side,car.head,2.391*car.size);
 if(p===player&&cfg.neon)glow.plane(add(pos,trans(m,[side*.91,.025,0])),mul(x,1.06),mul(z,2.24),[0,0x19c6ff,0xff1574,0x72ff2a,0xea7432][cfg.neon],.67);
 if((p.hazard>0||p.signal62===side||p.signal62===2||p.blink&&side===p.blink)&&sin(clock*10)>0){
 glow.sprite(car.revuelto?lamp(.83,.54,1.85):car.importedVaz?lamp(.694,.68,1.986):local(p,.81*side,car.head,2.42*car.size),.72,.28,0xff9321,1.56);
 let turn=car.revuelto?lamp(.78,.81,-2.19):car.importedVaz?lamp(.65,.64,-2.021):local(p,.825*side,car.tail,-2.455*car.size);
 glow.sprite(turn,.44,.23,0xffa218,1.5);
 glow.sprite(turn,.95,.51,0xffa21c,.82)
 }
 if(p.cop)glow.sprite(local(p,side*.44,1.59,0),1.75,.66,sin(clock*27)*side>0?0xff1535:0x184aff,1);
 if(dot(sub(eye,pos),z)<0){
 tailReflection67(p,side,car,dusk);
 if(cfg.quality>1&&p.brake&&!inStudio&&hypot(...sub(eye,pos))<30){
  glow.plane(add(pos,trans(m,[side*.68,.014,-2.55*car.size])),mul(x,.72),mul(z,1.04),0xff1c14,.17+.32*dusk);
 }
 glow.sprite(rear,p.brake?.64:.43,p.brake?.31:.20,0xff1722,p.brake?.82:.51);
 glow.sprite(rear,.57,.055,0xff3024,inStudio?.25:.55);
 if(car.motor!=='Электро'&&(p.boost||p.shift>.08&&p.v>12)){
 let a=p.boost?.82:.36;let c=p.boost?0x3ebfff:0xff7220;
 for(let [x,y] of car.tips)if(side===(Math.sign(x)||1))for(let j=0;j<6;j++)glow.sprite(local(p,x,y,-2.448*car.size-j*a*.275),(.35-j*.042)*(.84+.16*sin(clock*90)),.32-j*.042,c,1)
 }
 }
 if(!inStudio){
 if(lamp60(p,side))continue;if(p.remoteLight)glow.sprite(front,2.2,.74,0xe2faff,1.35);let brightness=.22+.65*max(indoor,dusk);
 let eyeDir=dot(sub(eye,pos),z);
 if(eyeDir>0){
 if(cfg.quality>1&&eyeDir<42){
  const strength=brightness*(1-eyeDir/42)*(.48+.52*wx.fog);
  glow.sprite(front,2.6,.049,0xa4dfff,strength);
  glow.sprite(front,.28,.17,0xf9fbff,1.3*strength);
 }
 glow.sprite(front,1.55,.115,0xc6ebff,.84*brightness);
 glow.sprite(front,1.02,.85,0xc7eaff,.74*brightness)
 }
 if(wet){
 glow.plane(add(pos,trans(m,[side*.82,.018,4.38])),mul(x,.42),mul(z,3.8),0xb8dbff,brightness*.54,11)
 }
 if(cfg.quality&&cfg.beams&&hypot(...sub(pos,eye))<54){
 const far=add(front,trans(m,[side*.65,-car.head*.51,10.8]));
 for(let j=-1;j<=1;j++){
 let axis=add(mul(x,cos(j*.96)),[0,sin(j*.96)*.42,0]);
 glow.quad(sub(front,mul(axis,.16)),add(front,mul(axis,.16)),add(far,mul(axis,2.22)),sub(far,mul(axis,2.22)),0xc3ddff,brightness*(.053+.077*wx.fog),18)
 }
 }
 }
 glow.sprite(front,.75,.37,0xc4eaff,inStudio?.29:.81);
 if(!inStudio)glow.plane(add(pos,trans(m,[side*1.2,.014,5.6])),mul(x,2.12),mul(z,4.6),0xffecc0,.12+.21*indoor);
 if(p.brake||p.boost)glow.plane(add(pos,trans(m,[side*.78,.018,-2.73])),mul(x,.91),mul(z,1.73),p.boost?0x1e9aff:0xff1618,.36)
 }
}
function fxScene(cars,dusk){
 if(state!=='photo')render81()
 for(let c of cars)shadow(c,dusk);
 if((high60(player)||player.long62)&&!inStudio){
 let m=frameFor(player,true);
 for(let d of [-1,1]){
 if(lamp60(player,d))continue;glow.plane(local(player,d*1.36,.062,16),mul(m.slice(0,3),3.1),mul(m.slice(6,9),15),[0xcdeaff,0xffd394,0xffffff][cfg.bulb60],high60(player)?.23:.105);
 glow.sprite(local(player,d*.78,.63,2.45),2,.58,0xd4f3ff,1.5)
 }
 for(let b of cars)if(b!==player&&b.s>player.s&&b.s-player.s<90&&abs(b.x-player.x)<3)glow.sprite(local(b,0,.62,-2.52),3.5,1.28,0xe1efff,.22)
 }
 if(cfg.guide&&state==='play'&&player.v>7){
 // Place chevrons on approaching corners, tinted by available lateral grip.
 for(let d=10-wrap(player.s,8);d<99;d+=8){
 let s=player.s+d,b=curve(s+7);
 if(abs(b)<.006||d<8)continue;
 let limit=sqrt(25*spec().grip/abs(b)+2*13*max(0,d-11)),x=clamp(b*292,-4.3,4.3);
 let tint=player.v>limit?0xff4334:player.v>limit*.83?0xffb231:0x39eac8;
 for(let k of [-1,1]){
 fx.quad(road(s,x+k*.79,.081),road(s+.62,x+k*.79,.081),road(s+1.44,x,.081),road(s+.82,x,.081),tint,.68,14)
 }
 }
 }
 for(let m of marks)if(m.life>0&&visibleMark53(m))fx.quad(m.a,m.b,m.c,m.d,m.shade,m.alpha*min(1,m.life*.7),14);
 for(let p of particles)if(p.life>0){
 let a=p.life/p.total,w=.22+(1-a)*1.24;
 if(p.kind===1){
 let v=mul(p.vel,.009+.021*a);glow.plane(p.pos,v,mul(cam.slice(0,3),.012+.014*a),a>.64?0xffe6ac:0xff9441,a,6);glow.sprite(p.pos,.16*a,.16*a,0xff9632,a)
 }else if(p.kind===6||p.kind===7){
 let v=unit([cos(a*9),sin(a*9),.33]);fx.plane(p.pos,mul(v,p.kind===6?.91:.17),[0,.12,.12],0x272e37,a,14)
 }else if(p.kind===4||p.kind===5){
 let fire=p.kind===5;
 let axis=unit(cross(cam.slice(6,9),p.vel));
 glow.plane(p.pos,mul(axis,fire?.013:.008),mul(p.vel,fire?.005:.0018),fire?0x55dfff:0xc2eaff,a*(fire?.91:.49),11);
 if(fire)glow.sprite(p.pos,.16,.16,0x118fff,a*.73)
 }else if(p.kind===3){
 fx.sprite(p.pos,w*1.24,w*.72,0xc4ddf3,(.15+.19*wx.rain)*a*wet,17)
 }else{
 fx.sprite(p.pos,w*(1.38+.42*(1-a)),w, p.kind?(dusk>.52?0x987763:0xd8ae83):(dusk>.52?0x77869d:0xc8d2e2),.46*a,17);
 if(cfg.particles>1)fx.sprite(add(p.pos,[.12,w*.37,.09]),w*.86,w*.81,p.kind?0xe2be98:0xe4edf8,.21*a,17)
 }
 }
 if(!inStudio)for(let p of layout?streetLights:lamps)if((dusk>.21||wx.fog>.36||indoor>.1)&&visible(p,1,135)){
 glow.sprite(p,2.4,1.9,0xffbd6e,.44+.42*dusk);
 glow.sprite(p,3,.28,0xffdb96,.59);
 if(cfg.beams&&cfg.quality&&layout&&p[1]>8){
 let base=[p[0],p[1]-9.48,p[2]],axis=cam.slice(0,3),strength=.14+.56*dusk;
 glow.quad(sub(p,mul(axis,.48)),add(p,mul(axis,.48)),add(base,mul(axis,4.7)),sub(base,mul(axis,4.7)),0xffcd86,strength*(wx.fog>.18?.34:.19),18);
 glow.plane(base,[4.2,0,0],[0,0,6.6],0xffbc70,strength*.36,11);
 if(wet)glow.plane(base,[.66,0,0],[0,0,8.7],0xffd08d,wet*strength*.55,11)
 }
 }
 lowWeather();fx.flush();glow.flush(true)
}
