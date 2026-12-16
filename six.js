'use strict';
const runs60=['Свободный','No Hesi','Макс. скорость','Доставка','Выживание','Спринт 1 км','Экспедиция','Слалом'];
const goals60=['Без ограничения по времени','8 близких обгонов за 90 с','Набери 250 км/ч за 60 с','3 км без ударов за 100 с','Продержись 5 км без удара','Пройди 1 км за 25 с','Проедь 100 км в своём темпе','12 близких обгонов без ударов за 2 мин'];
let task60=0,slow60=0,scale60=1,load60=0;
function high60(p){let t=time-(p.beamAt??-5);return t>=0&&(t<.17||t>.27&&t<.47)}
function signal60(){
 let p=player;if(state!=='play'||time-(p.beamAt??-3)<.85)return;
 p.beamAt=time;
 if(duo?.live){say('СИГНАЛ',.6);return}
 if(mode!==4||p.v<0)return;
 if(p.offer90&&p.offer90.until>time&&!p.duel80){
 let b=p.offer90.car;p.offer90=null;
 if(abs(b.s-p.s)<95){p.duel80={rival:b,end:distanceBase+p.s+800,base:b.cruise58||b.v};say('СПРИНТ   /   800 м');return}
 }
 if(!task60&&!p.duel80&&time-(p.call80??-9)<2.5){
  let b=traffic.find(b=>b.sign===1&&!b.utility63&&!b.cop&&b.s>p.s+4&&b.s<p.s+85&&abs(b.x-p.x)<4);
  if(b){p.duel80={rival:b,end:distanceBase+p.s+800,base:b.cruise58||b.v};p.call80=-10;say('СПРИНТ   /   800 м');return}
 }
 p.call80=time;
 let a=traffic.filter(b=>b.sign===1&&b.s>p.s+4&&b.s<p.s+155&&abs(b.x-p.x)<2.28).sort((a,b)=>a.s-b.s)[0];
 if(!a){say('ПОЛОСА СВОБОДНА',.8);return}
 if(a.goal!==a.lane||a.recover58>0){say('МАНЁВР',.8);return}
 if(a.temper90===2&&a.serial62%3===1&&!a.refused90){a.refused90=true;say('НЕ УСТУПАЕТ',.75);return}
 a.request=time+3.2;a.check=time+.16;say('ДАЛЬНИЙ СВЕТ',.56)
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
 if(time>a.request||a.s-p.s<4||abs(p.x-a.x)>2.6||a.recover58>0){a.request=0;return}
 if(time<a.check)return;
 a.check=time+.21;
 for(let d of [1,-1]){
  let l=a.lane+d;if(!clear60(a,l,p))continue;
  a.goal=l;a.blink=d;a.moveAt=time;a.fast=true;a.request=0;
  say(d>0?'УСТУПАЕТ ВПРАВО':'УСТУПАЕТ ВЛЕВО',1);return
 }
 if(ttl<=0)say('РЯД ЗАНЯТ',.78)
}
function beamUI60(x){
 let y=292,on=high60(player),c=on?'#ffffff':'#8be7ff';
 circ(x+33,y+30,32,on?'#167be3':'#0913258c','#ffffff66',1.8);
 for(let i=-1;i<=1;i++)line(x+14,y+30+i*7,x+31,y+30+i*7,c,2.6);
 ui.beginPath();ui.ellipse(x+36,y+30,16,13,0,-PI/2,PI/2);ui.closePath();ui.strokeStyle=c;ui.lineWidth=2.6;ui.stroke();
 tap(x-7,y-10,80,80,signal60)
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
 let right=W-max(35,W*.035);box(right-119,290,119,31,panelBg,9);text(s,right-59,306,16,wet?'#77eaff':'#ffb55a','center',false,110)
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
let tier93=1,good93=0;
function tune93(hz,late){
 if(hz<111||late>=7){tier93=max(0,tier93-1);good93=0}
 else if(hz>=118&&late<=1){if(++good93>=6){tier93=min(3,tier93+1);good93=0}}
 else good93=0
}
function resolution93(){
 const native=min(1080,innerHeight*devicePixelRatio);
 return min([1,.6,.75,.9,1][cfg.resolution],[486,576,648,720][tier93]/native)
}
function scaleFrame60(dt){
 if(!cfg.auto60||state!=='play'){load60=0;return 1}
 load60+=dt;
 if(load60>1.8){load60=0;let target=[60,30,60,90,120][cfg.fpsCap];scale60=clamp(scale60+(fps<target*.76?-.075:fps>target*.94?.035:0),.7,1)}
 return scale60
}
const places60=['Токио','Альпы','Дубай','Душанбе','Майами','Автобан','Норвегия'],types60=[0,1,2,0,4,0,1];
function city60(m){return wrap((cfg.city60||0)+routeIndex82(m),7)}
function travel60(m,k){
 let id=city60(k*120+60);
 for(let d of [-1,1]){
 let x=d*12.7;
 if(id===0)for(let i=0;i<5;i++){
 let z=12+i*24,h=9+4*cos(z+k),c=i%2?0x27ecff:0xff2876;
 m.box(x,h,z,1.6,7,.46,0x101731);m.box(x,h,z-.26,1.46,6.77,.05,c,6);
 for(let j=0;j<6;j++)m.box(x,h-2.6+j,z-.31,1.17,.54,.074,0x19112b)
 }
 if(id===1||id===6)for(let j=0;j<5;j++){
 let z=8+j*24;
 if(id===1)fir56(m,d*13,z,6+j%3);
 else{m.box(d*16,1.84,z,5,3.6,5,0xa13c29);m.box(d*16,3.82,z,5.6,.39,5.6,0xf2ffff);m.box(d*16,2,z-2.51,2,1,.11,0xffd298,6)}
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
 if(wrap(k,7)===4){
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
 for(let [i,[s,v]] of [['Пробег',(stats.metres/1000).toFixed(1)+' км'],['Максимальная скорость',Math.round(stats.top)+' км/ч'],['Близкие обгоны',stats.passes],['Уступили дорогу',stats.given],['Удары',stats.hits],['Победы в испытаниях',stats.won],['Машины в карьере',cfg.owned60.length+' / '+fleet.length]].entries()){
 let y=265+i*48;line(a+24,y-23,a+w-24,y-23,'#ffffff1f',1);text(s,a+26,y,17,muted);text(String(v),a+w-26,y,23,white,'right',true)
 }
}
function dealer60(x){
 let a=x+680,w=W-x-a;
 let n=cfg.careerCar60,car=fleet[n],owned=cfg.owned60.includes(n),cost=500+100*(n%7)+Math.round(car.limit/10)*50;
 box(a,135,w,514,'#0b1424ef',16,'#81cee438');
 text('ГАРАЖ КАРЬЕРЫ',a+23,178,20,'#91e4ff');
 text(car.name,a+22,235,37,white,'left',true,w-45);
 text(car.motor+'    /    '+car.drive+'    /    '+Math.round(car.limit*3.6)+' км/ч',a+23,281,17,muted);
 choice(a+16,320,w-32,'Модель',fmt(n+1)+'/'+fleet.length,d=>{cfg.careerCar60=wrap(n+d,fleet.length)});
 btn(a+16,402,w-32,65,owned?cfg.careerPick60===n?'Выбрана':'Выбрать':cost+' CR   •   Купить',()=>{
 if(!owned){
 if(cfg.cash<cost){levelMsg='Не хватает CR';return}
 cfg.cash-=cost;cfg.owned60.push(n)
 }
 cfg.careerPick60=n;levelMsg=''
 },true);
 text('На старт выйдет',a+23,521,17,muted);
 text(fleet[cfg.careerPick60].name,a+23,563,28,white,'left',true,w-45);
 text(levelMsg||'Вне карьеры доступны все авто',a+22,615,16,'#96defe','left',false,w-40)
}
function milestone60(p,u,dt){
 let st=cfg.stats60;
 st.metres+=u*dt;st.top=max(st.top,u*3.6);
 if(time>(p.saveAt||0)+12){save();p.saveAt=time}
 if(time<(p.nextAward||0))return;p.nextAward=time+.1;for(let [id,ok,label] of [['speed',u>=300/3.6,'КЛУБ 300'],['run',passes>=10&&hits===0,'ЧИСТЫЙ ОБГОН'],['way',st.metres>100000,'100 КМ']]){
 if(ok&&!st[id]){st[id]=true;cfg.cash+=500;say(label+'   +500 CR',1.7);save()}
 }
}
function altGauge60(x,y,p){
 let r=74;
 circ(x,y+8,r+9,panelBg,'#b4e5ff55',2);
 for(let i=0;i<38;i++){
 let a=2.34+i*.127,c=cos(a),s=sin(a);
 line(x+c*(r-9),y+8+s*(r-9),x+c*r,y+8+s*r,i>p.rpm/spec().redline*37?'#ffffff42':i>31?orange:'#76eaff',4)
 }
 text(String(Math.round(abs(p.v)*3.6)),x,y+1,50,white,'center',true);
 text('км/ч    '+(p.gear||'R'),x,y+34,14,white,'center');
 box(x-43,y+57,86,6,'#ffffff30',3);box(x-43,y+57,86*p.nos,6,'#5de4ff',3)
}
let jet60,rail60;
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
 jet60=m.bake();
 m=new Mesh();
 for(let j=0;j<5;j++){
 m.box(0,0,j*16,3,3,15.75,0xb6d0d9);m.box(0,.54,j*16,3.14,.91,15,0x213141);m.box(0,-.32,j*16,3.14,.23,15.7,0xff4b26,6);
 for(let i=0;i<6;i++)m.box(0,.55,j*16-6.25+i*2.5,3.16,.69,1.87,0xffc791,6)
 }
 rail60=m.bake()
 }
 let k=floor((player.s+distanceBase)/120);
 for(let j=k-1;j<=k+3;j++){
 let z=j*120+60-distanceBase;
 if(!varzob82(z+distanceBase)&&cfg.tour60&&wrap(j,7)===4)rail60(road(z,wrap(time*24,360)-178,11),rot(PI/2+angle(z)));
 if(wrap(j,7)===3)jet60(road(z,wrap(time*31,400)-190,36+sin(time)*2),rot(0,0,-PI/2))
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
   if(closing>.3&&gap<2+a.v*.46+closing*1.42)
    a.slowdown=max(a.slowdown,clamp(closing*closing/(2*max(.6,gap-2))+.5*closing,1.2,11))
  }
  consider(p);
  for(let b of traffic)if(a!==b&&b.sign===1)consider(b)
 }
 if(a.slowdown>0&&a.v>0){
 a.brake=true;a.v=max(0,a.v-(a.slowdown+3.8)*dt)
 }
}
