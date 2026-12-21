'use strict';
modes.push('Бесконечное шоссе','Драг 402 м','Драг 804 м','Радар','Погоня','Город','Сеть • 804 м');
cams.push('Салон','Бампер');
let traffic=[],distanceBase=0,passes=0,peak=0,hits=0,prize=0,escapeTime=0,winner=true,career=-1,journey=0,point=0;
let photoZoom=6.8,photoHeight=1.8,lookYaw=0,backLook=false,wet=0,manualShift=0,wear=0;
const quests=[
 ['Разминка',5,'402 м быстрее 15 с',()=>time<15],
 ['В потоке',7,'На отметке 1 км — 185 км/ч',()=>player.v*3.6>=185],
 ['Боком',3,'Набрать 750 очков за круг',()=>score>=750],
 ['Кольцо',1,'Круг быстрее 72 с',()=>time<72],
 ['Отрыв',8,'Продержаться 60 секунд',()=>escapeTime<3],
 ['Финал',2,'Выиграть гонку',()=>place===1]
];
const sites=[['Площадь Истиклол',0,480],['Кохи Наврӯз',-480,240],['Флагшток',240,240],['АЗС',480,-240],['Автомойка',-240,-480],['Арена дрифта',-480,-240],['82-й микрорайон',480,480],['91-й микрорайон',240,-480],['92-й микрорайон',-480,480]];
const blocksApart=120;
function atCity(x,s){return Math.max(abs(wrap(x+60,120)-60),0)<10||abs(wrap(s+60,120)-60)<10||plaza(x,s)}
function plaza(x,s){return x<-490&&x>-590&&s<-250&&s>-350}
function siteDist(){return hypot(player.x-sites[point][1],player.s-sites[point][2])}
// Sample existing civilian slots without increasing traffic density. Keep one
// of each detailed garage model at most, and leave shared room traffic intact.
function mixGarageTraffic58(seed){
 if(duo)return;
 const cars=traffic.filter(a=>!a.utility63&&!a.taxi90&&!a.sport90&&!a.patrol80&&!a.cop);
 if(!cars.length)return;
 const random=()=>{
  seed=(seed+0x6d2b79f5)|0;
  let n=Math.imul(seed^seed>>>15,seed|1);
  n^=n+Math.imul(n^n>>>7,n|61);
  return ((n^n>>>14)>>>0)/4294967296
 };
 if(cars.length===1&&random()>=.25)return;
 const first=floor(random()*cars.length);
 const vazFirst=random()<.5;
 cars[first].model=vazFirst?grantaId:revId;
 if(cars.length>=6){
  const next=floor(random()*(cars.length-1));
  cars[next+(next>=first)].model=vazFirst?revId:grantaId
 }
}
// Separate random stream per run: never perturb shared room traffic.
let trafficRand58=0;
function randTraffic58(){
 trafficRand58=(trafficRand58+0x6d2b79f5)|0;
 let n=Math.imul(trafficRand58^trafficRand58>>>15,trafficRand58|1);
 n^=n+Math.imul(n^n>>>7,n|61);
 return ((n^n>>>14)>>>0)/4294967296
}
const drawPace58=()=>.76+.24*(randTraffic58()+randTraffic58());
const soloPoolBack58=-310;
function placeTraffic58(a,p,occupied,lo,hi,initial=false){
 const variable=variable80(),lanes=laneCount63(),middle=floor(lanes/2);
 const variation=drawPace58();
 const speed=a.sign*cfg.trafficSpeed/3.6*(a.pace??1)*variation;
 const open=(s,x)=>!occupied.some(b=>b!==a&&abs(x-b.x)<3.15&&abs(s-b.s)<16+min(11,abs(speed-b.v)*.42));
 for(let j=0;j<(initial?144:32);j++){
  const d=mix(lo,hi,randTraffic58());
  if(initial&&abs(d)<34)continue;
  const s=p.s+d,roll=randTraffic58();
  let lane,slot,x;
  if(variable){
   const g=section80(s+distanceBase),left=floor(g.left),right=floor(g.right);
   const i=cfg.flow?(a.sign<0?floor(roll*left):left+floor(roll*right)):floor(roll*(left+right));
   slot=i<left?i-left:i-left+1;
   x=clamp(g.mid+4*(slot-.5*Math.sign(slot)),1.38-g.w,g.w-1.38)
  }else{
   lane=cfg.flow?(a.sign<0?floor(roll*middle):middle+floor(roll*(lanes-middle))):floor(roll*lanes);
   x=laneX63(lane)
  }
  if(!open(s,x))continue;
  Object.assign(a,{s,x,v:speed,cruise58:speed,trafficPace58:variation,yaw:a.sign<0?PI:0,
   ox:0,oz:0,kx:0,kz:0,twist:0,spinRate:0,hazard:0,impactTime:0,recover58:0,brake:false,
   blink:0,request:0,check:0,until80:0,yieldUntil:0,slow80:0,mergeCheck80:0,
   followBrake:0,followSpeed:null,followTimer:0,fast:false,slowdown:0,deceleration:0,
   recalc90:0,nextSpacing58:0,spaceSpeed58:Infinity,moveAt:time+2+8*randTraffic58(),nextTrafficSpawn58:0});
  if(variable)a.slot80=slot;
  else a.lane=a.goal=lane;
  return true
 }
 return false
}
// Basic spacing is not an optional lane-change behavior. Cover the directions
// not handled by the regular smart driver when cruise speeds differ.
function keepTrafficRoom58(a,dt){
 if(a.recover58>0||a.v*a.sign<=0)return;
 if(time>=(a.nextSpacing58||0)){
  a.nextSpacing58=time+.13+(a.serial62%5)*.013;
  let safe=Infinity;
  const size=vehicle(a).size;
  for(const b of traffic){
   if(b===a||b.sign!==a.sign||abs(b.x-a.x)>2.4)continue;
   const gap=(b.s-a.s)*a.sign;
   if(gap<=0||gap>85)continue;
   const room=max(0,gap-2.39*(size+vehicle(b).size)-3.5);
   const lead=max(0,b.v*a.sign);
   safe=min(safe,Math.sqrt(lead*lead+9*room),lead+room*.85)
  }
  a.spaceSpeed58=safe
 }
 const v=a.sign*a.v,limit=a.spaceSpeed58??Infinity;
 if(v>limit+.1){a.brake=true;a.v=a.sign*max(limit,v-13*dt)}
}
function startSoloTraffic58(){
 const placed=traffic.filter(a=>!a.sign);
 for(const a of traffic){
  if(!a.sign)continue;
  if(!placeTraffic58(a,player,placed,-260,355,true))
   placeTraffic58(a,player,placed,-303,362,true);
  placed.push(a)
 }
}
function startCityTraffic58(a){
 const q=a.route,dir=q%2?1:-1;
 let z;
 do{z=mix(-548,548,randTraffic58())}while(abs(wrap(z+60,120)-60)<16);
 a.path80=wrap(z+580-q*107-a.crossing*470-610,1160);
 a.trafficPace58=drawPace58();
 a.v=a.vel80=(13+q*.5)*(a.pace||1)*a.trafficPace58;
 a.yaw=a.crossing?dir*PI/2:dir<0?PI:0;
 a.x=a.crossing?dir*z:q*120+dir*3.1;
 a.s=a.crossing?q*120-dir*3.1:dir*z
}
function beginExtra(){
 taken81.clear();
 routeSeed80=duo?Number(duo.code):floor(Math.random()*2147483647);
 const trafficSeed=routeSeed80;trafficRand58=trafficSeed;
 layout=mode===9?2:mode>=4?1:0;
 distanceBase=passes=peak=hits=prize=escapeTime=journey=wear=manualShift=0;winner=true;traffic=[];lookYaw=0;backLook=false;
 if(mode===4||mode===9)count=0;
 if(isJourney()&&!duo){routeSeed80=734;distanceBase=journeyStarts[checkpoint()]}
 if(layout===1)player.x=mode===10?(net.id<net.peer?-2.5:2.5):mode===5||mode===6?-2.5:pitch63()/2;
 if([4,7,8].includes(mode)){
 if(mode===4&&laneCount63()===3)player.x=0;
 let amount=career===1?12:mode===4?count63():cfg.density;
 for(let i=0;i<amount;i++){
 let N=laneCount63(),lane=i%N,sign=cfg.flow&&lane<floor(N/2)?-1:1;
 let per=Math.ceil((amount-lane)/N);
 let v=sign*cfg.trafficSpeed*(.81+.192*(N-1-lane)/(N-1))/3.6;
 let s=wrap(floor(i/N)*680/per+lane*51+45,680);
 if(s>506)s-=680;
 if(abs(s)<24)s+=36;
 let a=entity(s,laneX63(lane),(i*3+1)%8);
 Object.assign(a,{lane,goal:lane,blink:0,moveAt:2+i*1.17,v,yaw:sign<0?PI:0,model:[[2,3,6,4,5,1,7],[11,20,13,9,10,23,21],[22,14,2,12,20,3,9]][cfg.model%3][i%7],sign,wait:0});
 if(landscape()&&cfg.mix63!==1&&i%5!==2){let group=cfg.mix63===2?0:i%3; a.model=[[2,11,20,21],[0,1,3,4],[9,13,14,23]][group][floor(i/3)%4];v*=cfg.mix63===2?.84:group===0?.85:group===1?1.12:1;a.v=v}if(landscape()&&cfg.mix63!==1&&(cfg.mix63===2||i%6===0)){a.utility63=1+(floor(i/(cfg.mix63===2?1:6))%2);a.v=v=sign*cfg.trafficSpeed*(a.utility63===2?.72:.83)/3.6}if(duo?.live){a.model=[2,3,6,4,5,1,7][i%7];a.origin61=s;a.cruise58=v}a.serial62=traffic.length;if(landscape())personality90(a,i);if(variable80()){a.slot80=lane<4?lane-4:lane-3;merge80(a,0,true)}traffic.push(a)
 }
 }
 mixGarageTraffic58(trafficSeed);
 if(mode===4&&!duo&&cfg.patrol80&&!task60){
 let unit=entity(129,2,7);Object.assign(unit,{model:2,patrol80:true,v:22,serial62:traffic.length});traffic.push(unit)
 }
 if(mode===5||mode===6){let a=entity(0,2.5,2);a.model=5;a.serial62=traffic.length;traffic.push(a)}
 if(mode===8){let a=entity(-28,2.5,7);a.model=2;a.cop=true;a.serial62=traffic.length;traffic.push(a)}
 if(mode===9){
 for(let j=-4;j<=4;j++)for(let k=0;k<2;k++){
 let a=entity(0,0,(j+8+k)%8);a.model=(j+6+k)%7;a.route=j;a.crossing=k;personality90(a,traffic.length);a.serial62=traffic.length;traffic.push(a)
 }
 mixGarageTraffic58(trafficSeed);
 }
 if(!duo&&mode===4)startSoloTraffic58();
 if(!duo&&mode===9)for(const a of traffic)startCityTraffic58(a);
 if(!layout)traffic=[];
}
function reward(){
 if(contractRun){prize=payContract();save();return}
 if(mode===4&&task60&&winner)cfg.stats60.won++;prize=mode===4&&task60&&winner?800+task60*250:0;
 if(career>=0){
 winner=quests[career][3]();
 if(winner){cfg.unlocked=max(cfg.unlocked,career+1);prize=1500+career*350}
 }else if(mode>0&&mode!==4&&mode!==9)prize=(winner?500:150)+min(600,passes*25);
 cfg.cash+=prize;save()
}
function cityDrive(dt,dx,dz,countDistance=true){
 const p=player;
 const clearance=clamp(spec().width*.92,.55,1.35);
 const open=(x,z)=>abs(x)<589-clearance&&abs(z)<589-clearance&&atCity(x,z)&&
  atCity(x+clearance,z)&&atCity(x-clearance,z)&&atCity(x,z+clearance)&&atCity(x,z-clearance);
 const ox=p.x,oz=p.s;
 if(open(ox+dx,oz+dz)){p.x+=dx;p.s+=dz;if(countDistance)journey+=hypot(dx,dz);return}
 // Slide along whichever axis is free, bisecting only the blocked axis.
 const axis=(xAxis,d)=>{
  if(!d)return;
  const x=p.x,z=p.s;
  if(open(x+(xAxis?d:0),z+(xAxis?0:d))){if(xAxis)p.x+=d;else p.s+=d;return}
  let low=0,high=1;
  for(let i=0;i<7;i++){
   const k=(low+high)*.5;
   if(open(x+(xAxis?d*k:0),z+(xAxis?0:d*k)))low=k;else high=k
  }
  if(xAxis)p.x+=d*low;else p.s+=d*low;
  if(p.lift<.95)solidHit71(p,xAxis?Math.sign(d):0,xAxis?0:Math.sign(d),.37)
 };
 if(abs(dx)>abs(dz)){axis(true,dx);axis(false,dz)}else{axis(false,dz);axis(true,dx)}
 if(countDistance)journey+=hypot(p.x-ox,p.s-oz)
}
function driveExtra(dt){
 let p=player;
 if(layout===1&&abs(p.s)>1800){
 let offset=1200*Math.sign(p.s);p.s-=offset;distanceBase+=offset;
 for(let a of traffic)a.s-=offset;if(duo?.live&&duo.peerCar)duo.peerCar.s-=offset;
 // Shared trail vertices must move exactly once on origin shifts.
 let dz=landscape()?z70(distanceBase)-z70(distanceBase-offset):offset;
 let pts=new Set();
 for(let m of marks)if(m.life>0)for(let v of [m.a,m.b,m.c,m.d])pts.add(v);
 for(let v of pts)v[2]-=dz;
 trail=null;for(let f of particles)f.life=0
 }
 let metres=p.s+distanceBase;
 if(mode===9&&p.s>553&&abs(p.x)<9.8&&cos(p.yaw)>.68&&p.v>0){exitCity80(p);return}
 if(mode===9)cityStops80(p);
 if(p.duel80){
 let r=p.duel80,b=r.rival;
 b.cruise58=min(68,vehicle(b).limit*.83);
 b.v=min(b.cruise58,b.v+dt*5);
 let gap=b.s-p.s;
 if(metres>=r.end||metres+gap>=r.end||gap>460||gap< -145){
  if(gap<0){cfg.cash+=450;save();say('ПОБЕДА   +450 CR')}else say('СОПЕРНИК ВПЕРЕДИ');
  b.cruise58=r.base;p.duel80=null
 }
 }
 peak=max(peak,p.v*3.6);
 for(let a of traffic){
 let prev=a.s-p.s;aiBase58(a);if(a.patrol80){patrol80(a,p,dt);continue}
 if(a.cop){
 let gap=p.s-a.s;
 a.v+=clamp((p.v+gap*.28+3)-a.v,-18,11.8)*dt;
 a.v=followPlayer(a,min(a.v,76),p.v*cos(p.yaw),gap,p.x-a.x,dt);a.x=damp(a.x,p.x,1.6,dt);a.s=min(p.s-4.7,a.s+a.v*dt);
 escapeTime=clamp(escapeTime+(gap<7?1:-.6)*dt,0,3);
 settle58(a,dt);
 if(escapeTime>=3||time>=60){winner=escapeTime<3;finish();return}
 continue
 }
 if(mode===9){
 let q=a.route,v=(13+q*.5)*(a.pace||1)*(a.trafficPace58??1),dir=(q%2?1:-1);
 let prevZ=wrap((a.path80||0)+q*107+a.crossing*470+610,1160)-580;
 let stop=wrap(-prevZ-15,120);
 let red=red80(a.crossing);
 let target=red&&stop<42?min(v,Math.sqrt(8*stop)):v;
 if(a.taxi90&&!duo){
  const gap=wrap(56-prevZ,360);
  if(time>(a.nextFare||12)&&gap<38){
   target=min(target,Math.sqrt(7*gap));
   if(gap<.55){a.waitFare=time+3;a.nextFare=time+26}
  }
  if(a.waitFare>time)target=0
 }
 a.brake=target<v;a.vel80=(a.vel80??v)+clamp(target-(a.vel80??v),-5.6*dt,2.55*dt);v=a.vel80;
 const along=dir*(a.crossing?p.x:p.s)-prevZ;
 const across=(a.crossing?p.s:p.x)-(q*120+(a.crossing?-1:1)*dir*3.1);
 v=a.vel80=followPlayer(a,v,dir*p.v*(a.crossing?sin(p.yaw):cos(p.yaw)),along,across,dt);
 a.path80=(a.path80||0)+min(v*dt,red?stop:99);
 let z=wrap(a.path80+q*107+a.crossing*470+610,1160)-580;
 a.v=v;a.yaw=a.crossing?dir*PI/2:dir<0?PI:0;
 a.x=a.crossing?dir*z:q*120+dir*3.1;a.s=a.crossing?q*120-dir*3.1:dir*z
 }else{
 if(a.sign){if(landscape()&&!duo)traffic90(a,p,dt);recoverTraffic58(a,p,dt);if(mode===4&&!duo){if(a.sign<0||!cfg.smartCars)keepTrafficRoom58(a,dt);else brake60(a,p,dt)}}
 if(mode===5||mode===6)a.v=min(78,a.v+(11.9-a.v*.104)*dt);
 const direction=a.sign||1;
 a.v=direction*followPlayer(a,a.v*direction,direction*p.v*cos(p.yaw),direction*(p.s-a.s),p.x-a.x,dt);
 a.s+=a.v*dt;
 if(a.sign){
 if(duo?.live&&a.recover58<=0){
 let diff=wrap(a.origin61+a.cruise58*duo.clock-distanceBase-a.s+340,680)-340;
 if(!a.followBrake)a.s+=clamp(diff,-dt*5,dt*5)
 }
 if(mode===4&&!duo&&!variable80()){
 courtesy60(a,p);
 if(a.recover58<=0&&(a.goal!==a.lane||cfg.smartCars&&!a.request))laneChange(a,p,dt)
 }
 let d=a.s-p.s;
 const randomTraffic=mode===4&&!duo;
 const ahead=(duo?510:510+Math.round(130*ease((p.v-46)/38)))-(randomTraffic?100:0);
 const recycle=d<(randomTraffic?soloPoolBack58:-170)||d>ahead;
 if(randomTraffic&&recycle){
  // Reappear out of view, with a clear slot and a freshly sampled speed.
  if(time>=(a.nextTrafficSpawn58||0)){
   const placed=d<0?placeTraffic58(a,p,traffic,ahead-95,ahead-6):
     placeTraffic58(a,p,traffic,soloPoolBack58+4,soloPoolBack58+34);
   if(!placed)a.nextTrafficSpawn58=time+.32
  }
 }else{
 if(recycle){
  a.s+=(d<0?1:-1)*(ahead+170);
  if(!duo&&d<0){
   for(let n=0;n<12;n++){
    if(!traffic.some(b=>a!==b&&abs(b.x-a.x)<2.6&&abs(b.s-a.s)<14))break;
    a.s-=15
   }
  }
 }
 if(variable80())merge80(a,dt,recycle);
 }
 if((!randomTraffic||!recycle)&&prev>0&&d<=0&&cos(p.yaw)>.5&&abs(a.x-p.x)>2.12&&abs(a.x-p.x)<4.5&&a.wait<=0&&p.v>5){
 passes++;cfg.stats60.passes++;if(landscape())near90(p,a);if(ac&&cfg.sound)burst(520,.14,.38,177);if(abs(a.x-p.x)<3.35){p.nos=min(1,p.nos+.09);if(!landscape())say('БЛИЗКО   +9% N₂O',.68)}
 if(passes%5===0&&mode===4)save()
 }
 }}
 a.spin+=abs(a.v)*dt/.357;a.wait=max(0,(a.wait||0)-dt);
 settle58(a,dt)
 }
 resolveCars58(traffic);
 if(landscape())cleanRun90(p,metres);if(contractRun)checkContract(metres);else check60(metres);if(mode===9&&siteDist()<13){
 say(sites[point][0]+'   +250',2);
 cfg.cash+=250;save();if(point===4){wear=0;p.engine67=p.snow60=p.bent=p.flat=p.mirror60=p.bumper60=0;p.dentF=p.dentB=p.dentL=p.dentR=0}if(point===3){cfg.energy62=1;p.nos=1;save()};
 point=(point+1)%sites.length
 }
 if(mode===4&&metres>cfg.record+100){cfg.record=floor(metres);save()}
 if((mode===5||mode===6||mode===7||mode===10)&&metres>=(mode===5?402:mode===7?1000:804)){
 winner=mode===7||mode===10?true:traffic[0].s<p.s;finish()
 }
}
// Rolling replay buffer. Store poses at 20 Hz and keep live physics frozen.
let shots=[],lastShot=-1,replayT=0,live=null;
function recordFrame(){
 if(time-lastShot<.049||mode===10||duo?.live)return;
 lastShot=time;
 shots.push({time,clock,distanceBase,player:{...player},bots:bots.map(a=>({...a})),traffic:traffic.map(a=>({...a}))});
 if(shots.length>1201)shots.shift()
}
function showReplay(){
 if(!shots.length||live)return;
 live={player,bots,traffic,time,clock,distanceBase,state,cam:cfg.cam};
 replayT=shots[0].time;change('replay');cfg.cam=0;clearFX();
 replayStep(0);resetCam()
}
function replayStep(dt){
 replayT+=dt*[1,.5,.25,.1][cfg.play62];
 let n=shots.findIndex(f=>f.time>=replayT);
 if(n<0){endReplay();return}
 let a=shots[max(n-1,0)],b=shots[n],k=clamp((replayT-a.time)/max(.001,b.time-a.time),0,1);
 function lerpPose(x,y){
 if(abs(x.s-y.s)>40)return y;
 let r={...y};
 for(let key of ['s','x','slip','spin','roll','tilt','steer','v','twist','sway','heat','wipe'])r[key]=mix(x[key],y[key],k);
 r.bank=x.bank+delta(y.bank-x.bank)*k;r.lift=mix(x.lift,y.lift,k);r.nod=mix(x.nod,y.nod,k);r.yaw=x.yaw+delta(y.yaw-x.yaw)*k;return r
 }
 player=lerpPose(a.player,b.player);
 bots=a.bots.map((v,i)=>lerpPose(v,b.bots[i]));
 traffic=a.traffic.map((v,i)=>lerpPose(v,b.traffic[i]));
 time=replayT;clock=b.clock;distanceBase=b.distanceBase
}
function endReplay(){
 if(!live)return;
 ({player,bots,traffic,time,clock,distanceBase,state}=live);cfg.cam=live.cam;live=null;resetCam();clearInput()
}

// Reserve the destination lane before signalling. Leave the player's corridor clear.
function laneChange(a,p,dt){
 if(a.goal!==a.lane){

  let duration=a.fast?2.12:a.drivingStyle==='racer'?1.62:a.utility63?3.1:a.temper90===2?1.86:2.5;
  let t=clamp((time-a.moveAt-(a.fast?.31:.94))/duration,0,1);
  if(a.sign===1&&!t&&!clear60(a,a.goal,p)){a.goal=a.lane;a.fast=false;a.blink=0;a.request=time+1;a.check=time+.2;return}
  let travel=(a.goal-a.lane)*pitch63();
  a.x=laneX63(a.lane)+travel*ease(t);
  a.yaw=atan2(travel*6*t*(1-t)/duration,a.v);
  if(t===1){if(a.fast)cfg.stats60.given++;a.fast=false;a.lane=a.goal;a.blink=0;a.moveAt=time+11;a.yaw=a.sign<0?PI:0}
  return
 }
 if(time<a.moveAt||abs(a.s-p.s)>135)return;
 a.moveAt=time+(a.drivingStyle==='aggressive'?1.55:2.8);
 if(a.drivingStyle==='slow'&&a.sign===1){
  const next=a.lane+1;
  if(next<laneCount63()&&clear60(a,next,p)){a.goal=next;a.blink=1;a.moveAt=time}
  return
 }
 let dir=a.slowdown>0?-1:sin(a.s*.29+time)>0?1:-1;
 for(let d of [dir,-dir]){
  let lane=a.lane+d,x=laneX63(lane);
  if(lane<0||lane>=laneCount63()||cfg.flow&&(lane<floor(laneCount63()/2))!==(a.lane<floor(laneCount63()/2)))continue;
  if(abs(p.x-x)<4.6&&min(abs(p.s-a.s),abs(p.s-a.s+(p.v-a.v)*3.6))<30)continue;
  if(abs(a.s-p.s)<25||traffic.some(b=>a!==b&&(b.goal===lane||b.lane===lane)&&abs(b.s-a.s)<17+abs(b.v-a.v)*3.6))continue;
  a.goal=lane;a.blink=d*a.sign;a.moveAt=time;return
 }
}

function restore80(){if(trip80)Object.assign(cfg,trip80);trip80=null;delete cfg.journeyMode}
function exitCity80(p){
 trip80={land:cfg.land,tour60:cfg.tour60};
 Object.assign(cfg,{land:0,tour60:false});
 let old=p.x,dirt=wear;
 mode=4;task60=0;beginExtra();p.s=0;p.x=clamp(old,1.5-half63(),half63()-1.5);p.yaw=delta(p.yaw-angle(p.s));
 wear=dirt;shots=[];lastShot=-1;clearFX();resetCam();say('М41    /    ШОССЕ')
}
const red80=cross=>wrap(time+(cross?10:0),20)>8.8;
// The same two traffic phases govern every junction. Cache all combinations.
const junction35=[];
let plaza35;
function signals35(){
 const phase=Number(red80(0))+2*Number(red80(1));
 if(!junction35[phase]){
  let m=new Mesh();
  for(let n=0;n<4;n++){
   let a=n*PI/2,red=!!(phase&(1<<(n%2)));
   m.at([11*(cos(a)-sin(a)),0,-11*(sin(a)+cos(a))],rot(a));
   m.box(0,2.55,0,.14,5.1,.14,0x263340);
   m.box(0,4.76,0,.62,1.56,.52,0x101620);
   m.box(0,red?5.18:4.34,-.28,.37,.37,.08,red?0xff3127:0x40ffa5,6)
  }
  junction35[phase]=m.bake()
 }
 if(!plaza35){
 let m=new Mesh();
 for(let j=0;j<9;j++)stretch(m,14+j*5.4,14.12+j*5.4,14,23,.096,0xd5e2e5);
 for(let j=0;j<28;j++){
  let a=j*TAU/28,b=(j+1)*TAU/28;
  const v=(a,r)=>[60+r*cos(a),.093,60+r*sin(a)];
  m.q(v(a,15),v(b,15),v(b,15.3),v(a,15.3),0xffc157,13)
 }
 plaza35=m.bake()
 }
 return junction35[phase]
}
function cityStops80(p){
 let fuel=hypot(p.x-480,p.s+240)<18,wash=hypot(p.x+240,p.s+480)<18;
 if(!fuel&&!wash){p.served80=false;return}
 if(p.served80)return;
 if(abs(p.v)>1){say(fuel?'АЗС · ОСТАНОВИСЬ':'МОЙКА · ОСТАНОВИСЬ',.6);return}
 if(fuel){cfg.energy62=1;p.nos=1;save();say('ЗАПАС   100%')}
 else{wear=p.engine67=p.snow60=p.bent=p.flat=p.mirror60=p.bumper60=p.tread=p.pad62=p.dentF=p.dentB=p.dentL=p.dentR=0;say('МОЙКА И РЕМОНТ')}
 p.served80=true
}
function patrol80(a,p,dt){
 let gap=p.s-a.s;
 if(!a.cop){
  a.brake=false;a.v=followPlayer(a,min(22,a.v+3*dt),p.v*cos(p.yaw),p.s-a.s,p.x-a.x,dt);a.s+=dt*a.v;a.x=damp(a.x,2,2,dt);
  if(gap>158||gap< -440)a.s=p.s+370;
  if(abs(gap)<48&&p.v>42&&time>(a.rest80||0)){a.cop=true;a.chase80=time;say('ПОГОНЯ')}
 }else{
  let level=1+min(2,floor((time-a.chase80)/12));p.wanted80=level;
  a.v=damp(a.v,clamp(p.v+gap*.48+level,0,53+level*7),1.6,dt);
  a.brake=false;a.v=followPlayer(a,a.v,p.v*cos(p.yaw),p.s-a.s,p.x-a.x,dt);a.s+=a.v*dt;a.x=damp(a.x,p.x,1.5+level*.3,dt);
  a.hold80=clamp((a.hold80||0)+dt*(abs(gap)<9&&p.v<12?1:-1),0,3);
  if(a.hold80>=3||gap>145||gap< -240){
    say(a.hold80>=3?'ПАТРУЛЬ · ОСТАНОВКА':'ОТРЫВ   +350 CR');
    if(a.hold80<3){cfg.cash+=350;save()}
    a.hold80=p.wanted80=0;a.rest80=time+25;a.cop=false;a.v=22
  }
 }
 a.x=clamp(a.x,1.32-half63(a.s),half63(a.s)-1.32);a.spin+=a.v*dt/.357;settle58(a,dt)
}
function worldHud80(p){
 let label='';
 if(mode===9&&abs(p.x)<10&&p.s>5&&p.s<554&&cos(p.yaw)>.65)label='↑   ШОССЕ   '+Math.ceil(553-p.s)+' м';
 if(p.duel80)label='СПРИНТ   '+max(0,Math.ceil(p.duel80.end-p.s-distanceBase))+' м   /   '+(p.s>p.duel80.rival.s?'1':'2')+' из 2';
 if(p.wanted80)label='ПАТРУЛЬ   '+['','★','★★','★★★'][p.wanted80];
 if(label){box(W/2-144,235,288,36,panelBg,10);text(label,W/2,253,17,white,'center')}
}
// Deterministic lane preferences. The room clock continues to control network traffic.
function personality90(a,i){
 a.temper90=(i+floor(i/5))%3;
 if(duo)return;
 if(cfg.mix63===0){
  if(i%18===6)a.utility63=3;
  if(i%18===12)a.utility63=4;
  if(i%13===3&&!a.utility63){a.taxi90=true;a.model=41;a.paint=6}
  if(i%19===9&&a.sign===1&&!a.utility63&&!a.taxi90){a.sport90=true;a.model=[0,4,19,37][i%4];a.paint=4}
 }
 const role=a.taxi90?4:a.sport90?5:a.utility63?3:i%4;
 a.drivingStyle=['calm','novice','aggressive','cautious','taxi','racer'][role];
 a.followStyle=[.55,.71,.14,.93,.42,.09][role];
 a.pace=[.96,.88,1.12,.83,1.04,1.21][role];
 if(role===0&&i%8===4){a.drivingStyle='slow';a.pace=.72;a.followStyle=.78}
 a.cruise58=a.v
}
function traffic90(a,p,dt){
 if(p.duel80?.rival===a)return;
 if(time<(a.recalc90||0))return;
 a.recalc90=time+.33;
 let m=a.s+distanceBase,x=clamp(.5+a.sign*a.x/(2*half63(a.s)),0,1);
 let density=1+.145*sin(m*.0045+1)+.055*sin(m*.011);
 let style=a.pace||1;
 if(a.drivingStyle==='novice')style+=.05*sin(time*.73+a.serial62);
 style*=1-.16*wx.rain-.23*wx.snow;
 if(cfg.smartCars){
  const jam=clamp((cos(m*.0028-time*.018)-.84)/.16,0,1);
  density*=1-.49*jam;
  for(const b of traffic){
   const gap=(b.s-a.s)*a.sign;
   if(gap>0&&gap<98&&abs(b.x-a.x)<4.7&&(b.impactTime>0||b.recover58>0)){
    density*=clamp(gap/105,.15,.85);break
   }
  }
 }
 a.cruise58=a.sign*cfg.trafficSpeed/3.6*(1.19-.35*x)*style*density*(a.trafficPace58??1);
 if(!trial&&a.sport90&&!task60&&!p.duel80&&a.s-p.s>15&&a.s-p.s<68&&time>(p.offerAt90||8)&&!a.invited90){
  a.invited90=true;p.offer90={car:a,until:time+5};p.offerAt90=time+45;
  say('СПРИНТ   /   800 м',1)
 }
}
function near90(p,a){
 if(trial)return;
 let dx=a.x-p.x;
 if(abs(dx)>3.38||p.hit>0||p.v<15)return;
 p.air90=1;
 if(a.passed90&&time-a.passed90<2)return;
 a.passed90=time;
 let pair=time-(p.near90??-20)<.26&&dx*(p.lastSide90||0)<0;
 let n=time-(p.near90??-20)<3.2?min(5,(p.series90||0)+1):1;
 p.series90=n;p.near90=time;p.lastSide90=dx;
 let prize=6*n+(pair?65:0);cfg.cash+=prize;
 say((pair?'МЕЖДУ ДВУМЯ':'БЛИЗКО  ×'+n)+'   +'+prize+' CR',.96);
 if(pair){p.pair90=time;tone(730,.15,.09,'sine',1190)}
}
function cleanRun90(p,m){
 if(trial)return;
 if(p.startClean90==null)p.startClean90=m;
 if(m-p.startClean90>=1000&&m>=(p.lastPaid90||0)+999){
  p.lastPaid90=m;p.startClean90=m;cfg.cash+=60;
  say('ЧИСТЫЙ КМ   +60 CR',1.35);save()
 }
}
