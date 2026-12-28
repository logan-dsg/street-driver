'use strict';
// Authored landmark sequences; one static mesh per road tile. Coordinates are
// tile-local before highwayMesh63 widens the shoulders and follows the curve.
const desertBands58=[0x97644b,0xb77953,0xc78e62,0xe1b181,0xaf7651,0xc18b60,0x9b6c4c,0xcfa079];
const marqueeFont58={
 A:[0,1,.5,0,.5,0,1,1,.22,.58,.78,.58],
 E:[1,0,0,0,0,0,0,1,0,.5,.77,.5,0,1,1,1],
 G:[1,0,0,0,0,0,0,1,0,1,1,1,1,1,1,.54,1,.54,.5,.54],
 L:[0,0,0,1,0,1,1,1],
 S:[1,0,0,0,0,0,0,.5,0,.5,1,.5,1,.5,1,1,1,1,0,1],
 V:[0,0,.5,1,.5,1,1,0]
};
function desertHash58(i,j){
 let n=Math.imul(i+811,0x45d9f3b)^Math.imul(j+73,0x27d4eb2d);
 n=Math.imul(n^(n>>>16),0x45d9f3b);
 return ((n^(n>>>16))>>>0)/4294967295;
}
function desertRing58(m,cx,y,z,r0,r1,height,sides,col,material=0){
 for(let j=0;j<sides;j++){
  const a=j*TAU/sides,b=(j+1)*TAU/sides;
  m.q([cx+r0*cos(a),y,z+r0*sin(a)],[cx+r1*cos(a),y+height,z+r1*sin(a)],[cx+r1*cos(b),y+height,z+r1*sin(b)],[cx+r0*cos(b),y,z+r0*sin(b)],col,material)
 }
}
function vegasPalm58(m,x,z,h,phase){
 desertRing58(m,x,-1,z,.29,.16,h+1,5,0x715440);
 const root=[x,h,z];
 for(let i=0;i<7;i++){
  const a=i*TAU/7+phase,dir=2.7+.63*sin(phase+i);
  const tip=[x+dir*cos(a),h-.55,z+dir*sin(a)];
  const side=[-.54*sin(a),0,.54*cos(a)];
  m.q(root,[x+.48*dir*cos(a)-side[0],h+.72,z+.48*dir*sin(a)-side[2]],tip,[x+.48*dir*cos(a)+side[0],h+.67,z+.48*dir*sin(a)+side[2]],i%2?0x3c6b3e:0x728446)
 }
}
function vegasWelcome58(m,d,z){
 const x=d*25,y=6.4,H=2.75,W=7;
 for(let a of [-4.2,4.2])m.box(x+a,1.9,z,.29,5.8,.34,0x5a5239);
 const face=(offset,col,mat)=>m.q([x-W+offset,y,z],[x,y+H-offset*.28,z],[x+W-offset,y,z],[x,y-H+offset*.28,z],col,mat);
 face(0,0xe99028,27);
 m.q([x-W+.78,y,z-.05],[x,y+H-.34,z-.05],[x+W-.78,y,z-.05],[x,y-H+.34,z-.05],0x22243e);
 const word='LAS VEGAS',step=1.25,unit=1.02;
 for(let i=0;i<word.length;i++){
  const strokes=marqueeFont58[word[i]];if(!strokes)continue;
  const l=x-(word.length-1)*step/2+i*step-unit/2;
  for(let j=0;j<strokes.length;j+=4){
   const [a,b,c,e]=strokes.slice(j,j+4);
   beam(m,[l+a*unit,y+.73-1.45*b,z-.09],[l+c*unit,y+.73-1.45*e,z-.09],.17,.18,0xffe8b0,27)
  }
 }
 for(let d of [-1,1])for(let i=0;i<7;i++){
  const t=(i+.5)/7;
  for(let j of [-1,1])m.box(x+d*t*6.6,y+j*(1-t)*2.62,z-.12,.16,.16,.13,0xffe0a1,27)
 }
 for(let i=0;i<8;i++){
  const a=i*TAU/8;
  beam(m,[x+.18*cos(a),10.33+.18*sin(a),z],[x+(i%2?.64:1.65)*cos(a),10.33+(i%2?.64:1.65)*sin(a),z],.12,.16,0xff7155,27)
 }
}
function vegasResort58(m,d,z,h,style){
 const x=d*44,H=h,W=19,Z=41;
 const wall=[0x473a42,0x594449,0x424764][style],roof=[0xab7045,0xe8a461,0x746b96][style],trim=[0xfeb852,0xff6279,0x83e1fd][style];
 m.box(x,-.24,z,W+12,.6,Z+9,0x7e6657);
 m.box(x,h/2-.43,z,W,h+.86,Z,wall);
 m.box(x,h+.4,z,W+1.3,.8,Z+1.2,roof);
 const face=d*(abs(x)-W*.5-.06);
 m.box(face-d*.8,3.14,z,1.8,.36,Z+1.3,roof);
 m.box(face-d*2.4,3.05,z,1.5,.16,Z+1.5,trim,27);
 // Re-use the existing lit facade atlas for the tower; explicit luminous ribs
 // and warm entrance awnings stay visible in both low and high graphics.
 m.q([face,3.6,z-d*Z*.48],[face,3.6,z+d*Z*.48],[face,H-.3,z+d*Z*.48],[face,H-.3,z-d*Z*.48],wall,4,[0,0,.73,H/48]);
 for(let i=0;i<7;i++){
  const f=z+(i-3)*5.8;
  m.box(face,6.5+(h-6)*.5,f,.26,h-6,.15,trim,27);
  m.box(face-d*2.2,1.5,f,.28,3,.28,roof);
 }
 for(let n=0;n<3;n++)m.box(face,h-1.14+n*.63,z,.22,.15,Z*.95,trim,27);
 const signW=7.8+style*1.4;
 m.box(x-d*2,h+1.85,z-d*4,.7,2.2,signW,0x181a2b);
 for(let i=0;i<8;i++)m.box(x-d*2.38,h+1.83,z-d*4+(i-3.5)*signW/8,.11,1.09-i%3*.17,.34,trim,27)
}
function vegasWheel58(m,z){
 const X=46,Y=24,R=20,N=28,a=.57;
 const point=(t,r,w)=>[X+cos(a)*r*cos(t)+sin(a)*w,Y+r*sin(t),z-sin(a)*r*cos(t)+cos(a)*w];
 for(let i=0;i<N;i++){
  const a0=i*TAU/N,b=(i+1)*TAU/N;
  beam(m,point(a0,R,-.73),point(b,R,-.73),.40,.40,i%4<2?0xffcb81:0xff7582,27);
  beam(m,point(a0,R,.73),point(b,R,.73),.32,.32,0xffda99,27);
  if(i%2)continue;
  beam(m,point(a0,R,0),point(0,.1,0),.10,.10,0xffb1aa,27);
  const p=point(a0,R,0);
  m.box(p[0],p[1]-.7,p[2],1.36,1.1,1.24,i%4?0xffa47f:0x8fe9ff,27);
 }
 for(let d of [-1,1])for(let w of [-1,1])
  beam(m,[X+d*11,0,z+w*5],[X-d*2,Y,z+w*1.3],.7,.55,0x62575b);
 m.box(X,Y,z,2.85,2.2,2.15,0xffa862,27)
}
function vegasTower58(m,x,z){
 m.box(x,2.2,z,14,5.6,15,0x75607a);
 for(let i=0;i<6;i++){
  const a=i*TAU/6;
  m.box(x+2.15*cos(a),28,z+2.15*sin(a),.8,54,.8,0xa29aaa);
 }
 const bands=[[55,5.4,8.6,3.1,0x877598,0],[58.1,8.6,8.9,1.3,0xffb672,27],[59.4,8.9,7.9,2.6,0x434d77,4],[62,7.9,4.9,2.6,0xd38f9d,0],[64.6,.56,.29,9.5,0xe5b1a2,0]];
 for(let [y,r,t,h,c,k] of bands)desertRing58(m,x,y,z,r,t,h,12,c,k)
}
function vegasPyramid58(m,x,z){
 const lo=[x-19,-.55,z-25],hi=[x+19,-.55,z+25],apex=[x,30,z];
 const p=[lo,[hi[0],lo[1],lo[2]],hi,[lo[0],lo[1],hi[2]]];
 for(let i=0;i<4;i++){
  const a=p[i],b=p[(i+1)%4];
  m.q(a,b,apex,apex,i%2?0x3c3954:0x5d4c64);
  beam(m,a,apex,.29,.27,0xf6a977,27);
  for(let j=1;j<=4;j++){
   const t=j*.15,project=p=>p.map((v,k)=>v+(apex[k]-v)*t);
   beam(m,project(a),project(b),.12,.13,j%2?0xff915e:0xfcd9b3,27)
  }
 }
 desertRing58(m,x,30,z,.62,.26,4.2,8,0xffe1a9,27)
}
function vegasStrip58(m,k,block,strength){
 if(block<0||block>20)return;
 const d=block%2?-1:1;
 for(let s of [-1,1])for(let z of [15,53,96]){
  if(strength<.47&&z===53)continue;
  vegasPalm58(m,s*(15.25+2*desertHash58(k,z)),z,4+2.2*desertHash58(k,s*z),z)
 }
 if(block===1){vegasWelcome58(m,1,53);return}
 if(block===4){vegasTower58(m,-50,71);vegasResort58(m,1,63,25,0);return}
 if(block===7){vegasWheel58(m,68);vegasResort58(m,-1,63,22,2);return}
 if(block===16){vegasPyramid58(m,-57,62);vegasResort58(m,1,62,26,0);return}
 if(block>=2&&block<=17){
  vegasResort58(m,d,61,18+11*desertHash58(k,91),block%3);
  if(strength>.65&&block%3===0)vegasResort58(m,-d,68,24+11*desertHash58(k,92),(block+1)%3)
 }
}
function canyonWall58(m,k,d,strength,s){
 // Absolute station-derived strata, continuous at tile edges without repeating slabs.
 const sample=(site,level)=>{
  const local=s+site-k*120,t=site*.0191;
  const gap=max(0,min(1,(min(local-1140,1620-local))/96));
  const opening=gap*gap*(3-2*gap),base=28+27*opening+11*pow(abs(sin(site*.0035+d*1.2)),3);
  const face=base+5.8*sin(t)+2.9*sin(site*.081+d)+1.4*cos(site*.21+level*.59)+.72*sin(site*.63+level*1.2);
  const gap69=.21+.79*ease((sin(site*.015+d*.97)+.34)/1.1);
  const lift=Math.max(5.,(25+16*sin(t*.61+d*.42)+11*sin(site*.011+d*2)+11*pow(abs(cos(site*.007+d)),4))*(.47+.53*strength)*(1-.42*opening)*gap69);
  const slope=[0,.8,2.4,4.7,6.1,7,12.6,15.5,22][level];
  const y=-3+lift*[0,.13,.23,.35,.405,.51,.70,.83,1][level]+1.1*sin(site*.045+level+.67);
  return [d*(Math.max(17.2,face)+slope),y,site-k*120]
 };
 for(let z=0;z<120;z+=3)for(let i=0;i<8;i++){
  const s=k*120+z,e=s+3;
  const a=sample(s,i),b=sample(e,i),u=sample(s,i+1),v=sample(e,i+1);
  if(d===1)m.q(a,b,v,u,desertBands58[i],21);else m.q(b,a,u,v,desertBands58[i],21)
 }
 for(let z=0;z<120;z+=3){
  const a=sample(k*120+z,8),b=sample(k*120+z+3,8);
  const c=[a[0]+d*35,a[1]+.45,a[2]],e=[b[0]+d*35,b[1]+.45,b[2]];
  if(d===1)m.q(a,c,e,b,0xb86b46,21);else m.q(a,b,e,c,0xb86b46,21)
 }
}
function canyonPillar58(m,x,z,r,h){
 const levels=[0,.14,.24,.35,.40,.61,.81,1];
 for(let i=0;i<7;i++){
  const rad=[1,.81,.72,.62,.58,.43,.37,.27];
  desertRing58(m,x,h*levels[i]-.5,z,r*rad[i],r*rad[i+1],h*(levels[i+1]-levels[i]),7,desertBands58[i],21);
 }
 desertRing58(m,x,h-.5,z,r*.27,0,.2,7,0xda8c56,21)
}
function canyonCrossing58(m,z0,z1){
 for(let d of [-1,1]){
  const x=d*12.05;
  for(let z=z0;z<z1;z+=8){
   m.box(x,.48,z+.26,.18,1.18,.19,0x706759);
   m.box(x,1.05,z+.26,.23,.18,.15,0xf2d4a6);
  }
  for(let z=z0;z<z1;z+=10){
   const high=min(z+10,z1);
   beam(m,[x,.97,z],[x,.97,high],.14,.19,0xad8360);
   beam(m,[x,-1.28,z],[x,-1.28,high],.54,.68,0x555557)
  }
  for(let z of [z0+14,z1-14]){
   m.box(d*14.3,-6,z,1.85,11.5,1.65,0x614943);
   beam(m,[d*13.35,-2,z],[d*23.6,-12,z+3.1],.5,.58,0x79695a)
  }
 }
}
function canyonView58(m,d,z){
 const x=d*18.2;
 m.box(x,-.39,z,7.9,.48,29,0x99684e,21);
 m.box(x,.83,z-12,7.6,.14,.22,0xcca685);
 m.box(x,.83,z+12,7.6,.14,.22,0xcca685);
 m.box(x+d*3.81,.83,z,.22,.14,24,0xcca685);
 for(let j=0;j<4;j++)m.box(x+d*3.86,.39,z-11+7.4*j,.18,.91,.18,0x695958);
 m.box(x,1.22,z,4.8,.19,8,0xb87a50);
 for(let q of [-1,1]){
  m.box(x+d*q*2.1,.4,z,.19,.91,.19,0x584546);
  m.box(x+d*q*2.1,.65,z+4.5,.23,1.55,.23,0x66534c);
  m.box(x+d*q*2.1,.65,z-4.5,.23,1.55,.23,0x66534c);
 }
}
function sceneDesert58(m,k,id,s,strength){
 if(!(strength>.12))return;
 const block=floor((s+60)/120);
 if(id===7){
  if(strength>.28)vegasStrip58(m,k,block,strength);
  return
 }
 if(id!==10||block<0||block>21)return;
 const open=block===10||block===11||block===12;
 for(let d of [-1,1])canyonWall58(m,k,d,strength,s);
 if(!open)for(let d of [-1,1]){
  const z=24+58*desertHash58(k,d+101),x=d*(38+16*desertHash58(k,d+57));
  canyonPillar58(m,x,z,5.8+4.5*desertHash58(k,d+63),12+19*desertHash58(k,d+78));
 }
 if(open){
  // Low gorge faces are paired with bridge sides; the driveable deck is the
  // existing road mesh, so there is no new collision shape in the driving lane.
  canyonCrossing58(m,0,120)
 }else if(block===6||block===16||block===20){
  const side=block===16?-1:1;
  canyonView58(m,side,57);
  canyonPillar58(m,-side*33,37,9.6,26+9*strength);
  canyonPillar58(m,-side*41,88,12,32+11*strength)
 }else if(block===8||block===14||block===18){
  canyonPillar58(m,36,46,11,34+8*strength);
  canyonPillar58(m,-34,78,8.5,21+7*strength)
 }
}
