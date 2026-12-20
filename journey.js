'use strict';
const journeyPlaces=['Душанбе','Варзоб','Такоб','Анзоб','Искандаркуль','Худжанд'];
const journeyStarts=[0,2400,4800,7200,8400,9600],journeyLength=12000;
function isJourney(){return !!trip80?.journeyMode&&mode===4}
function stageAt(m){
 for(let i=journeyStarts.length-1;i>0;i--)if(m>=journeyStarts[i])return i;
 return 0
}
function checkpoint(){
 const metres=progress.routeCheckpointMetres;
 if(Number.isInteger(metres)&&metres>=0&&metres<journeyLength)return stageAt(metres);
 const legacy=progress.routeCheckpoint;
 return Number.isInteger(legacy)&&legacy>=0&&legacy<=4?stageAt(legacy*2400):0
}
function writeJourneyCheckpoint(i){
 const metres=journeyStarts[i];
 progress.routeCheckpointMetres=metres;
 // Keep the old numeric field valid for earlier deployed clients.
 progress.routeCheckpoint=floor(metres/2400)
}
function prepareJourney(){
 trip80={journeyMode:true};
 for(const key of ['tour60','land','span','highWeather','day','events63','run60','front63','lanes63'])trip80[key]=cfg[key];
 Object.assign(cfg,{tour60:false,land:0,span:2,highWeather:0,day:0,front63:true,run60:0,events63:true,lanes63:4})
}
function journeyTick(){
 if(!isJourney()||trial||state!=='play')return;
 const m=distanceBase+player.s;
 if(m>=journeyLength){
  if(duo){duo.arrived=true;completePair(duo);return}
  writeJourneyCheckpoint(0);progress.tours=(progress.tours||0)+1;winner=true;finish();return
 }
 if(!duo&&stageAt(m)>checkpoint()){
  writeJourneyCheckpoint(stageAt(m));cfg.energy62=1;player.nos=1;
  const ok=save();say(journeyPlaces[stageAt(m)]+(ok?' · Сохранено':' · Контрольная точка'),2)
 }
}
function completePair(d){
 if(!d.journey||!d.arrived||!d.peerArrived||d.completed)return;
 d.completed=true;
 progress.pairTours=(progress.pairTours||0)+1;
 save();say('ВМЕСТЕ В ХУДЖАНДЕ',2.5)
}
function journeyHud(){
 if(!isJourney())return;
 const m=clamp(distanceBase+player.s,0,journeyLength),i=stageAt(m),y=duo?235:138;
 const x=W/2;
 box(x-163,y-22,326,55,'#090b10d9',12);
 const g=section80(m);
 const warn=g.r>460&&g.a!==g.b;
 const next=(journeyStarts[i+1]??journeyLength),km=d=>((d-m)/1000).toFixed(2)+' км';
 let label=journeyPlaces[i]+' → '+(journeyPlaces[i+1]||'Финиш')+' · '+km(next);
 if(warn)label='Полосы   '+g.a+' → '+g.b+'   ·   '+(g.r<720?Math.ceil(720-g.r)+' м':g.a>g.b?'Сужение':'Расширение');
 if(duo?.arrived)label=duo.completed?'Худжанд   ·   Финиш вдвоём':'Худжанд   ·   Ждём друга';
 text(label,x,y,17,warn&&!duo?.arrived?'#ffba45':white,'center',false,302);
 if(!duo?.arrived)text('До финиша '+km(journeyLength),x,y+17,12,white,'center');
 for(let j=0;j<journeyStarts.length;j++){
  const a=journeyStarts[j],end=journeyStarts[j+1]??journeyLength;
  bar20(x-150+a/journeyLength*300,y+26,(end-a)/journeyLength*300-3,clamp((m-a)/(end-a),0,1),j<i?'#43e6ad':orange)
 }
}
function roadside(m,k,type,tokyo){
 const place=stageAt(k*120),valley=varzob82(k*120+60);
 if(isJourney()&&journeyStarts.includes(k*120)){
  for(let d of [-1,1])m.box(10.8*d,4.4,24,.25,8.8,.25,0x505765);
  m.box(0,8.72,24,21.8,.4,.35,0x3e4955);
  banner(m,0,7.5,23.7,10,2,[1,23,8,6,8,21][place])
 }
 if((isJourney()&&!type||cfg.tour60&&city60(k*120)===3)&&k%3===0){
  m.box(12,7,15,.14,14,.14,0xc8cbd1);
  for(let i=0;i<3;i++)m.box(14,13.6-i*.78,15,4,.78,.08,[0xc82a35,0xffffff,0x188253][i]);
  banner(m,14,5,15,6,1.8,place===5&&isJourney()?21:1);
  m.box(14,3.3,15,.25,6.6,.3,0x536377)
 }
 if(isJourney()&&k>=0&&journeyStarts.includes((k+1)*120)){
  m.box(15,4.83,62,8,.4,21,0x1f333c);
  m.box(15,5.07,62,8,.15,21,0x38daab,6);
  for(let z of [56,62,68]){
   m.box(15,2.35,z,.44,4.9,.44,0xcacbd2);
   m.box(15,.97,z,1.1,2,.9,0xcc3821)
  }
  banner(m,15,4.34,51.3,5,1.44,15)
 }
 if(valley&&(k===24||k===32||k===37)){
  const shore=13.8;
  for(let i=0;i<3;i++){
   const z=27+i*24,x=shore+1.9*sin(k+i),h=2.4+.4*sin(i*k),w=4.1+1.05*cos(i+k);
   m.box(x,h*.41,z,w,h+1,10,0xa1977e);
   m.q([x-w*.56,h,z-5.4],[x+w*.56,h,z-5.4],[x,h+.95,z-5.4],[x,h+.95,z-5.4],0x433c38);
   m.q([x-w*.56,h,z+5.4],[x,h+.95,z+5.4],[x,h+.95,z-5.4],[x-w*.56,h,z-5.4],0x68483f);
   m.q([x+w*.56,h,z+5.4],[x+w*.56,h,z-5.4],[x,h+.95,z-5.4],[x,h+.95,z+5.4],0x594043);
   for(let d of [-1,1])m.box(x+d*.86,h*.52,z-5.02,.76,.62,.03,0xfad291,6);
  }
  banner(m,shore,2.27,20.6,5.2,1.15,22)
 }
 if(type===4&&k%4===2){
  for(let j=0;j<4;j++){
   const pos=[37+j*5,9+2*sin(j),33+j*6];
   for(let d of [-1,1])beam(m,pos,add(pos,[.84*d,.21,.21]),.07,.14,0xfff6e4,30)
  }
  m.box(15,1.3,42,4.5,2.9,7,0x4fbed0);m.box(15,2.96,42,5.3,.34,8,0xeee3cc);
  for(let z of [34,49]){m.box(15,1.1,z,.08,2.3,.08,0xfefefe);frustum56(m,15,2.2,z,1.9,.15,.8,0xf55b3a,8)}
 }
 if(tokyo&&k%4===1){
  for(let i=0;i<8;i++)m.box(12.4,2+i*1.25,52,.22,.95,4,i%2?0xf32981:0x39cdff,27)
 }
 if(cfg.events63&&wrap(k*17+routeSeed80,31)===2){
  for(let i=0;i<7;i++)frustum56(m,10.8,0,25+i*7,.41,.08,1.45,0xff6024,6,6);
  m.box(12.1,.84,64,2.1,1.32,4.7,0xd99f28);
  m.box(12.1,1.83,64,1.86,.77,2.5,0x293445);
  m.box(12.1,2.32,64,1.2,.21,.4,0xff9429,6)
 }
}
function passWear(s){
 return ease((s-4800)/45)*ease((7200-s)/45)
}
// The pass uses jointed pavement. Keep the saved highway preset intact.
function pavementAt(p){
 if(!isJourney())return cfg.pave63;
 const s=distanceBase+p.s;
 return passWear(s)
}
