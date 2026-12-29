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
 if(isJourney())return [0,1,1,1,1,0][stageAt(m)];
 if(varzob82(m))return 1;
 return cfg.tour60?types60[city60(m)]:wrap(cfg.land+routeIndex82(m),5)
}
function zoneMix(m){
 const span=spans[cfg.span],w=[0,0,0,0,0];
 if(!span){w[zoneAt(m)]=1;return w}
 const width=min(360,span*.42);
 let edge=Math.round(m/span)*span;
 if(isJourney())for(const b of journeyStarts)if(abs(m-b)<width){edge=b;break}
 if(edge<=0||abs(m-edge)>=width){w[zoneAt(m)]=1;return w}
 let t=ease(.5+(m-edge)/(2*width));
 w[zoneAt(edge-1)]+=1-t;w[zoneAt(edge+1)]+=t;
 return w
}
// Visual blending is separate from zoneMix(), which is also used for grip.
function visualRegion31(m){
 return !isJourney()&&cfg.tour60&&!varzob82(m)?5+city60(m):zoneAt(m)
}
function visualTransition31(m,region=visualRegion31,journeyWidth=440){
 const current=region(m),journey=isJourney(),span=spans[cfg.span];
 if(!journey&&!span)return [current,current,0];
 const width=journey?journeyWidth:min(440,span*.45);
 let edge=0,near=width;
 function check(e){
  const delta=abs(m-e);
  if(e<=0||delta>=near||region(e-.25)===region(e+.25))return;
  edge=e;near=delta
 }
 if(journey){
  for(const at of journeyStarts)check(at)
 }else{
  const at=Math.round(m/span);
  check((at-1)*span);check(at*span);check((at+1)*span);
  const pass=pass82();
  if(pass){
   const n=max(0,Math.round((m-pass.first)/pass.period));
   for(let j=max(0,n-1);j<=n+1;j++){
    const start=pass.first+j*pass.period;check(start);check(start+pass.span)
   }
  }
 }
 return edge?[region(edge-.25),region(edge+.25),ease(.5+(m-edge)/(2*width))]:[current,current,0]
}
function visualWeights31(m){
 const [from,to,t]=visualTransition31(m),w=[0,0,0,0,0,0,0];
 const add=(id,amount)=>{
  w[id<5?id:types60[id-5]]+=amount;
  if(id===5)w[5]+=amount; // Tokyo atmosphere and neon
  if(id===11)w[6]+=amount; // northern lights
 };
 add(from,1-t);add(to,t);
 return w
}
// Visual-only creative direction. Region transitions use the same continuous
// blend as scenery, but never change physics/weather or player settings.
const ambienceProfiles67=Object.freeze([
 [.10,.035,.09,1.085], // city
 [.12,-.026,.06,1.035], // snow and mountain
 [.16,.065,.09,1.10], // desert
 [.24,.025,.13,1.15], // jungle
 [.32,.045,.09,1.11], // coast
 [.86,-.012,.12,1.20], // Tokyo
 [.14,-.022,.07,1.045], // Alps
 [.13,.052,.08,1.09], // Dubai
 [.10,.035,.09,1.09], // Dushanbe
 [.33,.045,.09,1.12], // Miami
 [.24,.055,.08,1.10], // Autobahn
 [.19,-.022,.08,1.05], // Norway
 [.85,.008,.12,1.21], // Las Vegas
 [.24,.018,.10,1.08], // Scotland
 [.84,-.013,.12,1.19], // Hong Kong
 [.17,.067,.10,1.13], // Arizona
 [.19,-.031,.09,1.06], // Iceland
 [.34,.047,.09,1.13], // Amalfi
 [.55,-.005,.08,1.09] // Rotterdam
]);
const neutralAmbience67=[.12,0,0,1];
let sceneAmbience67=neutralAmbience67;
function atmosphereProfile67(m){
 const [a,b,t]=visualTransition31(m),A=ambienceProfiles67[a]||neutralAmbience67,B=ambienceProfiles67[b]||A;
 return A.map((v,i)=>mix(v,B[i],t))
}
function visualDusk67(base,m,studio=false){
 sceneAmbience67=studio||!landscape()?neutralAmbience67:atmosphereProfile67(m);
 if(studio||!landscape()||isJourney()||cfg.day!==0)return base;
 // Only the automatic mode gets region-specific times; the explicit time
 // of day and complete Journey sunset remain untouched.
 return clamp(mix(base,sceneAmbience67[0],.86),.02,.98)
}
function visualProp31(k,z,side,weight){
 if(weight>=.999)return true;
 const h=Math.imul((k*193+Math.round(z*13)+side*491)^370261,1103515245);
 return weight>.08&&(((h^(h>>>13))>>>0)%1000)*.001<weight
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
 if(cfg.tour60)choice(pos+16,194,w-32,'Старт',places60[cfg.city60||0],d=>cfg.city60=wrap(cityStart58()+d,places60.length));else choice(pos+16,194,w-32,'Старт',zones[cfg.land],d=>cfg.land=wrap(cfg.land+d,5));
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
// Billboard foliage is a real alpha-tested mesh crossing a solid trunk.
// The three planes preserve silhouette through camera rotation and shadow map.
function forestCards67(m,x,z,h,halfWidth,mat,y=-.43,lean=0){
 const w=Math.max(.33,halfWidth),phase=z*.37+x*.13;
 for(let j=0;j<3;j++){
  let a=phase+j*PI/3,dx=w*cos(a),dz=w*sin(a);
  m.q([x-dx,y,z-dz],[x+dx,y,z+dz],
   [x+dx+lean,y+h,z+dz],[x-dx+lean,y+h,z-dz],0xffffff,mat,[0,1,1,0])
 }
}
function fir56(m,x,z,h){
 frustum56(m,x,-.5,z,.22,.11,h*.48,0xffffff,5,53);
 forestCards67(m,x,z,h+.48,Math.min(h*.269,Math.max(.75,abs(x)-10.8)),39)
}
function greenPine67(m,x,z,h,y){
 frustum56(m,x,y-.24,z,Math.max(.15,h*.025),h*.012,h*.59,0x75583b,6);
 forestCards67(m,x,z,h,Math.min(h*.28,Math.max(.55,abs(x)-10.75)),42,y-.15)
}
function palm56(m,x,z,h){
 // Keep the original RNG consumption, so replacing vegetation doesn't
 // reshuffle any other objects in the deterministic tile.
 for(let i=0;i<11;i++)rnd();
 const lean=sin(x+z)*h*.075;
 frustum56(m,x,-.41,z,h*.025,h*.013,h*.73,0xffffff,6,53,lean*.73);
 forestCards67(m,x,z,h*1.04,Math.min(h*.277,Math.max(.90,abs(x)-10.7)),41,-.41,lean)
}
function riverPoplar(m,k,z,x,h,radius=.25){
 const y=vergeGround53(k,z,1,x,.14);
 if(y===null)return;
 
 for(let j=0;j<3;j++){
  const angle=j*PI/3+z,u=h*radius*cos(angle),v=h*radius*sin(angle);
  m.q([x-u,y,z-v],[x+u,y,z+v],[x+u,y+h,z+v],[x-u,y+h,z-v],j===1?0xfff2da:0xd4edc8,35,[0,1,1,0])
 }
}
function jungle56(m,x,z,h,tropical=false){
 if(tropical){
  frustum56(m,x,-.40,z,Math.max(.12,h*.031),h*.015,h*.63,0xffffff,6,53);
  forestCards67(m,x,z,h,Math.min(h*.39,Math.max(.7,abs(x)-10.55)),40);return
 }
 m.box(x,h*.24,z,.49,h*.54,.49,0x413e33);
 for(let j=0;j<3;j++){
  let a=j*PI/3+z,u=h*.53*cos(a),v=h*.53*sin(a);
  m.q([x-u,-.4,z-v],[x+u,-.4,z+v],[x+u,h,z+v],[x-u,h,z-v],j%2?0x9ef9bd:0xb1ff8d,19,[0,1,1,0])
 }
}
// Broad tropical undergrowth breaks up the plain ground, anchored at the
// verge's actual height. Low leaves stay clear of the carriageway.
function vines68(m,x,z,h,k){
 const side=Math.sign(x)||1,xx=x-side*Math.min(1.8,Math.max(0,abs(x)-11.2));
 for(let j=0;j<2;j++){
  const H=h*(.72+.09*j),lower=H-Math.min(5.2,h*.47);
  const Z=z+(j-.5)*2.2;
  let prev=[x,H,Z];
  for(let n=1;n<=5;n++){
   const t=n/5,a=[mix(x,xx,t)+side*.34*sin(t*PI+j),mix(H,lower,t),Z+.21*sin(t*TAU+j)];
   beam(m,prev,a,.035,.036,0x635a38);
   if(n%2===1){
    m.q(a,[a[0]+side*.30,a[1]-.23,a[2]-.18],[a[0]+side*.45,a[1]-.33,a[2]],[a[0]+side*.25,a[1]-.19,a[2]+.16],j%2?0x557e35:0x859544)
   }
   prev=a
  }
 }
}
function jungleFloor67(m,x,z,y,h,key){
 const spread=min(h*.79,Math.max(.45,abs(x)-10.4));
 forestCards67(m,x,z,h,spread,56,y-.045)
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
// Route-space shoreline is sampled from absolute metres by the renderer and HUD.
function riverBanks82(s){
 const valley=weight82(s),lake=isJourney()?ease((s-8190)/320)*ease((9830-s)/330):0;
 if(valley<.05&&lake<.05)return null;
 const under=max(ease((130-abs(s-3300))/101),ease((130-abs(s-4740))/101));
 const x=22.3-15.6*under+2.25*sin(s*.014)+1.25*cos(s*.037);
 const fade=ease((max(valley,lake)-.05)/.27),depth=(5.3+2.9*valley+49*lake)*fade;
 return {a:x,b:x+depth,y:-2.18-2.6*lake,valley,lake,fade}
}
function routeWater(s){
 if(extraTour58()&&landscape()){const edge=tourWater58(s),shift=half63(s-distanceBase)-10;return edge?[[edge[0]-.9+shift,385+shift]]:[]}
 const w=riverBanks82(s);
 if(!w)return [];
 const shift=half63(s-distanceBase)-10;
 return [[w.a+shift,w.b+shift]]
}
function mountainBridge82(s){
 const key=floor(s/120);
 if(!isJourney()&&!varzob82(s))return 0;
 return key===27?1:key===39?2:0
}
function water82(m,k){
 for(let z=0;z<120;z+=6){
  const a=riverBanks82(k*120+z),b=riverBanks82(k*120+z+6);
  if(!a||!b)continue;
  m.q([a.a,a.y,z],[a.b,a.y,z],[b.b,b.y,z+6],[b.a,b.y,z+6],0x21879b,23);
 }
}
function passBridge82(m,k,kind){
 // One recognizable, tall cable-stayed portal per crossing. Deck sections
 // keep a shared 3m spacing so the curved road and the edge never separate.
 const stone=kind===1?0x99958c:0x8c9da1,steel=0x343b40,stay=0xa8402e;
 const H=kind===1?22.3:25.2,z=60;
 for(let zz=1.5;zz<120;zz+=3){
  m.box(0,-.72,zz,23.8,1.35,3,0x555953);
  for(const side of [-1,1]){
   m.box(side*11.18,-.28,zz,1.01,1.28,3,stone);
   m.box(side*11.12,.51,zz,1.18,.22,3,0xaca79c);
   m.box(side*11.22,.76,zz,.13,.15,3,steel)
  }
 }
 // Tapered hollow pier profiles, broad at deck and narrow at the crown.
 for(const side of [-1,1]){
  const at=(y,u,v)=>{
   const t=clamp((y+.3)/(H+.3),0,1),x=mix(11.38,10.76,t)*side;
   return [x+u*mix(1.04,.64,t),y,z+v*mix(1.34,.89,t)];
  };
  const ring=(y)=>[at(y,-1,-1),at(y,-1,1),at(y,1,1),at(y,1,-1)];
  for(let j=0;j<3;j++){
   const ys=[-1,1.3,H-2.25,H],A=ring(ys[j]),B=ring(ys[j+1]);
   for(let f=0;f<4;f++)m.q(A[f],A[(f+1)%4],B[(f+1)%4],B[f],stone,37)
  }
  m.box(side*10.76,H,z,1.51,.22,1.94,0xbbb8ac);
  m.box(side*11.44,-5.6,z,2.65,9.95,3.35,stone,37);
  m.box(side*11.44,-10.65,z,4.25,1.05,5.1,0x6e706c);
  // Stay heads use individual forged sockets and flat red cables, not a solid red web.
  for(const d of [-1,1])for(let i=0;i<8;i++){
   const y=H-1.05-i*1.46,tx=mix(11.38,10.76,clamp((y+.3)/(H+.3),0,1))*side;
   const az=z+d*(52-i*6.22),start=[tx,y,z+d*1.035],end=[side*11.14,1.06,az];
   m.box(tx,y,z+d*1.075,.51,.39,.17,steel);
   m.box(tx,y,z+d*1.185,.21,.22,.13,0x8f8276);
   const mid=add(mul(start,.52),mul(end,.48));
   // Two straight sections are sufficient to follow a curved deck; the
   // final segment exits the anchor above the parapet, beyond the road.
   beam(m,start,mid,.124,.124,stay);beam(m,mid,end,.124,.124,stay);
   m.box(side*11.19,.98,az,.52,.25,.58,steel);
   m.box(side*11.17,1.17,az,.28,.19,.35,0x784033);
  }
 }
 m.box(0,H-5.25,z,19.5,1.65,2.08,stone,37);
 m.box(0,H-6.13,z,19.4,.18,1.96,0x62605a);
 m.box(0,H-4.35,z,19.9,.17,2.16,0xb7b3a4);
}
function passUtilities82(m,k){
 const absolute=k*120;
 if(!isJourney()&& !varzob82(absolute+60))return;
 if((isJourney()&&absolute>2150&&absolute<9600||varzob82(absolute+60))&&!mountainBridge82(absolute+60)){
  const x=13.35,z=80;
  m.box(x,3.76,z,.23,8,.23,0x584e43);
  m.box(x,7.46,z,2.8,.16,.21,0x746b60);
  for(const d of [-1,1])m.box(x+d*1.01,7.61,z,.18,.28,.18,0xd0dfd0);
  for(const side of [-1,1]){
   const a=side*1.03+x;
   const segment=z=>[a,7.72-1.15*sin(PI*(z-80)/120)**2,z];
   for(let n=0;n<120;n+=24)beam(m,segment(n),segment(n+24),.044,.044,0x55525b);
  }
 }
}
function coastLandline56(s,w=visualWeights31(s)){
 return mix(120,49,ease(w[4]))
}
// Terrace sites are placed by absolute tile ID so they are stable after
// rebases and independent of the vehicle/traffic random number streams.
function cafeTile67(k){
 const absS=k*120+60;
 return weight82(absS)>.78&&!mountainBridge82(absS)&&wrap(k,5)!==2&&(k===26||k===38||wrap(k,11)===4)
}
function terrainHeight56(x,side,v,w,banks){
  let n=.48+.21*sin(v*.023+side*3+x*.038)+.19*sin(v*.054+x*.11)+.095*cos(v*.121-x*.15)+.085*sin(v*.33+side*x);
  // Distance to a ridge shapes the horizon independently of close-cut detail.
  // Slow folds give real high/low silhouettes across successive terrain tiles.
  const fold=.46*sin(v*.0104+side*.8)+.29*sin(v*.0062-x*.017)+.18*cos(v*.021+x*.011);
  let peak=pow(max(0,x-12),1.03)*(.064+n*.49)+1.25+ease((x-67)/81)*(20+43*fold);
  const alpine=cfg.tour60&&!isJourney()&&!varzob82(v)&&city60(v)===1;
  const ridges=alpine?ease((x-46)/130)*(21+76*abs(sin(v*.007+x*.006+side)) + 36*pow(abs(sin(v*.017-x*.016)),3)):0;
  peak+=ridges;
  let dune=(.54+.24*sin(v*.043+x*.081)+.22*sin(v*.024-x*.087))*min(16,(x-10)*.31);
  let hill=max(x-19,0)*(.16+.39*n);
  let h=-.31+(w[1]*peak+w[2]*dune+w[3]*hill+w[4]*(side<0?hill:0))*clamp((x-10)/5,0,1);
  if(banks){
   if(side<0){
    const shoulder=ease((x-10.6)/3),rock=max(0,x-12)*(1.04+.6*n)+max(0,min(x-13,9))*(.85+.33*sin(v*.17)+.2*cos(v*.47));
    // Nearby fractured cutting. Alternating strata at different heights avoid
    // the flat repeating diagonal facets of the old smooth embankment.
    const layer=.53*sin(v*.071+x*.28)+.27*cos(v*.131-x*.29);
    h=mix(h,-.25+shoulder*(rock+2.3*n+3.1*layer*ease((x-12)/7)),banks.valley*.96);
    if(cafeTile67(floor(v/120))){
     const z=wrap(v,120),shelf=ease((x-11.6)/2.1)*ease((28-x)/4)*ease((z-22)/9)*ease((82-z)/9);
     h=mix(h,-.16+.18*sin(z*.071),shelf);
    }
   }else if(x>11){
    // Floodplain rolls into an irregular forested hillside. Intersecting
    // drainage gullies prevent the old single striped diagonal slope.
    const d=max(0,x-banks.b),upland=ease(d/16),ridge=.52*sin(v*.038+x*.084)+.33*sin(v*.017-x*.123)+.20*cos(v*.071+x*.071);
    const flat=-.34+max(0,x-23)*(.125+n*.13)+upland*(3.35*ridge+1.85*sin(x*.058-v*.013));
    h=mix(h,flat,max(banks.valley,banks.lake));
    const left=ease((x-banks.a+7)/5.5),right=ease((banks.b+12-x)/8);
    h=mix(h,banks.y-1.45,left*right*banks.fade)
   }
  }
  if(cfg.tour60&&!isJourney()&&!varzob82(v)){
   const [A,B,t]=visualTransition31(v);
   const regionWeight=id=>(A===id?1-t:0)+(B===id?t:0);
   const heritage=regionWeight(8),rural=regionWeight(10);
   // Mountain chain behind the city and rolling open rural horizon. No near
   // road terrain moves; the road itself and geometry stations are unchanged.
   const mountain=ease((x-73)/132)*(55+95*pow(abs(sin(v*.008+x*.005+side*.4)),2)+43*abs(sin(v*.019-x*.009)));
   h+=heritage*mountain+rural*ease((x-32)/180)*(5+15*n+11*fold);
  }
  // Buildable Tokyo shelves and the gentle coastal landform share the same
  // absolute-space height sampler as the neighbouring terrain tiles.
  const tokyo=w[5]||0,shelf=ease((122-x)/48),coastal=w[4],shore=coastLandline56(v,w);
  h=mix(h,-.30+.32*sin(v*.022)*ease((x-13)/11)+max(0,x-82)*.014,tokyo*shelf*.94);
  const coast=side>0?-.33-1.48*ease((x-26)/max(12,shore-24))-1.2*ease((x-shore)/65):
     -.24+.40*sin(v*.019+x*.046)*ease((x-11)/15)+max(0,x-42)*.023;
  h=mix(h,coast,coastal*.94);
  return h
 }
// Use the same cross-section on both sides of a river/lake transition.
const terrainGrid56=[10.025,12,16,20,23,29,35,41,49,59,71,85,105,129,149,208,290,398];
function terrainVergeHeight56(x,side,v,w,banks){
 if(extraTour58())return worldGround58(v,x,side);
 const h=terrainHeight56(x,side,v,w,banks);
 // The wall footing covers the small clearance above the inner terrain seam.
 return x<=10.03?-.32:x<=12?min(h,.12):h
}
function scenery56(m,side,k,type){
 if(extraTour58())return skyTerrain58(m,side,k);
 // The same height function at the end of one piece and start of the next
 // keeps snow banks, sand and jungle hills continuous as the origin moves.
 const xs=terrainGrid56;
 let prior=null;
 for(let a=0;a<=10;a++){
  const z=a*12,v=k*120+z,banks=riverBanks82(v),wv=visualWeights31(v);
  const row=xs.map(x=>[side*x,terrainVergeHeight56(x,side,v,wv,banks),z]);
  if(!prior){prior=row;continue}
  const mid=v-6,w=visualWeights31(mid),valley=weight82(mid),lake=isJourney()?(riverBanks82(mid)?.lake||0):0;
  const shore=coastLandline56(mid,w);
  for(let i=0;i<xs.length-1;i++){
   const p=prior[i],q=row[i],r=row[i+1],s=prior[i+1];
   let c=[0,1,2].map(j=>w[0]*.28+w[1]*[.86,.924,1][j]+w[2]*[1,.711,.38][j]+w[3]*[.175,.39,.206][j]+w[4]*(side>0?[.95,.81,.58][j]:[.24,.46,.29][j]));
   if(valley||lake)for(let n=0;n<3;n++)c[n]=mix(c[n],[.38,.52,.30][n],max(lake*.69,valley*.89));
   if(w[5]>.15){
    const tint=side<0?[.23,.28,.34]:[.28,.34,.39];
    for(let j=0;j<3;j++)c[j]=mix(c[j],tint[j],w[5]*.86)
   }
   if(side<0&&valley&&xs[i]>=12){
    const warmth=valley*ease((xs[i]-11)/5),elev=(p[1]+q[1]+r[1]+s[1])*.25;
    for(let n=0;n<3;n++)c[n]=mix(c[n],[.60,.51,.41][n],warmth);
    const distant=ease((xs[i]-72)/77)*ease((elev-44)/99),snow=distant*ease((elev-160)/95);
    for(let n=0;n<3;n++)c[n]=mix(mix(c[n],[.43,.47,.48][n],distant*.69),[.83,.88,.91][n],snow*.83)
   }
   // Green foothills instead of rock texturing on the bank opposite the cutting.
   // Only the stony edge of the river keeps some rock shading.
   let rock=w[1];
   if(side>0&&valley>.05){
    const X=(xs[i]+xs[i+1])*.5,bank=riverBanks82(mid),d=bank?X-bank.b:X-28;
    const woods=ease((d-1.4)/4.7)*(1-ease((X-102)/160))*valley;
    const patch=.48+.28*sin(mid*.044+X*.051)+.21*cos(mid*.018-X*.097);
    const ground=[.25+.075*patch,.36+.10*patch,.17+.06*patch];
    for(let n=0;n<3;n++)c[n]=mix(c[n],ground[n],woods*.93);
    const shale=bank?max(0,1-abs(d)/4.5):0;
    rock*=1-valley*.96*(1-shale*.55);
   }
   if(cfg.tour60&&!isJourney()&&!varzob82(mid)){
    const [A,B,t]=visualTransition31(mid);
    const weight=id=>(A===id?1-t:0)+(B===id?t:0);
    const far=ease((xs[i]-72)/96)*weight(8),elevation=(p[1]+q[1]+r[1]+s[1])*.25;
    const snow=far*ease((elevation-48)/100);
    for(let n=0;n<3;n++)c[n]=mix(mix(c[n],[.42,.47,.51][n],far),[.84,.89,.93][n],snow);
    rock=max(rock,far*.97);
    const rural=weight(10);
    for(let n=0;n<3;n++)c[n]=mix(c[n],[.46,.47,.24][n],rural*.91);
   }
   const uv=[rock,w[2],rock,w[2]];
   c.push(1);
   // Broad patches add colour variation without noisy roadside textures.
   const patch=.56+.14*sin(mid*.071+side+xs[i]*.18)+.21*cos(mid*.028-xs[i]*.12);
   const shade=.90+.20*patch;
   c[0]*=shade+.065*(w[2]+w[4]);c[1]*=shade+.12*w[3];c[2]*=shade+.055*w[1];
   const material=side>0&&w[4]>.18&&xs[i]>=shore-.001?23:30;
   if(i===0){
    // Asphalt and retaining wall are both sampled every 3m. The dense inner
    // edge shares those stations; a fan meets the coarser terrain at x=12.
    const inner=[p];
    for(let n=3;n<=9;n+=3)inner.push([side*xs[0],-.32,z-12+n]);
    inner.push(q);
    for(let n=0;n<4;n++){
     const next=inner[n+1],outer=n<2?s:r;
     m.q(inner[n],next,outer,outer,c,material,uv)
    }
    m.q(inner[2],r,s,s,c,material,uv)
   }else{
    m.q(p,q,r,r,c,material,uv);m.q(p,r,s,s,c,material,uv)
   }
  }
  prior=row
 }
 // Sparse vegetation from the neighbouring biome on the shared verge.
 let oldSeed=seed;
 const railCrossing=railSite60(k);
 for(let i=0;i<8;i++){
 let z=i*15+7;if(railCrossing&&abs(z-60)<17)continue;
 const w=visualWeights31(k*120+z),x=side*(type?17.5:19.8);
 for(let id=1;id<=4;id++){
 if(id===type||w[id]<=.055||!visualProp31(k,z+id*.51,side,w[id]*.91))continue;
 if(id===1)fir56(m,x,z,4+6*w[id]);
 else if(id===2)cactus56(m,x,z,2+3*w[id]);
 else palm56(m,x,z,5+6*w[id])
 }
 }
 seed=oldSeed;
 if(type===0)return;
 if(type===1){
  const bridge=mountainBridge82(k*120+60);
  for(let i=0;i<13;i++){
   const z=i*9+3+rnd()*3,x=13.2+rnd()*8,h=5+rnd()*8,bank=riverBanks82(k*120+z);
   if(!visualProp31(k,z,side,visualWeights31(k*120+z)[1]))continue;
   if(side<0&&cafeTile67(k)&&z>24&&z<86)continue;
   if(bank&&side>0){
    if(bank.valley>.28)continue; // worldPass67 builds varied, dense stands.
    if(!bridge&&i%3!==0&&x+h*.19<bank.a){
     if(bank.valley>.25)riverPoplar(m,k,z,x,h*1.19);else jungle56(m,x,z,h*.79)
    }
    if(i%3===0){
     const x=bank.b+7+rnd()*3;
     if(bank.valley>.25){
      riverPoplar(m,k,z,x,1.5*h);
      riverPoplar(m,k,z+5.1,x+5,1.28*h);
      riverPoplar(m,k,z+8.8,x+4,.9*h);
      riverPoplar(m,k,z+2.7,x+2.6,1.14*h)
     }else jungle56(m,x,z,h*.87)
    }
   }else if(!bridge&&bank&&i%2===0)jungle56(m,side*(12.9+rnd()*2),z,h);
   else if(!bridge&&(!(cfg.tour60&&city60(k*120+z)===1&&side>0)||i%4===0))fir56(m,side*x,z,h)
  }
  if(!bridge)for(let i=0;i<5;i++){
   m.box(side*10.47,1.38,12+i*24,.103,2.7,.103,0xff4624,6);
   m.box(side*10.47,2.28,12+i*24,.12,.32,.12,0xffffff,6)
  }
 }else if(type===2){
  for(let i=0;i<3;i++){const z=i*40+21,w=visualWeights31(k*120+z)[2];if(visualProp31(k,z,side,w))mesa56(m,side*(53+rnd()*60),z,18+rnd()*23,(27+rnd()*59)*(.56+.44*w))}
  for(let i=0;i<8;i++){const z=i*15+5;if(visualProp31(k,z,side,visualWeights31(k*120+z)[2]))cactus56(m,side*(12.6+rnd()*5),z,2.4+rnd()*3.4)}
 }else if(type===3){
  for(let i=0;i<19;i++){const z=i*6+3,w=visualWeights31(k*120+z)[3];if(visualProp31(k,z,side,w)){const x=side*(19+rnd()*13),h=(14+rnd()*18)*(.64+.36*w);jungle56(m,x,z,h,true);if(i%4===0)vines68(m,x,z,h,k)}}
  for(let i=0;i<9;i++){
   const z=i*13+6;if(!visualProp31(k,z,side,visualWeights31(k*120+z)[3]))continue;
   palm56(m,side*(12+rnd()*5),z,8+rnd()*9);
   jungle56(m,side*(11.8+rnd()*3),z+4,3.7+rnd()*4,true);
   const xx=13.15+1.35*hashBeauty56(k,i+73),zz=z+1.7,y=terrainSample67(k*120+zz,side,xx)-.07;
   jungleFloor67(m,side*xx,zz,y,1.29+1.20*hashBeauty56(k,i+12),k*37+i+side)
  }
 }else{
  for(let i=0;i<(side<0?11:3);i++){const z=6+i*(side<0?10:42);if((!railCrossing||abs(z-60)>=17)&&visualProp31(k,z,side,visualWeights31(k*120+z)[4]))palm56(m,side*(13+rnd()*7),z,8+rnd()*7)}
  if(cfg.tour60&&city60(k*120+60)===4)return; // Authored Miami beach and street.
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
function gallery58(m,sealed=false){
 let concrete=sealed?0x474a50:0x545f72;
 // Split at the same three-metre stations as the road. Long chords
 // would cut through the inner lanes on bends and crests.
 for(let z=16.5;z<105;z+=3){
  m.box(0,7.65,z,24,.89,3,concrete);
  m.box(-11.12,3.4,z,1,7.65,3,concrete);
  if(sealed)m.box(11.12,3.4,z,1,7.65,3,concrete);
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

  const portal=60+side*45.11;
  m.box(0,7.69,portal,23.97,.16,.12,0xffbc65,6);
  if(sealed){
   m.box(0,8.42,portal,27.2,1.13,2.5,0x6d716a);
   for(const wall of [-1,1]){
    m.box(wall*12.15,3.85,portal,2.3,7.7,2.3,0x6d716a);
    for(let j=0;j<3;j++)m.box(wall*(11.9+j*.31),1.5+j*.62,portal+side*1.19,.25,.5,.06,0xffb94a,6);
   }
  }
 }
}
function covered58(s){
 if(tunnel(s))return true;
 let metres=distanceBase+s;
 if(landscape()&&extraTour58())return tourCover58(metres);
 return landscape()&&!mountainBridge82(metres)&&zoneAt(metres)===1&&wrap(floor(metres/120),5)===2&&abs(wrap(metres,120)-60)<45
}

// Fade in both directions, including before the portal. Absolute distance
// keeps the same gallery when the local coordinate origin moves.
function shelter67(s){
 if(!layout)return ease((178-abs(wrap(s)-1020))/115);
 if(!landscape())return 0;
 let m=s+distanceBase;
 if(extraTour58())return tourShelter58(m);
 const center=300+600*Math.round((m-300)/600);
 if(mountainBridge82(center)||zoneAt(center)!==1)return 0;
 return ease((105-abs(m-center))/87)
}

// Set dressing only: deterministic roadside props share the existing tile mesh.
// Profiles: generic biomes 0..4, world tour 5..11, Journey 12..17, Varzob 18.
const vergeProfiles53=[
 ['city',0xdf754b,0x538c89],['alpine',0xc4664d,0xf0f7ff],['desert',0xdf8a32,0xb07658],
 ['jungle',0x7c9d37,0xe6a445],['coast',0x36b5be,0xf4a550],
 ['tokyo',0xe45d80,0x62d4ee],['alpine',0xae473d,0xf0f6ff],['dubai',0xd9ae64,0x75c0bd],
 ['dushanbe',0x33a97f,0xffc36d],['miami',0xe6779b,0x4cc4bc],['autobahn',0x3e85bd,0xffba59],
 ['norway',0xb64b3d,0x92bad5],['dushanbe',0x339b7c,0xffb75e],['varzob',0x63834b,0xe1a052],
 ['orchard',0x86ab50,0xd28b53],['alpine',0xb66148,0xe2eafa],['lake',0x329b98,0xe9b478],
 ['khujand',0x4084a1,0xf5ba71],['varzob',0x63834b,0xe1a052]
];
function vergeRegion53(s){
 if(isJourney())return 12+stageAt(s);
 return varzob82(s)?18:visualRegion31(s)
}
function vergeAt53(k,z,side){
 const s=k*120+z;
 const [a,b,t]=visualTransition31(s,vergeRegion53,330);
 const hash=(Math.imul(k*17+Math.round(z)*37+side*387+233,195377)^0x9e3779b9)>>>0;
 return {id:(hash%997)/997<t?b:a,variation:(hash>>>12)%7}
}
function terrainSample67(s,side,q){
 const start=floor(s/12)*12,end=start+12;
 const w0=visualWeights31(start),w1=visualWeights31(end),t=(s-start)/12;
 const bank0=riverBanks82(start),bank1=riverBanks82(end),stations=terrainGrid56;
 const i=stations.findIndex(v=>v>=q);
 const h=(x,v,w,bank)=>terrainVergeHeight56(x,side,v,w,bank);
 if(i<1)return mix(h(q,start,w0,bank0),h(q,end,w1,bank1),t);
 const a=stations[i-1],b=stations[i],u=(q-a)/(b-a),h0=h(a,start,w0,bank0),h1=h(b,end,w1,bank1);
 // Match the terrain triangles, not the idealized continuous sampler.
 return u<t?h0+t*(h(a,end,w1,bank1)-h0)+u*(h1-h(a,end,w1,bank1)):
  h0+t*(h1-h(b,start,w0,bank0))+u*(h(b,start,w0,bank0)-h0)
}
function vergeGround53(k,z,side,x,span){
 const s=k*120+z,bank=riverBanks82(s);
 if(side>0&&bank&&x+span>bank.a-1.35&&x-span<bank.b+1.35)return null;
 const a=terrainSample67(s,side,x-span),b=terrainSample67(s,side,x+span);
 if(abs(a-b)>2.3)return null;
 return min(a,b)-.07
}
function vergeDetails53(m,k,fixed=null){
 const bridge=fixed===null&&mountainBridge82(k*120+60);
 if(bridge)return;
 // No extra draw calls or textures. Use low-poly clusters and break up their rhythm.
 for(const side of [-1,1])for(let j=0;j<3;j++){
  const z=17+38*j+5*sin(k*7.1+j*2.6+side);
  if(fixed===null&&zoneAt(k*120+60)===1&&wrap(k,5)===2&&z>12&&z<109)continue;
  if(fixed===null&&side<0&&cafeTile67(k)&&z>20&&z<87)continue;
  const {id,variation:v}=fixed===null?vergeAt53(k,z,side):{id:fixed,variation:wrap(k*3+side+j,7)};
  const [kind,accent,trim]=vergeProfiles53[id];
  const hero=j===wrap(k+(side>0?2:0),3);
  const urban=['city','tokyo','dushanbe','khujand','autobahn'].includes(kind);
  const x=kind==='tokyo'?(hero?14.82:11.96):urban?17.7:13.7+(v%3)*.7;
  const ground=fixed===null?vergeGround53(k,z,side,x,1.47):.28;
  if(ground===null)continue;
  const y=urban?max(.27,ground):ground;
  const bx=(dx,h,dz,w,H,l,c,map=0)=>m.box(side*(x+dx),y+h,z+dz,w,H,l,c,map);
  const sign=(dx,h,dz,w,H,c)=>{
   const X=side*(x+dx);
   m.q([X,y+h,z+dz-side*w/2],[X,y+h,z+dz+side*w/2],[X,y+h+H,z+dz+side*w/2],[X,y+h+H,z+dz-side*w/2],c,6);
  };
  if(!hero){
   if(urban){
    bx(.35,.21,0,1.44,.42,3.4,0x54545f);
    bx(.35,.43,0,1.31,.09,3.29,kind==='tokyo'?0x4e6654:0x456b47);
    bx(-.25,.72,0,.25,1.13,.34,0x414750);
    sign(-.38,.84,0,.28,.20,trim);
    if(kind==='tokyo'&&v%2)tokyoSign31(m,side*(x-.39),y+1.13,z,1.9,.73,wrap(k+j+v,14),side);
   }else{
    // Low roadside clusters in between shelters, not another row of identical huts.
    const stone=id===1||id===6||id===11||id===15?0xc3ccd2:id===2||id===7?0xb58a63:0x6d8265;
    for(const dz of [-3,1,4]){
     const X=side*(x+.28*sin(dz+k)),h=.32+.23*abs(sin(dz+k));
     beam(m,[X-.38,y+.05,z+dz],[X+.42,y+h,z+dz+.35],.42,.33,stone);
    }
    bx(-.48,.48,0,.12,1.08,.12,accent);sign(-.55,.73,0,.18,.18,trim)
   }
   continue
  }
  if(kind==='tokyo'){
   for(let n=-3;n<=3;n++){
    bx(-1,2.51,n*.94,.05,.66,.06,0x363142);
    bx(-1,2.12,n*.94,.34,.47,.32,n%2?0xfe6338:0xffbc70,6)
   }
   // Warm street level instead of isolated full-height neon blocks.
   bx(0,.14,0,2.25,.26,8.8,0x55515f);bx(.32,1.35,0,.13,2.55,7.6,0x303747);
   for(const d of [-1,1])bx(-.38,1.45,d*3.22,.20,2.8,.2,0x4b4b53);
   bx(0,2.91,0,2.48,.23,8.2,0x383344);
   bx(-1.25,2.78,0,.035,.076,7.75,trim,6);
   for(let d=-1;d<=1;d++){
    sign(.23,.38,d*2.42,1.65,1.69,d===0?0xffc88e:accent);
    bx(-.62,.22,d*2.3,.5,.32,.82,0x866254)
   }
   tokyoSign31(m,side*(x-1.27),y+2.98,z,5,.85,wrap(k+j+v,14),side);
  }else if(kind==='city'||kind==='dushanbe'||kind==='khujand'){
   // Planters, benches and patterned awnings keep the base of the skyline inhabited.
   bx(0,.22,0,2.28,.45,5.3,kind==='city'?0x677279:0xc0a47f);
   bx(0,.48,0,2,.09,4.94,kind==='khujand'?0x4f867a:0x567043);
   for(const dz of [-1.57,0,1.57])bx(0,.64,dz,1.20,.20,.65,accent);
   bx(-1,.58,4,.54,.12,2.8,0xa9774c);
   for(const dz of [3,5])bx(-1,.32,dz,.15,.51,.17,0x465356);
   if((k+j+v)%3!==1){
    for(const dz of [-2.55,2.55])bx(.46,1.58,dz,.13,2.95,.14,0x526064);
    for(let n=-2;n<=2;n++)bx(.15,3.07,n*1.03,2.15,.17,1.02,n%2?0xf9e1b3:accent);
    sign(-.94,2.78,0,4.95,.11,trim);
    if(kind==='khujand'||kind==='dushanbe'){
     const X=side*(x-.96),th=kind==='khujand'?.42:.61;
     for(const d of [-1,1]){
      bx(-.96,1.01,1.2*d,.15,2.07,.15,0x866a47);
      bx(-.96,2.49,1.2*d,.1,.98,.1,trim)
     }
     const arch=t=>[X,y+2.02+th*sin(t),z+1.2*cos(t)];
     for(let i=0;i<6;i++){
      beam(m,arch(i*PI/6),arch((i+1)*PI/6),.13,.15,trim,6);
     }
    }
   }
  }else if(kind==='alpine'||kind==='norway'||kind==='varzob'){
   // Recessed timber shelters, snow caps and reflectors; a stone rest wall in Varzob.
   const wood=kind==='varzob'?0x96856e:accent,roof=kind==='varzob'?0x66544b:0xf1f9ff;
   bx(.28,1.26,0,1.75,2.65,5.75,wood);
   bx(.17,2.69,0,2.24,.31,6.1,roof);
   for(const d of [-1,1]){
    const ridge=[side*(x+.17),3.52+y,z+d*3.24];
    for(const e of [-1,1]){
     const foot=[side*(x+.17+e*1.42),y+2.66,z+d*3.24];
     beam(m,ridge,foot,.14,.17,wood);
     if(d===1)m.q(ridge,foot,[foot[0],foot[1],z-3.24],[ridge[0],ridge[1],z-3.24],roof)
    }
    bx(-.95,1.33,d*2.65,.16,2.89,.17,0x644338);
    bx(-.66,1.52,d*1.69,.14,1.04,1.28,0x4a3829)
   }
   bx(-.69,1.06,0,.09,1.25,1.83,0x614f47);
   sign(-.706,1.23,-1.69,1.04,.69,kind==='varzob'?0xffcb82:0xffd5a2);
   sign(-.706,1.23,1.69,1.04,.69,0xffd5a2);
   for(const dz of [-5,5]){
    bx(-.65,.58,dz,.13,1.19,.13,0x595a59);
    sign(-.72,.81,dz,.16,.23,trim)
   }
  }else if(kind==='desert'||kind==='dubai'){
   const stone=kind==='dubai'?0xd8b18c:0xb37855;
   for(const dz of [-4.4,4.4]){
    bx(0,1.29,dz,.29,2.94,.32,stone);
    for(const d of [-1,1])beam(m,[side*x,y+1.9,z+dz],[side*(x+d*1.09),y+2.73,z+dz],.13,.14,0x754929)
   }
   for(let n=-2;n<=2;n++)bx(0,2.77,n*1.84,2.56,.17,1.84,n%2?0xe5c293:accent);
   bx(.29,.46,0,1.4,.68,5.8,stone);bx(.29,.82,0,1.53,.11,5.97,trim);
   sign(-1.284,2.64,0,8.8,.10,0xffc177);
   for(const dz of [-5.9,6.4])bx(.08,.26,dz,.75,.52,.75,stone);
  }else if(kind==='jungle'||kind==='orchard'){
   for(const dz of [-4,0,4]){
    bx(0,.43,dz,.18,.94,.22,0x785e46);
    bx(.61,.45,dz,.22,.89,.23,0x785e46);
    const X=side*x;
    // Paired crossed leaves reuse the cutout atlas already in memory.
    for(const d of [-1,1]){
     m.q([X-1.08,y+.24,z+dz-d],[X+1.08,y+.24,z+dz+d],[X+1.08,y+2.22,z+dz+d],[X-1.08,y+2.22,z+dz-d],accent,19,[0,1,1,0]);
    }
   }
   bx(.7,.81,0,.10,.14,9.2,0x9f825c);
   for(const d of [-1,1])beam(m,[side*x,y+.88,z+d*4],[side*x,y+.31,z],.1,.1,0xb59263);
   if(kind==='orchard')sign(.62,.89,0,3.2,.24,trim);
  }else if(kind==='coast'||kind==='miami'||kind==='lake'){
   bx(.22,.28,0,2.15,.22,9.5,kind==='lake'?0x9b7956:0xceb18b);
   bx(.67,.74,0,.115,.13,9.5,0xefe4d1);
   for(const dz of [-4.5,-1.5,1.5,4.5])bx(.67,.61,dz,.11,1.21,.14,0xebe7d8);
   bx(-.31,.45,0,.52,.12,3.4,0xa97c58);
   for(const dz of [-2.6,2.6])bx(0,1.25,dz,.13,2.4,.13,0xefe4d1);
   bx(0,2.53,0,2.5,.16,5.6,accent);
   bx(-1.19,2.42,0,.075,.12,5.6,trim);
   sign(-1.24,2.34,0,4.7,.073,0xffdbaf);
  }else{ // Autobahn maintenance pull-off.
   bx(.18,.27,0,2.4,.37,10.7,0x697480);
   for(const dz of [-4,4])bx(.92,1.25,dz,.20,2.54,.18,0x747f87);
   bx(.92,2.3,0,.14,.67,8.7,accent);sign(.837,2.44,0,8.1,.08,0xf3f8ff);
   for(const dz of [-4,0,4]){
    bx(-.64,.55,dz,.22,.88,.22,0x45535b);
    sign(-.754,.78,dz,.22,.17,trim);
   }
  }
 }
}

// Scene-scale compositions live in the tile batch: contiguous foreground,
// recognizable silhouettes in the middle distance and a clear horizon.
// Historic-style ornamental city gateway. The lowest cross-road stonework
// is above truck height; geometry outside the driving corridor is grounded.
function nativePortal67(m,z,c,turquoise){
 const D=1.2;
 for(const side of [-1,1]){
  const x=side*16.1;
  m.box(x,.64,z,4.25,1.22,4.08,0xac9172,37);
  m.box(x,4.73,z,3.47,7.10,3.43,c,37);
  m.box(x,8.16,z,4.15,.47,3.96,turquoise);
  m.box(x,8.56,z,3.68,.36,3.53,0xf2d8ac);
  for(let j=0;j<4;j++){
   const y=1.7+j*1.48;
   m.box(x,y,z-D-.64,2.89,.15,.12,0xc0a17d);
   m.box(x,y,z-D-.73,1.43,.78,.12,turquoise);
   m.box(x,y,z-D-.81,.62,.42,.06,0x99b2a3);
  }
  // Stone outer pilasters and a subtle inset tile stripe.
  for(const e of [-1,1]){
   m.box(x+e*1.40,4.75,z-D-.48,.28,6.89,.17,0xe0c49d,37);
   m.box(x+e*1.39,6.95,z-D-.59,.15,2.12,.055,turquoise)
  }
 }
 const A=(t,outer)=>{
  // A pointed arch profile, softening near its springing.
  const sn=sin(t),r=outer?15.0:14.17;
  return [r*cos(t),7.92+(outer?5.42:4.46)*pow(max(0,sn),.81),z];
 };
 for(let j=0;j<20;j++){
  const t=j*PI/20,u=(j+1)*PI/20,a=A(t,false),b=A(u,false),c0=A(u,true),d=A(t,true);
  const p=(v,w)=>[v[0],v[1],v[2]+w];
  for(const q of [-D,D])m.q(p(a,q),p(b,q),p(c0,q),p(d,q),j%2?c:0xd9bf98,37);
  m.q(p(a,-D),p(b,-D),p(b,D),p(a,D),0xb7916f,37);
  m.q(p(d,-D),p(c0,-D),p(c0,D),p(d,D),0xccac83,37);
  beam(m,p(d,-D-.06),p(c0,-D-.06),.14,.14,turquoise);
 }
}
// Rolling fields with distant fixed wind turbines (authored farmland ribbon).
function autobahnFields67(m,k){
 const grass=0x9c8d49,straw=0xc6aa65;
 for(const side of [-1,1]){
  // Ground is sampled at each corner, so fields don't float above the hill.
  for(let row=0;row<5;row++){
   const x1=38+row*13,x2=x1+12.7;
   for(let z=3;z<118;z+=19){
    let e=min(119,z+18.7);
    let p=(x,t)=>[side*x,terrainSample67(k*120+t,side,x)+.018,t];
    m.q(p(x1,z),p(x2,z),p(x2,e),p(x1,e),row%2?grass:straw,55,[0,0,3,5])
   }
  }
  if(wrap(k+side,3)!==0)continue;
  const x=side*(68+hashBeauty56(k,side)*18),z=39+hashBeauty56(k,side+10)*40,y=terrainSample67(k*120+z,side,abs(x));
  m.at([x,y-.42,z]);frustum56(m,0,0,0,1.1,.47,32.5,0xd0d3cd,8);
  const yaw=side*.58+.47,top=[0,32.55,0],blade=(a,r,v)=>[r*cos(a)*cos(yaw)+v*sin(yaw),32.55+r*sin(a),-r*cos(a)*sin(yaw)+v*cos(yaw)];
  const hub=[0,32.55,.38];m.box(0,32.55,0,1.87,1.62,3.08,0xe3e4df);
  for(let j=0;j<3;j++){
   const a=.77+TAU*j/3;
   m.q(blade(a-.1,1.1,-.44),blade(a-.017,13.9,.13),blade(a+.017,13.9,.12),blade(a+.10,2.1,.3),0xe5e6e0,14);
   beam(m,hub,blade(a,2.1,.2),.19,.25,0xaeb5b2)
  }
  m.at();
 }
}
// Physical sign meshes: a compact vector alphabet avoids a new raster
// atlas or changes to the existing Japanese storefront/sign textures.
const routeLetters68={
 A:[14,17,17,31,17,17,17],B:[30,17,17,30,17,17,30],C:[14,17,16,16,16,17,14],
 D:[30,17,17,17,17,17,30],E:[31,16,16,30,16,16,31],F:[31,16,16,30,16,16,16],
 G:[14,17,16,23,17,17,14],H:[17,17,17,31,17,17,17],I:[31,4,4,4,4,4,31],
 J:[7,2,2,2,2,18,12],K:[17,18,20,24,20,18,17],L:[16,16,16,16,16,16,31],
 M:[17,27,21,21,17,17,17],N:[17,25,21,19,17,17,17],O:[14,17,17,17,17,17,14],
 P:[30,17,17,30,16,16,16],Q:[14,17,17,17,21,18,13],R:[30,17,17,30,20,18,17],
 S:[15,16,16,14,1,1,30],T:[31,4,4,4,4,4,4],U:[17,17,17,17,17,17,14],
 V:[17,17,17,17,17,10,4],W:[17,17,17,21,21,27,17],X:[17,17,10,4,10,17,17],
 Y:[17,17,10,4,4,4,4],Z:[31,1,2,4,8,16,31], ' ':[0,0,0,0,0,0,0]
};
const worldNames68=['TOKYO','ALPS','DUBAI','DUSHANBE','MIAMI','AUTOBAHN','NORWAY','LAS VEGAS','SCOTLAND','HONG KONG','ARIZONA','ICELAND','AMALFI','ROTTERDAM'];
function roadName68(s){
 if(isJourney())return ['DUSHANBE','VARZOB','TAKOB','ANZOB','ISKANDARKUL','KHUJAND'][stageAt(s)]||'JOURNEY';
 if(varzob82(s))return 'VARZOB';
 return cfg.tour60?worldNames68[city60(s)]||'STREET DRIVER':['CITY','ALPINE','DESERT','JUNGLE','COAST'][zoneAt(s)]
}
function signText68(m,word,x,y,z,width,height,col=0xf2f2e6){
 const unit=Math.min(height/7,width/(word.length*6)),left=x-word.length*6*unit*.5,top=y+unit*3.5;
 for(let i=0;i<word.length;i++){
  const glyph=routeLetters68[word[i]]||routeLetters68[' '];
  for(let r=0;r<7;r++)for(let a=0;a<5;){
   if(!(glyph[r]&(16>>>a))){a++;continue}
   let b=a+1;while(b<5&&(glyph[r]&(16>>>b)))b++;
   const X=left+(i*6+a)*unit,XX=left+(i*6+b)*unit,Y=top-r*unit;
   m.q([X,Y-unit*.90,z],[XX-.02*unit,Y-unit*.90,z],[XX-.02*unit,Y,z],[X,Y,z],col,46);a=b
  }
 }
}
function roadGround68(k,z,side,x){
 const s=k*120+z;
 return extraTour58()?worldGround58(s,x,side):terrainSample67(s,side,x)
}
function guideBoard68(m,k,z,word,type){
 const x=13.9,w=3.72,ground=roadGround68(k,z,1,x),Y=1.95+ground;
 const bg=type===1?0x28537b:type===4?0x76553d:0x255747,edge=0xe4e7da;
 // Two metal posts touch terrain, outside the driving rail.
 for(const d of [-1,1])m.box(x+d*1.13,ground+1.03,z,.095,2.22,.10,0x737b7b,36);
 m.box(x,Y,z,w+.13,1.22,.18,0x424c50,36);
 m.box(x,Y,z-.11,w,1.10,.044,bg,46);
 for(const d of [-1,1]){
  m.box(x,Y+d*.514,z-.14,w-.05,.032,.015,edge,46);
  m.box(x+d*(w/2-.035),Y,z-.14,.032,1.0,.015,edge,46)
 }
 signText68(m,word,x-.18,Y+.08,z-.165,w-.72,.48);
 const X=x+w/2-.46;
 // Up arrow: real route continuation, not an invented distance.
 m.box(X,Y-.24,z-.164,.072,.34,.016,edge,46);
 m.q([X-.16,Y-.11,z-.17],[X+.16,Y-.11,z-.17],[X,Y+.11,z-.17],[X,Y+.11,z-.17],edge,46)
}
function cautionBoard68(m,k,z,type){
 const x=12.48,y=roadGround68(k,z,1,x),Y=y+1.69;
 m.box(x,y+.73,z,.083,1.57,.09,0x777d7b,36);
 m.box(x,Y,z,1.06,1.06,.123,0x3a4144);
 m.box(x,Y,z-.08,.99,.99,.04,0xe7a12c,46);
 // Symbols are made out of thick vector strokes, and reflect at night.
 const col=0x263039;
 const stroke=(a,b,w=.06)=>beam(m,[x+a[0],Y+a[1],z-.116],[x+b[0],Y+b[1],z-.116],w,.036,col);
 if(type===1){ // ice/snowflake
  for(let i=0;i<6;i++){const a=i*TAU/6;stroke([0,0],[.34*cos(a),.34*sin(a)],.05)}
 }else if(type===2){ // blowing sand/dust
  for(let n=-1;n<=1;n++)for(let i=0;i<3;i++)stroke([-.32+i*.20,n*.18+.055*sin(i*2)],[ -.12+i*.20,n*.18+.055*sin((i+1)*2)],.05)
 }else if(type===3||type===4){ // winding road
  stroke([-.13,-.35],[.10,-.08]);stroke([.10,-.08],[-.11,.09]);stroke([-.11,.09],[.15,.34]);stroke([.15,.34],[.11,.14]);stroke([.15,.34],[-.05,.31]);
 }else{ // general bend
  stroke([-.18,-.31],[-.18,.08]);stroke([-.18,.08],[.22,.29]);stroke([.22,.29],[.04,.31]);stroke([.22,.29],[.12,.11])
 }
}
function roadsideReference68(m,k,type){
 const s=k*120+58,local=s-distanceBase;
 if(mountainBridge82(s)||covered58(local)||shelter67(local)>.18)return;
 if(wrap(k,3)===0)guideBoard68(m,k,58,roadName68(s),type);
 else if(wrap(k,3)===1&&type!==0)cautionBoard68(m,k,27,type);
 // Irregular snow banks behind the existing rail; never spill onto asphalt.
 if(type===1&&!riverBanks82(s)){
  for(const side of [-1,1])for(let j=0;j<4;j++){
   const z=12+j*29,x=13.8+hashBeauty56(k,j+side*3)*1.2,y=roadGround68(k,z,side,x);
   const h=.46+.67*hashBeauty56(k,j+49);
   stone67(m,side*x,y-.14,z,.79,.88,h,k*53+j+side,20,0xb9cbd8);
   // Separate packed-snow cap with soft light; the rock remains anchored.
   stone67(m,side*x,y+h*.40,z,.67,.76,h*.61,k*53+j+side+17,0,0xe2edf5)
  }
 }
}
function coastLighthouse68(m,k){
 if(railSite60(k)||wrap(k,11)!==3)return;
 const z=63,x=41.5,ground=roadGround68(k,z,1,x);
 // Rocky promontory is founded below the sampled terrain. No unsupported
 // objects in the sea, and no road or rail changes.
 for(let i=0;i<6;i++){
  const a=i*TAU/6,xx=x+cos(a)*4.2,zz=z+sin(a)*5.4;
  stone67(m,xx,ground-.47,zz,3.7,3.3,2.3+hashBeauty56(k,i),k*71+i,20,0xaa9d87)
 }
 m.box(x,ground+1.08,z,6.2,2.68,6.1,0xbdb3a0,37);
 const base=ground+2.42,H=12.6,r=1.82;
 for(let j=0;j<5;j++){
  const u=j/5,v=(j+1)/5;
  frustum56(m,x,base+H*u,z,r*(1-.32*u),r*(1-.32*v),H/5,j%2?0xbd5b49:0xf0e7cc,12,37)
 }
 frustum56(m,x,base+H,z,1.43,1.72,.35,0xe7d3ae,12,37);
 frustum56(m,x,base+H+.35,z,1.22,1.22,1.66,0x25424c,12);
 for(let j=0;j<12;j++){
  const a=j*TAU/12;
  m.box(x+1.23*cos(a),base+H+1.15,z+1.23*sin(a),.087,1.54,.083,0x5a3328);
 }
 frustum56(m,x,base+H+2.01,z,1.60,.13,.93,0x9c382b,12,37);
 frustum56(m,x,base+H+.55,z,.55,.55,1.16,0xffe2ad,10,27);
 m.box(x-1.74,base+.81,z,.11,1.42,.79,0x60574c)
}
function composeScenery56(m,k){
 const absolute=k*120+60,id=vergeRegion53(absolute),[kind,accent,trim]=vergeProfiles53[id],v=wrap(k,6);
 const B=(x,y,z,w,h,l,c,mat=0)=>m.box(x,y,z,w,h,l,c,mat);
 const crossStrip=(x1,x2,z1,z2,h,c,mat=13)=>{
  m.q([x1,h,z1],[x2,h,z1],[x2,h,z2],[x1,h,z2],c,mat,[x1/4,z1/4,x2/4,z2/4]);
 };
 const treeline=(side,z,x,h,color)=>{
  const c=side*x,spread=h*.46,base=terrainSample67(k*120+z,side,x)-.12;
  m.q([c-spread,base,z],[c+spread,base,z],[c+spread,base+h,z],[c-spread,base+h,z],color,19,[0,1,1,0]);
  m.q([c,base,z-spread],[c,base,z+spread],[c,base+h,z+spread],[c,base+h,z-spread],color,19,[0,1,1,0])
 };
 const face=(side,x,y,z,w,h,c)=>{
  m.q([side*x,y,z-side*w/2],[side*x,y,z+side*w/2],[side*x,y+h,z+side*w/2],[side*x,y+h,z-side*w/2],c,6)
 };
 if(kind==='dushanbe'){dushanbeReference69(m,k);return}
 if(kind==='autobahn'){ruralAutobahn69(m,k);return}
 if(kind==='tokyo')return; // tokyoAvenue56() and existing unique landmarks.
 if(kind==='miami'){
  // Roadside hotel frontage on the inland side, separate pedestrian beach
  // promenade on the ocean side, with a visible causeway-scale focal point.
  const trainCrossing=railSite60(k);
  if(!trainCrossing&&[2,3,4].includes(wrap(k,11))){
   // The scenic lighthouse approach opens directly onto palms, rocks and ocean.
   for(let j=0;j<9;j++){
    const z=5+j*13.1,x=13.4+3.8*hashBeauty56(k,j);
    const h=10.4+4.2*hashBeauty56(k,j+33),y=terrainSample67(k*120+z,-1,x);
    m.at([0,y,z]);palm56(m,-x,0,h);m.at();
    const g=terrainSample67(k*120+z,-1,x+3.3);
    jungleFloor67(m,-x-3.3,z,g,2.25,k*73+j);
    if(j%2===0){
     const XX=coastLandline56(k*120+z)-2.0,Y=terrainSample67(k*120+z,1,XX);
     stone67(m,XX,Y-.8,z,3.7,3.3,2.2+1.9*hashBeauty56(k,j+11),k*73+j,54,0xffffff)
    }
   }
   // Layered shore break: irregular mid-sized stones and low groundcover
   // with varied footprints, preserving the dense detail of the beach ribbon.
   for(let i=0;i<18;i++){
    const z=3.6+i*6.60,edge=coastLandline56(k*120+z);
    const x=edge-4.5-2.8*hashBeauty56(k,i+91),y=terrainSample67(k*120+z,1,x);
    const r=.83+1.8*hashBeauty56(k,i+42),h=.65+2.1*hashBeauty56(k,i+56);
    stone67(m,x,y-.35,z,r,r*.84+.48,h,k*131+i,54,0xffffff);
    if(i%2===0){
     const xx=20.8+4.5*hashBeauty56(k,i+63),yy=terrainSample67(k*120+z,-1,xx);
     woodland67(m,k,z,-1,xx,8.4+4.2*hashBeauty56(k,i+84),.30,0xffffff,40,3,true);
     jungleFloor67(m,-xx+1.8,z,yy,1.8,k*31+i)
    }
   }
   coastLighthouse68(m,k);return
  }
  const hotels=[0xf2b8b6,0x80cfc4,0xf1ddb8,0xb4bcdf,0xd3eadb,0xffc99d];
  for(let j=0;j<6;j++){
   const z=10+20*j,a=wrap(k+j,6),c=hotels[a],h=7.8+(a%3)*1.62;
   const x=20.5+(a%2)*1.7;
   if(trainCrossing&&(j===2||j===3)){
    // Keep the cross-rail corridor open. The taller hotel bays give
    // way to a low plaza with retaining walls and benches.
    B(-21,.03,z,11,.43,16.5,0xdab9a1);
    for(const d of [-1,1]){
     B(-21+d*3.05,.48,z,1.35,.55,5.7,c);
     B(-21+d*3.05,.78,z,1.2,.13,5.45,0x557c6c)
    }
    continue
   }
   B(-x,h*.5,z,10.6,h,17.5,c);
   facade69(m,-1,x-5.32,z,17.45,3.12,h-3.35,51,0xffffff,2,1);
   B(-x,h+.35,z,10.9,.72,18.07,0xffeadd);
   B(-x-1.1,h+1.4,z,6.3,1.53,10.8,c);
   B(-x+.24,h+2.3,z,4.3,.7,8.9,0xffecd8);
   B(-x+5.55,2.78,z,1.65,.19,17.57,a%2?0x45b5b3:0xe67d9d);
   B(-x+6.37,2.77,z,.044,.1,17.57,0xffdb9c,27);
   face(-1,x-5.32,.38,z,15.9,2.2,0x646389);
   for(const zz of [-5.6,0,5.6]){
    face(-1,x-5.32,4.07,z+zz,1.7,h*.30,a%2?0x3f7fa2:0x9078ac);
    B(-x+5.49,3.83,z+zz,.44,.10,2.3,0xffeadd);
   }
   B(-x+5.27,h+.46,z,.18,.62,1.4,a%2?0x57eac9:0xff91ba,27);
  }
  for(let z=0;z<120;z+=3){
   crossStrip(12.5,25.9,z,z+3,-.04,0xd7b9a5);
   crossStrip(16.2,17.75,z,z+3,.006,0x81cbb6);
   crossStrip(22.05,22.22,z,z+3,.009,0xfbe8cb);
   B(25.79,.02,z+1.5,.29,.19,3,0xb79682);
  }
  for(let j=0;j<7;j++){
   const z=8+j*17,x=13.8+(j%2)*1.34;
   if(trainCrossing&&abs(z-60)<17)continue;
   palm56(m,x,z,8.1+2.6*sin(j+k)**2);
   B(x,.09,z,1.7,.22,1.9,0xc6a28b);
   if(j%2===0){
    B(20.1,1.62,z,.11,3.31,.12,0xe4ddcf);
    B(20.09,3.26,z,.64,.20,.72,0xeff5de,6);
   }
  }
  if(v===1||v===4){
   const z0=v===1?44:71,c=v===1?0xf5ab87:0x5fd8c4;
   // Low pier reaches beyond the surfline. Cars never enter its surface.
   for(let x=42;x<82;x+=5){
    B(x,-.36,z0,5.05,.49,8.2,0x9b8173);
    for(const d of [-1,1]){
     B(x,-1.05,z0+d*3.4,.28,2.33,.32,0x8e6e61);
     B(x,.27,z0+d*4.06,5.05,.13,.14,0xf5dfc5)
    }
   }
   B(37,1.22,z0,4.75,2.14,5.8,c);
   B(37,2.44,z0,5.09,.36,6.03,0xffefcf);
   B(34.6,1.72,z0,.08,.66,3.8,0x5587a5,6);
   for(const d of [-1,1])B(36.5,-.14,z0+d*2.22,.32,2.11,.32,0xaa8471);
   m.q([72,0,z0+12],[78,0,z0+15],[72,8,z0+12],[72,8,z0+12],0xffecd6,22);
   m.q([65,-.34,z0-14],[69,-.34,z0-15],[65,6,z0-14],[65,6,z0-14],0xffbc89,22);
  }
  coastLighthouse68(m,k);
  return
 }
 if(kind==='coast'||kind==='lake'){
  const bank=riverBanks82(absolute);
  const inland=kind==='lake'?-1:-1,z0=25+(v%3)*31;
  const x=kind==='lake'?14:15.2,c=kind==='lake'?0x447f71:0xe9ae8b;
  B(inland*x,.23,z0,5.9,.47,19.7,0xb29275);
  for(let j=-2;j<=2;j++){
   B(inland*(x-2.25),1.41,z0+j*4.4,.23,2.79,.25,0xe8dfbe);
   B(inland*(x+2.20),1.41,z0+j*4.4,.23,2.79,.25,0xe8dfbe)
  }
  B(inland*x,3.02,z0,6.2,.33,21.7,c);
  B(inland*(x-3.08),2.92,z0,.10,.10,21.7,0xffcd8a,6);
  if(kind==='coast')for(let j=0;j<10;j++){
   const z=8+j*11.4,x=coastLandline56(k*120+z)-3.4+hashBeauty56(k,j+16)*2.2;
   const y=terrainSample67(k*120+z,1,x),sz=.72+hashBeauty56(k,j+17)*.89;
   stone67(m,x,y-.35,z,sz,sz*.88+.51,1+sz*.49,k*81+j,20,0xb5aba0)
  }
  if(bank?.lake>.52&&v%2===0){
   const a=bank.a-5.5,b=bank.a+27;
   B((a+b)/2,-1.37,z0,b-a,.72,7.2,0x86675b);
   for(let t=a;t<b;t+=5)for(const d of [-1,1])B(t,-3.8,z0+d*3.14,.37,4.1,.37,0x6f6157)
  }
  return
 }
 if(['city','dushanbe','khujand','autobahn'].includes(kind)){
  const native=kind==='dushanbe'||kind==='khujand',blue=kind==='autobahn';
  const colors=native?[0xccae85,0xe4cca6,0xb5a28a]:blue?[0x85a7b3,0xb5bfbe,0x888d8e]:[0x8496a1,0x748692,0xb0a897];
  for(const side of [-1,1]){
   for(let j=0;j<4;j++){
    const z=15+j*30,q=wrap(k+j+side,3),x=23.8+(q%2)*2.6,h=(q+2)*2.72+(v%3)*.72,c=colors[q];
    if(blue&&wrap(k+j+side,4)!==0)continue;
    B(side*x,h*.5,z,15,h,25.4,c,native?37:0);
    B(side*x,h+.22,z,15.43,.44,25.83,native?0xf1dab7:0x738b97);
    B(side*(x-7.62),2.47,z,.17,1.01,25.5,native?0x3a7770:blue?0x43659e:accent);
    face(side,x-7.71,.26,z,22.3,1.77,0xb6a08f);
    for(const t of [-8,0,8]){
     B(side*(x-7.95),1.28,z+t,.54,2.52,.42,native?0xecd3ab:0x617783);
     face(side,x-7.53,4.38,z+t,3.01,1.2,0x597e96)
    }
    if(!native&&j%2===0){tower(m,side*(x+21),z+3,18.7,18.66,(j+2)*6.1+hashBeauty56(k,j)*18,0,true);m.at()}
    if(native){
     // Recessed dark glazing and warm carved arch surrounds break up the
     // bright blank façades. Flower beds have real geometry behind guardrail.
     for(const t of [-7.6,0,7.6]){
      const Xw=side*(x-7.79),Xf=side*(x-7.88),Y=.40,Z=z+t;
      m.q([Xw,Y,Z-1.44],[Xw,Y,Z+1.44],[Xw,1.74,Z+1.44],[Xw,1.74,Z-1.44],0x395666,37);
      B(Xf,1.08,Z-1.44,.18,1.58,.20,0xe8cda4);
      B(Xf,1.08,Z+1.44,.18,1.58,.20,0xe8cda4);
      B(Xf,1.04,Z,.12,1.50,.07,0xad997d);
      for(let n=0;n<7;n++){
       const f=PI*n/7,g=PI*(n+1)/7;
       m.q([Xf,1.70+.61*sin(f),Z+1.44*cos(f)],[Xf,1.70+.61*sin(g),Z+1.44*cos(g)],
           [Xf,1.70+.79*sin(g),Z+1.65*cos(g)],[Xf,1.70+.79*sin(f),Z+1.65*cos(f)],0xe8c69a,37);
       m.q([Xw,1.70,Z],[Xw,1.70+.61*sin(f),Z+1.44*cos(f)],[Xw,1.70+.61*sin(g),Z+1.44*cos(g)],[Xw,1.70,Z],0x496273,37)
      }
     }
     const bed=side*12.9,ZZ=z+4;
     B(bed,.42,ZZ,1.31,.30,5.9,0xb9a487,37);
     B(bed,.59,ZZ,1.19,.07,5.68,0x57623d);
     for(let n=0;n<9;n++){
      const Z=ZZ-2.45+n*.60,Xf=bed+side*.20*sin(n*7.1+v),Y=.73+.12*sin(n*2.7),c=n%3?0xe33143:0xf9b847;
      m.q([Xf-.14,Y-.10,Z],[Xf+.14,Y-.10,Z],[Xf+.11,Y+.15,Z],[Xf-.12,Y+.15,Z],c);
      m.q([Xf,Y-.10,Z-.14],[Xf,Y-.10,Z+.14],[Xf,Y+.15,Z+.11],[Xf,Y+.15,Z-.12],c)
     }
     const X=side*(x-7.66),cornice=native?0xe4c79f:0xa5b8bc;
     for(let floorY=5.5;floorY<h-.6;floorY+=2.65){
      B(X,floorY-.97,z,.23,.18,24.6,cornice);
      for(const tz of [-9.2,-4.6,0,4.6,9.2]){
       face(side,x-7.76,floorY-1.03,z+tz,1.38,1.59,0x789a9c);
       B(X-side*.14,floorY+.73,z+tz,.35,.19,1.72,cornice);
       B(X-side*.10,floorY-.96,z+tz,.34,.17,1.86,cornice);
      }
     }
     if(j%2===0)treeline(side,z,15.44,6.2,0xece5b7)
    }
   }
  }
  if(blue)autobahnFields67(m,k);
  if(v===1||v===4){
   const z=56,wall=native?0xddbc8e:0x647c90,roof=native?0x348d84:0x3e6899;
   if(native)nativePortal67(m,z,wall,roof);
   else{
    B(-15.5,3.72,z,3.3,7.4,2.8,wall);B(15.5,3.72,z,3.3,7.4,2.8,wall);
    B(0,8.68,z,33.8,1.76,2.7,wall);
    B(0,9.68,z,34.5,.31,3.21,roof);
    B(0,8.08,z-1.37,28.4,.074,.08,0xffd8a2,6);
    banner(m,0,8.83,z-1.36,11.2,1.22,8)
   }
  }
  return
 }
 if(kind==='alpine'||kind==='norway'||kind==='varzob'||kind==='orchard'){
  if(mountainBridge82(absolute))return;
  const green=kind==='varzob'||kind==='orchard';
  // Two or three woodland depths built from a handful of crossed cards,
  // a high roof line and village clusters with irregular footprints.
  for(let j=0;j<13;j++){
   const z=6+j*8.93,side=j%3===0?1:-1,x=22+hashBeauty56(k,j)*14.5;
   const bank=riverBanks82(k*120+z);
   if(side<0&&cafeTile67(k)&&z>20&&z<88&&x<32)continue;
   if(side>0&&bank&&x>bank.a-2&&x<bank.b+2)continue;
   treeline(side,z,x,(green?7.8:9.2)+5.4*hashBeauty56(k+3,j),green?0xc9e7b0:0xcde5e4)
  }
  if(!green)for(let j=0;j<8;j++){
   const side=j%3?-1:1,z=9+j*14,x=14.4+hashBeauty56(k,j+81)*3.1;
   const at=k*120+z,G=terrainSample67(at,side,x)-.18,H=.75+1.1*hashBeauty56(k+1,j+88),r=.65+.48*hashBeauty56(k,j+89);
   stone67(m,side*x,G,z,r,.9+r*.31,H,k*43+j,20,0x979a94);
   const a=side*(x-r*.34),b=side*(x+r*.36),y=G+H*.91;
   m.q([a,y,z-r*.30],[b,y,z-r*.29],[b,y+.09,z+r*.31],[a,y+.06,z+r*.33],0xd7e8ed,14);
  }
  if(v===1||v===4){
   const z0=31+(k%3)*7,d=1,bank=riverBanks82(absolute);
   if(!bank||bank.a>18){
    for(let j=0;j<3;j++){
     const z=z0+j*17.5,x=14.7+j*.78,h=3.3+j*.57,w=5.1+j*.34;
     const c=green?[0xc5a68a,0x99684e,0xc1a278][j]:[0xba796e,0xad514d,0xa76b53][j];
     const ground=vergeGround53(k,z,1,x,w*.5);
     if(ground===null||mountainBridge82(absolute)||wrap(k,5)===2)continue;
     const base=ground-.55,top=ground+h,ridge=top+1.75,edge=x-w*.5;
     B(x,(base+top)*.5,z,w,top-base,10.4,c);
     B(x,ground+.14,z,w+.14,.55,10.53,0x74675d);
     for(const side of [-1,1]){
      const end=z+side*5.2,eave=x+side*w*.59;
      m.q([x-w*.5,top,end],[x+w*.5,top,end],[x,ridge,end],[x,ridge,end],c);
      m.q([eave,top-.1,z-5.65],[x,ridge,z-5.65],[x,ridge,z+5.65],[eave,top-.1,z+5.65],green?(side<0?0x65463a:0x88604a):0xeaf1f5);
      B(eave,top-.15,z,.12,.19,11.33,0x513e35);
      const win=z+side*3;
      B(edge,ground+1.72,win,.18,1.58,2.18,0x725344);
      B(edge-.1,ground+1.72,win,.06,1.35,1.92,0x405663);
      B(edge-.14,ground+1.72,win,.05,1.39,.09,0xe5d7be);
      B(edge-.13,ground+.94,win,.36,.12,2.26,0xd5c2aa);
     }
     B(edge,ground+1.17,z,.23,2.37,1.36,0x553a2e);
     B(edge-.38,ground+2.5,z,1.02,.16,1.93,0x66483a);
     B(x+.87,top+1.29,z+3.1,.53,2.21,.64,0x846853);
    }
   }
  }
  return
 }
 if(kind==='dubai'||kind==='desert'){
  const city=kind==='dubai';
  // Long limestone arcade with inset shade and short groups of palms.
  const side=v%2?1:-1,z=60,tone=city?0xd9be9b:0xbd855f;
  B(side*25,1.29,z,15.8,2.84,91,tone);
  B(side*19.45,3.01,z,.75,1.02,90.6,city?0x947b72:0x975b43);
  B(side*19.1,3.63,z,.99,.22,90.6,trim);
  for(let j=0;j<9;j++){
   const zz=20+j*10;
   B(side*18.9,2.68,zz,.51,5.25,.57,tone);
   B(side*18.77,5.25,zz,.71,.31,.71,accent);
   if(j%2===0)palm56(m,side*14.8,zz+(j%3)*1.12,6.8+j%4);
  }
  if(!city){
   for(let j=0;j<9;j++){
    const z=7+j*12.8,side2=j%3===0?1:-1,x=15.2+hashBeauty56(k,j+122)*4.5;
    const base=terrainSample67(k*120+z,side2,x),sz=.74+hashBeauty56(k+1,j+4)*1.12;
    stone67(m,x*side2,base-.18,z,sz,.8+sz*.72,sz*1.25,k*43+j,21,0xc38b62);
    if(j%3===0){
     const c=x*side2+side2*2.28,y=terrainSample67(k*120+z,side2,x+2.28);
     for(let n=0;n<4;n++){
      let a=n*TAU/4+j;
      m.q([c,y,z],[c+.62*cos(a),y+.85,z+.62*sin(a)],[c+.27*cos(a),y+.50,z+.27*sin(a)],[c,y,z],0x7a8050)
     }
    }
   }
  }
  if(city&&v%2===0)for(let j=0;j<5;j++){
   const y=3.25+j*5.5,w=20.2-j*2.82;
   B(side*(38+j*.71),y,z+12,w,5.52,w*.76,j%2?0xb59b9c:0x94bac6,4);
   B(side*(38+j*.71),y+2.78,z+12,w+.15,.12,w*.78,0xf4d5a5,6)
  }
  return
 }
 if(kind==='jungle'){
  for(const side of [-1,1]){
   const z=28+42*(side>0?1:0);
   for(let j=0;j<9;j++){
    const zz=7+j*13,xx=23+hashBeauty56(k+side,j)*23.4,h=11+hashBeauty56(k,j+6)*10;
    treeline(side,zz,xx,h,j%2?0xb4de86:0x87c47c)
   }
   for(let j=0;j<10;j++){
    const zz=6+j*11.9,x=13.24+hashBeauty56(k+side,j+98)*1.6,h=.65+hashBeauty56(k,j+9)*1.22,c=side*x,y=terrainSample67(k*120+zz,side,x);
    forestCards67(m,c,zz,h*1.65,min(1.25,x-10.4),56,y-.045);
   }
   if(wrap(k+side,4)===0){
    mesa56(m,side*41,z,10,21);mesa56(m,side*48,z+8,16,26);
    for(let j=0;j<4;j++){
     const x=side*(32.71+j*.66),d=z+j*.92;
     m.q([x,1.8,d],[x,1.8,d+1.77],[x,18.1-j,d+1.77],[x,18.1-j,d],j%2?0x66bfc0:0xc7e7dc,6)
    }
   }
  }
 }
}
// Angular, uneven solid rock; vertices are shared between rings, so there are
// no holes / floating planar props. The existing granite shader textures it.
// Base, shoulder, crown, ridge height and shear. All rings share
// angular samples so a fissure follows the same seam through the rock.
const rockCuts=[
 [1,.87,.58,.79,.04],[.93,.63,.18,.87,.16],[.96,.96,.29,.66,-.06],
 [1,.69,.62,.91,-.12],[.83,.94,.42,.83,.08],[.98,.82,.22,.94,-.17]
];
function stone67(m,x,y,z,rx,rz,h,key,mat=20,tone=0x8a8071){
 const cut=rockCuts[wrap(Math.floor(key),6)],count=7,phase=hashBeauty56(key,11)*TAU;
 const rings=[];
 for(let i=0;i<count;i++){
  const a=i*TAU/count+phase;
  const joint=i===wrap(Math.floor(key),count)?.68:1;
  const rough=.86+.08*sin(3*a)+.055*cos(5*a+phase)+.05*hashBeauty56(key,i+3);
  for(let j=0;j<3;j++){
   const r=rough*cut[j]*(j?joint:1);
   const rise=j===0?0:(j===1?.42:cut[3])+.10*sin(2*a+phase)+.06*(hashBeauty56(key,i+19)-.5);
   rings.push([x+rx*(cos(a)*r+cut[4]*j*.5),y+h*rise,z+rz*sin(a)*r]);
  }
 }
 const point=(i,j)=>rings[(i%count)*3+j];
 for(let j=0;j<2;j++)for(let i=0;i<count;i++){
  const a=point(i,j),b=point(i+1,j),c=point(i+1,j+1),d=point(i,j+1);
  const shade=.87+hashBeauty56(key,i+j*9)*.20,C=color(tone);
  m.q(a,b,c,d,[C[0]*shade,C[1]*shade,C[2]*shade,1],mat);
 }
 for(let i=0;i<count;i++){
  let a=point(i,2),b=point(i+1,2),c=[x+cut[4]*rx,y+h,z+rz*.06];
  m.q(a,b,c,c,tone,mat)
 }
}
function mountainCafe67(m,k){
 // A real stone / timber rest stop nestled in the level excavation.
 const x=-20.1,z=54,h=3.38,w=5.5,l=10.5,stone=0xb3a48d,wood=0x6f4c2e,trim=0xae8050,
 roof=0x55423a;
 const B=(X,Y,Z,W,H,L,C,M=0)=>m.box(x+X,Y,z+Z,W,H,L,C,M);
 // Foundations end in the slope, not unsupported in the air.
 B(.3,-.72,0,11.5,1.58,19,0x88887c,20);
 B(0,.21,0,w+.5,.46,l+.6,stone,37);
 B(0,1.67,0,w,3.12,l,stone,37);
 B(w*.524,2.62,0,.125,.24,l+.15,0x8a795e);
 // Four window bays, warm interior and recessed timber trim. Roadward wall.
 for(const p of [-3.6,-1.3,1.27,3.6]){
  B(w*.508,1.82,p,.08,1.35,1.42,0x403e38);
  B(w*.524,1.83,p,.075,1.14,1.22,0x78674b);
  B(w*.536,1.82,p,.026,1.04,1.13,0xffcf83,6);
  B(w*.56,1.82,p,.065,1.13,.075,wood);
  B(w*.56,1.82,p,.065,.075,1.17,wood);
  B(w*.58,1.19,p,.30,.12,1.51,trim);
 }
 // Approach-facing entrance in the gable end, with porch step.
 B(0,1.44,-l*.506,1.31,2.42,.10,wood);
 B(0,1.74,-l*.518,.96,1.1,.06,0xb38c53);
 for(const d of [-1,1])B(d*.67,1.42,-l*.528,.11,2.56,.10,trim);
 B(0,.17,-l*.57,1.8,.24,.99,0xb19c80,20);
 // Sloping wooden roof, gable planks and weathered rafters.
 for(const side of [-1,1]){
  const foot=x+side*(w*.5+.67),y=3.05,peak=h+1.56;
  m.q([foot,y,z-l*.58],[x,peak,z-l*.58],[x,peak,z+l*.58],[foot,y,z+l*.58],roof,14);
  m.q([foot,y-.12,z+l*.58],[x,peak-.12,z+l*.58],[x,peak-.12,z-l*.58],[foot,y-.12,z-l*.58],wood);
  for(const e of [-1,1]){
   const ZZ=z+e*l*.58;
   beam(m,[foot,y,ZZ],[x,peak,ZZ],.17,.22,trim);
   m.q([x,peak-.12,z+e*l*.5],[foot+side*-.67,3.22,z+e*l*.5],[x,3.22,z+e*l*.5],[x,3.22,z+e*l*.5],wood);
  }
  for(let j=0;j<7;j++){
   const Z=z-l*.51+j*l*.17;
   beam(m,[foot,y+.03,Z],[x,peak+.025,Z],.061,.053,0x81705b);
  }
 }
 // Veranda along the roadside with timber posts, fascia and café seating.
 const porch=4.4;
 B(porch,.2,0,3.55,.4,l+1.2,0xaa9983,20);
 B(porch,2.91,0,3.60,.22,l+1.45,wood);
 B(6.05,2.79,0,.16,.19,l+1.49,trim);
 for(const d of [-1,0,1]){
  B(5.93,1.46,d*4.75,.19,2.78,.22,wood);
  B(5.93,.81,d*4.75,.31,.34,.32,stone);
  if(d!==0){
   B(4.52,.52,d*3.10,1.04,.095,1.05,trim);
   B(4.52,.27,d*3.10,.12,.48,.14,wood);
   for(const q of [-1,1]){
    B(4.52,.33,d*3.10+q*.81,.73,.13,.43,trim);
    B(4.52,.16,d*3.10+q*.81,.12,.32,.14,wood);
   }
  }
 }
 // Raised dark timber sign with carved "КАФЕ" lettering, not a floating icon.
 B(6.15,2.47,-2.78,.15,.79,2.52,0x4e3829);
 const glyphs=[[[0,0],[0,1],[0,.5],[.9,0],[.9,1],[0,.5]],[[0,0],[.5,1],[1,0],[.22,.43],[.78,.43]],[[.5,0],[.5,1],[.08,.8],[.08,.27],[.92,.27],[.92,.8],[.08,.8]],[[1,1],[0,1],[0,0],[1,0],[0,.5],[.8,.5]]];
 const X=x+6.244,Y=2.16;
 for(let j=0;j<4;j++){
  const p=glyphs[j],Z=z-3.85+j*.57;
  for(let i=0;i<p.length-1;i++){
   const a=p[i],b=p[i+1];
   beam(m,[X,Y+a[1]*.57,Z+a[0]*.46],[X,Y+b[1]*.57,Z+b[0]*.46],.052,.052,0xe5cfa3,6)
  }
 }
 // Flower troughs and stone retaining wall break the rigid veranda outline.
 for(const d of [-1,1]){
  B(6.22,.38,d*5.4,.72,.43,1.24,0x88634e);
  B(6.22,.63,d*5.4,.66,.20,1.12,0x53673a);
  for(let j=0;j<3;j++)B(6.22,.77,d*5.4-.39+j*.38,.19,.19,.21,j%2?0xe99b83:0xe9c48a);
 }
}
// A broad bedrock slab follows the terrain at every ring vertex, with a
// protruding rim along the roadward face. It never grows freestanding needles.
function cuttingSlab67(m,k,z,x,rx,rz,relief,key){
 const ring=(i,level)=>{
  const a=wrap(i,7)*TAU/7+.37*hashBeauty56(key,5);
  const spread=[1,.88,.69][level],b=.78+.38*hashBeauty56(key,wrap(i,7)+9);
  const X=x+rx*cos(a)*spread*b+(level?rx*.10:0),Z=z+rz*sin(a)*spread*b;
  const base=terrainSample67(k*120+Z,-1,X);
  const rise=[-2.1,relief*.35,relief*.91][level]+(level?.22*relief*hashBeauty56(key,wrap(i,7)+13):0);
  return [-X,base+rise,Z]
 };
 const tint=[0x9d8d7c,0xa69a87,0x898982][wrap(key,3)];
 for(let row=0;row<2;row++)for(let i=0;i<7;i++){
  m.q(ring(i,row),ring(i+1,row),ring(i+1,row+1),ring(i,row+1),tint,20)
 }
 const top=[-x-.1*rx,terrainSample67(k*120+z,-1,x+.1*rx)+relief,z];
 for(let i=0;i<7;i++)m.q(ring(i,2),ring(i+1,2),top,top,tint,20);
}
// A world-space canopy grows from the actual triangle mesh height, including
// in bends; crossed textured cards are cheap at mid-distance and don't float.
// Near deciduous trees also have a tapered solid trunk.
function woodland67(m,k,z,side,x,h,breadth,tint,mat,slices,solid=false){
 const r=h*breadth,width=clamp(r,1,6.8);
 const phase=hashBeauty56(k,Math.round(z*14+x*7))*PI;
 // Tile-local plant footprints are never clipped by tile boundaries.
 z=clamp(z,width+1.05,118.95-width);
 const at=k*120+z,bank=riverBanks82(at);
 if(side>0&&bank&&x<bank.b+1.2)return;
 const c=side*x,Y=terrainSample67(at,side,x)-.18;
 if(solid)frustum56(m,c,Y,z,h*.025,h*.014,h*.42,0x6a5c45,5);
 for(let j=0;j<slices;j++){
  const a=phase+j*PI/slices,u=width*cos(a),v=width*sin(a);
  m.q([c-u,Y,z-v],[c+u,Y,z+v],[c+u,Y+h,z+v],[c-u,Y+h,z-v],tint,mat,[0,1,1,0])
 }
}
function worldPass67(m,k,bridge){
 const key=k*79,z0=k*120;
 // Layered rock faces along the cut. Different footprints and silhouettes on
 // each tile, and every rock is embedded in the actual terrain sampler.
 for(let j=0;j<8;j++){
  const z=8+j*14.6+hashBeauty56(k,j)*2.2;
  for(let row=0;row<2;row++){
   const n=key+j*11+row,x=16.5+row*12.6+hashBeauty56(n,2)*3.1,rx=2.65+hashBeauty56(n,5)*1.58,rz=min((z-1)/1.16,(119-z)/1.16,7.8+hashBeauty56(n,7)*3.6);
   if(cafeTile67(k)&&z>19&&z<89&&x<29)continue;
   cuttingSlab67(m,k,z,x,rx,rz,1.25+hashBeauty56(n,9)*1.8,n);
  }
 }
 // River banks: large embedded irregular rock clusters and small rapids.
 for(let j=0;j<10;j++){
  const z=5+j*11.9+hashBeauty56(k,j+15)*1.9,at=z0+z,r=riverBanks82(at);
  if(!r||r.fade<.5||r.lake>.68)continue;
  const n=key+j*13;
  for(const d of [-1,1]){
   const x=(d<0?r.a:r.b)+d*(.6+hashBeauty56(n,d+5)*.39);
   if(x<12.2)continue;
   const ground=terrainSample67(at,1,x),size=.52+.70*hashBeauty56(n,d+2);
   stone67(m,x,min(ground,r.y)-.3,z,size,.7+size*.43,max(.58,r.y-ground+.55+size*.39),n+d,20,0x999c96);
  }
  if(j%2===0&&!bridge&&r.a>12.9&&r.b-r.a>6){
   const x=mix(r.a,r.b,.28+hashBeauty56(n,5)*.47),y=r.y,sz=.55+.62*hashBeauty56(n,6);
   stone67(m,x,y-.49,z,sz,.9+sz*.56,.68+sz*.40,n+9,20,0x8b9390);
   // Stream foam hugs the wake of the boulder; irregular short strokes only.
   for(let q=0;q<3;q++){
    const Z=z+.9+q*.59,W=sz*(1.3+.28*q),X=x+(.22-q*.07),Y=y+.014;
    m.q([max(r.a+.2,X-W),Y,Z],[X-W*.32,Y,Z-.35],[min(r.b-.2,X+W),Y,Z+.42],[X+W*.45,Y,Z+.19],0xa8d2cc,13);
   }
  }
 }
 // Leave the wire corridor clear and keep groups off bridge approaches.
 if(!bridge&&wrap(k,5)!==2&&varzob82(z0+60)){
  for(let j=0;j<7;j++){
   const z=9+15.8*j+hashBeauty56(key,j)*5,bank=riverBanks82(z0+z);
   if(!bank||bank.lake>.01||bank.fade<.9)continue;
   const x=17.45+hashBeauty56(key,j+17)*1.1;
   const village=wrap(k,3)===1&&abs(z-(48.5+k%3*7))<28;
   if(village||bank.a<x+1.8||hashBeauty56(key,j+35)<.23)continue;
   const h=16+hashBeauty56(key,j+70)*5;
   // Thin crowns stay clear of the power line.
   riverPoplar(m,k,z,x,h,.139);
  }
 }
 // Mixed riparian stands: broadleaf understory, dense irregular poplar
 // groups near the water, and a few lighter woodland bands on the slope.
 for(let j=0;j<9;j++){
  const z=8+j*12.65,r=riverBanks82(z0+z);if(!r||r.fade<.6)continue;
  const key=k*127+j*19,near=r.b+3.7+hashBeauty56(key,3)*3.1;
  const tint=[0xd0dcb6,0xe5d9a3,0xbccf9b][wrap(j+k,3)];
  const thick=.54+hashBeauty56(key,9)*.46;
  woodland67(m,k,z,1,near,11+6.4*hashBeauty56(key,12),.24,tint,35,3);
  woodland67(m,k,z+2.7,1,near+2.8,8.8+8.1*hashBeauty56(key,5),.26,tint,35,3);
  if(thick>.67)woodland67(m,k,z-2.65,1,near+4.9,9+5.4*hashBeauty56(key,6),.24,0xbdd3ae,35,3);
  woodland67(m,k,z+.25,1,r.b+8.6+hashBeauty56(key,17)*3.8,5.6+4.2*hashBeauty56(key,14),.54,0xc0c998,19,3,true);
  woodland67(m,k,z+3.7,1,r.b+3.3,1.9+1.5*hashBeauty56(key,15),.72,0xb4c18a,19,2);
  for(let row=0;row<3;row++){
   const t=z+(hashBeauty56(key,row+32)-.5)*4.8,x=r.b+17+row*15.6+hashBeauty56(key,row+61)*9;
   const hue=[0x96b18c,0xc3c79f,0xa7bb91,0x839d81][wrap(k+j+row*3,4)];
   woodland67(m,k,t,1,x,7.1+6.9*hashBeauty56(key,row+52),.48+hashBeauty56(key,row+54)*.12,hue,19,2);
   if(row===0&&thick>.79)woodland67(m,k,t+4.3,1,x+7.4,10.8+3.7*hashBeauty56(key,57),.23,0xd0dbb2,35,2);
  }
  // Sparse, grounded trees interrupt the left-side fractured rock face.
  if(j%2===0&&!cafeTile67(k)){
   const x=26+hashBeauty56(key,80)*15;
   woodland67(m,k,z,-1,x,4.4+3.7*hashBeauty56(key,83),.49,0x9daa7f,19,2);
  }
 }
 if(!bridge&&cafeTile67(k))mountainCafe67(m,k)
}
function hashBeauty56(k,j){
 let x=Math.imul(k*101+j*211+735,0x45d9f3b);
 return ((x^(x>>>16))>>>0)/4294967296
}

// 6.9 reference compositions: authored 3D foreground, middle depth, landmarks.
// Keep all geometry outside the driveable corridor; no new physics shapes.
function facade69(m,side,x,z,w,y,h,mat,tint=0xffffff,repeatX=1,repeatY=1){
 const X=side*x,a=z-w/2,b=z+w/2;
 m.q([X,y,a],[X,y,b],[X,y+h,b],[X,y+h,a],tint,mat,[0,0,repeatX,repeatY])
}
function ornateLamp69(m,x,z){
 const col=0x4b3d28;
 frustum56(m,x,.18,z,.22,.11,1.03,col,8);
 frustum56(m,x,1.18,z,.075,.045,3.52,col,8);
 for(const side of [-1,1]){
  beam(m,[x,4.05,z],[x+side*.65,4.46,z+.12],.08,.08,col);
  beam(m,[x+side*.65,4.46,z+.12],[x+side*.76,4.82,z+.12],.052,.052,col);
  frustum56(m,x+side*.76,4.66,z+.12,.13,.22,.16,0xb99c60,9);
  frustum56(m,x+side*.76,4.82,z+.12,.22,.18,.32,0xffe9ba,10,6);
 }
 frustum56(m,x,4.56,z,.13,.22,.14,0xb99c60,9);
 frustum56(m,x,4.70,z,.23,.17,.40,0xffefce,10,6);
}
function dushanbeReference69(m,k){
 const v=wrap(k,5);
 for(const d of [-1,1]){
  for(let j=0;j<4;j++){
   const z=14.5+30*j,x=23.4+hashBeauty56(k,j+d)*1.6,h=9.8+hashBeauty56(k,j*2+d)*3.8,w=27.8,front=x-7.9;
   m.box(d*x,h*.5,z,15.8,h,w,0xd4c2a4,37);
   // Textured end walls remain convincing on curves and from the approach.
   for(const a of [-1,1]){
    const Z=z+a*(w*.5+.035),X1=d*(x-7.9),X2=d*(x+7.9);
    m.q([X1,.47,Z],[X2,.47,Z],[X2,h-.33,Z],[X1,h-.33,Z],0xffffff,48,[0,0,2,2])
   }
   // Three-dimensional pilasters between actual recessed architectural texture bays.
   for(let n=0;n<3;n++){
    const zz=z+(n-1)*9;
    facade69(m,d,front-.025,zz,8.92,.47,h-.80,48,0xffffff,1,2);
    m.box(d*(front-.26),h*.5,zz-4.52,.46,h,.48,0xf0dfc6,37);
    m.box(d*(front-.38),h-.68,zz-4.52,.72,.42,.8,0xe2cbae,37);
   }
   m.box(d*(front-.27),.22,z,.62,.44,w+.23,0xb6a288,37);
   m.box(d*(front-.30),h+.07,z,.75,.34,w+.48,0xf1e0c7,37);
   m.box(d*x,h+.41,z,16.6,.45,w+.65,0xf1ddbc,37);
   m.box(d*(front-.03),h*.55,z,.17,.16,w,0xceb690,37);
   // Ornamented side elevation and turquoise dome on a civic building.
   if(j===1&&((k+d)&3)===1){
    frustum56(m,d*x,h+.44,z,5.2,5.2,1.45,0xdacfbc,24,37);
    for(let a=0;a<8;a++){
     const t=a/8*PI/2,u=(a+1)/8*PI/2;
     frustum56(m,d*x,h+1.89+5.15*sin(t),z,5.2*cos(t),5.2*cos(u),5.15*(sin(u)-sin(t)),0x58a9ad,24,49);
    }
    frustum56(m,d*x,h+7.03,z,.32,.02,1.42,0xf4cf7d,12,6)
   }
   // A continuous bed of red/white flowers and clipped shrubs, not isolated props.
   const bed=d*12.35;
   m.box(bed,.39,z,1.21,.27,27.4,0xc7b8a0,37);
   m.box(bed,.53,z,1.07,.05,27.14,0x4d6c35);
   for(let q=0;q<18;q++){
    const zz=z-12.4+q*1.42,Y=.52,x2=bed+d*.12*sin(q*2.7);
    forestCards67(m,x2,zz,.69+.15*hashBeauty56(k,q+j*31),.61,58,Y);
   }
   ornateLamp69(m,d*11.38,z-6.4);
   // Trees behind the flowers keep the sidewalk visible and architecture readable.
   if(j%3!==1){
    const xx=d*(13.8+.35*v);
    frustum56(m,xx,.38,z+7,.28,.15,6,0xffffff,10,53);
    forestCards67(m,xx,z+7,8.7,2.55,19,.35)
   }
  }
 }
 // Large roadside iwan portal inspired by the photograph, not a cross-road arch.
 if(wrap(k,4)===0){
  const x=22.6,z=62,front=14.6,H=16.4;
  m.box(x,H*.5,z,16,H,19.6,0xe0cba8,37);
  facade69(m,1,front-.055,z,19.5,.35,H-.2,49,0xffffff,3,3);
  for(const a of [-1,1]){
   const Z=z+a*9.84;
   m.q([front,.35,Z],[front+16,.35,Z],[front+16,H-.13,Z],[front,H-.13,Z],0xffffff,49,[0,0,2,3]);
   m.box(front+1.0,H*.5,Z,.35,H,.22,0xe2cbaa,37)
  }
  const X=front-.10,A=7.1,bot=.40,spring=8.65;
  // Dark alcove in the portal, carved stone rim with raised blue ceramic band.
  const arc=(a,r)=>[X,spring+r*pow(sin(a),.78),z+r*cos(a)];
  m.q([X,bot,z-A],[X,bot,z+A],[X,spring,z+A],[X,spring,z-A],0x4a3b30);
  for(let i=0;i<18;i++){
   const a=i*PI/18,b=(i+1)*PI/18,p=arc(a,A),q=arc(b,A),r=arc(b,A+.48),t=arc(a,A+.48);
   m.q([X,spring,z],p,q,[X,spring,z],0x44362b);
   m.q(p,q,r,t,0xeed6ad,37);
   const Z=p[2],Y=p[1];
   beam(m,[X-.13,Y,Z],[X-.13,q[1],q[2]],.19,.19,0xd3bb99)
  }
  for(const e of [-1,1]){
   m.box(X-.12,(spring+bot)/2,z+e*(A+.22),.48,spring-bot,.58,0xe6d3af,37);
   m.box(X-.19,H*.5,z+e*8.76,.54,H, .70,0xe8d6b4,37)
  }
  m.box(X-.26,H-.25,z,.60,.44,20.05,0xf2ddbc,37)
 }
}
function forestReference69(m,k,snow,deep){
 // Near-ground shrubs and distinct trunk positions, plus an offset second forest row.
 for(const d of [-1,1])for(let i=0;i<12;i++){
  const z=5+i*9.75,xx=13.3+2.3*hashBeauty56(k,i+d*43),y=terrainSample67(k*120+z,d,xx)-.16;
  if(riverBanks82(k*120+z)||shelter67(k*120+z-distanceBase)>.18)continue;
  const h=snow?7.9+5.7*hashBeauty56(k,i+54):deep?14.5+6.8*hashBeauty56(k,i+41):9+5.4*hashBeauty56(k,i+41);
  frustum56(m,d*xx,y,z,h*.034,h*.015,h*.78,0xffffff,8,53);
  forestCards67(m,d*xx,z,h,Math.min(h*(deep?.43:.26),xx-10.3),snow?39:deep?40:42,y);
  if(!snow&&deep){
   // Interleaved large tropical leaves and climbing branches near the road.
   const near=11.85+.85*hashBeauty56(k,i+88),yy=terrainSample67(k*120+z,d,near);
   jungleFloor67(m,d*near,z,yy-.04,1.75+.70*hashBeauty56(k,i+98),k*97+i+d);
   if(i%3===1){
    const z2=z+3.6,h2=7.3+hashBeauty56(k,i+43)*1.6;
    const end=[d*5.4,h2+1.1,z2],start=[d*xx,y+h*.76,z];
    beam(m,start,end,.23,.16,0xffffff,53);
    for(let q=0;q<4;q++){
     const a=q/4,px=mix(start[0],end[0],a),py=mix(start[1],end[1],a),pz=mix(start[2],end[2],a);
     beam(m,[px,py,pz],[px+d*.18,Math.max(6.8,py-2.8),pz+.3],.047,.03,0x535d31);
    }
   }
  }
  if(i%2===0){
   const far=xx+8.4+6.6*hashBeauty56(k,i+47);
   woodland67(m,k,z+2.7,d,far,h*1.30,snow?.27:.34,0xffffff,snow?39:deep?40:42,3,true)
  }
 }
}
function mountainWalls69(m,k){
 // A convincing retaining wall along the inside of the alpine switchback,
 // open mountain panorama outside. The foot follows the actual terrain.
 for(let i=0;i<20;i++){
  const z=3+i*6,x=11.51,y=terrainSample67(k*120+z,-1,x);
  m.box(-x,y+.48,z,1.05,1.45,5.93,0xffffff,52);
  m.box(-x,y+1.22,z,1.15,.17,5.98,0xc0bcb0,37);
  if(i%2===0){
   const x2=17.2+hashBeauty56(k,i+21)*4.7,g=terrainSample67(k*120+z,-1,x2);
   stone67(m,-x2,g-.7,z,3.4,3.6,4.7+hashBeauty56(k,i)*3.6,k*37+i,20,0x989996);
  }
 }
}
function ruralAutobahn69(m,k){
 for(const d of [-1,1]){
  for(let i=0;i<19;i++){
   const z=4+i*6.15,x=15.1,y=terrainSample67(k*120+z,d,x);
   m.box(d*x,y+.49,z,.145,1.06,.17,0x6b6049,53);
   const e=Math.min(119.7,z+6.15),yy=terrainSample67(k*120+e,d,x);
   for(const h of [.35,.83])beam(m,[d*x,y+h,z],[d*x,yy+h,e],.075,.066,0x776344);
   if(i%2===0){
    const xx=12.5+1.25*hashBeauty56(k,i+d),yy=terrainSample67(k*120+z,d,xx);
    forestCards67(m,d*xx,z,.64+.30*hashBeauty56(k,i),.52,57,yy);
   }
  }
  if(wrap(k+d,5)===0){
   const z=42,x=d*28,y=terrainSample67(k*120+z,d,28);
   m.box(x,y+1.65,z,7.2,3.7,13.4,0xa8896a,37);
   for(const a of [-1,1])m.q([x+a*4,y+3.52,z-7.05],[x,y+5.45,z-7.05],[x,y+5.45,z+7.05],[x+a*4,y+3.52,z+7.05],0x6a4e3d);
   m.box(x,y+1.25,z-6.75,2.8,2.7,.12,0x514236,53)
  }
 }
 autobahnFields67(m,k);
 // Solar weather station and service sign have grounded post footings.
 if(wrap(k,3)===0){
  const x=13.8,z=74,y=terrainSample67(k*120+z,1,x);
  m.box(x,y+3.8,z,.19,7.6,.19,0x68737a,36);
  m.q([x-1.0,y+5.4,z-.68],[x+1.0,y+5.4,z-.68],[x+1.0,y+6.45,z+.62],[x-1.0,y+6.45,z+.62],0x224c72,50);
  beam(m,[x-1,y+7.55,z],[x+1,y+7.55,z],.072,.07,0x7e8386);
  for(let i=0;i<3;i++)m.box(x+(i-1)*.71,y+7.72,z,.20,.34,.22,0x495457)
 }
}
function coastReference69(m,k){
 if(railSite60(k)||wrap(k,11)!==3)return;
 const z=63,xx=41.5,y=roadGround68(k,z,1,xx);
 // Continuous irregular rocky headland rises behind the beach and supports
 // the lighthouse visually; the existing beacon remains at its original site.
 for(let i=0;i<14;i++){
  const Z=40+i*3.65,X=xx+8.8+hashBeauty56(k,i)*6.8,H=3.6+6.5*hashBeauty56(k,i+44);
  const ground=roadGround68(k,Z,1,X);
  stone67(m,X,Math.min(ground,y)-1.25,Z,4.4,4.1,H,k*71+i,54,0xffffff)
 }
}
function referenceScene69(m,k,type){
 const at=k*120+60;
 if(mountainBridge82(at)||shelter67(at-distanceBase)>.18||covered58(at-distanceBase))return;
 const id=visualRegion31(at),strength=visualTransition31(at);
 if(strength[0]!==strength[1]&&strength[2]>.22&&strength[2]<.78)return;
 if(id===3)forestReference69(m,k,false,true);
 else if(id===11)forestReference69(m,k,true,false);
 else if(id===6)mountainWalls69(m,k);
 else if(id===13)forestReference69(m,k,false,false);
 else if(id===9)coastReference69(m,k);
}
