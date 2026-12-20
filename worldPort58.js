'use strict';
// World-tour ports, authored in the local 120 m tile frame. Dynamic world
// projection, lane width and culling remain the responsibility of highwayMesh63.
function portTruss58(m,a,b,w,tone){
 beam(m,a,b,w,w,tone);
}
function portStrip58(m,x0,x1,z0,z1,y,c,material=13){
 m.q([x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1],c,material,[0,z0/4,(x1-x0)/4,z1/4]);
}
function portQuay58(m,kind){
 const stone=kind===9?0x596571:0x6b6a6a,dock=kind===9?0x333f4a:0x596068;
 for(let z=0;z<120;z+=6){
  portStrip58(m,10.91,35.5,z,z+6,.04,dock);
  portStrip58(m,13.1,14.06,z,z+6,.053,kind===9?0xecb86e:0xbb9c65,6);
  portStrip58(m,34.8,35.48,z,z+6,.08,0xc5aa70,6);
  m.q([35.52,.06,z],[35.52,.06,z+6],[35.52,-3.95,z+6],[35.52,-3.95,z],stone);
  if(z%12===0){
   m.box(34.98,.31,z+.6,.40,.55,.59,0x454044);
   m.box(35.77,-.42,z+3.1,.48,.72,1.63,0x24293a)
  }
 }
}
function portCrane58(m,x,z,color,scale=1,container=false){
 const p=(u,v,w)=>[x+u*scale,v*scale,z+w*scale],beam1=(a,b,w,c=color)=>portTruss58(m,p(...a),p(...b),w*scale,c);
 // Four visibly separate legs, diagonal braces and trussed booms on rail tracks.
 for(const d of [-1,1]){
  beam1([-3.9,.22,d*4.4],[-1.72,17.8,d*3.65],.64);
  beam1([4.1,.22,d*4.4],[2.18,17.8,d*3.65],.64);
  beam1([-3.9,1.3,d*4.41],[2.18,16.95,d*3.65],.27);
  beam1([-1.72,17.8,d*3.65],[2.18,17.8,d*3.65],.50);
  beam1([1.97,17.37,d*3.10],[4.1,17.37,d*4.4],.38);
  const a=p(-3.9,.43,d*4.41),b=p(4.1,.43,d*4.41);
  m.box(...a,1.31*scale,.67*scale,.89*scale,0x44454b);
  m.box(...b,1.31*scale,.67*scale,.89*scale,0x44454b)
 }
 beam1([-6.3,18.36,0],[25.2,18.36,0],.72);
 beam1([-6.3,20.58,0],[25.2,20.58,0],.46);
 for(let q=-6;q<24;q+=5){
  beam1([q,18.47,0],[q+3.9,20.5,0],.24);
  beam1([q+4,20.47,0],[q+4,18.47,0],.17)
 }
 const box=p(-4.37,18.11,-1.11),hook=p(18.8,18.75,0);
 m.box(...box,3.74*scale,2.81*scale,2.4*scale,0x414e59);
 m.box(...hook,1.43*scale,.51*scale,1.64*scale,0x343744);
 if(container){
  beam1([18.8,18.75,0],[18.8,5.52,0],.072,0x4b4644);
  m.box(...p(18.8,5.07,0),2.43*scale,1.68*scale,5.8*scale,0x3d8790)
 }
 m.box(...p(23.8,20.53,0),.26*scale,.31*scale,.42*scale,0xff9a64,6)
}
function portStacks58(m,x,z,n,colors){
 for(let i=0;i<n;i++){
  const zz=z+i*10,xx=x+(i%3===1?2.52:0),c=colors[i%colors.length];
  m.box(xx,1.22,zz,2.5,2.43,9.66,c);
  if(i%3!==2)m.box(xx,3.66,zz,2.48,2.43,9.64,colors[(i+2)%colors.length]);
  if(i%4===1)m.box(xx-2.5,1.22,zz,2.47,2.43,9.65,colors[(i+3)%colors.length]);
  // Header bars on the ends read as large container doors, not tiny dots.
  for(const y of [2.22,3.09])if(y<2.3||i%3!==2)
   m.q([xx-1.17,y,zz-4.85],[xx+1.17,y,zz-4.85],[xx+1.17,y+.16,zz-4.85],[xx-1.17,y+.16,zz-4.85],0xc9cbc0);
 }
}
function portVessel58(m,x,z,sy,c,kind){
 const ferry=kind===9,W=ferry?5.92:9.52,L=ferry?26:55;
 // Displacement hull sides and the flare at the bow; flat water is supplied by terrain.
 const section=[[-W*.42,-L*.5],[-W*.59,-L*.33],[-W*.59,L*.18],[-W*.40,L*.38],[0,L*.5],[W*.40,L*.38],[W*.59,L*.18],[W*.59,-L*.33],[W*.42,-L*.5]];
 function p(i,h,scale=1){let q=section[i%section.length];return [x+q[0]*scale,sy+h,z+q[1]*scale]}
 for(let i=0;i<section.length;i++){
  m.q(p(i,-1.9,.78),p(i+1,-1.9,.78),p(i+1,0),p(i,0),0x7b473d);
  m.q(p(i,0),p(i+1,0),p(i+1,1.51),p(i,1.51),c);
  m.q(p(i,1.51),p(i+1,1.51),p(0,1.51),p(0,1.51),0x5b5e5e)
 }
 const cabin=ferry?13.4:9.8,cabZ=z+(ferry?-.4:-16);
 m.box(x,sy+3.13,cabZ,W*.85,3.05,cabin,0xf1e5cf);
 m.box(x,sy+4.86,cabZ,W*.89,.39,cabin+.32,ferry?0x42796e:0xd5decf);
 for(const d of [-1,1]){
  const X=x+d*W*.432;
  m.q([X,sy+2.56,cabZ-cabin*.45],[X,sy+2.56,cabZ+cabin*.45],[X,sy+3.75,cabZ+cabin*.45],[X,sy+3.75,cabZ-cabin*.45],ferry?0x809d99:0x595d64,4,[0,0,.36,.18])
 }
 m.box(x,sy+6.34,cabZ-1.7,.91,2.91,1.03,ferry?0xe9c786:0xdee1d7);
 m.box(x,sy+7.48,cabZ-1.7,1.03,.24,1.13,0xaf6554);
 if(!ferry){
  const ca=[0x447e96,0x955c43,0xb9a676,0x497371,0x9c6050];
  for(let j=0;j<5;j++)for(const side of [-1,1])m.box(x+side*2.09,sy+2.53+(j%2)*.36,z-5+j*5.6,3.65,1.93+(.7*(j%2)),5.50,ca[j])
 }
}
function hkTower58(m,x,z,w,h,c,feature){
 const ice=0xb0d5dc,dark=0x294757;
 function ring(i,y,a){return [x+cos(i*TAU/6)*w*a,y,z+sin(i*TAU/6)*w*a*.84]}
 if(feature===1){
  // Distinct diagonal bank-tower silhouette with staggered glass sectors.
  for(let i=0;i<3;i++){
   const xx=x+(i-.62)*w*.44,hi=h*(1-.21*i);
   m.box(xx,hi*.50,z-4.5*i,w*(1.48-.21*i),hi,w*.96,c,4);
   for(let q=0;q<2;q++)portTruss58(m,[xx-w*(.75-.11*i),hi*(.22+.34*q),z-4.5*i-w*.50],[xx+w*(.69-.1*i),hi*(.56+.34*q),z-4.5*i-w*.49],.20,ice);
  }
  m.box(x+w*.67,h+4.8,z-2.75,.24,12,.24,ice);
  return
 }
 for(let i=0;i<6;i++){
  m.q(ring(i,-2,1),ring(i+1,-2,1),ring(i+1,h-1.5,.82),ring(i,h-1.5,.82),c,4,[0,0,.42,h/52]);
  m.q(ring(i,h-1.5,.82),ring(i+1,h-1.5,.82),ring(i+1,h+2,.61),ring(i,h+2,.61),ice);
  m.q(ring(i,h+2,.61),ring(i+1,h+2,.61),[x,h+2,z],[x,h+2,z],dark)
 }
 m.box(x,h+2.9,z,w*.58,2,w*.76,ice);
}
function portWord58(m,x,y,z,word,scale,color){
 const letters={
  H:['101','101','111','101','101'],K:['101','110','100','110','101'],P:['110','101','110','100','100'],
  O:['111','101','101','101','111'],R:['110','101','110','101','101'],T:['111','010','010','010','010'],
  1:['010','110','010','010','111'],2:['110','001','010','100','111']
 };
 for(let i=0;i<word.length;i++)for(let j=0;j<5;j++)for(const [n,v] of [...(letters[word[i]]?.[j]??'000')].entries()){
  if(v!=='1')continue;
  const X=x+(i*4+n-word.length*2)*scale,Y=y+(4-j)*scale;
  m.q([X,Y,z],[X+scale*.83,Y,z],[X+scale*.83,Y+scale*.83,z],[X,Y+scale*.83,z],color,6)
 }
}
function hkCauseway58(m,z){
 // Elevated port rail, not driveable geometry: piers sit on the verge / quay,
 // the underside and suspended details never enter the driving envelope.
 const tone=0x65757b;
 m.box(4.4,8.28,z,102.3,1.16,6.8,tone);
 for(const d of [-1,1]){
  m.box(4.4,9.04,z+d*3.13,102.4,.39,.14,0x6d999b);
  m.q([-46.84,7.835,z+d*3.22],[55.64,7.835,z+d*3.22],[55.64,7.906,z+d*3.22],[-46.84,7.906,z+d*3.22],0xffbc88,6)
 }
 for(const x of [-34,-15.78,15.78,34,51.6])m.box(x,3.90,z,1.37,7.91,2.50,0x626b6d);
 // Two rolling-stock silhouettes stand on the elevated span; color windows
 // are a single continuous strip instead of individually modelled detail.
 for(let i=0;i<3;i++){
  const x=-5+8.9*i;
  m.box(x,10.32,z,8.7,2.3,2.53,0xd8e5dc);
  m.box(x,10.65,z-1.28,8.28,1.01,.06,0x4b7590,4);
  m.box(x,9.71,z-1.31,8.4,.102,.053,0xbe6d7b,6)
 }
}
function scenePort58(m,k,id,s,strength=1){
 if(id!==9&&id!==13||strength<.36)return;
 const phase=wrap(floor((s+12)/120),8),full=strength>=.58;
 portQuay58(m,id);
 if(id===9){
  // Hong Kong: high, close and asymmetric; the city climbs in tiers behind
  // a tight foreground row, with half of the view kept open toward the harbour.
  const glass=[0x527c86,0x36657d,0x557893,0x537683],walls=[0x58797c,0x817c72,0x3b5168,0x71616b];
  for(let i=0;i<4;i++){
   const z=15+i*30,f=wrap(i+phase,4),x=21+(f%2)*1.6,h=8.2+f*3.2;
   m.box(-x,h*.5,z,13.9,h,26.2,walls[f],4);
   m.box(-x+6.78,2.41,z,.21,.12,26.2,f%2?0xd2a279:0x6bbabd,27);
   m.box(-x-2.5,h+.47,z,8.9,.8,14,0x4e6874);
   m.box(-x+5.32,3.12,z-12.97,2.87,3.02,.23,0x263c4b);
   portWord58(m,-x+5.42,2.0,z-13.11,f%2?'HK':'PORT',.48,0xffd8b0);
   if(full){
    const hi=(f+1)*12+18+6*cos(phase*.8+i);
    hkTower58(m,-47-8*sin(i+phase),z+4,6.1+(f%2)*2.1,hi,glass[f],phase%3===1&&i===1?1:0)
   }
  }
  if(full){
   if(phase===2||phase===6)hkCauseway58(m,63);
   if(phase%4===0||phase%4===2)portCrane58(m,22.6,49,0x57a499,.86);
   if(phase%4===1||phase%4===3)portVessel58(m,43.5+phase*.68,58,-2.11,0x497a6c,9);
  }
  return
 }
 // Rotterdam: low, broad industrial blocks, repetitive container rhythm,
 // large rust-orange crane silhouettes and a working channel on the right.
 const cool=[0x487c86,0xb78651,0x726f76,0x9b5349,0x4f626d,0x8da493];
 for(let i=0;i<3;i++){
  const z=20+i*39,x=-27-(phase%2)*3.5, trim=i%2?0xda9b6d:0xac6651,h=7.5+i%2*2.4;
  m.box(x,h*.48,z,26.2,h,36.3,0x657075);
  m.box(x,h+.20,z,26.8,.42,36.92,0xc88d71);
  m.box(x+13.24,5.18,z,.23,.23,35.7,trim);
  for(const n of [-10,0,10])m.box(x+13.13,1.79,z+n,.14,3.43,6.87,i%2?0x465366:0x525053);
  if(i===1||phase%3===0){
   m.box(x+8.8,5.31,z-18.2,8.25,2.72,.31,0x394c60);
   portWord58(m,x+8.85,4.21,z-18.37,'PORT',.41,0xffc88d)
  }
 }
 portStacks58(m,21.23,12,10,cool);
 if(full){
  if(phase%4===0||phase%4===2)portCrane58(m,21.65,phase%4===0?40:72,0xd07a50,1.13,true);
  if(phase%4!==2)portVessel58(m,51.4,61,-2.25,0x62696c,13);
  if(phase%4===1||phase%4===3){
   for(let j=0;j<3;j++){
    const x=-48-j*9.5,z=32+j*11;
    frustum56(m,x,-.5,z,5.1,5.1,8.9,0xc1b4a0,8);
    frustum56(m,x,8.37,z,5.16,2.8,.84,0xddcbbb,8);
    m.box(x,11.88,z,.38,5.6,.35,0x776f68)
   }
   const x=-53,z=79;
   frustum56(m,x,0,z,1.24,.76,27,0x646468,8);
   frustum56(m,x,25,z,.82,.82,2.6,0xca765f,8)
  }
 }
}
