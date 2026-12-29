'use strict';
const runs60=['Свободный','No Hesi','Макс. скорость','Доставка','Выживание','Спринт 1 км','Экспедиция','Слалом'];
const goals60=['Без ограничения по времени','8 близких обгонов за 90 с','Набери 250 км/ч за 60 с','3 км без ударов за 100 с','Продержись 5 км без удара','Пройди 1 км за 25 с','Проедь 100 км в своём темпе','12 близких обгонов без ударов за 2 мин'];
let task60=0,slow60=0;
function high60(p){
 if(state!=='play')return false;
 if(keyState.KeyF||pad.buttons&1024)return true;
 for(const id of touches.values())if(id==='beam')return true;
 return time-(p.beamAt??-5)<.075
}
function signal60(){
 if(state!=='play')return;
 player.beamAt=time;
 requestYield()
}
function requestYield(){
 const p=player;
 if(mode!==4||duo||p.v<0||cos(p.yaw)<.55)return;
 let lead=null;
 for(const b of traffic){
  if(b.sign!==1||b.s<=p.s+3||b.s>p.s+130||abs(b.x-p.x)>2.35)continue;
  if(!lead||b.s<lead.s)lead=b
 }
 if(!lead||lead.recover58>0||lead.goal!==lead.lane||lead.yieldUntil>time)return;
 if(!lead.request||lead.request<time){
  const delay=lead.drivingStyle==='novice'?1.32:lead.drivingStyle==='aggressive'?.86:lead.drivingStyle==='racer'?.18:.25;
  lead.check=time+delay+.08*((lead.serial62||0)%4)
 }
 lead.request=time+4
}
function clear60(a,l,p){
 if(l<0||l>=laneCount63()||cfg.flow&&l<floor(laneCount63()/2))return false;
 let x=laneX63(l);
 function risk(b){
 let d=b.s-a.s,end=d+2.4*(b.v-a.v);
 return min(d,end)<11&&max(d,end)>-10
 }
 return !(abs(p.x-x)<2.7&&risk(p))&&!traffic.some(b=>b!==a&&(b.lane===l||b.goal===l||abs(b.x-x)<2.7)&&risk(b))
}
function courtesy60(a,p){
 if(!a.request)return;
 if(time>a.request||a.s-p.s<3||abs(p.x-a.x)>2.6||a.recover58>0){a.request=0;return}
 if(time<a.check)return;
 a.check=time+.21;
 for(let d of [1,-1]){
  let l=a.lane+d;if(!clear60(a,l,p))continue;
  a.goal=l;a.blink=d;a.moveAt=time;a.fast=true;a.request=0;a.yieldUntil=time+2.5;
  say(d>0?'УСТУПАЕТ ВПРАВО':'УСТУПАЕТ ВЛЕВО',1);return
 }
 if(ttl<=0)say('РЯД ЗАНЯТ',.78)
}
function beamUI60(x,y=292){
 const g=controlSlot58('beam',x+33,y+30,80,80);
 if(!g)return;
 let on=high60(player),c=on?'#ffd6b8':'#c5dcec';
 ui.save();ui.translate(g.cx,g.cy);ui.scale(g.size,g.size);
 circ(0,0,32,on?'#ff805656':'#09132565',on?'#ff8056':'#ffffff42',1.4);
 for(let i=-1;i<=1;i++)line(-19,i*7,-2,i*7,c,2.6);
 ui.beginPath();ui.ellipse(3,0,16,13,0,-PI/2,PI/2);ui.closePath();ui.strokeStyle=c;ui.lineWidth=2.6;ui.stroke();
 ui.restore();
 if(!controlPreview58)holds.push({id:'beam',x:g.x,y:g.y,w:g.w,h:g.h})
}
function check60(m){
 if(mode!==4||!task60||state!=='play')return;
 let loss=hits>0&&[3,4,7].includes(task60),done=[false,passes>=8,time>=60,m>=3000,m>=5000,m>=1000,m>=100000,passes>=12][task60];
 if(loss||done||time>=[0,90,60,100,Infinity,25,Infinity,120][task60]){
 winner=!loss&&done&&(task60!==2||peak>=250);finish()
 }
}
function hud60(){
 if(mode===4&&task60){
 let s=['',passes+' / 8    •    '+Math.ceil(90-time)+' с',Math.round(peak)+' / 250 км/ч    •    '+Math.ceil(60-time)+' с',Math.ceil(100-time)+' с    •    3 км','БЕЗ УДАРОВ    /    5 км',Math.ceil(25-time)+' с    •    1 км',((player.s+distanceBase)/1000).toFixed(1)+' / 100 км',passes+' / 12    •    '+Math.ceil(120-time)+' с'][task60];
 box(W/2-142,200,284,38,panelBg,9);text(s,W/2,219,17,white,'center')
 }
 let p=player;
 if(p.aqua>.58)p.waterUntil63=time+.65;
 let wet=p.waterUntil63>time;
 if(p.flat||p.temp>.9||p.tread>.8||wet||p.launch||p.draft63>.28){
 let s=p.flat?'ПРОКОЛ':p.launch?'LAUNCH CONTROL':wet?'ВОДА':p.tread>.8?'ИЗНОС ШИН':p.temp>.9?'ПЕРЕГРЕВ ШИН':'СЛИПСТРИМ';
 let right=W-max(35,W*.035);box(right-401,225,119,31,panelBg,9);text(s,right-341,241,16,wet?'#77eaff':'#ffb55a','center',false,110)
 }
}
const engines60=['Заводской','V6','V8','V10','V12'];
function motor60(){
 const c=fleet[cfg.model],i=cfg.swap60;
 if(!i)return c;
 return {...c,motor:engines60[i],redline:[0,7200,6800,8700,8500][i],power:[0,10.7,12.2,13.3,14][i]*sqrt(1600/c.mass),limit:[0,76,82,90,94][i]}
}
function tires60(p,u,dt){
 p.temp=clamp(p.temp+dt*((p.skid?.25:.0018*u+.032*p.load)+p.pedal*.078-(.062+wet*.19)*p.temp),0,1);
 p.tread=cfg.tires60?min(1,p.tread+dt*u*(p.skid?.00038:.000012)*(1+p.temp*.55)/(1+.15*cfg.tyres)):0;
 p.snow60=clamp(p.snow60+dt*(.064*wx.snow-.12*wx.rain-.00053*u),0,1);
 if(visual67())wear=clamp(wear+dt*u*(wx.dust*.00022-.00006*wx.rain),0,1);
 if(p.dentF>.61&&visual67()&&time>p.puff60){
 p.puff60=time+.071;particle(local(p,.26,.93,1.61),[.4,1.2,-1],1.25,0)
 }
 if(p.launch&&(!input.gas||u>2))p.launch=false;
 if(cfg.launch60&&input.gas&&input.brake&&u<.5){p.launch=true;p.reverse=0}
 if(p.launch&&!input.brake){p.start60=time+.95;p.launch=false}
 if(cfg.storm60&&wx.rain>.76&&time>p.next60&&!indoor){
 p.bolt=time;p.next60=time+10+6*abs(sin(time));p.thunder=time+1.2
 }
 if(p.thunder&&time>=p.thunder){p.thunder=0;if(ac&&cfg.sound){burst(185,.64,1.7,39);tone(76,1.1,.22,'sine',28)}}
}
function damage60(p,severity,side,cx,cz){
 if(!cfg.failure60||severity<8)return;
 if(!duo&&cfg.slow60&&mode!==10&&severity>17&&time-p.slowAt>3){slow60=.76;p.slowAt=time}
 if(!cfg.failure60)return;
 p.bent=clamp(p.bent+side*.019*severity,-1,1);
 if(abs(cx)>.6&&severity>16){p.flat=side;p.axle60=cz>0?1:-1;say('ПРОКОЛ  •  СБРОС ДЛЯ РЕМОНТА',2)}
 if(visual67()&&severity>16){
 let front=abs(cz)>1.6;
 if(front)p.bumper60=Math.sign(cz);else p.mirror60=side;
 particle(local(p,cx,.68,cz),[side*4,3,-3],.85,front?6:7)
 }
}
function lamp60(p,d){return (p!==player||visual67())&&p.dentF>.68&&d===(Math.sign(p.lastImpact?.x)||1)}
const places60=['Токио','Альпы','Дубай','Душанбе','Майами','Автобан','Норвегия','Лас-Вегас','Шотландия','Гонконг','Аризона','Исландия','Амальфи','Роттердам'],types60=[0,1,2,0,4,0,1,2,3,0,2,4,4,0];
function city60(m){return extraTour58()?tourPart58(m)[0]:wrap(cityStart58()+routeIndex82(m),7)}
function travel60(m,k){
 let id=city60(k*120+60);
 for(let d of [-1,1]){
 let x=d*12.7;
 if(id===1||id===6)for(let j=0;j<5;j++){
 let z=8+j*24;
 if(id===1){if(d<0&&j%2===0)fir56(m,d*13,z,6+j%3)}
 else fir56(m,d*(13.9+j%2*1.2),z,8.6+j%3)
 }
 if(id===2){
 for(let i=0;i<7;i++)m.box(d*(29+4*sin(k)),i*11+5,66,15-i*1.86,11,15-i*1.86,0x92bcd6,4);
 frustum56(m,d*(29+4*sin(k)),77,66,1,.05,29,0xdce8ec)
 }
 if(id===4)for(let i=0;i<5;i++)palm56(m,x,i*24+5,9+i%3);
 if(id===5){
 m.box(x,4,24,.45,8,.45,0x77808a);m.box(d*5,7.8,24,9.3,2.45,.32,0x0c489b);
 for(let i of [-2.5,2.5]){m.box(d*5+i,7.8,23.79,.18,1.5,.05,0xffffff,6);m.box(d*5+i,8.3,23.79,.68,.26,.05,0xffffff,6)}
 }
 }
 if(id===3){
 m.box(14,19,57,.29,38,.29,0xbac6cf);
 for(let j=0;j<3;j++)for(let i=0;i<15;i++)m.box(14+sin(i*.52),37-j*1.6,57+i*.66,.24,1.62,.72,[0xd51c31,0xffffff,0x12a050][j]);
 m.box(-14,5,31,3.1,10,3.1,0xf6daa3);frustum56(m,-14,10,31,2,.04,4,0xffc13d,12,6)
 }
 if(wrap(k,7)===4&&!railSite60(k)){
 m.box(0,8.65,60,360,1.36,5,0x444c60);
 for(let d of [-1,1]){m.box(14*d,4.4,60,2.6,8.8,4,0x7a8695);m.box(0,9.5,60+d*1.2,360,.22,.18,0x818698)}
 }
 if(wrap(k,7)===3){
 m.box(41,10,72,5,20,5,0x7c8797);m.box(41,21,72,10,3,10,0x243854);m.box(41,22.7,72,11,.16,11,0xff6542,6);m.box(41,25,72,.18,5,.18,0xfffffa);
 m.box(-17,5,62,12,.55,24,0xdde6eb);m.box(-17,4.67,62,12,.14,24,0x28edce,6);
 for(let i of [-6,6]){m.box(-17,2.4,62+i,.45,4.8,.45,0x48576b);m.box(-15,1,62+i,1,2,1,0x137a87)}
 }
}
const kitMesh60=new Map();
function kit60(c,pos,r){
 let key=c.id*12+cfg.kit60*4+cfg.body80;
 if(!kitMesh60.has(key)){
 let m=new Mesh(),k=cfg.kit60===1?1:0;
 for(let d of [-1,1]){
 m.box(d*c.width,.176,0,.135,.133,2.08*c.size,0x1c2231,k);
 m.box(0,.156,d*2.24*c.size,1.94,.11,.335,0x181b24,k);
 for(let j=0;j<3;j++)m.box(d*(.29+.21*j),.181,-2.3*c.size,.043,.202,.33,0x161925)
 }
 if(cfg.body80){
 for(let d of [-1,1]){
  for(let z of c.axles)for(let i=0;i<10;i++){
   let at=j=>[d*(c.width+.03),c.radius+.42*sin(j*PI/10),z*c.size+.43*cos(j*PI/10)];
   beam(m,at(i),at(i+1),.105,.085,cfg.body80===1?0x23272e:0x999fa7)
  }
  m.box(d*.61,.19,-2.36*c.size,.31,.12,.21,0x575c66);
  m.box(d*.61,.19,-2.47*c.size,.25,.08,.012,0x090910);
  m.box(d*.58,.147,2.29*c.size,.79,.069,.31,0x10141b);
  if(cfg.body80===2)for(let j=0;j<5;j++)m.box(d*.39,c.nose+.08+j*.024,(1.83-j*.094)*c.size,.39,.028,.058,0x16191f)
 }
 }
 kitMesh60.set(key,m.bake())
 }
 kitMesh60.get(key)(pos,r)
}
function stats60(x){
 let a=x+580,w=W-x-a;
 box(a,172,w,442,'#0b1321ec',14,'#86ccd433');
 text('ПРОФИЛЬ ВОДИТЕЛЯ',a+26,210,20,'#74eaff');
 let stats=cfg.stats60;
 for(let [i,[s,v]] of [['Пробег',(stats.metres/1000).toFixed(1)+' км'],['Максимальная скорость',Math.round(stats.top)+' км/ч'],['Близкие обгоны',stats.passes],['Уступили дорогу',stats.given],['Удары',stats.hits],['Победы в испытаниях',stats.won],['Машины в карьере',garage.owned.length+' / '+collectionSize()]].entries()){
 let y=265+i*48;line(a+24,y-23,a+w-24,y-23,'#ffffff1f',1);text(s,a+26,y,17,muted);text(String(v),a+w-26,y,23,white,'right',true)
 }
}
function dealer60(x){
 let a=x+680,w=W-x-a;
 const car=fleet[garage.car];
 box(a,135,w,514,'#0b1424ef',16,'#81cee438');
 text('ГАРАЖ КАРЬЕРЫ',a+23,178,20,'#91e4ff');
 text(car.name,a+22,235,37,white,'left',true,w-45);
 text(car.motor+'    /    '+car.drive+'    /    '+Math.round(car.limit*3.6)+' км/ч',a+23,281,17,muted);
 btn(a+16,320,w-32,65,'Мой гараж',()=>openPage20(1));
 btn(a+16,402,w-32,65,'Автосалон',()=>openPage20(3),true);
}
function milestone60(p,u,dt){
 if(trial)return;
 let st=cfg.stats60;
 st.metres+=u*dt;st.top=max(st.top,u*3.6);
 if(time>(p.saveAt||0)+12){save();p.saveAt=time}
 if(time<(p.nextAward||0))return;p.nextAward=time+.1;for(let [id,ok,label] of [['speed',u>=300/3.6,'КЛУБ 300'],['run',passes>=10&&hits===0,'ЧИСТЫЙ ОБГОН'],['way',st.metres>100000,'100 КМ']]){
 if(ok&&!st[id]){st[id]=true;cfg.cash+=500;say(label+'   +500 CR',1.7);save()}
 }
}
function classicDial(x,y,p){
 circ(x,y,86,'#101721ed','#95a6b7',2);
 const top=max(180,Math.ceil(spec().limit*3.6/40)*40);
 for(let i=0;i<=40;i++){
  const a=2.36+i*4.7/40,u=cos(a),v=sin(a);
  line(x+u*(i%5?73:67),y+v*(i%5?73:67),x+u*79,y+v*79,i>34?'#ff5746':white,i%5?1:3);
  if(!(i%5))text(Math.round(i*top/40),x+54*u,y+54*v,12,white,'center')
 }
 const a=2.36+4.7*min(1,abs(p.v)*3.6/top);
 line(x,y,x+cos(a)*66,y+sin(a)*66,orange,3);circ(x,y,6,white);
 text((p.gear||'R')+'   '+Math.round(abs(p.v)*3.6),x,y+33,18,white,'center');
 bar20(x-36,y+58,72,p.dialNos,ice25)
}
function altGauge60(x,y,p){
 let r=74;
 circ(x,y+8,r+9,panelBg,'#b4e5ff55',2);
 for(let i=0;i<38;i++){
 let a=PI+i*PI/37,c=cos(a),s=sin(a);
 line(x+c*(r-9),y+8+s*(r-9),x+c*r,y+8+s*r,i>p.rpm/spec().redline*37?'#ffffff42':i>31?orange:'#76eaff',4)
 }
 text(String(Math.round(abs(p.v)*3.6)),x,y+1,50,white,'center',true);
 text('км/ч    '+(p.gear||'R'),x,y+34,14,white,'center');
 box(x-43,y+57,86,6,'#ffffff30',3);box(x-43,y+57,86*p.dialNos,6,'#5de4ff',3)
}
// One rigid rail frame for both the viaduct and train, including lane
// tapers, road grade, reflection passes and floating-origin rebases.
const railHalf60=132,railTop60=10.13,railGauge60=.82,trainHalf60=27.8,railRun60=railHalf60-trainHalf60-5.2;
let jet60,rail60,railDeck60;
function railSite60(k){
 const metres=k*120+60;
 if(!cfg.tour60||wrap(k,7)!==4||varzob82(metres))return false;
 // Only Miami has a deliberately reserved viaduct corridor. Other
 // cities keep their own scenery rather than spawning a floating train.
 return city60(metres)===4
}
function railTravel60(t,k){return railRun60*sin(TAU*t/37+(wrap(k,17)+1)*.79)}
function makeRailDeck60(m){
 const deck=0x687280,ledge=0xa3a9b1,pier=0x838a8f;
 m.box(0,9.44,0,5.93,1.12,2*railHalf60,deck);
 m.box(0,10.01,0,5.91,.19,2*railHalf60,0x84858b);
 for(const side of [-1,1]){
  m.box(side*railGauge60,railTop60-.039,0,.138,.078,2*railHalf60,0xc2c8ca);
  m.box(side*2.9,10.26,0,.18,.55,2*railHalf60,ledge);
  m.box(side*2.99,10.44,0,.065,.068,2*railHalf60,0x3a4657);
  for(const z of [25,55,85,115]){
   const x=side*z;
   m.box(0,-5.85,x,2.5,29.4,2.6,pier);
   m.box(0,8.77,x,4.9,.58,3.7,0x727e87);
   m.box(0,8.49,x,3.5,.3,2.98,0x5a6770);
   for(const d of [-1,1])m.box(d*1.2,9.16,x,.52,.23,.66,0x494e56)
  }
  m.box(0,10.56,side*(railHalf60-.72),2.6,.98,.55,0x58616e);
  for(const x of [-.66,.66])m.box(x,10.92,side*(railHalf60-.71),.22,.13,.31,0xff765c,6)
 }
}
function makeTrain60(m){
 for(let j=0;j<4;j++){
  const z=(j-1.5)*14;
  m.box(0,1.58,z,2.83,2.50,13.55,0xb6d0d9);
  m.box(0,2.89,z,2.53,.27,12.7,0x626e7d);
  m.box(0,1.87,z,2.89,1.01,12.95,0x243747);
  m.box(0,1.12,z,2.91,.17,13.44,0xe0653a);
  for(let i=-3;i<=3;i++)m.box(0,1.92,z+i*1.74,2.906,.64,1.39,(i+j+4)%3?0x577382:0xc3aa83,(i+j+4)%3?0:6);
  // Window dividers, doors and roof cooling packs share the train VAO.
  for(const side of [-1,1]){
   for(let i=-3;i<=3;i++){
    const x=side*1.464,t=z+i*1.74;
    m.q([x,1.59,t-.032],[x,2.25,t-.032],[x,2.25,t+.032],[x,1.59,t+.032],0x344352);
   }
   for(const end of [-1,1]){
    const t=z+end*6.04;
    m.box(side*1.45,1.5,t,.069,2.11,.91,0x687780);
    m.box(side*1.49,1.92,t,.04,.66,.62,0x223646)
   }
   m.box(0,3.12,z+side*3.55,1.76,.26,2.4,0x46515c);
  }
  if(j<3)m.box(0,1.31,z+7,2.14,1.92,.49,0x222b32);
  for(const bogie of [-4.5,4.5]){
   m.box(0,.25,z+bogie,1.58,.49,1.32,0x292f36);
   for(const d of [-1,1])m.box(d*railGauge60,.19,z+bogie,.31,.38,1.06,0x25272d);
  }
  if(j===0||j===3){
   const end=j===0?-1:1;
   m.box(0,2,z+end*6.79,2.38,1.03,.058,0x204355);
   for(const d of [-1,1])m.box(d*.89,.95,z+end*6.8,.35,.19,.064,0xffe2b4,6);
  }
 }
}
function transport60(){
 if(!landscape())return;
 if(!jet60){
 let m=new Mesh();
 frustum56(m,0,0,0,1.3,1.2,17,0xf4f6fa,10);
 frustum56(m,0,17,0,1.2,.04,4,0xdee9fa,10);
 for(let s of [-1,1]){
 m.q([0,8,0],[0,13,0],[s*13,4,0],[s*13,2,0],0xc4d4ec);
 m.box(s*12.9,3,0,.21,.48,.21,s>0?0x32ff8a:0xff3223,6);m.box(s*3,8,0,1.48,3,1.5,0x848eab)
 }
 jet60=m.bake()
 }
 let k=floor((player.s+distanceBase)/120);
 for(let j=k-3;j<=k+4;j++){
  const z=j*120+60-distanceBase;
  if(railSite60(j)){
   const center=road(z);
   if(visible(center,railHalf60,perfManager.compact?170:310)){
    if(!railDeck60){
     const deck=new Mesh(),train=new Mesh();
     makeRailDeck60(deck);makeTrain60(train);
     railDeck60=deck.bake();rail60=train.bake()
    }
    const basis=rot(PI/2+angle(z));
    const run=railTravel60(time,j);
    railDeck60(center,basis);
    if(!reflectPass&&abs(z-player.s)<100){
     // Contact shadows stay on the deck and follow the road gradient.
     const shade=add(center,trans(basis,[0,railTop60+.012,run]));
     fx.plane(shade,mul(basis.slice(0,3),1.53),mul(basis.slice(6,9),trainHalf60),0x101622,.68,14);
     for(let step=-3;step<=3;step+=3){
      const t=z+step,w=half63(t);
      fx.quad(road(t,-w,.046),road(t,w,.046),road(t+3,w,.046),road(t+3,-w,.046),0x111824,step===0?.31:.14,14);
     }
    }
    rail60(add(center,trans(basis,[0,railTop60,run])),basis)
   }
  }
  if(j>=k-1&&j<=k+3&&wrap(j,7)===3)jet60(road(z,wrap(time*31,400)-190,36+sin(time)*2),rot(0,0,-PI/2))
 }
}
// A staggered scan keeps the car-following cost bounded at high density.
function brake60(a,p,dt){
 if(!cfg.smartCars||a.recover58>0||a.sign!==1)return;
 if(time>=(a.scan60||0)){
  a.scan60=time+.12+.014*a.lane;a.slowdown=0;
  function consider(b){
   let gap=b.s-a.s-2.39*(vehicle(b).size+vehicle(a).size);
   if(gap<-.5||gap>85||abs(b.x-a.x)>(b.impactTime>0?3.45:2.35))return;
   if(b.impactTime>0&&gap<48)a.slowdown=max(a.slowdown,7);
   if(b!==p&&gap<40&&a.v>b.v+2&&a.goal===a.lane&&!a.request&&a.s>p.s+32)a.moveAt=min(time,a.moveAt);
   let closing=a.v-b.v;
   if(closing>5&&gap>4&&gap<16&&a.drivingStyle==='aggressive'&&abs(a.s-p.s)<34&&time>(p.trafficHorn||0)){
    p.trafficHorn=time+7;tone(355,.24,.13,'triangle',350);tone(447,.23,.09,'triangle',449)
   }
   const safe=3+a.v*(a.utility63?1.25:.72+.59*(a.followStyle??.5));
   if(gap<safe&&closing>-.4)a.slowdown=max(a.slowdown,min(5,(safe-gap)*.32));
   if(closing>.3&&gap<safe+closing*1.42)
    a.slowdown=max(a.slowdown,clamp(closing*closing/(2*max(.6,gap-2))+.5*closing,1.2,11))
  }

  for(let b of traffic)if(a!==b&&b.sign===1)consider(b)
 }
 a.deceleration=damp(a.deceleration||0,a.slowdown||0,a.slowdown>6?28:9,dt);
 if(a.deceleration>.08&&a.v>0){
 a.brake=true;a.v=max(0,a.v-(a.deceleration+min(3.8,a.deceleration))*dt)
 }
}
