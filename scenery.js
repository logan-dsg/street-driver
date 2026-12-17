'use strict';
// Absolute metres survive 1200 m origin shifts. Each tile owns its GPU buffers.
const zones=['Мегаполис','Снежные горы','Пустыня','Джунгли','Побережье'];
const spans=[600,1200,2400,0,1000,2000,3000,4000,5000,6000,7000,8000,9000,10000,11000,12000,13000,14000,15000,16000,17000,18000,19000,20000],landCache=new Map();
// Insert Varzob without changing saved IDs for existing starting locations.
function routeIndex82(m){
 let h=pass82();if(!h)return 0;
 let n=floor(max(0,m)/h.span);
 return n-(m<h.first?0:1+floor((m-h.first)/h.period))
}
function zoneAt(m){
 if(isJourney())return [0,1,1,1,0][stageAt(m)];
 if(varzob82(m))return 1;
 return cfg.tour60?types60[city60(m)]:wrap(cfg.land+routeIndex82(m),5)
}
function zoneMix(m){
 const span=spans[cfg.span],w=[0,0,0,0,0];
 if(!span){w[zoneAt(m)]=1;return w}
 const width=min(360,span*.42),edge=Math.round(m/span)*span;
 if(edge<=0||abs(m-edge)>=width){w[zoneAt(m)]=1;return w}
 let t=ease(.5+(m-edge)/(2*width));
 w[zoneAt(edge-1)]+=1-t;w[zoneAt(edge+1)]+=t;
 return w
}
function landscape(){return mode===4&&layout===1}
function climateMix(){
 if(!landscape())return [0,0,0,0];
 return zoneMix(player.s+distanceBase).slice(1)
}
function zoneLabel(i){if(isJourney())return journeyPlaces[stageAt(player.s+distanceBase)];if(varzob82(player.s+distanceBase))return 'Варзоб';if(trip80&&i===0)return 'Душанбе';if(cfg.tour60)return places60[city60(player.s+distanceBase)];let a=zones[i];return words[a]?.[cfg.lang]||a}
function routeControls(x){
 let pos=x+636,w=min(550,W-pos-38);
 box(pos,124,w,450,'#091221ed',16,'#ffffff32');
 text(['ПЕЙЗАЖИ','SCENERY','МАНЗАРАҲО'][cfg.lang],pos+23,161,22,white);
 if(cfg.tour60)choice(pos+16,194,w-32,'Старт',places60[cfg.city60||0],d=>cfg.city60=wrap((cfg.city60||0)+d,7));else choice(pos+16,194,w-32,'Старт',zones[cfg.land],d=>cfg.land=wrap(cfg.land+d,5));
 choice(pos+16,262,w-32,'Смена зон',...cycleVal('span',spans.map(s=>s?(s/1000)+' км':'Фикс.')));
 let n=spans[cfg.span]?5:1;
 for(let i=0;i<n;i++){
  let id=zoneAt(i*spans[cfg.span]),y=354+i*45;
  if(i<n-1)line(pos+34,y,pos+34,y+45,'#70839b',2);
  circ(pos+34,y,7,['#ff7952','#bbe7ff','#ffbd62','#4eda9a','#50c5f8'][id]);
  if(cfg.tour60)id=zoneAt(i*spans[cfg.span]);text(varzob82(i*spans[cfg.span])?"Варзоб":cfg.tour60?places60[city60(i*spans[cfg.span])]:zones[id],pos+56,y,18,white,'left',false,w*.32);
  text(cfg.highWeather===0?forecasts[id]:skyTypes[cfg.highWeather],pos+w*.54,y,16,'#a3dbfc','left',false,w*.23);
  text((i*spans[cfg.span]/1000).toFixed(1)+' km',pos+w-21,y,18,muted,'right')
 }
}
function scenicPiece(k){
 let key=[isJourney(),!!trip80,variable80()?routeSeed80:0,cfg.tour60,cfg.city60,cfg.land,cfg.span,k,cfg.lanes63,cfg.bend63,cfg.hill63,cfg.events63,cfg.flow].join('/');
 if(landCache.has(key))return landCache.get(key);
 const prior=seed;
 seed=(Math.imul(k+123,14731)^593017)>>>0;
 const type=zoneAt(k*120+60),j=wrap(k,10);
 const mesh=highwayTile(type===0?[0,1,2,3,7,8,9,2,1,0][j]:j,k,type);
 seed=prior;
 landCache.set(key,mesh);
 if(landCache.size>18){let first=landCache.keys().next().value;landCache.get(first).dispose();landCache.delete(first)}
 return mesh
}
function frustum56(m,x,y,z,r,t,h,col,sides=8,k=0,lean=0){
 for(let i=0;i<sides;i++){
  let p=(n,u)=>[x+u*lean+cos(n*TAU/sides)*(u?t:r),y+u*h,z+sin(n*TAU/sides)*(u?t:r)];
  m.q(p(i,0),p(i,1),p(i+1,1),p(i+1,0),col,k)
 }
}
function fir56(m,x,z,h){
 frustum56(m,x,-.5,z,.24,.14,h*.57,0x584443,5);
 for(let i=0;i<4;i++){
  let y=.58+i*h*.192,r=h*(.267-i*.045);
  let peak=[x,y+h*.35,z];
  for(let b=0;b<14;b++){
   let tip=n=>{
    let a=n*PI/7+i*.87,rate=n%2?.62:.94+.13*sin(x+n+i);
    return [x+cos(a)*r*rate,y+(n%2?.063:.018*sin(n+x))*h,z+sin(a)*r*rate]
   };
   let a=tip(b),c=tip(b+1);
   m.q(a,c,peak,peak,0x173a39);
   let frost=v=>[mix(v[0],x,.18)*1+.013*cos(b),mix(v[1],peak[1],.18)+.044,mix(v[2],z,.18)];
   m.q(frost(a),frost(c),peak,peak,0xd0ebf5,20)
  }
 }
}
function palm56(m,x,z,h){
 let lean=sin(x+z)*h*.17;
 frustum56(m,x,-.41,z,h*.031,h*.014,h,0x765438,6,0,lean);
 x+=lean;
 for(let i=0;i<11;i++){
  let a=i*2.399+z,d=h*(.28+.195*rnd()),l=i%3;
  let pt=(t,s)=>[x+cos(a)*t*d-sin(a)*s*d,h-.41+(.42*sin(PI*t)-t*l*.23)*d,z+sin(a)*t*d+cos(a)*s*d];
  let shade=[0x6caa39,0x418442,0x23623a][l];
  for(let b=0;b<4;b++){
   let t=b*.25,u=t+.25;
   m.q(pt(t,-.119*sin(t*PI)),pt(t,.119*sin(t*PI)),pt(u,.119*sin(u*PI)),pt(u,-.119*sin(u*PI)),shade,29)
  }
 }
}
function jungle56(m,x,z,h){
 m.box(x,h*.24,z,.49,h*.54,.49,0x413e33);
 for(let j=0;j<3;j++){
  let a=j*PI/3+z,u=h*.53*cos(a),v=h*.53*sin(a);
  m.q([x-u,-.4,z-v],[x+u,-.4,z+v],[x+u,h,z+v],[x-u,h,z-v],j%2?0x9ef9bd:0xb1ff8d,19,[0,1,1,0])
 }
}
function mesa56(m,x,z,r,h){
 for(let i=0;i<7;i++){
  let a=[1,.69,.65,.59,.57,.56,.48,.46],y=[0,.24,.32,.44,.47,.78,.91,1];
  frustum56(m,x,h*y[i]-1,z,r*a[i],r*a[i+1],h*(y[i+1]-y[i]),[0xd4844b,0xaf5734,0xc66942,0xf5a762,0xae5236,0xdd8651,0xdca16e][i],9,21)
 }
}
function cactus56(m,x,z,h){
 frustum56(m,x,-.42,z,.19,.16,h,0x50713a,7);
 for(let side of [-1,1]){
  let y=h*(.23+.12*side)+.29;
  beam(m,[x,y,z],[x+side*.58,y+.21,z],.24,.25,0x526b34);
  frustum56(m,x+side*.58,y+.16,z,.128,.102,h*.31,0x567d42,6)
 }
}
function scenery56(m,side,k,type){
 // The same height function at the end of one piece and start of the next
 // keeps snow banks, sand and jungle hills continuous as the origin moves.
 let xs=[9.99,12,16,23,33,49,71,105,149,208,290,398];
 function vertex(i,z){
  let x=xs[i],v=k*120+z,w=zoneMix(v);
  let n=.48+.21*sin(v*.023+side*3+x*.038)+.19*sin(v*.054+x*.11)+.095*cos(v*.121-x*.15)+.085*sin(v*.33+side*x);
  let peak=pow(max(0,x-12),1.03)*(.064+n*.49)+1.25;
  let dune=(.54+.24*sin(v*.043+x*.081)+.22*sin(v*.024-x*.087))*min(16,(x-10)*.31);
  let hill=max(x-19,0)*(.16+.39*n);
  let h=-.31+(w[1]*peak+w[2]*dune+w[3]*hill+w[4]*(side<0?hill:0))*clamp((x-10)/5,0,1);
  if(weight82(v)>0){
    let cliff=ease((side*sin(v*PI/600+.6)+.28)*1.9);
    h=mix(h,-.37+max(0,x-12)*(cliff*(.52+.51*n)-(1-cliff)*.43),ease((x-10)/10)*weight82(v))
  }
  return [side*x,h,z]
 }
 for(let a=0;a<12;a++){
  let z=a*10,w=zoneMix(k*120+z+5);
  for(let i=0;i<xs.length-1;i++){
   let p=vertex(i,z),q=vertex(i,z+10),r=vertex(i+1,z+10),s=vertex(i+1,z);
   let c=[0,1,2].map(j=>w[0]*.28+w[1]*[.86,.924,1][j]+w[2]*[1,.711,.38][j]+w[3]*[.175,.39,.206][j]+w[4]*(side>0?[.95,.81,.58][j]:[.24,.46,.29][j]));
   let valley=weight82(k*120+z+5);
   if(valley)for(let n=0;n<3;n++)c[n]=mix(c[n],[.38,.52,.30][n],valley*.89);
   c.push(1);
   let material=type===4&&side>0&&i>=3?23:type===1?20:type===2?21:22;
   m.q(p,q,r,r,c,material);m.q(p,r,s,s,c,material)
  }
 }
 // Sparse vegetation from the neighbouring biome on the shared verge.
 let oldSeed=seed;
 for(let i=0;i<8;i++){
 let z=i*15+7,w=zoneMix(k*120+z),x=side*(type?17.5:19.8);
 for(let id=1;id<=4;id++){
 if(id===type||w[id]<=.01||rnd()>w[id]*1.7)continue;
 if(id===1)fir56(m,x,z,4+6*w[id]);
 else if(id===2)cactus56(m,x,z,2+3*w[id]);
 else palm56(m,x,z,5+6*w[id])
 }
 }
 seed=oldSeed;
 if(type===0)return;
 if(type===1){
  for(let i=0;i<13;i++)fir56(m,side*(13.2+rnd()*8),i*9+3+rnd()*3,5+rnd()*8);
  for(let i=0;i<5;i++){
   m.box(side*10.47,1.38,12+i*24,.103,2.7,.103,0xff4624,6);
   m.box(side*10.47,2.28,12+i*24,.12,.32,.12,0xffffff,6)
  }
 }else if(type===2){
  for(let i=0;i<3;i++)mesa56(m,side*(53+rnd()*60),i*40+21,18+rnd()*23,27+rnd()*59);
  for(let i=0;i<8;i++)cactus56(m,side*(12.6+rnd()*5),i*15+5,2.4+rnd()*3.4)
 }else if(type===3){
  for(let i=0;i<19;i++)jungle56(m,side*(19+rnd()*13),i*6+3,14+rnd()*18);
  for(let i=0;i<9;i++){
   palm56(m,side*(12+rnd()*5),i*13+6,8+rnd()*9);
   jungle56(m,side*(11.8+rnd()*3),i*13+10,3.7+rnd()*4)
  }
 }else{
  for(let i=0;i<(side<0?11:3);i++)palm56(m,side*(13+rnd()*7),6+i*(side<0?10:42),8+rnd()*7);
  if(side<0){
   for(let i=0;i<11;i++)jungle56(m,-23,i*11,8+rnd()*12)
  }else{
   let x=51+rnd()*55,z=37+rnd()*47;
   m.box(x,.26,z,3,1.4,10,0x33566a);
   m.box(x,9,z,.15,18,.15,0xd5e4ec);
   m.q([x,2,z],[x,18,z],[x+4,2,z+6],[x+4,2,z+6],0xfff6d9,22);
   if(k%3===0){
    for(let j=0;j<6;j++)frustum56(m,18,j*3-.46,79,2.5-j*.18,2.32-j*.18,3,j%2?0xf5ead6:0xdb4635,12);
    frustum56(m,18,17.5,79,2,2,1.8,0xffdb81,12,6);
    frustum56(m,18,19.3,79,2.4,.01,2.8,0x982b28)
   }
  }
 }
}
// Open-sided avalanche gallery. Match lighting, spray and audio to the mesh.
function gallery58(m){
 let concrete=0x545f72;
 // Split at the same three-metre stations as the road. Long chords
 // would cut through the inner lanes on bends and crests.
 for(let z=16.5;z<105;z+=3){
  m.box(0,7.65,z,24,.89,3,concrete);
  m.box(-11.12,3.4,z,1,7.65,3,concrete);
  for(let side of [-1,1])m.box(side*10.59,7.17,z,.15,.072,3,0x98deff,6)
 }
 for(let i=0;i<12;i++){
  let z=16+i*8;
  m.box(10.94,3.61,z,.89,7.45,1,concrete);
  m.box(0,6.99,z,22.8,.53,.72,0x293745);
  for(let side of [-1,1]){
   beam(m,[side*10.83,4.11,z],[side*7.7,7,z],.72,.8,concrete);
   m.box(side*8.52,6.28,z,.48,.103,2.84,0xffdb9e,6);
   m.box(side*10.37,1.69,z,.12,.25,.76,0xffb454,6)
  }
 }
 for(let side of [-1,1]){

  m.box(0,7.69,60+side*45.11,23.97,.16,.12,0xffbc65,6)
 }
}
function covered58(s){
 if(tunnel(s))return true;
 let metres=distanceBase+s;
 return landscape()&&zoneAt(metres)===1&&wrap(floor(metres/120),5)===2&&abs(wrap(metres,120)-60)<45
}

// Fade in both directions, including before the portal. Absolute distance
// keeps the same gallery when the local coordinate origin moves.
function shelter67(s){
 if(!layout)return ease((178-abs(wrap(s)-1020))/115);
 if(!landscape())return 0;
 let m=s+distanceBase,center=300+600*Math.round((m-300)/600);
 if(zoneAt(center)!==1)return 0;
 return ease((105-abs(m-center))/87)
}
