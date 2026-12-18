'use strict';
const journeyPlaces=['Душанбе','Варзоб','Перевал','Снежные горы','Худжанд'];
const stageLength=2400;
function isJourney(){return !!trip80?.journeyMode&&mode===4}
function stageAt(m){return clamp(floor(m/stageLength),0,4)}
function checkpoint(){
 const n=progress.routeCheckpoint;
 return Number.isInteger(n)&&n>=0&&n<=4?n:0
}
function prepareJourney(){
 trip80={journeyMode:true};
 for(const key of ['tour60','land','span','highWeather','day','events63','run60','front63','lanes63'])trip80[key]=cfg[key];
 Object.assign(cfg,{tour60:false,land:0,span:2,highWeather:0,day:0,front63:true,run60:0,events63:true,lanes63:4})
}
function journeyTick(){
 if(!isJourney()||trial||state!=='play')return;
 const m=distanceBase+player.s;
 if(m>=12000){
  if(duo){duo.arrived=true;completePair(duo);return}
  progress.routeCheckpoint=0;progress.tours=(progress.tours||0)+1;winner=true;finish();return
 }
 if(!duo&&stageAt(m)>checkpoint()){
  progress.routeCheckpoint=stageAt(m);cfg.energy62=1;player.nos=1;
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
 const m=clamp(distanceBase+player.s,0,12000),i=stageAt(m),y=duo?235:138;
 const x=W/2;
 box(x-163,y-22,326,55,'#090b10d9',12);
 const g=section80(m);
 const warn=g.r>460&&g.a!==g.b;
 let label=journeyPlaces[i]+'   →   '+(journeyPlaces[i+1]||'Финиш')+'    '+((stageLength*(i+1)-m)/1000).toFixed(2)+' км';
 if(warn)label='Полосы   '+g.a+' → '+g.b+'   ·   '+(g.r<720?Math.ceil(720-g.r)+' м':g.a>g.b?'Сужение':'Расширение');
 if(duo?.arrived)label=duo.completed?'Худжанд   ·   Финиш вдвоём':'Худжанд   ·   Ждём друга';
 text(label,x,y,17,warn&&!duo?.arrived?'#ffba45':white,'center',false,302);
 for(let j=0;j<5;j++)bar20(x-147+j*60,y+17,54,clamp(m/stageLength-j,0,1),j<i?'#43e6ad':orange)
}
function roadside(m,k,type,tokyo){
 const place=stageAt(k*120),valley=varzob82(k*120+60);
 if(isJourney()&&k>=0&&k<100&&k%20===0){
  for(let d of [-1,1])m.box(10.8*d,4.4,24,.25,8.8,.25,0x505765);
  m.box(0,8.72,24,21.8,.4,.35,0x3e4955);
  banner(m,0,7.5,23.7,10,2,[1,23,6,6,21][place])
 }
 if((isJourney()&&!type||cfg.tour60&&city60(k*120)===3)&&k%3===0){
  m.box(12,7,15,.14,14,.14,0xc8cbd1);
  for(let i=0;i<3;i++)m.box(14,13.6-i*.78,15,4,.78,.08,[0xc82a35,0xffffff,0x188253][i]);
  banner(m,14,5,15,6,1.8,place===4&&isJourney()?21:1);
  m.box(14,3.3,15,.25,6.6,.3,0x536377)
 }
 if(isJourney()&&k>=0&&k<100&&k%20===19){
  m.box(15,4.83,62,8,.4,21,0x1f333c);
  m.box(15,5.07,62,8,.15,21,0x38daab,6);
  for(let z of [56,62,68]){
   m.box(15,2.35,z,.44,4.9,.44,0xcacbd2);
   m.box(15,.97,z,1.1,2,.9,0xcc3821)
  }
  banner(m,15,4.34,51.3,5,1.44,15)
 }
 if(valley){
  const sign=sin((k*120+60)*PI/600+.6)>0?1:-1;
  if(k%3===0){
   const x=sign*21;
   for(let i=0;i<6;i++)m.box(x+i*sign*.62,1+i*.73,63,.7,4.4+i*.42,4.5,0x80bed4,23)
  }
  if(k%4===1){
   const x=-sign*14;
   m.box(x,1.6,30,5.4,3.4,9,0x9b6748);m.box(x,3.45,30,6,.4,10,0x403236);
   banner(m,x,2.48,25.3,5.2,1.45,22)
  }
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
