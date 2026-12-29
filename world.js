'use strict';
const chunks=[],lamps=[],blocks=[],gatesDraw=[];
function beam(m,a,b,w,h,c,k=0){
 let f=unit(sub(b,a)),side=unit(cross(abs(f[1])>.96?[0,0,1]:up,f)),v=cross(f,side);
 side=mul(side,w*.5);v=mul(v,h*.5);
 let q=[add(side,v),sub(v,side),mul(add(side,v),-1),sub(side,v)];
 for(let i=0;i<4;i++){let r=q[i],s=q[(i+1)%4];m.q(add(a,r),add(a,s),add(b,s),add(b,r),c,k)}
}
const planting=[],treeList=new Float32Array(2048);
function tree(m,x,z,s){
 let p=m.origin;planting.push([p[0],p[1],p[2],s]);
 m.box(0,.78,0,.23,1.55,.23,0x37323a);
}
const canopy=new Mesh();
for(let j=0;j<3;j++){
 canopy.at(zero,rot(j*PI/3));canopy.q([-3.6,0,0],[3.6,0,0],[3.6,7.2,0],[-3.6,7.2,0],0xffffff,16,[0,1,1,0])
}
const forest=canopy.bake(512);
function drawTrees(){
 let n=0;for(let p of planting)if(visible(p,6,perfManager.compact?72:101+cfg.quality*45)){treeList.set(p,n*4);n++}
 if(n)forest(treeList,n)
}
function banner(m,x,y,z,w,h,id){
 m.box(x,y,z+.13,w+.2,h+.2,.24,0x222533);
 panel(m,[x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z],id)
}
function segment(start,end){
 let m=new Mesh(),detail=new Mesh(),d=(end-start)/12;
 function strip(s,e,x,w,y,h,c,k=0,uv){
 m.q(road(s,x,y),road(e,x,y),road(e,w,h),road(s,w,h),c,k,uv)
 }
 for(let i=0;i<12;i++){
 let s=start+i*d,e=s+d,mid=s+d/2,br=bridge(mid),tn=tunnel(mid);
 m.q(road(s,10),road(s,-10),road(e,-10),road(e,10),0xffffff,5,[2.5,s*.125,-2.5,e*.125]);
 if(i%3===0)for(let x of [-5,0,5])strip(s,e,x-.075,x+.075,.024,.024,0xebdfd4,13);
 for(let sign of [-1,1]){
 let a=sign;
 strip(s,e,a*9.25,a*9.39,.025,.025,0xf5bb5d,13);
 strip(s,e,a*9.93,a*9.93,0,.82,i%4<2?0x9fa2af:0x777984,14);
 strip(s,e,a*9.90,a*10.42,.84,.84,0xdccab8);
 strip(s,e,a*9.91,a*9.91,.55,.66,i%4===0?0xff6833:0x22293c,14);
 strip(s,e,a*10,a*(br?13:44),.14,.14,0x5a5967,14);
 if(tn){
 strip(s,e,a*10,a*10,.8,5.6,0x596376,14);
 strip(s,e,a*10,a*7.4,5.6,8.4,0x424354,14);
 strip(s,e,a*9.94,a*9.94,1.5,1.74,0x40ceda,6);
 if(i%2===0){
 strip(s,e,a*5.3,a*5.6,8.3,8.3,0xffeee3,6);
 strip(s,e,a*9.93,a*9.93,4.33,4.56,0xffd5a1,6);
 lamps.push(road(mid,a*9.81,4.44))
 }
 if(i%4===0){
 m.at(road(s,a*9.94),rot(angle(s)));m.box(0,3.04,0,.24,5.24,.48,0x232b40);
 m.box(-a*.16,2.56,0,.05,3.19,.16,0x4eaad1,6);m.at()
 }
 }else if(br){
 for(let h of [1.18,1.58])strip(s,e,a*10.1,a*10.1,h,h+.09,0x373e54,14)
 }else if(i%4===0){
 strip(s,e,a*10.3,a*10.3,.84,1.18,0x454759,14)
 }
 if(i%6===0&&!tn){
 let pos=road(s,a*10.9),r=rot(angle(s));m.at(pos,r);
 m.box(0,4.75,0,.145,9.5,.145,0x333342);
 beam(m,[0,8.4,0],[-a*2.7,9.75,0],.14,.16,0x363847);
 m.box(-a*3.28,9.71,0,1.34,.17,.54,0x222638);
 m.box(-a*3.28,9.6,0,1.22,.067,.49,0xffedc0,6);
 lamps.push(road(s,a*7.62,9.58));
 if(i===0&&!br){m.box(0,6,0,.08,3.8,1.1,a>0?0xff5320:0x293144,14);m.box(-a*.07,6,0,.05,3.3,.085,0xff8854,6)}
 m.at()
 }
 if(i%3===0&&!br&&!tn){
 let x=a*(12.9+rnd()*3.2);
 detail.at(road(s,x),rot(angle(s)));tree(detail,0,0,.72+rnd()*.64);
 if(i===6){
 detail.at(road(s,a*18.9),rot(angle(s)));
 detail.box(0,1.65,0,.22,3.25,6.6,0x314456);
 detail.box(-a*.83,3.28,0,2.16,.17,6.81,0x282d40);
 detail.box(-a*1.9,3.24,0,.07,.12,6.79,0xffcd88,6);
 detail.box(-a*.52,.61,0,.69,.18,4.6,0x373846);
 for(let end of [-1,1])detail.box(-a*.88,1.62,end*3.14,1.88,3.19,.19,0x242937);
 detail.at(road(s,x),rot(angle(s)))
 }
 if(i===3){detail.box(a*4,.51,1,2,.89,7,0x454556);detail.box(a*4,1.15,1,1.95,.61,6.9,0x254436)}
 detail.at()
 }
 if(i%3===1&&!tn&&!br){
 m.at(road(s,a*10.28),rot(angle(s)));m.box(0,1.37,0,.089,1.12,.085,0x3c3c42);
 m.box(0,1.43,0,.043,.066,11.9,0x787983);m.at()
 }
 if(i%3===0&&br){m.at(road(s,a*10.3));m.box(0,1.1,0,.23,1.4,.23,0x49495a);m.at()}
 // Infield verge detail is baked into the same optional circuit detail mesh.
 if(i===3&&!tn&&!br&&abs(curve(mid))<.012){
  detail.at(road(mid,a*20.1,.14),rot(angle(mid)));
  detail.box(0,.2,0,2.3,.40,5.9,0x62717a);
  detail.box(0,.41,0,2.12,.075,5.74,0x557254);
  for(let d of [-1,1]){
   detail.box(0,.57,d*1.59,1.09,.29,1.3,d===a?0xd48054:0xbab76d);
   detail.box(-a*1.35,.6,d*1.73,.56,.16,1.55,0xad7754);
   detail.box(-a*1.35,.31,d*1.73,.24,.58,.22,0x45505d);
  }
  detail.at()
 }
 let turn=curve(mid+6);
 if(i%3===0&&turn*a<-.008&&!tn){
 m.at(road(mid,a*10.33),rot(angle(mid)+a*.38));banner(m,0,1.96,0,4.85,1.36,a>0?5:4);m.at()
 }
 }
 if(tn)strip(s,e,-7.51,7.51,8.4,8.4,0x313548,14)
 }
 let mid=(start+end)/2;
 if(bridge(mid)){
 m.at(road(mid),rot(angle(mid)));
 m.box(0,-3.36,0,26,3.4,end-start+.5,0x32384d);
 m.box(0,-15,0,6,25,5,0x333747);m.at()
 }
 chunks.push({p:road(mid),s:mid,draw:m.bake(),fine:detail.ids.length?detail.bake():null})
}
function tower(m,x,z,w,l,h,y=-9,far=false){
 let c=[.26+rnd()*.35,.28+rnd()*.27,.39+rnd()*.18,1];
 m.at([x,y,z],rot((rnd()-.5)*.32));
 let a=w/2,b=l/2;
 const floorBlock=(a,b,d,e)=>{
 let p=[[-a,d,-b],[-a,d,b],[a,d,b],[a,d,-b]];
 for(let i=0;i<4;i++){
 let j=(i+1)%4;let u=p[i],v=p[j];m.q(u,v,[v[0],e,v[2]],[u[0],e,u[2]],c,4,[0,0,(i%2?a:b)/23,(e-d)/52])
 }
 m.q([-a,e,b],[a,e,b],[a,e,-b],[-a,e,-b],0x656579)
 };
 floorBlock(a,b,0,h);
 if(far)return;
 // Upper-storey bays on near residential towers. The canopy already
 // projects further than the balconies.
 if(h>19&&w>9&&l>10&&abs(x)>w*.5+13&&Math.floor(abs(z))%3===0){
  const side=x>0?-1:1;
  for(let level=8;level<min(h-2,29);level+=4.1){
   m.box(side*(a+.35),level,0,.80,.18,l*.68,0xa2a4a3);
   m.box(side*(a+.71),level+.57,0,.064,.99,l*.68,0x364654);
   m.box(side*(a+.71),level+1.1,0,.086,.07,l*.69,0xabaeb1);
  }
 }
 // Recessed ground floor with a wrapped canopy and facade ribs.
 if(h>10){
  m.box(0,4.54,0,w+1.6,.49,l+1.6,0x33374b);
  m.box(0,4.29,0,w+1.28,.076,l+1.28,0xffdaa2,6);
  for(let s of [-1,1]){
   for(let i=-2;i<=2;i++){
    let width=h>50?.24:.38;
    m.box(s*(a+.09),h*.5,b*i*.385,.44,h,width,0x525c70);
    m.box(a*i*.385,h*.5,s*(b+.09),width,h,.44,0x525c70);
   }
   if(h>28)m.box(s*a*.68,h*.57,-b-.43,.081,h*.82,.08,c[1]>.41?0x79cfea:0xffb373,6)
  }
 }
 let neon=[0xff855b,0x6dd4f9,0xff4754,0xeadaad][floor(rnd()*4)];
 if(h>48){
 let top=rnd()*h*.23;floorBlock(a*.78,b*.78,h,h+top);
 m.box(0,h+top,0,w*.79,.44,l*.79,neon,6);
 if(rnd()<.35){m.box(0,h+top+5,0,.39,10,.39,0x303340);m.box(0,h+top+10,0,.64,.65,.64,0xff3311,6)}
 }
 for(let sign of [-1,1]){
 m.box(sign*a,h*.5,-b,.62,h,.67,0x677180);
 if(rnd()>.5)m.box(sign*a,h*.57,-b-.4,.21,h*.83,.15,neon,6)
 }
 m.box(0,h,0,w+.43,.67,l+.43,0x282e42);
 if(rnd()<.67){
 let id=[0,2,3,6,7,10][floor(rnd()*6)];
 banner(m,0,min(h-3,20+rnd()*18),-b-.35,w*.87,4.4,id)
 }
}
function buildCity(){
 seed=724;
 const countChunks=Math.round(lengthM/48);
 for(let i=0;i<countChunks;i++)segment(i*lengthM/countChunks,(i+1)*lengthM/countChunks);
 for(let i=-4;i<=9;i++)for(let j=-7;j<=8;j++){
 let m=new Mesh(),has=false;
 for(let a=0;a<3;a++)for(let b=0;b<3;b++){
 let x=i*111+a*37+rnd()*6,z=j*111+b*37+rnd()*6;
 if(x>103&&x<565&&z>248&&z<465)continue;
 let d=Infinity;
 for(let k=0;k<N;k+=9){let p=points[k];d=min(d,(x-p[0])**2+(z-p[2])**2)}
 if(d<34*34||d>380*380||rnd()<.13)continue;
 let far=d>130**2,h=far?30+rnd()**2*190:21+rnd()**2*(d<65**2?57:125);
 if(z>76&&z<401&&x>0&&x<119)h=min(h,11+(z-70)*.123);
 if(z>205&&z<453&&x<0&&x>-80)h=min(h,43);
 tower(m,x,z,21+rnd()*11,20+rnd()*11,h,-9,far);has=true
 }
 if(has)blocks.push({p:[i*111+45,39,j*111+45],draw:m.bake()})
 }
 let m=new Mesh();
 m.box(300,-10,0,2100,1,2000,0x384654);
 m.box(340,-5,355,490,.3,220,0x446581,2);
 for(let s of [500,679]){
 m.at(road(s),rot(angle(s)));
 for(let a of [-1,1]){
 beam(m,[a*12,-1,0],[a*8,42,0],1.28,2,0xc2afb0);
 beam(m,[a*11.2,2,-1.03],[a*7.51,41,-1.03],.19,.17,0xff8642,6);
 let base=road(s),basis=rot(angle(s));m.at();
 for(let k=1;k<=6;k++)for(let sign of [-1,1]){
 let anchor=road(s+k*8.9*sign,a*11.65,.45);
 beam(m,add(base,trans(basis,[a*8.48,29+k*2,0])),anchor,.11,.11,0xb8b3b8)
 }
 m.at(base,basis)
 }
 m.box(0,35,0,16,1,1.8,0x8b8792)
 }
 for(let s of [210,870,1470,2010]){
 m.at(road(s),rot(angle(s)+.24));m.box(0,9,0,110,1.35,13,0x484b5d);
 for(let sign of [-1,1]){m.box(sign*15,3,0,2.5,12,10,0x626476);m.box(0,10,sign*6.35,110,1,.3,0x95939a);m.box(0,9.23,sign*6.55,110,.1,.1,0xff915b,6)}
 }
 for(let i=0;i<gates;i++){
 let s=i*gap;
 m.at(road(s),rot(angle(s)));
 for(let a of [-1,1]){m.box(a*10.4,3.6,0,.46,7.2,.6,0x252936);m.box(a*10.13,3.6,-.27,.12,6.2,.1,0xfd6925,6)}
 m.box(0,7.26,0,21.2,.52,.7,0x252735);
 banner(m,0,7.04,-.46,i?9:13,1.83,i?[1,3,2,0,7][i%5]:9);
 if(!i)for(let j=-20;j<20;j++)for(let k=0;k<2;k++)m.box(j*.5+.25,.023,k*.5,.5,.012,.5,(j+k)%2?0xffffff:0x191b26,13)
 }
 for(let s of [122,1245,1890]){
 m.at(road(s),rot(angle(s)));m.box(-10.6,4,0,.35,8,.46,0x363649);m.box(-5,8,0,11.6,.34,.44,0x41424d);banner(m,-4.8,7.23,-.41,9,2.2,1)
 }
 return m.bake()
}
let features;
function visible(p,r,far){
 let x=p[0]-eye[0],z=p[2]-eye[2],d=x*cam[6]+z*cam[8];
 return d>-r&&d<far+r&&abs(x*cam[0]+z*cam[2])<d/lens[0]+r*2.2
}
function drawTown(){
 if(!features){
  const saved=seed;
  try{features=buildCity()}finally{seed=saved}
 }

 for(let b of chunks)if(visible(b.p,33,perfManager.compact?175:296+cfg.quality*70)){b.draw();if(b.fine&&!perfManager.compact&&visible(b.p,34,80+cfg.quality*46))b.fine()}
 drawTrees();features();
 for(let b of blocks)if(visible(b.p,89,perfManager.compact?130:226+cfg.quality*99))b.draw();
}
