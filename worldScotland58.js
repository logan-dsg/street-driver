'use strict';

// A stylised Highland route, not a reproduction of a particular place.
// All decorations join the already-batched tile; their anchors stay in
// tile-local road coordinates until the common highway warp is applied.
function sceneScotland58(m,k,id,s,strength){
 if(id!==8||!(strength>.025))return;
 const absolute=k*120;
 const h58=(a,b=0)=>{
  let n=Math.imul((a|0)^0x9e3779b9,1597334677)^Math.imul((b|0)^0x85ebca6b,2246822519);
  n=Math.imul(n^(n>>>15),3266489917);
  return ((n^(n>>>13))>>>0)/4294967296;
 };
 const ground=(x,z)=>{
  if(typeof terrainVergeHeight56!=='function'||typeof visualWeights31!=='function')return -.31;
  const t=absolute+z;
  return terrainVergeHeight56(Math.abs(x),x<0?-1:1,t,visualWeights31(t),
       typeof riverBanks82==='function'?riverBanks82(t):null);
 };
 const stone=[0x66695f,0x757467,0x7b786b,0x616860,0x888272];
 const grass=[0x86866a,0x8c7963,0x716d52,0x7f845c,0x9e8462];
 const stoneAt=(n,j)=>stone[Math.floor(h58(n,j)*stone.length)];
 const triangle=(a,b,c,col)=>m.q(a,b,c,c,col);
 const rock=(x,y,z,w,l,h,index)=>{
  const col=stoneAt(k,index),offset=h58(k+12,index)*.45-.2;
  const a=[x-w,y,z-l],b=[x+w,y,z-l],c=[x+w,y,z+l],d=[x-w,y,z+l];
  const e=[x-w*.56+offset,y+h,z-l*.54],f=[x+w*.50,y+h*.84,z-l*.52];
  const g=[x+w*.51,y+h*.86,z+l*.44],t=[x-w*.51,y+h*.96,z+l*.68];
  m.q(a,b,f,e,col);m.q(b,c,g,f,stoneAt(k+1,index));m.q(c,d,t,g,col);
  m.q(d,a,e,t,stoneAt(k+2,index));m.q(e,f,g,t,stoneAt(k+10,index))
 };
 const wall=(side,from,to,x)=>{
  let top=z=>.65+.2*h58(Math.round(absolute+z),side), base=z=>ground(side*x,z);
  for(let z=from;z<to;z+=5){
   const end=Math.min(z+5,to),y=base(z),v=base(end),c=stoneAt(k,z+side*5);
   const low=side*(x-.36),high=side*(x+.37),a=side*(x-.21),b=side*(x+.18);
   m.q([low,y-.2,z],[low,v-.2,end],[a,v+top(end),end],[a,y+top(z),z],c);
   m.q([high,v-.2,end],[high,y-.2,z],[b,y+top(z),z],[b,v+top(end),end],stoneAt(k+9,z));
   m.q([a,y+top(z),z],[a,v+top(end),end],[b,v+top(end),end],[b,y+top(z),z],stoneAt(k+3,z));
   if(z%2===0)rock(side*(x-.03),y+top(z)-.06,z+.8,.31,.44,.17+.13*h58(k,z),z)
  }
 };
 const nearWall=strength>.15&&h58(k,34)<.47+.46*strength;
 if(nearWall)wall(-1,0,s>=540&&s<=780?38:120,12.02);
 if(strength>.51&&(k%5===1||k%5===4))wall(1,22,96,14.4);

 // Small, asymmetric foreground shapes leave the open moor visible.
 for(let i=0;i<11;i++){
  if(h58(k+4,i)>strength)continue;
  const sign=i%3===1?-1:1,z=5+i*10.1,x=sign*(14.1+h58(k,i+17)*16.8);
  const y=ground(x,z),sw=.64+.8*h58(k-11,i);
  if(i%4===0){
   rock(x,y-.17,z,sw,.87*sw,.49+.58*h58(k+47,i),i);continue
  }
  const c=grass[Math.floor(h58(k-12,i)*grass.length)];
  for(let j=-1;j<=1;j++){
   const dx=.33*j,dz=j*.27,t=.48+.42*h58(k+i,j);
   m.q([x+dx-sw*.46,y-.01,z+dz-.13],[x+dx+sw*.54,y-.01,z+dz+.12],
    [x+dx+sw*.37,y+t,z+dz+.14],[x+dx-sw*.24,y+t*.63,z+dz-.10],c);
  }
 }

 // Open silhouettes over different depths, not walls of trees. Each includes
 // a buried base, so it blends into the longitudinal ground profile.
 if(strength>.16)for(let i=0;i<3;i++){
  const side=i===1?-1:1,x=side*(68+i*32+h58(k+25,i)*18),z=20+i*32;
  const foot=ground(x,z)-2.6, rx=23+8*h58(k,i+6),rz=23+11*h58(k+13,i),h=7.2+i*2.9;
  const cols=[0x697c62,0x707c6c,0x687482],col=cols[i];
  const ridge=[[x-rx,foot,z],[x-rx*.46,foot+h*.45,z-2],[x+rx*.10,foot+h,z+2],[x+rx*.62,foot+h*.57,z-3],[x+rx,foot,z]];
  for(let j=0;j<ridge.length-1;j++){
   triangle(ridge[j],ridge[j+1],[x+(j-.85)*rx*.34,foot-.7,z-rz],col);
   triangle(ridge[j+1],ridge[j],[x+(j-1.5)*rx*.45,foot-.76,z+rz],i===2?0x606c78:0x637663)
  }
 }

 // An authored pine corridor between the exposed moor and castle.
 // Actual trunk and alpha-tested crown geometry uses the terrain height at
 // each station. The original open Highlands remain on either side.
 if(s>=120&&s<480&&strength>.55){
  for(const side of [-1,1])for(let j=0;j<11;j++){
   const z=5+j*10.4+2.2*h58(k,j+110),x=side*(15.4+6.6*h58(k+side,j+208));
   const y=worldGround58(absolute+z,Math.abs(x),side)-.08;
   greenPine67(m,x,z,7.4+7.2*h58(k+16,j+3),y);
   if(j%2===0){
    const off=side*(24+12*h58(k+34,j)),zz=Math.min(116,z+3.8);
    greenPine67(m,off,zz,10.8+6.2*h58(k+21,j),worldGround58(absolute+zz,Math.abs(off),side)-.08)
   }
  }
 }
 // Roofless keep and curtain wall. One large landmark in the sequence
 // per pass; its silhouette starts reading far ahead of the approach.
 if(s>=480&&s<600&&strength>.30){
  const x=-54,z=76,foundation=ground(x,z)-5.4,base=foundation+7.3;
  const castleStone=0x76746b,face=0x918477,dark=0x3d4441;
  rock(x,foundation-2.5,z,22,21,11.3,40);
  m.box(x,base-1.45,z,32.4,3.8,20.6,0x67695d);
  const tower=(ox,oz,w,h,n)=>{
   const X=x+ox,Z=z+oz,y=base+h,front=Z-w*.51;
   m.box(X,base+h*.5-.5,Z,w,h+1.14,w,castleStone);
   m.box(X,y-.17,Z,w+.5,.36,w+.44,0x827d70);
   m.box(X,base+.31,Z,w+.78,1.62,w+.72,0x6a6c61);
   const j=Math.round(w/1.8);
   for(let i=0;i<j;i++){
    const u=(i-(j-1)*.5)*1.58,H=.41+.52*h58(n,i);
    m.box(X+u,y+H*.42,front-.03,1.09,H,.59,stoneAt(k+n,i));
    if((i+n)%3!==1)m.box(X+u,y+.44,Z+w*.51,1.12,.88,.58,face)
   }
   for(let i=-1;i<=1;i++){
    m.box(X+w*.53,y+.45,Z+i*1.65,.58,.89,1.12,stoneAt(k+n,i+9));
    if((i+n)%2===0)m.box(X-w*.53,y+.35,Z+i*1.72,.61,.7,1.09,castleStone)
   }
   for(let i=0;i<4;i++){
    const u=base+2.7+2.12*i;
    if(u>y-.5)break;
    m.box(X+w*.502,u,Z-.58,.11,1.16,.26,dark);
    m.box(X-.74,u,front-.016,.29,1.14,.12,dark)
   }
  };
  tower(-9.7,-4,6.7,11.3,1);tower(8.4,3.1,8.05,14.2,3);
  for(let i=0;i<5;i++){
   const H=3.35+1.67*h58(k,171+i)+(.37*Math.abs(i-2)),Z=z-6.8-.26*i;
   m.box(x-5.6+i*2.69,base+H*.47,Z,2.7,H+.3,1.33,stoneAt(k-8,i));
   if(i%2===0)m.box(x-5.6+i*2.69,base+H+.13,Z,1.8,.36,1.47,face)
  }
  m.box(x-1.8,base+2.7,z+6.8,17.3,5.89,1.9,castleStone);
  m.box(x-5.2,base+1.35,z-8.03,2.6,2.44,.18,dark);
  triangle([x-6.5,base+2.56,z-8.03],[x-3.9,base+2.56,z-8.03],[x-5.2,base+3.62,z-8.06],dark);
  for(let i=0;i<3;i++)rock(x+18+i*2.9,base-2.51,z-2.2+i*4,1.5+i*.18,2.8,1.52-i*.31,50+i)
 }

 // A few whitewashed croft houses and a collapsed stone animal pen seen
 // across the valley; little pockets of warmth rather than a repeated town.
 if(s>=1050&&s<1280&&strength>.32){
  for(let j=0;j<3;j++){
   const x=26+9.9*j,z=25+j*21,base=ground(x,z),a=base+2.7;
   m.box(x,base+.95,z,6.5,3.35,8.7,j%2?0xdbcfb4:0xd7d2bf);
   m.q([x-3.42,a,z-4.57],[x,a+1.85,z-4.57],[x,a+1.85,z+4.57],[x-3.42,a,z+4.57],0x505956);
   m.q([x,a+1.85,z-4.57],[x+3.42,a,z-4.57],[x+3.42,a,z+4.57],[x,a+1.85,z+4.57],0x444b49);
   triangle([x-3.27,a-.22,z-4.41],[x+3.27,a-.22,z-4.41],[x,a+1.74,z-4.41],0xd8cdb6);
   m.box(x+.45,a+1.42,z-2.31,.8,2.43,.74,0x706b63);
   m.box(x-3.28,base+.68,z+.92,.12,1.53,1.0,0x4e6559);
   m.box(x-3.28,base+1.39,z-1.51,.14,.61,.82,0x5d674e,6)
  }
 }
}
