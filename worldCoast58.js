'use strict';
// Tile-local props. The road and continuous shoreline are emitted separately;
// these sampling functions let their geometry and the HUD use the same edge.
function coastEdge58(id,s){
 return id===11?42+7.2*sin(s*.012)+3.7*cos(s*.035):
        id===12?34+5.1*sin(s*.009+1.3)+2.3*sin(s*.037):0;
}
function coastSea58(id){return id===11?-6.7:id===12?-11.5:0}
function coastRandom58(k,salt){
 let x=Math.imul(k^salt,0x21f0aaad);
 x=Math.imul(x^(x>>>15),0x735a2d97);
 return ((x^(x>>>15))>>>0)/4294967296
}
const coastStone58=[0x202630,0x323b44,0x434a4e,0x272f39,0x3a454d];
const coastLime58=[0x86766b,0xada08e,0xc5ae96,0x77655b,0xb5a38c];
const coastHousePaint58=[0xe6a56d,0xe8d3a5,0xdf8c80,0xf0cb76,0x83aeb0,0xd99d75,0xe8e0c2];
function coastPrism58(m,x,y,z,rx,rz,h,rock,phase,lean=0){
 // Faceted, layered profile without per-face objects or extra render draws.
 const rings=[0,.38,.82,1].map((u,j)=>{
  const taper=[1,1.08,.91,.71][j];
  return Array.from({length:6},(_,i)=>{
   const a=phase+i*TAU/6,w=1+.12*sin(i*2.7+phase);
   return [x+lean*u+cos(a)*rx*w*taper,y+h*u*(1+.07*cos(i+phase)),z+sin(a)*rz*w*taper]
  })
 });
 for(let j=0;j<3;j++)for(let i=0;i<6;i++){
  const next=(i+1)%6;
  m.q(rings[j][i],rings[j+1][i],rings[j+1][next],rings[j][next],rock[(i+j*2)%rock.length],20)
 }
 const cap=rings[3],center=[x+lean,y+h*.99,z];
 for(let i=0;i<6;i++)m.q(cap[i],center,cap[(i+1)%6],cap[(i+1)%6],rock[2],20);
}
function coastFoam58(m,x,y,z,w,l,shadow=false){
 m.q([x-w*.24,y,z-l*.52],[x-w*.45,y+.009,z+l*.51],[x+w*.50,y,z+l*.47],[x+w*.28,y+.006,z-l*.25],shadow?0x628e99:0xb6ced0);
}
function coastWaterfall58(m,z){
 // On the landward wall; white central stream, off-axis rivulets and mist.
 const rock=coastStone58;
 coastPrism58(m,-35.8,-.5,z,16.7,13.3,16,rock,.4,-1.4);
 coastPrism58(m,-32.4,.3,z+11,10,9,12.8,rock,.74,-1.7);
 coastPrism58(m,-39,2,z-13,13.3,9.6,20.4,rock,.2,.8);
 // Broad slab behind the sheet stops it from reading as a freestanding decal.
 m.q([-22.6,.15,z-7],[-25.4,13.6,z-7],[-26.4,14.45,z+6],[-22.5,.15,z+8],0x3d4a51,20);
 m.q([-22.4,13.7,z-4.45],[-22.3,13.7,z+3.9],[-17.98,.66,z+5.42],[-18.26,.83,z-5.17],0xd4eff0);
 m.q([-22.24,13.78,z-2.5],[-22.28,13.78,z-.48],[-17.78,.63,z+.17],[-17.9,.74,z-3.1],0xf6fcf5);
 m.q([-22.27,13.7,z+2.68],[-22.32,13.7,z+3.61],[-17.96,.71,z+5.4],[-17.8,.66,z+4.49],0x9ec9ce);
 m.q([-23.1,12.6,z-6.33],[-22.9,12.59,z-5.54],[-18.02,.47,z-6.58],[-17.84,.51,z-7.76],0xd6e9e4);
 m.q([-22.2,13.81,z-4.6],[-26.8,14.42,z-4.4],[-26.7,14.48,z+4.55],[-22.2,13.8,z+3.75],0xb9dae2);
 const poolY=.43;
 m.q([-23,poolY,z-8],[-22,poolY,z+8],[-14.8,poolY,z+6],[-15.5,poolY,z-6],0x537c83);
 for(let i=0;i<7;i++){
  const f=coastRandom58(i,514);
  coastFoam58(m,-22.6+5.3*f,poolY+.02+(i%2)*.015,z+(i-3)*1.57,2.6-(i%3)*.35,2.7,true);
  if(i%2===0)coastFoam58(m,-20.4+2*f,poolY+.11,z+(i-3)*1.1,2.3,3.2);
 }
}
function sceneIceland58(m,k,s,strength){
 const sea=coastSea58(11),rand=i=>coastRandom58(k,i);
 for(let j=0;j<18;j++){
  const z=(j+.42)*6.6,x=coastEdge58(11,s+z),phase=rand(j+18);
  const lane=(j%3)*2.9+.3;
  coastFoam58(m,x+lane+2.4*phase,sea+.105+(j%3)*.013,z,1.48+phase*2.5,4.5+7.2*rand(j+101),j%3===2);
  if(j%2===0)coastFoam58(m,x+13.5+17*phase,sea+.105,z,.8+2.3*phase,7.6+10*rand(j+400),true)
 }
 // Offshore stacks announced by the first bend, with alternating gaps and headlands.
 for(const [at,dx,h,w] of [[115,16,8,3.3],[171,28,13,4],[214,18,7.5,3],[392,24,17,4.8],[456,21,6,3.3],[830,19,12,5],[888,37,17,4],[1050,12,8,5],[1240,20,15,4.5],[1520,19,7,4.7],[1830,26,12,3.8],[2230,24,16,4.2]]){
  if(at<s||at>=s+120)continue;
  const z=at-s,x=coastEdge58(11,at)+dx;
  coastPrism58(m,x,sea-.65,z,w,w*.86,h,coastStone58,.64+rand(215),.71);
  coastPrism58(m,x-w-1.7,sea-.5,z+3.8,w*.51,w*.63,h*.61,coastStone58,1.17,-.22);
  for(let i=0;i<3;i++)coastFoam58(m,x+(i-1)*w*1.02,sea+.15,z-4.1,w*.82,3.1);
 }
 if(strength>.30){
  const waterfall=665-s;
  if(waterfall>=0&&waterfall<120)coastWaterfall58(m,waterfall);
  // Stone ribs off the inside shoulder, separated by exposed black flats.
  for(let i=0;i<5;i++){
   const z=10+i*22+rand(i+270)*4,x=-19.2-10.4*rand(i+314);
   if(abs(z-waterfall)<20)continue;
   const prominence=.6+rand(i+486);
   const r=1.4+2.9*rand(i+721),h=2.1+4.9*prominence;
   coastPrism58(m,x,-.42,z,r,r*.85,h,coastStone58,rand(i+711)*PI,.5*prominence);
   if(i%2===0)coastPrism58(m,x+4,-.34,z+3,r*.52,r*.46,h*.48,coastStone58,rand(i+877)*PI,.12);
  }
  for(let i=0;i<8;i++){
   const z=4+i*14.7,x=-12.7-rand(i+11)*2.4, h=.3+.47*rand(i+59);
   m.q([x-.87,.06,z-.65],[x+.66,.078,z-.43],[x+.67,h*.88,z+.15],[x-.95,h,z+.52],i%3?0x464d37:0x69704e,20)
  }
 }
}
function coastFront58(m,x,y,z,w,h,c,zFace=false){
 if(zFace)m.q([x-w*.5,y,z],[x+w*.5,y,z],[x+w*.5,y+h,z],[x-w*.5,y+h,z],c);
 else m.q([x,y,z+w*.5],[x,y,z-w*.5],[x,y+h,z-w*.5],[x,y+h,z+w*.5],c)
}
function coastHouse58(m,x,y,z,w,d,h,paint,kind=0){
 const roof=kind===0?0x994b37:kind===1?0x854936:0xb26245;
 const f=z-d*.5,b=z+d*.5, l=x-w*.51,r=x+w*.51,top=y+h;
 m.box(x,y+h*.5,z,w,h,d,paint);
 m.box(x,top+.022,z,w+.12,.104,d+.14,0xe9cfaa);
 // Roof ridge runs across the short street-facing frontage.
 const crown=top+.7+w*.103;
 m.q([l,top,f-.23],[l,crown,z],[r,crown,z],[r,top,f-.23],roof);
 m.q([r,top,b+.23],[r,crown,z],[l,crown,z],[l,top,b+.23],kind===2?0xb76855:0xa05743);
 m.q([r,top,f-.23],[r,crown,z],[r,top,b+.23],[r,top,b+.23],paint);
 m.q([l,top,b+.23],[l,crown,z],[l,top,f-.23],[l,top,f-.23],paint);
 const storeys=h>4.4?2:1;
 for(let i=0;i<storeys;i++){
  const yy=y+h*.26+i*h*.37;
  const panel=i===1&&kind===2?0x8b724e:0x345b54,glass=0x283b48;
  for(const sz of [-1,1]){
   const p=z+sz*d*.25;
   coastFront58(m,x+w*.5+.018,yy,p,.90,1.18,panel);
   coastFront58(m,x+w*.5+.023,yy+.14,p,.47,.83,glass);
   if(i===1&&kind===1)m.box(x+w*.5+.21,yy-.03,p,.48,.138,1.17,0x9f795d);
  }
  coastFront58(m,x,yy,f-.021,.84,1.17,panel,true);
  coastFront58(m,x,yy+.13,f-.026,.48,.86,glass,true);
 }
 coastFront58(m,x+w*.5+.018,y+.02,z,.92,1.44,0x534e40);
}
function coastCypress58(m,x,y,z,h){
 m.box(x,y+.39,z,.17,.8,.18,0x655546);
 frustum56(m,x,y+.38,z,h*.158,h*.125,h*.44,0x405544,6,0);
 frustum56(m,x,y+.36+h*.42,z,h*.125,.035,h*.54,0x334838,6,0,.12);
}
function coastQuay58(m,s,z){
 const sea=coastSea58(12),x=coastEdge58(12,s+z)+1.3;
 // Switchback stair descending the cliff into a stone fishing landing.
 let steps=12;
 for(let i=0;i<steps;i++){
  let u=i/(steps-1),xx=mix(24.1,x,u),y=mix(-3.05,sea+.73,u);
  m.box(xx,y-.26,z-4.9+u*7.2,1.55,.68,1.95,0xb5a38d)
 }
 m.box(x+6.2,sea+.27,z,13.5,1.02,9,0xa89a85);
 m.box(x+12.35,sea+.66,z+7.9,1.6,1.73,12.9,0x9f8f80);
 m.box(x+12.3,sea+1.57,z+7.4,1.85,.19,13.5,0xd0bca2);
 for(let i=0;i<3;i++){
  const xx=x+6+3.9*i,zz=z-7-i*.56,side=.78;
  m.q([xx-side,sea+.25,zz-1.83],[xx+side,sea+.25,zz-1.8],[xx+side*.84,sea+.27,zz+1.52],[xx,sea+.44,zz+2.45],i%2?0x355b69:0xb47e47);
  m.q([xx-side,sea+.25,zz-1.83],[xx,sea+.44,zz+2.45],[xx-side*.83,sea+.26,zz+1.52],[xx-side*.83,sea+.26,zz+1.52],0xcaaf7c);
  m.box(xx,sea+.42,zz,.59,.22,2.65,0xebd7b4);
 }
}
function sceneAmalfi58(m,k,s,strength){
 const sea=coastSea58(12),rand=i=>coastRandom58(k+617,i);
 for(let j=0;j<11;j++){
  const z=5+j*10.7,x=coastEdge58(12,s+z),q=rand(j+921);
  coastFoam58(m,x+2.4+6.8*q,sea+.105+(j%2)*.011,z,1.22+q*1.3,5.8+q*9.5,j%3===1);
  if(j%4===0)coastFoam58(m,x+18+8*q,sea+.102,z,1.14,9.7,true);
 }
 if(strength<.28)return;
 const center=s+60, village=
   (center>30&&center<650)||(center>956&&center<1530)||(center>1740&&center<2180);
 const chapel=282-s;
 if(village){
  for(let row=0;row<3;row++){
   const x=-17.7-row*9.5, y=.48+row*3.5;
   const terrace=3.0+row*.55;
   for(let z=0;z<120;z+=20){
    const rz=z+10;
    m.box(x-1,y-.79,rz,7.2+row,1.65,20,coastLime58[(row+z/20)%coastLime58.length]);
    if(row!==0)m.box(x+2.55,y+.034,rz,.34,.41,20,0xb7a597);
    if((row+z/20+Math.floor(center/120))%3===0)coastCypress58(m,x+1.44,y,rz-2.6,2.6+2.1*rand(z+row+25))
   }
   const n=row===0?5:row===1?4:3;
   for(let i=0;i<n;i++){
    const step=120/n,r=rand(110*i+row+23),z=step*(i+.52)+5*(r-.5),w=4.25+2.14*r,d=4.7+3.49*rand(8*i+row+377);
    if(abs(z-chapel)<13&&row<=1)continue;
    const h=2.75+3.2*rand(i*11+row+229),paint=coastHousePaint58[(i+row*2+Math.floor(center/120))%coastHousePaint58.length];
    coastHouse58(m,x-terrace*.23,y-.07,z,w,d,h,paint,(i+row)%3)
   }
  }
  if(chapel>=0&&chapel<120){
   coastHouse58(m,-22.8,2.1,chapel,9.3,9.9,6.3,0xeacf9d,1);
   m.box(-18.4,7.7,chapel+3.4,2.7,11.5,2.7,0xe6d5b2);
   for(let dir of [-1,1]){
    coastFront58(m,-17.03,10.73,chapel+3.4+dir*.5,.55,1.3,0x6f654f);
    coastFront58(m,-18.4+dir*.5,10.73,chapel+2.045,.55,1.3,0x6f654f,true)
   }
   m.box(-18.4,13.58,chapel+3.4,2.96,.34,2.93,0x8e4935);
   frustum56(m,-18.4,13.73,chapel+3.4,2.02,.10,2.02,0x4e8075,4);
   m.box(-18.4,16.07,chapel+3.4,.085,.88,.09,0x7b785c);
   m.box(-18.4,16.31,chapel+3.4,.49,.076,.081,0x7b785c)
  }
 }else{
  for(let i=0;i<8;i++){
   const x=-13.8-10.6*rand(i+14),z=4+i*14.7;
   const h=2.8+2.9*rand(i+377);
   coastCypress58(m,x,.1,z,h);
   if(i%3===0){
    coastPrism58(m,x-9,-.45,z+3.3,5.7,4.1,6.4,coastLime58,.49,1.95);
    m.box(x-4.7,.37,z-1,5.72,.83,6.86,0xa18f7f)
   }
  }
 }
 for(const at of [399,1260,2056]){
  const z=at-s;
  if(z>=0&&z<120)coastQuay58(m,s,z)
 }
}
function sceneCoast58(m,k,id,s,strength=1){
 if(strength<=0)return;
 if(id===11)sceneIceland58(m,k,s,strength);
 if(id===12)sceneAmalfi58(m,k,s,strength)
}
