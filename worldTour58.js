'use strict';
// Indices 0..6 stay on the original tour. New routes form an independent tour
// so old saves, invitations and the Varzob/Journey geometry keep their meaning.
const tourAdded58=Object.freeze([
 // id, sky, land, automatic dusk, curve amplitude, grade, auto weather [rain,snow,dust,fog,wet]
 [7,[.63,.37,.54],[.66,.48,.36],.86,25,1.7,[.014,0,.03,.065,.14]],
 [8,[.66,.75,.77],[.44,.53,.34],.27,61,7.2,[.20,0,0,.31,.45]],
 [9,[.46,.62,.74],[.36,.46,.48],.77,33,2.8,[.41,0,0,.22,.76]],
 [10,[.99,.60,.38],[.73,.49,.32],.40,74,7.1,[.008,0,.056,.09,.04]],
 [11,[.58,.68,.77],[.29,.33,.32],.31,63,4.5,[.15,.022,0,.21,.46]],
 [12,[.63,.81,.94],[.63,.59,.43],.16,79,5.4,[.022,0,0,.076,.19]],
 [13,[.48,.64,.79],[.40,.46,.48],.58,32,3.8,[.21,0,0,.19,.69]]
]);
function cityStart58(){
 const i=Number(cfg.city60);
 return Number.isFinite(i)?clamp(Math.trunc(i),0,13):0
}
function extraTour58(){return !!cfg.tour60&&cityStart58()>=7}
function routeSpan58(){return spans[cfg.span]||0}
function tourPart58(m){
 const span=routeSpan58(),n=span?max(0,floor(m/span)):0;
 return [7+wrap(cityStart58()-7+n,7),m-n*span]
}
function tourMix58(m){
 const span=routeSpan58(),edge=span?Math.round(m/span):0,start=cityStart58()-7;
 if(edge>0){
  const near=m-edge*span,r=min(360,span*.39);
  if(abs(near)<r)return [7+wrap(start+edge-1,7),7+wrap(start+edge,7),ease(.5+near/(2*r)),near+span,near]
 }
 const [id,p]=tourPart58(m);
 return [id,id,0,p,p]
}
function tourSky58(m){
 const [a,b,t]=tourMix58(m),x=tourAdded58[a-7][1],y=tourAdded58[b-7][1];
 return [mix(x[0],y[0],t),mix(x[1],y[1],t),mix(x[2],y[2],t),1]
}
function tourDusk58(m,t){
 const [a,b,w]=tourMix58(m),d=mix(tourAdded58[a-7][3],tourAdded58[b-7][3],w);
 return clamp(d+.073*sin(t*.020+1.1),.05,.97)
}
function tourWeather58(m,t,gust){
 const [a,b,w]=tourMix58(m),A=tourAdded58[a-7][6],B=tourAdded58[b-7][6];
 return [mix(A[0],B[0],w)*(.76+.37*gust),mix(A[1],B[1],w),mix(A[2],B[2],w)*(.7+.41*gust),mix(A[3],B[3],w),mix(A[4],B[4],w)]
}
function tourShape58(s,vertical){
 const [a,b,t,p,q]=tourMix58(s),v1=tourSpline58(a,p,vertical);
 return a===b?v1:mix(v1,tourSpline58(b,q,vertical),t)
}
function tourSpline58(id,s,vertical){
 const prof=tourAdded58[id-7],cycle=TAU*s/2400;
 if(vertical){
  const dip=id===13?11.5*ease((wrap(s,720)-83)/163)*ease((650-wrap(s,720))/165):0;
  return prof[5]*(.70*sin(cycle*2+.27)+.30*sin(cycle*4+id))*(cfg.hill63===0?.44:1)-dip
 }
 const mult=id===12?6:id===10?4:id===8?4:3;
 const A=prof[4]*(cfg.bend63===0?.42:cfg.bend63===2?1.12:1);
 return A*(.78*sin(cycle*2+id*.27)+.22*sin(cycle*mult+.88))
}
function tourSea58(id,s){
 if(id===9)return [34+3.1*sin(s*.013),-3.4];
 if(id===13)return [35+2.6*sin(s*.011),-1.4];
 if(id===11||id===12)return [coastEdge58(id,s),coastSea58(id)];
 return null
}
function tourWater58(m){
 const [a,b,t,p,q]=tourMix58(m),x=tourSea58(a,p),y=tourSea58(b,q);
 const strength=(x?1-t:0)+(y?t:0);
 if(strength<.07)return null;
 const x0=x?x[0]:174,y0=y?y[0]:174;
 return [mix(x0,y0,t),mix(x?.[1]??y[1],y?.[1]??x[1],t),strength]
}
function tourTerrain58(id,s,x,side,absS){
 const n=.54+.22*sin(s*.018+x*.051+side*.63)+.105*cos(s*.054-x*.108)+.075*sin(s*.117+x*.24);
 const skirt=ease((x-11)/10),outer=max(0,x-24);
 let h=-.37;
 if(id===7)h+=max(0,x-68)*(.045+n*.124)+n*.46*skirt;
 if(id===8)h+=max(0,x-18)*(.052+n*.114)+(.25+1.48*n)*skirt;
 if(id===9)h+=side<0?max(0,x-28)*(.044+n*.145):0;
 if(id===10){
  // Open desert basin: low gravel shoulder and distant terraced plateau.
  const terrace=floor(max(0,x-66)/25),slot=abs(sin(s*.003+side*.55));
  h+=skirt*((max(0,x-20)*(.032+n*.058))+
    ease((x-54)/82)*(max(0,x-58)*(.18+.14*n)*(.65+.45*slot)+terrace*(1.15+1.7*n)));
  h=mix(h,-12.4+n*3.2,ease((wrap(s,2400)-1160)/90)*ease((1600-wrap(s,2400))/100)*ease((x-11)/17)*ease((115-x)/40))
 }
 if(id===11)h+=side<0?(max(0,x-31)*(.185+n*.28)+n*.89*skirt):0;
 if(id===12)h+=side<0?(outer*(.29+n*.24)+n*1.7*skirt):0;
 if(id===13)h+=max(0,x-90)*(.025+n*.022);
 const sea=tourSea58(id,s);
 if(side>0&&sea){
  // Industry stays close to water; coasts have a visibly deeper rocky drop.
  const [edge,level]=sea;
  const cliffStart=id===11||id===12?18:edge-5;
  const lip=ease((x-cliffStart)/max(1,edge-cliffStart));
  const bed=level-rise63(absS)+.38-3*ease((x-edge)/14);
  h=mix(h,bed,lip);
 }
 return h
}
function worldGround58(m,x,side){
 const [a,b,t,p,q]=tourMix58(m);
 return x<10.03?-.32:mix(tourTerrain58(a,p,x,side,m),tourTerrain58(b,q,x,side,m),t)
}
function skyTerrain58(m,side,k){
 const xs=[10.025,12,16,20,26,32,39,47,58,73,92,126,180,255,385];
 let prior;
 for(let i=0;i<=10;i++){
  const z=i*12,at=k*120+z,[a,b,t,p,q]=tourMix58(at);
  const row=xs.map(x=>{
   const h=x<10.03?-.32:mix(tourTerrain58(a,p,x,side,at),tourTerrain58(b,q,x,side,at),t);
   return [side*x,h,z]
  });
  if(prior){
   const w=tourMix58(at-6),A=tourAdded58[w[0]-7][2],B=tourAdded58[w[1]-7][2];
   for(let j=0;j<xs.length-1;j++){
    const P=prior[j],Q=row[j],R=row[j+1],S=prior[j+1];
    const texture=.95+.10*sin(at*.047+side*2+xs[j]*.31);
    const c=[mix(A[0],B[0],w[2])*texture,mix(A[1],B[1],w[2])*texture,mix(A[2],B[2],w[2])*texture,1];
    if(!j){
     const near=[P,[P[0],-.32,z-9],[P[0],-.32,z-6],[P[0],-.32,z-3],Q];
     for(let g=0;g<4;g++){
      const outer=g<2?S:R;m.q(near[g],near[g+1],outer,outer,c,30,[0,0,0,0])
     }
     m.q(near[2],R,S,S,c,30,[0,0,0,0])
    }else{
     const rockTint=id=>id===10||id===11?(.18+.27*ease((xs[j]-16)/56)):id===12?.2:0;
     const rock=mix(rockTint(w[0]),rockTint(w[1]),w[2]);
     m.q(P,Q,R,S,c,30,[rock,0,rock,0])
    }
   }
  }
  prior=row
 }
 if(side>0){
  for(let z=0;z<120;z+=6){
   const s=k*120+z,a=tourWater58(s),b=tourWater58(s+6);
   if(!a||!b)continue;
   const y=a[1]-rise63(s),Y=b[1]-rise63(s+6);
   m.q([a[0]-.9,y,z],[385,y,z],[385,Y,z+6],[b[0]-.9,Y,z+6],0x477c8e,23)
  }
 }
}
function tourTunnelRange58(k){
 const m=k*120+60,[id,s]=tourPart58(m);
 if(id===13){
  const i=floor(wrap(s,720)/120);
  if(i===2||i===3)return [0,120,i===2,i===3]
 }
 if(id===12&&floor(wrap(s,720)/120)===4)return [24,99,true,true];
 return null
}
function drawTourTunnel58(m,k,r){
 const [a,b,entrance,exit]=r,reinforced=tourPart58(k*120+60)[0]===13;
 const wall=reinforced?0x687984:0x9b8e77,beamCol=reinforced?0x2b4150:0x61584d;
 for(let z=a;z<b;z+=3){
  const t=z+1.5,e=z+3,p=reinforced?0x89f5ff:0xffd1a0;
  // Visible faces only: rest of the tunnel wall is buried or hidden.
  m.q([-11.9,7.19,z],[11.9,7.19,z],[11.9,7.19,e],[-11.9,7.19,e],wall);
  m.q([-11.9,8.31,e],[11.9,8.31,e],[11.9,8.31,z],[-11.9,8.31,z],wall);
  for(const side of [-1,1]){
   const x=side*10.5;
   m.q([x,-.12,z],[x,-.12,e],[x,7.2,e],[x,7.2,z],wall);
   m.q([side*11.9,7.19,z],[side*11.9,7.19,e],[side*11.9,8.31,e],[side*11.9,8.31,z],beamCol);
   m.box(side*10.481,1.60,t,.095,.16,3,beamCol);
   if(z%12===0)m.box(side*7.8,7.14,t,.39,.077,2.25,p,6);
   if(z%15===0)m.box(side*10.42,2.23,t,.07,.34,.47,p,6);
  }
 }
 for(const z of [entrance?a:null,exit?b:null]){
  if(z==null)continue;
  m.box(0,8.42,z,25.9,.58,.55,beamCol);
  m.box(0,8.19,z,23.62,.11,.57,reinforced?0x67d1f0:0xffc873,6);
  for(const side of [-1,1])m.box(side*11.45,4.12,z,1.08,8.25,.62,beamCol)
 }
}
function tourCover58(m){
 const k=floor(m/120),z=wrap(m,120);
 const r=tourTunnelRange58(k);
 return !!r&&z>=r[0]&&z<=r[1]
}
function tourShelter58(m){
 const k=floor(m/120);
 let n=0;
 for(let i=k-1;i<=k+1;i++){
  const r=tourTunnelRange58(i);if(!r)continue;
  const z=m-i*120;
  n=max(n,ease((z-r[0]+16)/(r[2]?27:16))*ease((r[1]-z+16)/(r[3]?27:16)))
 }
 return n
}
function composeTour58(m,k,id){
 const z=k*120+60,[,p]=tourPart58(z),phase=p>=0?wrap(p,2400):p;
 const [from,to,t]=tourMix58(z),strength=from===to?1:id===from?1-t:t,s=phase-60;
 if(id===7||id===10)sceneDesert58(m,k,id,s,strength);
 else if(id===8)sceneScotland58(m,k,id,s,strength);
 else if(id===9||id===13)scenePort58(m,k,id,s,strength);
 else if(id===11||id===12)sceneCoast58(m,k,id,s,strength);
 if(id===13&&floor(wrap(phase,720)/120)===0&&strength>.42)bascule58(m,k);
 const tunnel=tourTunnelRange58(k);
 if(tunnel)drawTourTunnel58(m,k,tunnel)
}

// A raised side-channel bascule bridge, clear of the player's tunnel road.
function bascule58(m,k){
 const a=48,b=108,z=54,y=.88-rise63(k*120+z),steel=0x586970,trim=0xd8b075;
 for(const x of [a,b]){
  m.box(x,y-2,z,5.4,6.4,11,0x78818a);
  m.box(x,y+6,z-2.85,2.2,11.8,2.42,0x566670);
  m.box(x,y+11.8,z-2.85,2.8,.45,3.1,trim);
 }
 for(const d of [-1,1]){
  const x=d<0?a:b,end=x-d*22;
  for(const v of [-1,1]){
   const low=[x,y,z+v*4.6],high=[end,y+14,z+v*4.6];
   beam(m,low,high,.62,.61,steel);
   beam(m,add(low,[0,1.4,0]),add(high,[0,1.4,0]),.19,.20,trim);
   for(let n=0;n<5;n++){
    const t=n/5,tt=(n+1)/5;
    let p=[mix(x,end,t),y+14*t,z+v*4.6],q=[mix(x,end,tt),y+14*tt,z+v*4.6];
    beam(m,p,add(q,[0,1.4,0]),.105,.12,steel)
   }
  }
  m.q([x,y,z-4.6],[end,y+14,z-4.6],[end,y+14,z+4.6],[x,y,z+4.6],0x606d75);
  m.box(end,y+14,z,.38,.25,9.4,0xffbd65,6)
 }
}
