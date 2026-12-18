'use strict';
const classes20=['D','C','B','A','S','S+'];
const rankNames=['Новичок','Водитель','Уличный гонщик','Профессионал','Мастер','Элита','Чемпион','Легенда'];
const parts20=['Шины','Тормоза','Двигатель','Турбина','Коробка','Подвеска','Нитро','Облегчение','Аэродинамика'];
const styles20=['Универсал','Дрифт','Скорость','Разгон','Управляемость'];
const paintKeys='paint custom rgb rims lower camber wing tint neon vinyl kit60 body80 bulb60 coat roof68 side68 accent68 mirror68 rim68 track68 plate series62 region62 spring60 compound80 swap60 air60 ratio stage tyres pads n2'.split(' ');
const snapshotPaint=()=>Object.fromEntries(paintKeys.map(k=>[k,Array.isArray(cfg[k])?[...cfg[k]]:cfg[k]]));
const factoryPaint={...snapshotPaint(),stage:0,tyres:0,pads:0,n2:0,swap60:0,air60:0,custom:false,rgb:[255,102,0],paint:6,coat:0,neon:0,rims:0,vinyl:0,body80:0,kit60:0,rim68:0};

const economy={upgradeSteps:[2,3,5,7,10],bands:[[0,0],[20000,50000],[60000,120000],[150000,300000],[350000,750000],[800000,2000000]],base:[500,600,750,850,650,550,800,650,900]};
const stock20=fleet.map(c=>{
 const grade=c.revuelto?5:c.id===grantaId?0:c.id===7?0:c.limit<71?1:c.limit<80?2:c.limit<85?3:c.limit<98?4:5;
 const [low,high]=economy.bands[grade];
 const ratio=Math.min(1,Math.max(0,(c.limit-[0,60,71,80,85,98][grade])/[1,11,9,5,13,12][grade]*.7+(c.power-9)*.04));
 const cost=c.revuelto?1800000:c.id===grantaId?0:Math.round((low+(high-low)*ratio)/500)*500;
 return {...c,grade,cost,make:/^(Mercedes|AMG |G63 )/.test(c.name)?'Mercedes-Benz':c.name.startsWith('Li Auto')?'Li Auto':c.name.split(' ')[0]};
}).sort((a,b)=>a.cost-b.cost);
const price20=id=>stock20.find(c=>c.id===id);
function migrate20(){
 if(cfg.progress20)return;
 const old=cfg.career94;
 const existing=!!window.hadDriverSave;
 const starter=existing?(old?.car??cfg.model):7;
 const owned=existing?[...new Set([starter,cfg.model,...(old?.owned||[]),...(cfg.owned60||[])])]:[starter];
 cfg.progress20={id:crypto.getRandomValues(new Uint32Array(2)).join('').slice(0,12),xp:0,earned:old?.earned||0,
 runs:old?.paidRuns||0,stats:{},history:[],favs:[],looks:{},styles:{},daily:{},week:{},wins:0,best:[],claimed:-1,streak:0};
 cfg.progress20.looks[cfg.model]=snapshotPaint();
 cfg.career94={...old,rank:old?.rank||0,owned,car:starter,parts:old?.parts||{}};
 cfg.cash=existing?max(0,cfg.cash||0)+max(0,old?.credits||0):300;
 cfg.model=starter;
 delete cfg.career94.credits;
}
cfg.fade20??=0;
migrate20();
let progress=cfg.progress20;
progress.looks[grantaId]??={...factoryPaint,paint:7,wing:0,lower:0,camber:0,track68:0};
progress.looks[revId]??={...factoryPaint,custom:true,rgb:[255,99,8],lower:0,track68:0,camber:0,wing:0};
let garage=cfg.career94;
// Keep purchase receipts and per-car data outside the active roster.
function activateGranta(){
 const old=garage.owned.filter(id=>!onSale(id));
 if(old.length)garage.retired=[...new Set([...(garage.retired||[]),...old])];
 const active=onSale(garage.car)&&garage.owned.includes(garage.car)?garage.car:grantaId;
 if(garage.car!==active||cfg.model!==active){
  progress.looks[garage.car]=snapshotPaint();
  Object.assign(cfg,progress.looks[active]);
  cfg.rgb=[...cfg.rgb];
 }
 garage.owned=[...new Set([grantaId,...garage.owned.filter(onSale)])];
 garage.car=cfg.model=cfg.careerCar60=cfg.careerPick60=active;
 cfg.owned60=garage.owned.slice();
 cfg.collection80=(cfg.collection80||[]).filter(onSale);
 delete cfg.preCar60;
 if(!onSale(garage.target))delete garage.target;
}
activateGranta();
Object.defineProperty(garage,'credits',{get:()=>cfg.cash,set:v=>{cfg.cash=max(0,v)},configurable:true});
function levels20(id=garage.car){
 const levels=garage.parts[id] ||= [];
 while(levels.length<9)levels.push(0);
 return levels;
}
function select20(id){
 if(!onSale(id)||!garage.owned.includes(id))return;
 progress.looks[garage.car]=snapshotPaint();
 garage.car=cfg.model=id;
 Object.assign(cfg,progress.looks[id]||factoryPaint);
 cfg.rgb=[...cfg.rgb];return save();
}
function day20(){return floor((Date.now()+18000000)/86400000)}
function refreshTasks(){
 const date=day20(),week=floor((date+3)/7);
 if(!progress.daily||progress.daily.key!==date)progress.daily={key:date,km:0,passes:0,drift:0,done:{}};
 if(!progress.week||progress.week.key!==week)progress.week={key:week,km:0,passes:0,drift:0,done:{}};
}
refreshTasks();
function level20(){return min(100,1+floor(sqrt(progress.xp/300)))}
function rank20(){return rankNames[[5,10,20,35,50,70,90,100].findIndex(n=>level20()<=n)]}
let ride=null;
function carStats(id){return progress.stats[id]||={m:0,runs:0,top:0,cr:0}}
function beginRide(){
 if(!garage.owned.includes(cfg.model)&&!duo)cfg.model=garage.car;
 refreshTasks();
 ride={initialXP:progress.xp,id:cfg.model,metres:0,multi:1,prevPass:0,prevHits:0,prevCash:cfg.cash,cr:0,xp:0,seconds:0,done:false,chain:0,level:level20(),top:0};
}
function earn20(amount,xp){
 const before=level20();
 progress.xp+=xp;
 if(level20()>before){
   amount+=level20()*100;
   progress.history.unshift('Уровень '+level20()+'  ·  +'+level20()*100+' CR');
   progress.history.length=min(progress.history.length,20);
   say(progress.history[0],2);
 }
 cfg.cash+=amount;
}
// Only reward settled, consecutive manoeuvres on the highway.
function mastery(metres,overtakes){
 const p=player,r=ride;
 if(p.hit>0||p.tumbling||p.v<12||abs(p.yaw)>.65){
  r.lastPass=-10;r.laneStart=null;r.slideRun=0;return
 }
 let bonus=0,label='';
 if(overtakes){
  if(overtakes>1||time-(r.lastPass??-10)<1.35){
   bonus=35;label='Двойной обгон';r.lastPass=-10
  }else r.lastPass=time
 }
 if(p.skid&&abs(p.slip)>.16){
  r.slideRun=(r.slideRun||0)+metres;
  if(r.slideRun>=100&&!bonus){
   r.slideRun-=100;bonus=45;label='Дрифт · 100 м'
  }
 }else r.slideRun=0;
 if(time>=(r.laneCheck||0)){
  r.laneCheck=time+.1;
  const width=pitch63(),n=laneCount63(),lane=Math.round(p.x/width+(n-1)*.5);
  const stable=lane>=0&&lane<n&&abs(p.x-(lane-(n-1)*.5)*width)<.44&&abs(p.yaw)<.065&&!p.skid;
  if(stable){
   if(r.laneStart!=null&&lane!==r.laneStart&&n===r.lanes&&abs(lane-r.laneStart)===1&&
    time-r.departed>.35&&time-r.departed<2.8&&time-(r.lastPass??-10)<2&&
    time>(r.lastLaneBonus||0)+4&&!bonus){
    r.lastLaneBonus=time;bonus=25;label='Точное перестроение'
   }
   r.laneStart=lane;r.lanes=n;r.departed=time
  }
 }
 if(bonus){
  r.chain+=2;r.expires=time+9;r.pulse=time;
  const cr=bonus*r.multi;earn20(cr,5);
  r.skill=label+'  +'+cr;r.skillEnd=time+1.6
 }
}
function driveEconomy(dt){
 if(!ride||ride.done||count>0||state!=='play')return;
 if(hits>ride.prevHits){ride.clean=0;ride.chain=0;ride.lastPass=-10;ride.laneStart=null;ride.slideRun=0;ride.skillEnd=0;ride.multi=1;player.series90=0;player.startClean90=distanceBase+player.s;ride.prevHits=hits}
 if(time>(ride.expires||0)){ride.chain=0;ride.multi=1}
 ride.cruise=player.v*3.6>=120?(ride.cruise||0)+dt:0;
 progress.daily.cruise=max(progress.daily.cruise||0,ride.cruise);
 const overtakes=max(0,passes-ride.prevPass);
 ride.prevPass=passes;
 if(player.v<=6){ride.slideRun=0;ride.laneStart=null;ride.lastPass=-10}
 if(player.v>6 && Number.isFinite(player.v)){
   const metres=player.v*dt;
   ride.seconds+=dt;ride.metres+=metres;
   ride.clean=(ride.clean||0)+metres;ride.bestClean=max(ride.bestClean||0,ride.clean);
   const daily=progress.daily;
   daily.clean=max(daily.clean||0,ride.clean/1000);
   if(sun63(duo?.live?duo.clock:time)>.64)daily.night=(daily.night||0)+metres/1000;
   if(player.skid&&abs(player.slip)>.13)daily.slide=(daily.slide||0)+metres;
   if(overtakes||player.skid&&abs(player.slip)>.13){
    if(overtakes||time>(ride.nextSlide||0)){
     ride.chain+=overtakes||1;ride.nextSlide=time+1.6;ride.pulse=time
    }
    ride.expires=time+9
   }

   if(!trial&&landscape())mastery(metres,overtakes);
   ride.multi=min(10,1+floor(ride.chain/3));
   if(ride.seconds>=1){
     ride.seconds-=1;
     const speed=player.v*3.6;
     const oncoming=layout===1&&cfg.flow&&player.x<0;
     earn20(Math.round(11+min(speed,300)/70+(player.skid?3:0)+(oncoming?2:0)),2);
   }
   if(overtakes){
     
     earn20(6*overtakes*ride.multi,4*overtakes);
   }
   for(const period of [progress.daily,progress.week]){
     period.km+=metres/1000;period.passes+=overtakes;if(player.skid)period.drift+=dt;
   }
   const stats=carStats(ride.id);
   stats.m+=metres;stats.top=max(stats.top,player.v*3.6);
   ride.top=max(ride.top,player.v*3.6);
 }
 recordIncome();
}
function recordIncome(){
 const income=max(0,cfg.cash-ride.prevCash);
 ride.cr+=income;progress.earned+=income;carStats(ride.id).cr+=income;ride.prevCash=cfg.cash;
}
function settle20(){
 if(!ride||ride.done)return;
 ride.done=true;
 if(ride.metres>=100){
   const bonus=hits===0?floor(ride.metres/1000)*75:0;
   ride.bonus=bonus;
   earn20(bonus,30);
   progress.runs++;carStats(ride.id).runs++;
   if(mode===2?place===1:winner&&(contractRun||mode===4&&task60||mode===8||mode===10))progress.wins++;
   if(ride.top>0&&progress.best.length&&ride.top>Math.max(...progress.best.map(s=>s.top))+1){earn20(150,20);ride.record=true}
   progress.best.push({name:cfg.nick62,km:ride.metres/1000,top:Math.round(ride.top)});
   progress.best.sort((a,b)=>b.km-a.km);progress.best.length=min(10,progress.best.length);
 }
 recordIncome();save();
}
function claimDay(){
 const today=day20();
 if(progress.claimed>=today)return;
 progress.streak=progress.claimed===today-1?progress.streak%7+1:1;
 progress.claimed=today;
 const amount=[1000,2000,0,3500,0,5000,0][progress.streak-1];
 cfg.cash+=amount;
 let label='';
 if(progress.streak===3){progress.ice=true;label='Ледник · Внешний вид → Улучшения'}

 if(progress.streak===5){progress.gold=true;label='Диски · Внешний вид → Улучшения'}
 if(progress.streak===7){
   const gift=stock20.find(c=>onSale(c.id)&&!garage.owned.includes(c.id)&&c.grade===1);
   if(gift){garage.owned.push(gift.id);label=gift.name;if(garage.target===gift.id)delete garage.target}else{cfg.cash+=10000;label='10 000 CR'}
 }
 progress.history.unshift('Бонус дня '+progress.streak+(amount?'   +'+amount+' CR':'   ·   '+label));
 save();
}
function purchase(commit){
 if(window.saveBlocked22||!Number.isSafeInteger(cfg.cash))return false;
 const old=JSON.parse(JSON.stringify(cfg));
 try{if(commit())return true}catch{}
 Object.assign(garage,old.career94);Object.assign(progress,old.progress20);
 if(!('target' in old.career94))delete garage.target;
 Object.assign(cfg,old,{career94:garage,progress20:progress});
 return false;
}
function buy20(id){
 const car=price20(id);
 if(!onSale(id)||!car||garage.owned.includes(id)||cfg.cash<car.cost)return false;
 return purchase(()=>{cfg.cash-=car.cost;garage.owned.push(id);
 if(garage.target===id)delete garage.target;
 progress.history.unshift('Куплено · '+car.name);
 return select20(id)});
}
function upgrade20(i,expectedLevel=levels20()[i]){
 const levels=levels20(),cost=upgradePrice(i);
 if(!cost||levels[i]!==expectedLevel||cfg.cash<cost)return false;
 return purchase(()=>{cfg.cash-=cost;levels[i]++;return save()});
}
function upgradePrice(i,level=levels20()[i]){
 if(!Number.isInteger(i)||!Number.isInteger(level))return 0;
 const price=economy.base[i]*economy.upgradeSteps[level];
 return Number.isSafeInteger(price)&&price>0?price:0
}
save();
function collectionSize(){return garage.owned.length+Number(!garage.owned.includes(grantaId))}
