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
   if(x>-34){
    const face=x+w*.5;
    coastFront58(m,face+.032,yy+.12,p,.048,.89,0xd9ccb8);
    for(const side of [-1,1])coastFront58(m,face+.034,yy+.12,p+side*.42,.22,.98,panel);
    if(i===1){
     m.box(face+.22,yy-.052,p,.48,.136,1.48,0xd9bd92);
     coastFront58(m,face+.462,yy,p,1.44,.32,0x364d4a);
     for(const side of [-1,1])coastFront58(m,face+.23,yy,p+side*.71,.46,.32,0x344844,true);
     m.box(face+.44,yy+.34,p,.08,.065,1.49,0x322e30);
    }
   }
  }
  if(x>-36){
   for(const side of [-1,1]){
    const xx=x+side*w*.30;
    coastFront58(m,xx,yy,f-.024,.88,1.05,panel,true);
    coastFront58(m,xx,yy+.09,f-.037,.54,.89,glass,true);
    m.box(xx,yy-.03,f-.09,1.04,.11,.25,0xe8c599);
   }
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
// Belvedere: a compact sea-facing architectural landmark built from the
// generated coastal reference. It remains outside the road/guardrail.
function belvedereFlowers66(m,x,y,z,seed66,scale=1){
 const colors=[0xdd3278,0xa82c66,0xe96ba1,0xc74685,0xec8fb5];
 // Grounded foliage and clustered blossoms, using a small deterministic mesh.
 for(let j=0;j<7;j++){
  const a=j*2.399+seed66,r=(.16+.28*((j%4)/3))*scale,h=(.16+.31*coastRandom58(seed66,j+20))*scale;
  const px=x+cos(a)*r,pz=z+sin(a)*r,py=y+h;
  const leaf=.20*scale,petal=(.115+.035*(j%3))*scale;
  m.q([px-leaf,py-.16*scale,pz],[px+leaf,py-.16*scale,pz],[px+leaf*.7,py+.10*scale,pz+.07],[px-leaf*.7,py+.13*scale,pz+.07],0x536e38);
  m.q([px,py+petal,pz],[px+petal,py,pz],[px,py-petal*.7,pz],[px-petal,py,pz],colors[j%5]);
  m.q([px,py+petal,pz],[px,py,pz+petal],[px,py-petal*.7,pz],[px,py,pz-petal],colors[(j+2)%5])
 }
}
function belvederePot66(m,x,y,z,seed66,s=1){
 frustum56(m,x,y,z,.25*s,.43*s,.50*s,0xb16d48,8);
 frustum56(m,x,y+.48*s,z,.44*s,.44*s,.10*s,0xd3976b,8);
 frustum56(m,x,y+.57*s,z,.38*s,.32*s,.07*s,0x54432d,8);
 belvedereFlowers66(m,x,y+.60*s,z,seed66,s)
}
const belvedereLetters66={
 B:['11110','10001','10001','11110','10001','10001','11110'],
 E:['11111','10000','10000','11110','10000','10000','11111'],
 L:['10000','10000','10000','10000','10000','10000','11111'],
 V:['10001','10001','10001','10001','10001','01010','00100'],
 D:['11110','10001','10001','10001','10001','10001','11110'],
 R:['11110','10001','10001','11110','10100','10010','10001']
};
function belvederePlaque66(m,x,y,z){
 const word='BELVEDERE',cell=.084,span=word.length*6*cell;
 m.box(x+.045,y,z,.09,.82,span+.54,0xb8946c,37);
 m.box(x-.014,y,z,.045,.68,span+.36,0xe6cfaa);
 for(let j=0;j<word.length;j++)for(let r=0;r<7;r++){
  const row=belvedereLetters66[word[j]][r];
  for(let a=0;a<5;){
   if(row[a]!=='1'){a++;continue}
   let b=a+1;while(b<5&&row[b]==='1')b++;
   const Z=z+span*.5-(j*6+a)*cell,ZZ=Z-(b-a)*cell*.99,Y=y+.29-r*cell;
   m.q([x-.039,Y-cell*.91,ZZ],[x-.039,Y-cell*.91,Z],[x-.039,Y,Z],[x-.039,Y,ZZ],0x4b4335);a=b
  }
 }
}
function amalfiBelvedere66(m,z){
 const stone=0xc4ad91,cream=0xf1d7ac,wood=0x8c6242,iron=0x36443d;
 const pavers=[0xc5b29b,0xd3c0a6,0xbfae9a,0xcebca5,0xc9b397];
 const near=12.05,far=28.05,a=z-18,b=z+18,top=.22;
 // Paved terrace, with masonry founded below the actual coastal slope.
 // Split length into short sections so the road's curve can warp them smoothly.
 for(let p=a;p<b;p+=3){
  m.box((near+far)/2,-.42,p+1.5,far-near,1.25,3,stone,37);
  // Continuous outer retaining faces; invisible interior faces omitted.
  for(const xx of [far-4.9,far]){
   m.q([xx,-15.45,p],[xx,-15.45,p+3],[xx,.15,p+3],[xx,.15,p],0x978574,37);
   m.q([xx,-1.20,p],[xx,-1.20,p+3],[xx,-.88,p+3],[xx,-.88,p],0xc4b19b,37);
  }
  if(p===a||p===b-3){
   const zz=p===a?a:b;
   m.q([far-4.9,-15.45,zz],[far,-15.45,zz],[far,.15,zz],[far-4.9,.15,zz],stone,37)
  }
  m.box(near-.10,.09,p+1.5,.28,.26,3,0xc1b29e,37);
  for(let j=0;j<6;j++){
   const X=near+j*(far-near)/6,XX=near+(j+1)*(far-near)/6;
   for(let q=0;q<2;q++){
    const Z=p+q*1.5,shade=pavers[(Math.round(p-a)+j+q*2)%pavers.length];
    m.q([X+.014,top,Z+1.487],[XX-.014,top,Z+1.487],[XX-.014,top,Z+.013],[X+.014,top,Z+.013],shade,37)
   }
  }
  m.box(far-.24,.47,p+1.5,.48,.5,3,stone,37);
  m.box(far-.24,.745,p+1.5,.62,.13,3,cream,37);
  m.box(far-.24,1.32,p+1.5,.09,.09,3,iron,36);
  for(let j=0;j<5;j++){
   const Z=p+.3+j*.6,X=far-.24;
   m.q([X-.024,.77,Z],[X+.024,.77,Z],[X+.024,1.30,Z],[X-.024,1.30,Z],iron);
   m.q([X,.77,Z-.024],[X,.77,Z+.024],[X,1.30,Z+.024],[X,1.30,Z-.024],iron)
  }
  // Roadside low bollards on the terrace side of the existing guardrail.
  if(Math.round((p-a)/3)%2===0){m.box(near+.40,.62,p+1.5,.09,.73,.09,iron,36);
  m.box(near+.40,1.02,p+1.5,.19,.13,.19,iron,36)}
 }
 for(const Z of [a+.4,z-6,z+6,b-.4]){
  m.box(far-.25,.78,Z,.72,1.13,.72,stone,37);
  m.box(far-.25,1.40,Z,.9,.17,.9,cream,37)
 }
 for(const Z of [a+.18,b-.18]){
  m.box((near+far)/2,.47,Z,far-near,.5,.36,stone,37);
  m.box((near+far)/2,.75,Z,far-near,.13,.58,cream,37)
 }
 // Cream espresso kiosk: tiled gable roof, recessed rolling shutter and striped awning.
 const X=21.1,Z=z+10,front=X-2.25,roofY=3.65;
 m.box(X,1.96,Z,4.5,3.48,6.35,cream,14);
 m.box(X,.53,Z,4.61,.57,6.47,stone,37);
 m.box(X,3.53,Z,4.79,.24,6.63,0xf0dab4);
 for(const d of [-1,1]){
  const e=X+d*2.61;
  const roofFace=[[e,roofY,Z-3.54],[X,roofY+1.05,Z-3.54],[X,roofY+1.05,Z+3.54],[e,roofY,Z+3.54]];
  if(d<0)roofFace.reverse();m.q(...roofFace,0xbd7650,14);
  m.q([e,roofY,Z-3.51],[X,roofY+1.05,Z-3.51],[X,roofY,Z-3.51],[X,roofY,Z-3.51],0xd1b28d,37);
  for(let t=0;t<13;t+=2)beam(m,[e,roofY+.045,Z-3.48+t*.55],[X,roofY+1.09,Z-3.48+t*.55],.065,.072,t%2?0xb86d4b:0x965138)
 }
 m.box(X,roofY+1.09,Z,.19,.12,7.12,0xc38153);
 m.box(front-.035,1.87,Z,.12,1.65,3.33,0x333d3b);
 m.box(front-.104,1.88,Z,.055,1.47,3.11,0x747975,36);
 for(let n=0;n<12;n++){const y=1.2+n*.119,x=front-.14;m.q([x,y,Z-1.56],[x,y,Z+1.56],[x,y+.029,Z+1.56],[x,y+.029,Z-1.56],0x9a9b93)}
 m.box(front-.19,1.02,Z,.41,.105,3.55,cream,37);
 belvederePlaque66(m,front-.10,3.10,Z);
 const awningRoot=front-.11,awningTip=front-1.70;
 for(let j=0;j<12;j++){
  const za=Z-1.83+j*.305,zb=za+.305,col=j%2?0x64715d:0xe8d8b8;
  m.q([awningRoot,2.76,za],[awningTip,2.36,za],[awningTip,2.36,zb],[awningRoot,2.76,zb],col);
  m.q([awningTip,2.36,za],[awningTip,2.18,za],[awningTip,2.18,zb],[awningTip,2.36,zb],col)
 }
 for(const d of [-1,1]){
  beam(m,[front-.07,2.12,Z+d*1.76],[awningTip,2.36,Z+d*1.76],.05,.065,iron);
  m.box(front-.14,3.21,Z+d*2.68,.18,.29,.23,iron);
  m.box(front-.23,3.13,Z+d*2.68,.16,.12,.173,0xffcc7a,6);
  belvederePot66(m,front-1.14,top,Z+d*2.38,111+d,1.03);
  // An anchored vine connects the planter to the kiosk façade.
  beam(m,[front-1.13,top+.64,Z+d*2.38],[front-.18,2.99,Z+d*2.94],.075,.08,0x59603a);
  belvedereFlowers66(m,front-.21,2.22,Z+d*2.86,135+d,.90)
 }
 // Pergola and benches overlook the ocean, with cream shade fabric, wooden
 // slats and bougainvillea trailing from posts rather than floating in air.
 const px=22.5,pz=z-8,rx=3.65,rz=6.3;
 for(const d of [-1,1])for(const q of [-1,1]){
  const xx=px+d*rx,zz=pz+q*rz;
  m.box(xx,1.68,zz,.22,2.92,.23,wood);
  m.box(xx,.42,zz,.42,.40,.42,stone,37);
  if((d===-1&&q===1)||(d===1&&q===-1)){
   for(let j=0;j<4;j++)belvedereFlowers66(m,xx+.15,top+.50+j*.67,zz+.08,40+j+q*3,.86)
  }
 }
 for(const d of [-1,1])m.box(px+d*rx,3.20,pz,.27,.30,rz*2+.7,wood);
 for(let j=0;j<11;j++){
  const zz=pz-rz+j*rz*.20;m.box(px,3.31,zz,rx*2+.75,.15,.15,wood);
  if(j%3===0)belvedereFlowers66(m,px+rx-.22,3.39,zz,77+j,1.3)
 }
 for(let j=0;j<3;j++){
  const za=pz-rz+j*4.2,zb=za+3.55,mid=(za+zb)/2;
  const xx=px-rx;
  // A draped valance reads from car height as well as from above.
  m.q([xx,3.04,za],[xx,2.85,mid],[xx,3.06,mid],[xx,3.28,za],0xe8cda4,14);
  m.q([xx,2.85,mid],[xx,3.04,zb],[xx,3.28,zb],[xx,3.06,mid],0xe8cda4,14);
  for(let t=0;t<4;t++){
   const x0=px-rx+t*rx*.5,x1=x0+rx*.5;
   m.q([x0,3.05,mid],[x1,3.05,mid],[x1,3.28,za],[x0,3.28,za],0xf2deba,14);
   m.q([x0,3.28,zb],[x1,3.28,zb],[x1,3.05,mid],[x0,3.05,mid],0xe7cda2,14)
  }
 }
 for(const q of [-1,1]){
  const zz=pz+q*3.05;
  for(const d of [-1,1]){
   m.box(px,.40,zz+d*1.04,.37,.36,.09,iron);
   beam(m,[px-.27,.37,zz+d*1.04],[px-.35,1.13,zz+d*1.04],.07,.07,iron)
  }
  for(let j=0;j<4;j++){
   m.box(px-.25+j*.16,.61,zz,.135,.08,2.44,wood);
   m.box(px-.35,.79+j*.11,zz,.065,.09,2.44,wood)
  }
 }
 for(const q of [-1,1]){
  coastCypress58(m,far-1.9,top,z+q*15.45,5.8+q*.4);
  belvederePot66(m,far-3.65,top,z+q*14.75,81+q,1.2)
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
 // One signature lookout each 2.4 km scenery cycle; wholly inside its tile.
 const overlook=300-s;if(strength>.82&&overlook>=24&&overlook<=96)amalfiBelvedere66(m,overlook);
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
