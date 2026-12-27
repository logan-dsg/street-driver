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
function riverPoplar(m,k,z,x,h){
 const y=vergeGround53(k,z,1,x,.14);
 if(y===null)return;
 
 for(let j=0;j<3;j++){
  const angle=j*PI/3+z,u=h*.25*cos(angle),v=h*.25*sin(angle);
  m.q([x-u,y,z-v],[x+u,y,z+v],[x+u,y+h,z+v],[x-u,y+h,z-v],j===1?0xfff2da:0xd4edc8,35,[0,1,1,0])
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
 // Stay anchors share the same road-space stations as the deck.
 const concrete=kind===1?0xd3bc9f:0xa3b6be;
 for(let z=1.5;z<120;z+=3)m.box(0,-.65,z,23.4,1.2,3,0x595e62);
 for(const side of [-1,1]){
  const x=side*11.06;
  for(let z=3;z<120;z+=6){
   m.box(x,.34,z,1.25,.82,6,0x929089);
   m.box(side*10.4,.64,z,.08,.18,.44,0xff4321,6)
  }
 }
 for(const z of (kind===1?[25,95]:[60])){
  const h=kind===1?17:22;
  m.box(0,h-3,z,19.6,1.36,1.48,concrete);
  m.box(0,h-3.72,z,18.6,.14,1.25,0x594e47);
  for(const side of [-1,1]){
   const x=side*11.06,top=side*9.25;
   beam(m,[x,-.5,z],[top,h,z],1.52,1.92,concrete);
   m.box(top,h,z,1.56,.2,2,0xe5d5bc);
   m.box(x,1,z,1.89,2.15,2.26,0x777777);
   for(const d of [-1,1])for(let i=0;i<6;i++){
    const y=h-.65-i*1.17,tx=mix(x,top,(y+.5)/(h+.5)),end=z+d*(kind===1?23-3.4*i:52-i*8);
    m.box(tx,y,z+d*.98,.53,.49,.17,0x463e39);
    beam(m,[tx,y,z+d*.93],[x,.56,end],.16,.16,0xdb3924);
    m.box(x,.85,end,.42,.55,.64,0x383d44)
   }
  }
 }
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
function terrainHeight56(x,side,v,w,banks){
  let n=.48+.21*sin(v*.023+side*3+x*.038)+.19*sin(v*.054+x*.11)+.095*cos(v*.121-x*.15)+.085*sin(v*.33+side*x);
  let peak=pow(max(0,x-12),1.03)*(.064+n*.49)+1.25;
  let dune=(.54+.24*sin(v*.043+x*.081)+.22*sin(v*.024-x*.087))*min(16,(x-10)*.31);
  let hill=max(x-19,0)*(.16+.39*n);
  let h=-.31+(w[1]*peak+w[2]*dune+w[3]*hill+w[4]*(side<0?hill:0))*clamp((x-10)/5,0,1);
  if(banks){
   if(side<0){
    const shoulder=ease((x-10.6)/3),rock=max(0,x-12)*(1.04+.6*n)+max(0,min(x-13,9))*(.85+.33*sin(v*.17)+.2*cos(v*.47));
    h=mix(h,-.25+shoulder*(rock+2.3*n),banks.valley*.96)
   }else if(x>11){
    const flat=-.34+max(0,x-20)*(.14+n*.13);
    h=mix(h,flat,max(banks.valley,banks.lake));
    const left=ease((x-banks.a+7)/5.5),right=ease((banks.b+12-x)/8);
    h=mix(h,banks.y-1.45,left*right*banks.fade)
   }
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
const terrainGrid56=[10.025,12,16,23,29,41,49,71,85,105,149,208,290,398];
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
  const shore=coastLandline56(mid,w);const uv=[w[1],w[2],w[1],w[2]];
  for(let i=0;i<xs.length-1;i++){
   const p=prior[i],q=row[i],r=row[i+1],s=prior[i+1];
   let c=[0,1,2].map(j=>w[0]*.28+w[1]*[.86,.924,1][j]+w[2]*[1,.711,.38][j]+w[3]*[.175,.39,.206][j]+w[4]*(side>0?[.95,.81,.58][j]:[.24,.46,.29][j]));
   if(valley||lake)for(let n=0;n<3;n++)c[n]=mix(c[n],[.38,.52,.30][n],max(lake*.69,valley*.89));
   if(w[5]>.15){
    const tint=side<0?[.23,.28,.34]:[.28,.34,.39];
    for(let j=0;j<3;j++)c[j]=mix(c[j],tint[j],w[5]*.86)
   }
   if(side<0&&valley&&xs[i]>=12){
    const warmth=valley*ease((xs[i]-11)/5);
    for(let n=0;n<3;n++)c[n]=mix(c[n],[.67,.54,.42][n],warmth)
   }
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
   if(bank&&side>0){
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
   else if(!bridge)fir56(m,side*x,z,h)
  }
  if(!bridge)for(let i=0;i<5;i++){
   m.box(side*10.47,1.38,12+i*24,.103,2.7,.103,0xff4624,6);
   m.box(side*10.47,2.28,12+i*24,.12,.32,.12,0xffffff,6)
  }
 }else if(type===2){
  for(let i=0;i<3;i++){const z=i*40+21,w=visualWeights31(k*120+z)[2];if(visualProp31(k,z,side,w))mesa56(m,side*(53+rnd()*60),z,18+rnd()*23,(27+rnd()*59)*(.56+.44*w))}
  for(let i=0;i<8;i++){const z=i*15+5;if(visualProp31(k,z,side,visualWeights31(k*120+z)[2]))cactus56(m,side*(12.6+rnd()*5),z,2.4+rnd()*3.4)}
 }else if(type===3){
  for(let i=0;i<19;i++){const z=i*6+3,w=visualWeights31(k*120+z)[3];if(visualProp31(k,z,side,w))jungle56(m,side*(19+rnd()*13),z,(14+rnd()*18)*(.64+.36*w))}
  for(let i=0;i<9;i++){
   const z=i*13+6;if(!visualProp31(k,z,side,visualWeights31(k*120+z)[3]))continue;
   palm56(m,side*(12+rnd()*5),z,8+rnd()*9);
   jungle56(m,side*(11.8+rnd()*3),z+4,3.7+rnd()*4)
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
function vergeGround53(k,z,side,x,span){
 const s=k*120+z,bank=riverBanks82(s);
 if(side>0&&bank&&x+span>bank.a-1.35&&x-span<bank.b+1.35)return null;
 // Embed the footing on a grade. Use the same piecewise grid as the slope.
 const start=floor(s/12)*12,end=start+12;
 const w0=visualWeights31(start),w1=visualWeights31(end);
 const stations=terrainGrid56;
 const bank0=riverBanks82(start),bank1=riverBanks82(end),t=(s-start)/12;
 const sample=q=>{
  const i=stations.findIndex(v=>v>=q);
  if(i<1)return mix(terrainVergeHeight56(q,side,start,w0,bank0),terrainVergeHeight56(q,side,end,w1,bank1),t);
  const a=stations[i-1],b=stations[i],u=(q-a)/(b-a);
  const h0=terrainVergeHeight56(a,side,start,w0,bank0),h1=terrainVergeHeight56(b,side,end,w1,bank1);
  // Terrain triangles use the diagonal from the near inner corner to far outer.
  return u<t?h0+t*(terrainVergeHeight56(a,side,end,w1,bank1)-h0)+u*(h1-terrainVergeHeight56(a,side,end,w1,bank1)):
    h0+t*(h1-terrainVergeHeight56(b,side,start,w0,bank0))+u*(terrainVergeHeight56(b,side,start,w0,bank0)-h0)
 };
 const a=sample(x-span),b=sample(x+span);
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
function composeScenery56(m,k){
 const absolute=k*120+60,id=vergeRegion53(absolute),[kind,accent,trim]=vergeProfiles53[id],v=wrap(k,6);
 const B=(x,y,z,w,h,l,c,mat=0)=>m.box(x,y,z,w,h,l,c,mat);
 const crossStrip=(x1,x2,z1,z2,h,c,mat=13)=>{
  m.q([x1,h,z1],[x2,h,z1],[x2,h,z2],[x1,h,z2],c,mat,[x1/4,z1/4,x2/4,z2/4]);
 };
 const treeline=(side,z,x,h,color)=>{
  const c=side*x,spread=h*.46;
  m.q([c-spread,0,z],[c+spread,0,z],[c+spread,h,z],[c-spread,h,z],color,19,[0,1,1,0]);
  m.q([c,0,z-spread],[c,0,z+spread],[c,h,z+spread],[c,h,z-spread],color,19,[0,1,1,0])
 };
 const face=(side,x,y,z,w,h,c)=>{
  m.q([side*x,y,z-side*w/2],[side*x,y,z+side*w/2],[side*x,y+h,z+side*w/2],[side*x,y+h,z-side*w/2],c,6)
 };
 if(kind==='tokyo')return; // tokyoAvenue56() and existing unique landmarks.
 if(kind==='miami'){
  // Roadside hotel frontage on the inland side, separate pedestrian beach
  // promenade on the ocean side, with a visible causeway-scale focal point.
  const trainCrossing=railSite60(k);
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
    B(side*x,h*.5,z,15,h,25.4,c);
    B(side*x,h+.22,z,15.43,.44,25.83,native?0xf1dab7:0x738b97);
    B(side*(x-7.62),2.47,z,.17,1.01,25.5,native?0x3a7770:blue?0x43659e:accent);
    face(side,x-7.71,.26,z,22.3,1.77,0xb6a08f);
    for(const t of [-8,0,8]){
     B(side*(x-7.95),1.28,z+t,.54,2.52,.42,native?0xecd3ab:0x617783);
     face(side,x-7.53,4.38,z+t,3.01,1.2,0x597e96)
    }
    if(!native&&j%2===0){tower(m,side*(x+21),z+3,18.7,18.66,(j+2)*6.1+hashBeauty56(k,j)*18,0,true);m.at()}
    if(native&&j%2===0)treeline(side,z,15.44,6.2,0xece5b7);
   }
  }
  if(v===1||v===4){
   const z=56,wall=native?0xddbc8e:0x647c90,roof=native?0x348d84:0x3e6899;
   B(-15.5,3.72,z,3.3,7.4,2.8,wall);B(15.5,3.72,z,3.3,7.4,2.8,wall);
   B(0,8.68,z,33.8,1.76,2.7,wall);
   B(0,9.68,z,34.5,.31,3.21,roof);
   B(0,8.08,z-1.37,28.4,.074,.08,0xffd8a2,6);
   banner(m,0,8.83,z-1.36,11.2,1.22,kind==='khujand'?21:kind==='dushanbe'?1:8)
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
   if(side>0&&bank&&x>bank.a-2&&x<bank.b+2)continue;
   treeline(side,z,x,(green?7.8:9.2)+5.4*hashBeauty56(k+3,j),green?0xc9e7b0:0xcde5e4)
  }
  if(v===1||v===4){
   const z0=31+(k%3)*7,d=1,bank=riverBanks82(absolute);
   if(!bank||bank.a>18){
    for(let j=0;j<3;j++){
     const z=z0+j*17.5,x=14.7+j*.78,h=3.3+j*.57,w=5.1+j*.34;
     const c=green?[0xc5a68a,0x99684e,0xc1a278][j]:[0xba796e,0xad514d,0xa76b53][j];
     B(d*x,h*.35,z,w,h,10.4,c);
     m.q([x-w*.63,h,z-5.65],[x,h+1.95,z-5.65],[x,h+1.95,z+5.65],[x-w*.63,h,z+5.65],green?0x6b5048:0xeaf1f5);
     m.q([x,h+1.95,z-5.65],[x+w*.63,h,z-5.65],[x+w*.63,h,z+5.65],[x,h+1.95,z+5.65],green?0x634944:0xdce7ed);
     face(d,x-w*.52,.64,z,5.8,1.04,0xdca66c);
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
function hashBeauty56(k,j){
 let x=Math.imul(k*101+j*211+735,0x45d9f3b);
 return ((x^(x>>>16))>>>0)/4294967296
}
