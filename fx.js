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
// Region-specific visual ambience. Values correspond to petals, foliage,
// pollen, street steam, dry dust, coastal/forest mist, and birds. Original
// driving, weather, RNG streams and persistent state are never modified.
const envProfiles68=Object.freeze([
 [.30,.36,.30,.18,.10,.10,.45], // generic city
 [0,.05,.06,0,.04,.18,.18], // alpine
 [0,.02,.06,0,.88,.04,.10], // desert
 [.03,.93,.92,0,.06,.82,.75], // jungle
 [.04,.30,.28,0,.10,.57,1], // coast
 [1,.13,.09,.88,.03,.10,.08], // Tokyo
 [0,.04,.06,0,.04,.30,.15], // Alps
 [.01,.06,.09,.08,.62,.07,.22], // Dubai
 [.33,.46,.37,.10,.16,.12,.62], // Dushanbe
 [.10,.44,.38,.05,.09,.72,.95], // Miami
 [.05,.43,.72,0,.20,.12,.58], // Autobahn
 [0,.04,.08,0,.05,.25,.20], // Norway
 [.02,.07,.11,.39,.44,.06,.12], // Vegas
 [.02,.66,.75,0,.04,.85,.68], // Scotland
 [.24,.10,.11,.64,.02,.35,.26], // Hong Kong
 [0,.015,.14,0,1,.03,.11], // Arizona
 [0,.01,.05,0,.08,.69,.57], // Iceland
 [.06,.30,.32,.01,.05,.65,.84], // Amalfi
 [.05,.16,.10,.40,.03,.44,.55] // Rotterdam
]);
function envProfile68(m){
 const [a,b,t]=visualTransition31(m),A=envProfiles68[a]||envProfiles68[0],B=envProfiles68[b]||A;
 return A.map((v,i)=>mix(v,B[i],t))
}
function fxHash68(cell,slot,salt=0){
 let n=Math.imul(cell+8191,0x45d9f3b)^Math.imul(slot+127,0x27d4eb2d)^Math.imul(salt+61,0x165667b1);
 n=Math.imul(n^(n>>>16),0x45d9f3b);return ((n^(n>>>16))>>>0)/4294967296
}
function ambientBudget68(){
 if(!cfg.particles||perfManager.compact||perfManager.level>=6)return 0;
 return perfManager.level>=3||cfg.quality===0?1:cfg.particles===1?1:cfg.particles===2?2:3
}
function fxShape68(batch,p,w,h,angle,col,opacity,mat){
 const c=cos(angle),s=sin(angle);
 batch.planeAxes(p,w*(cam[0]*c+cam[3]*s),w*(cam[1]*c+cam[4]*s),w*(cam[2]*c+cam[5]*s),
  h*(cam[3]*c-cam[0]*s),h*(cam[4]*c-cam[1]*s),h*(cam[5]*c-cam[2]*s),col,opacity,mat)
}
function ambientParticles68(dusk,profile,detail){
 const m=player.s+distanceBase,base=Math.floor((m-24)/12),last=Math.floor((m+91)/12);
 const dry=1-clamp(visualWet67(wet,wx.snow),0,1),outside=1-wx.cover;
 const wind=.66+.58*(wx.gust||.4),blown=Math.max(wx.dust,profile[4]*dry*.55),snow=wx.snow;
 for(let cell=base;cell<=last;cell++){
  for(let i=0;i<detail;i++){
   const h=fxHash68(cell,i,11),j=fxHash68(cell,i,12),v=fxHash68(cell,i,13),t=wrap(clock*(.12+.13*h)+j,1);
   const station=cell*12+v*12+wind*(t-.5)*8,s=station-distanceBase,rel=station-m;
   const distFade=ease((rel+23)/12)*(1-ease((rel-63)/25));
   const fade=sin(PI*t)*distFade*outside;
   if(fade<.025)continue;
   const sign=h<.5?-1:1,half=half63(s),w=fxHash68(cell,i,14);
   const x=sign*(half*(1.17-1.85*t)+.52*sin(clock*.5+j*8)),y=.15+(1-t)*(1.15+2.5*w);
   const p=road(s,x,y);
   const petal=profile[0]*(1-.65*wx.rain)*(1-snow),leaf=profile[1]*(1-.82*snow);
   // Distinct falling surfaces, gently tumbling in perspective; no camera overlay.
   if(petal>.025&&visible(p,.34,87)){
    const sz=.064+.072*w;
    fxShape68(fx,p,sz,sz*(.70+.3*j),clock*(1.9+h)+j*TAU, [1,.56+.24*v,.72+.19*v],petal*fade*.87,44)
   }
   if(leaf>.025){
    const p2=road(s+1.9*j,clamp(x+sign*1.25,-half-1.5,half+1.5),y*.66);
    if(visible(p2,.44,87)){
     const size=.105+.092*h;
     fxShape68(fx,p2,size,size*(.53+.25*w),clock*(1.35+j)+h*TAU,
      v<.44?0xa9b741:v<.78?0xd09b4a:0x6f933f,leaf*fade*.92,43)
    }
   }
   // Warm sunlit pollen and firefly-like points are restrained to green places.
   const sunlight=profile[2]*(1-.78*wx.rain)*(1-snow);
   if(sunlight>.035&&rel<55){
    const px=sign*(half*.88-1.5+j*3.2),py=.28+1.8*w+.26*sin(clock*1.7+h*TAU);
    const mote=road(s+.9,px,py),shine=(.55+.45*sin(clock*2.1+j*TAU)**2)*fade;
    if(visible(mote,.12,58))glow.sprite(mote,.025+.032*v,.025+.032*v,
      dusk>.65?0xc2eb8b:0xffdda0,sunlight*shine*(dusk>.65?.62:.34),11)
   }
  }
  // Sparse atmosphere layers at road stations. Depth-tested, feathered
  // billboards stay low so sight lines and the HUD remain readable.
  const h=fxHash68(cell,0,77),j=fxHash68(cell,0,78),t=wrap(clock*.105+h,1);
  const s=cell*12+5.9-distanceBase,rel=s-player.s;
  const edge=sin(PI*t)*ease((rel+20)/13)*(1-ease((rel-64)/24))*outside;
  if(edge<.03)continue;
  const side=j<.5?-1:1,half=half63(s);
  if(blown>.045){
   const p=road(s+(t-.5)*10,side*(half+1.35)-side*t*3.6,.23+.40*t);
   if(visible(p,5.6,90))fx.sprite(p,2.4+2.7*t,.34+.46*t,0xdbab70,blown*edge*.28,45)
  }
  if(snow>.08){
   const p=road(s+wind*(t-.5)*8,side*(half+.30)-side*t*2.7,.20+.48*t);
   if(visible(p,5,90))fx.sprite(p,2.25+2.35*t,.33+.38*t,0xdbeaf8,snow*edge*.19,45)
  }
  const softMist=profile[5]*(.15+.52*wx.fog+.23*wet)*(1-.55*wx.dust);
  if(softMist>.034&&cell%2===0){
   const p=road(s+(t-.5)*7,side*(half*.62+j*2.3),.4+.58*t);
   if(visible(p,7,93))fx.sprite(p,3.1+3*t,.60+.66*t,dusk>.55?0x7896a5:0xdfe3cd,softMist*edge*.21,45)
  }
  const steam=profile[3]*(.15+.65*wet+.26*dusk);
  if(steam>.045&&cell%5===0){
   const p=road(s,side*(half+1.8)+wind*t*.55,.25+2.6*t);
   if(visible(p,3,85))fx.sprite(p,.38+.83*t,.70+1.0*t,dusk>.55?(side>0?0xa6cde6:0xc6a2d1):0xdde7eb,steam*edge*.27,45)
  }
 }
 if(profile[6]>.15&&dusk<.76&&wx.rain<.64&&snow<.30)passingFlock(m,profile[6]*outside,detail);
}
// Route cells own their flight windows. Fade before crossing a cell boundary
// so a flock cannot teleport when the player reverses or stops.
const wingPoints=Array.from({length:10},()=>new Float32Array(3));
let lastBirdCall=-Infinity;
function passingFlock(m,density,detail){
 const cell=floor((m+125)/220),seed=fxHash68(cell,0,91);
 const s=cell*220+36-distanceBase,rel=s-player.s;
 const t=wrap(clock*.074+seed,1);
 const alpha=(.24+.76*density)*ease(t*6)*ease((1-t)*6)*ease((rel-8)/26)*ease((159-rel)/48);
 if(alpha<.04||seed>.74||covered58(s))return;
 const across=(t-.5)*76,sign=seed>.37?1:-1;
 const origin=road(s,sign*across,6.6+5.8*t+1.4*sin(PI*t));
 if(!visible(origin,16,166))return;
 const a=angle(s),c=cos(a)*sign,d=-sin(a)*sign;
 const dst=wingPoints;
 let X,Y,Z,bank;
 function point(j,x,y,z){
  const p=dst[j];p[0]=X+x*c-z*d;p[1]=Y+y+bank*z;p[2]=Z+x*d+z*c
 }
 for(let i=0;i<min(9,detail*3);i++){
  if(i%2===0&&abs(across)<half63(s)-2&&rel<68){
   const ground=road(s-i*.5,sign*across,.051);
   fx.planeAxes(ground,.57,0,0,0,0,.29,0x182333,alpha*.19,10)
  }
  const phase=i*1.727,wing=sin(clock*(7+seed*2)+phase),span=.54+.15*sin(phase);
  const back=-i*1.45,offset=(i%2?1:-1)*i*.83;bank=.26*sin(t*TAU+phase);
  Y=origin[1]+.57*sin(phase+t*7),X=origin[0]+back*c-offset*d,Z=origin[2]+back*d+offset*c;

  point(0,.24,0,0);point(1,-.19,.025,0);point(2,0,.10,0);point(3,0,-.073,0);
  for(let side=-1;side<=1;side+=2){
   const z=side*span;
   point(4,.11,0,.068*side);point(5,-.15,0,.054*side);
   point(6,.096,.14*wing,z*.51);point(7,-.097,.14*wing,z*.51);
   point(8,-.17,.34*wing-.04,z);point(9,-.37,.035,.078*side);
   fx.quad(dst[0],dst[4],dst[5],dst[1],0x232c35,alpha,14);
   fx.quad(dst[0],dst[2],dst[1],dst[5],0x202832,alpha,14);
   fx.quad(dst[0],dst[3],dst[1],dst[5],0x778184,alpha,14);
   fx.quad(dst[4],dst[6],dst[7],dst[5],0x43505a,alpha,14);
   fx.quad(dst[6],dst[8],dst[7],dst[7],0x232932,alpha,14);
   fx.quad(dst[1],dst[9],dst[5],dst[5],0x303841,alpha,14);
  }
 }
 if(state==='play'&&alpha>.28&&rel<66&&abs(across)<19&&clock-lastBirdCall>4&&ac&&cfg.sound){
  lastBirdCall=clock;tone(2180,.16,.037,'sine',3240,ambientBus54);tone(2990,.24,.018,'sine',2070,ambientBus54)
 }
}
// A local visual-only wheel wake. Spray rises from the actual rear tyre
// stations, trails behind the car and decays instead of moving the car.
function wheelWake68(cars,dusk,profile,detail){
 const film=visualWet67(wet,wx.snow),snow=wx.snow;
 const dryDust=profile[4]*(1-film)*(.09+.43*wx.dust);
 const strength=Math.max(film,snow*.78,dryDust);
 if(strength<.04||wx.cover>.9)return;
 let remaining=detail>=2?5:2;
 for(const p of cars){
  if(!remaining)break;
  const speed=abs(p.v||0);
  if(p.tumbling||speed<6||hypot(...sub(road(p.s,p.x),eye))>40||!visible(road(p.s,p.x),5,43))continue;
  remaining--;const car=vehicle(p),sign=Math.sign(p.v)||1,force=ease((speed-6)/23)*strength;
  const dir=cos(p.yaw),yaw=sin(p.yaw),count=detail>=2?5:3;
  const tail=car.axles[0]*car.size;
  for(const side of [-1,1])for(let j=0;j<count;j++){
   const rnd=fxHash68(17,j,side*9+18),a=wrap(clock*1.38+j/count+rnd*.11,1);
   const along=tail-sign*(.18+a*(2.7+min(speed,48)*.12)),sx=side*(car.width*.81+a*(.53+force*.85));
   const s=p.s+along*dir-sx*yaw,xx=p.x+sx*dir+along*yaw;
   const x=clamp(xx,-half63(s)+.07,half63(s)-.07),height=.12+(.32+force*.56)*sin(PI*a*.74);
   const at=road(s,x,height),fade=(1-a)*(1-wx.cover)*force;
   if(!visible(at,2,49))continue;
   const rgb=snow>.13?0xe7f1f9:film>.15?0xc6d9e6:0xe0bc84;
   fx.sprite(at,.31+a*.99,.19+a*.52,rgb,fade*(snow>.13?.49:film>.15?.45:.25),45);
   if(film>.18&&detail>=2&&j%2===0){
    const q=road(s+.1,x,height+.12);
    fxShape68(glow,q,.035+.017*rnd,.10+.10*a,.5*side,0xd8ecff,fade*.43,11)
   }
  }
 }
}
// Project an offshore effect with the *same* bounded cross-section rotation
// used by highwayMesh63; ordinary road(s,x) is not used far from the lanes.
function sceneryPoint68(absolute,x,y){
 const s=absolute-distanceBase,w=half63(s),a=yaw63(absolute),shifted=x+w-10,b=clamp(shifted,-w-11,w+11);
 return [bend63(absolute)+shifted+b*(cos(a)-1),rise63(absolute)+y,z70(absolute)-z70(distanceBase)-b*sin(a)]
}
function coastSurface68(absolute,offset){
 if(extraTour58()){
  const id=city60(absolute),water=tourWater58(absolute);
  if((id!==11&&id!==12)||!water||water[2]<.78)return null;
  return [water[0]+offset,water[1]-rise63(absolute)]
 }
 if(zoneAt(absolute)!==4||visualWeights31(absolute)[4]<.9||riverBanks82(absolute))return null;
 const x=coastLandline56(absolute)+offset;
 return [x,terrainSample67(absolute,1,x)]
}
function seaSurf68(dusk,detail){
 if(detail<2)return;
 const absS=player.s+distanceBase,cell=Math.floor((absS-20)/11);
 for(let j=0;j<11;j++){
  const a=(cell+j)*11+1.2,b=a+8;
  const t=wrap(clock*.28+fxHash68(cell+j,0,124),1),offset=.55+4.2*(1-t);
  const l=coastSurface68(a,offset),r=coastSurface68(b,offset);
  if(!l||!r)continue;
  const o=coastSurface68(a,offset+.72),p=coastSurface68(b,offset+.72);if(!o||!p)continue;
  const A=sceneryPoint68(a,l[0],l[1]+.07),B=sceneryPoint68(a,o[0],o[1]+.07),
        C=sceneryPoint68(b,p[0],p[1]+.07),D=sceneryPoint68(b,r[0],r[1]+.07);
  if(visible(A,9,145))fx.quad(A,B,C,D,0xd5edf1,sin(PI*t)*(.23+.22*wx.gust),47)
 }
}
function lighthouseFX68(dusk){
 if(!cfg.tour60||dusk<.27||!cfg.beams||cfg.quality<1)return;
 const k=Math.floor((player.s+distanceBase)/120);
 for(let j=k-1;j<=k+2;j++){
  if(wrap(j,11)!==3||city60(j*120+60)!==4||railSite60(j))continue;
  const s=j*120+63,local=s-distanceBase,a=yaw63(s),w=half63(local),x=41.5+w-10,b=clamp(x,-w-11,w+11);
  const p=[bend63(s)+x+b*(cos(a)-1),rise63(s)+roadGround68(j,63,1,41.5)+16.15,z70(s)-z70(distanceBase)-b*sin(a)];
  if(!visible(p,31,170))continue;
  const angle=clock*.48+j*.7,dx=cos(angle),dz=sin(angle);
  const far=[p[0]+dx*37,p[1]-.75,p[2]+dz*37],strength=(.20+.46*dusk)*(.29+.71*wx.fog);
  glow.sprite(p,.47,.46,0xffe5b4,.45+.4*dusk);
  for(const axis of [[-dz,0,dx],[0,1,0]]){
   glow.quad(sub(p,mul(axis,.16)),add(p,mul(axis,.16)),add(far,mul(axis,3.1)),sub(far,mul(axis,3.1)),0xffe0aa,strength*.17,18)
  }
 }
}
function environmentFX68(cars,dusk){
 if(!landscape()||inStudio||wx.cover>.93||!['play','pause','photo','finish','replay'].includes(state))return;
 const detail=ambientBudget68();if(!detail)return;
 const profile=envProfile68(player.s+distanceBase);
 ambientParticles68(dusk,profile,detail);wheelWake68(cars,dusk,profile,detail);seaSurf68(dusk,detail);lighthouseFX68(dusk)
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
 fx.sprite(p.pos,w*1.24,w*.72,wx.snow>.13?0xe3edf5:0xc4ddf3,(.15+.19*wx.rain+.22*wx.snow)*a*Math.max(wet,wx.snow*.65),17)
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
 lowWeather();environmentFX68(cars,dusk);fx.flush();glow.flush(true);drawWheelSpray(dusk)
}

// Analytic spray. Each particle occupies six vertex IDs in a bounded pool.
// The GPU reconstructs its lifespan, velocity and ballistic arc without a
// dynamic buffer upload. Existing smoke and splash batches supply the mist.
let sprayProgram;
function makeSpray(){
 return program(cameraGL+`
 uniform vec3 origin;
 uniform vec4 tyres,flow,weather;
 out vec2 uv;
 out vec4 tint;
 void main(){
  int i=gl_VertexID/6,j=gl_VertexID%6;
  uv=vec2(j==1||j==2||j==4?1.:-1.,j==2||j==4||j==5?1.:-1.);
  float side=(i%2==0)?-1.:1.;
  float id=float(i+1);
  vec3 seed=fract(vec3(.618034,.754878,.414214)*id+fract(id*id*.0177));
  float t=fract(flow.x*(1.8+seed.x*.84)+seed.y);
  float arc=4.*t*(1.-t);
  vec2 dir=tyres.xy;
  vec2 across=vec2(dir.y,-dir.x);
  float along=tyres.w-flow.y*t*(.066+.124*seed.z);
  float spread=side*(tyres.z+t*(.27+seed.y*1.32))+flow.z*t*t;
  vec3 p=origin;
  p.xz+=along*dir+spread*across;
  p.y+=.09+arc*flow.w*(.22+.93*seed.x);
  vec3 v=(p-eye)*cam;
  float size=(.006+.014*seed.y)*weather.w;
  v.xy+=uv*vec2(size,size*(1.+weather.x*abs(1.-2.*t)*2.2));
  gl_Position=vec4(v.xy*lens,v.z*1.0002-.24002,v.z);
  vec3 rgb=mix(vec3(.61,.47,.32),vec3(.79,.9,1.),weather.x);
  tint=vec4(mix(rgb,vec3(.94,.97,1.),weather.y),arc*weather.z*(1.-t*.55));
 }`,`
 in vec2 uv;in vec4 tint;out vec4 result;
 void main(){result=vec4(tint.rgb,tint.a*(1.-smoothstep(.11,1.,dot(uv,uv))));}`)
}
function drawWheelSpray(dusk){
 const p=player,budget=ambientBudget68();
 if(inStudio||!budget||cfg.quality<1||!p||p.tumbling||abs(p.v)<8||wx.cover>.94||cfg.cam>=3)return;
 const speed=ease((abs(p.v)-8)/31),snow=wx.snow,water=wet*(1-snow);
 const shoulder=layout===1?ease((abs(p.x)-half63(p.s)+.98)/.86):0;
 const amount=max(shoulder,water,snow)*speed*(1-wx.cover);
 if(amount<.035)return;
 if(!sprayProgram)sprayProgram=makeSpray();
 const car=spec(),yaw=angle(p.s)+p.yaw+p.slip,u=sprayProgram.u;
 gl.useProgram(sprayProgram.p);gl.bindVertexArray(null);
 gl.uniform3fv(u.eye,eye);gl.uniformMatrix3fv(u.cam,false,cam);gl.uniform2fv(u.lens,lens);
 gl.uniform3fv(u.origin,driverPos);
 gl.uniform4f(u.tyres,sin(yaw),cos(yaw),car.width*.81,car.axles[p.v<0?1:0]*car.size);
 gl.uniform4f(u.flow,clock,p.v,(wx.gust||0)*.58-p.slip*1.8,speed*(.46+.64*water+.26*abs(p.slip)));
 gl.uniform4f(u.weather,water,snow,.83*amount*(1.-.31*dusk),snow>.1?1.65:1);
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);
 gl.drawArrays(gl.TRIANGLES,0,6*min(budget,cfg.quality)*48);
 gl.depthMask(true);gl.disable(gl.BLEND);gl.useProgram(main.p)
}
