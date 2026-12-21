'use strict';
const modes=['Свободная езда','На время','Гонка','Дрифт'],cams=['Погоня','Дальняя','Капот'];
const palette=[0xff5520,0xbcd2e1,0x149add,0x79deac,0xed184b,0x3a3554,0xffb919,0x0b0b0c];
const names=['Лава','Титан','Лазурь','Мята','Кармин','Графит','Янтарь','Жемчуг'];
let trip80=null;
let cfg={opacityMap:{},touchMode:0,touchGain:1,touchPlacement:0,high90:2,return90:1,zero90:0,distance90:1,height90:1,collection80:[],compound80:0,patrol80:false,body80:0,lock69:1,drift69:1,cosmetic67:true,lanes63:4,events63:false,mix63:0,rush63:false,mins63:1020,rate63:3,speed63:1,front63:true,play62:0,grade62:0,exp62:2,hood62:0,real62:false,energy62:1,airRide62:0,stats60:{metres:0,top:0,passes:0,given:0,hits:0,won:0},owned60:[0],careerCar60:0,careerPick60:0,dial60:0,run60:0,swap60:0,air60:0,spring60:0,kit60:0,launch60:true,tires60:true,failure60:true,tour60:0,slow60:true,wind60:true,storm60:true,auto60:true,eco:false,dist60:0,bulb60:0,highWeather:0,land:0,span:1,seatY:0,seatZ:0,dragCabin:false,cleanDriver:true,rearMirror:true,smartCars:true,resolution:0,timer:false,shakeOn:true,beams:true,halo:2,reflect:true,sunShadows:true,particles:2,profile:1,cap:0,lang:0,positions:{},ratio:0,custom:false,rgb:[255,102,0],camber:0,vinyl:0,cash:2000,unlocked:0,stage:0,tyres:0,pads:0,n2:0,lower:0,neon:0,tint:1,coat:0,plate:1,weather:0,day:0,density:16,trafficSpeed:90,flow:0,record:0,fpsCap:0,absOn:true,tcs:true,esp:true,manual:false,tiltControl:false,vibrate:true,volume:10,engineVol54:10,ambientVol54:10,musicVol54:10,analog:false,guide:true,paint:6,sens:1,cam:0,quality:1,sound:true,assist:false,wing:false,model:0,fps:false,rims:0,best:[0,0,0,0],wins:0};
let trial=null,disk22=null;
function warning22(message){
 window.saveBlocked22=true;
 let banner=document.getElementById('storage22');
 if(!banner){
  banner=document.createElement('button');banner.id='storage22';
  banner.style.cssText='position:fixed;bottom:2%;left:5%;width:90%;padding:12px;background:#852d1a;color:white;font:15px system-ui;z-index:9999';
  banner.onclick=()=>location.reload();document.body.append(banner);
 }
 banner.textContent=message+' · Нажмите, чтобы перечитать сохранение';
}
try{
 disk22=localStorage.getItem('sv1');
 const data=JSON.parse(disk22??'{}');
 if(!data||typeof data!=='object'||Array.isArray(data))throw Error();
 if((data.schema||0)>4 || (data.cash!=null&&(!Number.isSafeInteger(data.cash)||data.cash<0)))throw Error();
 if(data.progress20&&(!data.career94?.owned?.includes(data.career94.car)||!Array.isArray(data.progress20.history)||!data.progress20.stats||!data.career94.parts))throw Error();
 if(disk22&&data.schema!==4)localStorage.setItem('sv1.before4',disk22);
 Object.assign(cfg,data,{schema:4});if(!cfg.opacityMap||typeof cfg.opacityMap!=="object")cfg.opacityMap={};
}catch{warning22('Не удалось прочитать прогресс. Запись остановлена')}
// One upgrade from the previous quiet defaults. New choices, including mute,
// are persisted with this version and are never overwritten on subsequent loads.
if(cfg.audioPolicy59!==1){
 if(cfg.volume===8)cfg.volume=10;
 if(cfg.musicVol54===0)cfg.musicVol54=10;
 cfg.audioPolicy59=1
}
// Legacy saves enabled adaptive detail implicitly. Keep the low-end
// default on constrained hardware, and preserve subsequent explicit choices.
if(cfg.detailPolicy!==1){
 cfg.auto60=!!(cfg.auto60 && typeof limitedGPU!=='undefined' && limitedGPU && cfg.quality===1 && !cfg.resolution);
 cfg.detailPolicy=1;
}
window.addEventListener('storage',e=>{
 if((e.key==='sv1'||e.key===null)&&localStorage.getItem('sv1')!==disk22)
  warning22('Прогресс изменён в другой вкладке. Запись остановлена');
});
// Apply after reading sv1. Online guests still follow the host until disconnect.
const highwayProfile=Object.freeze({bend63:1,hill63:1,pave63:0});
Object.assign(cfg,highwayProfile);
// 5.5 persisted the inverted default even for players who never opened settings.
if(cfg.cabinLookVersion!==1){
 cfg.dragCabin=false;
 cfg.cabinLookVersion=1;
 save()
}
function startTrial(id){
 if(trial||duo||!onSale(id)||!fleet[id]||state!=='career'||!save())return;
 trial={original:cfg,id,remaining:7200};
 cfg=JSON.parse(JSON.stringify(cfg));
 garage=cfg.career94;progress=cfg.progress20;
 garage.car=cfg.model=id;
 if(!garage.owned.includes(id))garage.owned.push(id);
 Object.assign(cfg,progress.looks[id]||factoryPaint,{cap:0,run60:0,real62:false});
 start(4);ride=null;count=0;clearInput();
}
function endTrial(){
 if(!trial)return;
 const {original,id}=trial;
 ride=null;mode=0;home();cfg=original;garage=cfg.career94;progress=cfg.progress20;
 trial=null;openPage20(3);browser20.id=id;
}
function save(){
 if(trial)return false;
 if(window.saveBlocked22)return;
 try{
  if(localStorage.getItem('sv1')!==disk22)return warning22('Прогресс изменён в другой вкладке');
  const base=typeof duo!=='undefined'&&duo?.saved||(typeof namedSetup58!=='undefined'&&namedSetup58?.saved);
  const raw=JSON.stringify(base||trip80?{...cfg,...(trip80||{}),...(base||{}),journeyMode:undefined}:cfg);
  if(raw===disk22)return true;
  localStorage.setItem('sv1',raw);disk22=raw;
  window.dispatchEvent(new Event('driver-save'));return true;
 }catch{warning22('Прогресс не сохранён. Проверьте свободное место и доступ к хранилищу')}
}
const damp=(a,b,k,t)=>mix(a,b,1-exp(-k*t));
let state='home',mode=0,player,bots=[],time=0,clock=0,lapStart=0,gate=1,notice='',ttl=0,count=0,score=0,combo=0,chain=0,shake=0,flash=0,newBest=false,place=1,lap=1,lapCount=1,orbit=0,delay=0;
let stick=null;
const input={},keyState={},touches=new Map();
const gates=10,gap=lengthM/gates;
function entity(s,x,paint){return {s,x,paint,rapierFlight:false,flightAge:0,driveSpin:0,tireYaw71:0,tireLat71:0,tumbling:false,lift:0,riseSpeed:0,bank:0,bankSpeed:0,nod:0,nodSpeed:0,roofTime:0,rightAt73:null,righting:null,temp:0,tread:0,snow60:0,puff60:0,flat:0,bent:0,next60:6,bolt:-9,slowAt:-9,start60:-2,beamAt:-4,bumper60:0,mirror60:0,v:0,wipe:0,sway:0,twist:0,spinRate:0,kx:0,kz:0,ox:0,oz:0,dentF:0,dentB:0,dentL:0,dentR:0,hazard:0,impactTime:0,heat:0,lastImpact:null,yaw:0,steer:0,slip:0,nos:1,boost:false,brake:false,gear:1,rpm:900,spin:0,tilt:0,roll:0,bounce:0,hit:0,shift:0,skid:false,jet:0,load:0,pedal:0,reverse:0,side:0,cornerRate:0,run:null,springs:null,transfer:0,driftTime:0,cool:0}}
function clearInput(){if(typeof stopHorn==="function")stopHorn();stick=null;touches.clear();for(let k in keyState)delete keyState[k];for(let k in input)input[k]=false}
function home(){settle20();ride=null;restore80();contractRun=null;if(mode===4&&layout===1&&player&&distanceBase+player.s>cfg.record){cfg.record=floor(distanceBase+player.s);save()}if(career>=0&&cfg.preCar60!=null){cfg.model=cfg.preCar60;delete cfg.preCar60}save();stopNet();career=-1;layout=0;traffic=[];state='home';player=entity(575,0,cfg.paint);bots=[];time=count=ttl=score=combo=shake=flash=delay=0;clearInput();clearFX()}
function start(m=mode,contractIndex=null,tour=false){if(pendingPhysics){vehiclePhysics=pendingPhysics;pendingPhysics=null}settle20();restore80();if(tour)prepareJourney();prepareContract(contractIndex);beginRide();
 refresh62();if(cfg.real62&&cfg.energy62<=0)cfg.energy62=1;shots=[];lastShot=-1;mode=m;state='play';time=lapStart=score=combo=shake=flash=chain=ttl=delay=0;count=m?3:0;place=lap=gate=1;lapCount=m===2?2:1;newBest=false;
 player=entity(0,m===2?-2.2:0,cfg.paint);bots=m===2?[entity(0,2.2,2),entity(8,-2.2,7),entity(8,2.2,4)]:[];if(bots.length)place=4;
 task60=m===4&&!duo?(cfg.run60||0):0;slow60=0;beginExtra();clearInput();clearFX();resetCam()
}
function say(str,d=1.7){notice=str;ttl=d}
function resetCar(){
 if(state!=='play'||count>0)return;
 let p=player;Object.assign(p,entity(layout===2?clamp(Math.round(p.s/120),-4,4)*120:p.s,layout===2?clamp(Math.round(p.x/120),-4,4)*120:0,cfg.paint),{nos:p.nos});if(mode)time+=2;combo=0;shake=0;clearFX();resetCam();say(mode?'На трассе   +2 с':'На трассе')
}
function finish(){
 if(trial){endTrial();return}
 if(state!=="play")return;
 if(mode===3){score+=floor(combo);combo=0}
 if(ride?.metres>=100)reward();else prize=0;settle20();state='finish';clearInput();let r=cfg.best[mode],val=mode===3?score:mode===7?Math.round(player.v*3.6):time;
 newBest=mode===4?false:mode===3||mode===7?val>(r||0):!r||val<r;
 if(mode===8&&!winner)newBest=false; if(newBest)cfg.best[mode]=val;
 if(mode===2&&place===1)cfg.wins++;save();tone(800,.5,.18)
}
const transmission=[0,15,26,38,51,63,85];
function hit(p,severity,side,cx=side*1.02,cz=1.3,scrape=0){
 if(p.hit>0&&severity<(p.lastForce||0)*1.35)return;
 let strength=clamp(severity/22,0,1);
 if(landscape()&&severity>1.4){p.startClean90=distanceBase+p.s;p.series90=0;p.near90=-20;p.pair90=-20}p.lastForce=severity;p.hit=.16+.24*strength;
 if(p===player)launchImpact(p,severity,cx,cz);
 damage60(p,severity,side,cx,cz);shake=max(shake,.42*strength);flash=max(flash,.61*strength*strength);
 if(severity>1.4){combo=0;hits++;cfg.stats60.hits++}
 if(visual67())wear=min(1,wear+min(.43,severity*.0085));
 if(strength>.072)rumble(Math.round(9+71*strength));
 soundHit(strength,scrape);if(visual67())emitHit(p,side,severity,cx,cz,scrape)
}
function visual67(){return !!(cfg.failure60&&cfg.cosmetic67)}
function clean67(p){
 if(!cfg.failure60){p.flat=p.bent=p.engine67=p.axle60=0;slow60=0;if(notice?.startsWith('ПРОКОЛ'))ttl=0}
 if(!visual67()){p.dentF=p.dentB=p.dentL=p.dentR=p.bumper60=p.mirror60=wear=0}
}
function drive(dt){
 if(trial)trial.remaining--;
 if(!visual67())clean67(player);
 const p=player;
 sampleWeather(p,dt);
 let water=wx.rain+wx.snow*.43;
 if(water>.025)p.wipe+=dt*(1.75+5.26*water);
 else p.wipe=0;
 const tuning=levels20(),build=progress.styles[garage.car]||0;
 const before=p.v,from81=distanceBase+p.s,x81=p.x;
 if(count>0){
 let n=Math.ceil(count);count=max(0,count-dt);
 if(Math.ceil(count)!==n)tone(count?450:930,.17,.22);
 p.rpm=damp(p.rpm,input.gas?900+3900*input.gas:900,6,dt);
 if(!count){p.load=Number(input.gas)||0;say(p.load?'БЫСТРЫЙ СТАРТ':'СТАРТ',.8)}return
 }
 time+=dt;ttl-=dt;shake*=exp(-5*dt);flash*=exp(-7*dt);p.hit-=dt;p.shift-=dt;
 const c=spec(),u=abs(p.v),dir=p.tumbling?0:input.turn||((input.right?1:0)-(input.left?1:0));
 const hand=!!input.hand&&p.v>6,stop=!!input.brake;
 // Progressive steering rack. Faster on reversal and around centre.
 let tune70=chassis70(c);tune70.inertia*=1-.02*tuning[7];let reverse=dir*p.steer<0;
 const response=[.77,1,1.21][cfg.profile];
 // Rack response follows axle load and speed. Keep countersteering immediate.
 let slow=1-ease((u-6)/23);
 const quick=landscape()?ease((u-12)/21):0;

 let rack=dir*(1-.14*(1-slow)*(1-abs(dir)));
 let fighting=dir*p.slip<0&&abs(p.slip)>.105;
 const rate=reverse||fighting?21:dir?(7.3+10.5*slow)*(input.touchFast?1.28:1):15.8;
 p.steer=damp(p.steer,rack,rate*response/sqrt(tune70.inertia),dt);
 p.hand69=damp(p.hand69||0,hand?1:0,hand?12:8,dt);
 p.pedal=damp(p.pedal,stop?Number(input.brake):0,stop?19:27,dt);
 p.brake=stop||hand;let aero70=air70(p,dt,u,tune70);
 delay=max(0,delay-dt);
 // Held nitro applies forward thrust even if an impact nudged the car
 // backwards. Braking, an actual rollover and an empty bottle still win.
 p.boost=!!(!p.tumbling&&input.nitro&&p.nos>(p.boost?.003:.14)&&!stop&&!hand&&!delay);
 p.jet=damp(p.jet,p.boost?1:0,p.boost?9:13,dt);
 if(p.boost){
   p.nos=max(0,p.nos-dt*.224/(1+cfg.n2*.14+.05*tuning[6]));p.cool=.78;
   if(p.nos<=.003){delay=2.4;p.jet=0}
 }else if((p.cool-=dt)<=0)p.nos=min(1,p.nos+dt*(p.skid&&abs(p.slip)>.16?.145:.041));
 let gas=!p.tumbling&&(input.gas||p.boost)&&!stop;
 p.load=damp(p.load,gas?(p.boost?1:Number(input.gas)):0,gas?13*response:18,dt);
 // Braking from speed has a stop detent before engaging reverse.
 p.reverse=stop&&!input.gas&&p.v<=.08?p.reverse+dt:0;
 let turning=abs(p.steer),sliding=abs(p.slip);
 let traction=clamp(1-(c.drive==='FWD'?.27:c.drive==='AWD'?.115:.17)*turning-.39*sliding,.56,1);
 traction*=1+(1-c.mass/2000)*.09*(1-min(1,u/44));
 let hydro=wet*wet*ease((u-27)/44)*(.73+.27*cos(p.s*.29+p.x))*(1-cfg.tyres*.055);
 operate62(p,dt,u);milestone60(p,u,dt);tires60(p,u,dt);p.aqua=hydro;
 let gripRoad=(1-wet*.16-.19*hydro)*(1-(cfg.tires60?.145*p.tread+.11*max(0,p.temp-.64):0)-.21*abs(p.flat));
 // Extra grip loss occurs on the shoulder; main lanes stay ploughed.
 if(landscape()){
  const [ice,sand]=climateMix(),verge=ease((abs(p.x)-6.75)/1.87);
  gripRoad*=1-(ice*(.055+.18*verge)+sand*.117*verge+wx.snow*.083+wx.dust*.03)*(1-.048*cfg.tyres)
 }
 const paving=landscape()?pavementAt(p):0;
 gripRoad*=paving===2?.79:1-.04*paving;p.heat=clamp(p.heat+dt*(p.pedal*u*.0082-(.087+.00094*u+.16*wet)*p.heat),0,1);
 let cold=1-ease(p.temp/.37),snow=wx.snow;
 gripRoad*=1+.04*tuning[0]+.02*tuning[5]+.02*tuning[8]*ease(u/55)+(build===4?.07:build===1?-.05:0);
 gripRoad*=[1,1.073-.115*cold-.21*wet-.22*snow,.968+.122*wet+.175*snow][cfg.compound80];
 let transfer=p.transfer||0;
 let driveLoad=c.drive==='AWD'?.012:c.drive==='RWD'?transfer*.21:-transfer*.46;
 traction*=clamp(1+driveLoad-.17*hydro-.066*wet*turning,.71,1.055);
 if(!p.boost)traction*=[.91,1,1.04][cfg.profile];
 let spinLoss=!cfg.tcs&&p.load>.9&&u<13?1-gripRoad*(c.drive==='AWD'?.94:.79):0;
 const hybrid=c.revuelto&&!cfg.swap60;
 const classic=c.importedVaz&&!cfg.swap60;
 const gearScale=(1-.012*tuning[4])*[1,.91,1.09][cfg.ratio];
 const perGear=classic?c.finalDrive*gearScale/(TAU*.283):0;
 const force=hybrid?min(c.power,c.kw*740/(c.mass*max(1,u))):classic?min(c.power*c.gears[max(1,p.gear)]/2.1*(p.gear===5?1.12:1),c.kw*1000*.81/((c.mass+150)*max(1,u))):c.power;
 let acc=(1-spinLoss)*p.load*(p.v<0?18:force*(1+.074*cfg.stage+.04*tuning[2]+.03*tuning[3]*ease(p.rpm/c.redline)+.02*tuning[7]+(build===3?.1:0))*(classic||hybrid?1:1-.29*u/c.limit)*traction*(p.shift>0?.35:1));
 if(!p.brake)acc+=p.jet*(11.15+quick*2.8)*(1+.06*tuning[6])*traction*(1-.14*turning*wet-.09*sliding);
 if(acc>0)acc*=(1+(cfg.air60===1?.135*p.load*min(1,u/25):cfg.air60===2?.087:0))*(time<p.start60?1.22:1)*(1-(cfg.failure60?.24*(p.engine67||0):0));
 if(acc>0&&p.v>=0)acc*=1+(tune70.torque-1)*(1-ease(u/36));
 let drag=(build===2?.8:1)*(1-.018*tuning[8])*aero70*(.24+2.1*p.flap70)+abs(p.flat)*2.9+(hybrid?.15+.00027*u*u:classic?.15+.00039*u*u*(1-.018*tuning[8]):.42+(.665-.008*tuning[8])*c.power*(u/c.limit)**2)+(1-p.load)*1.13+turning*u*.025+sliding*u*.14;
 drag+=paving===2?1.41:.17*paving;drag*=1-.22*draft63(p,u,dt);drag+=p.hand69*(gas?5.2:8.6);
 if(stop)acc=p.v>0?-p.pedal*(1-.27*(p.pad62||0))*(11.25+cfg.pads*.72+.5625*tuning[1]+min(5,u*.086))*gripRoad*sqrt(c.grip)*(cfg.absOn?1:.86)*(1-.19*turning*turning)*clamp(1+(1620-c.mass)*.000069,.93,1.035):p.reverse>.46?-7*p.pedal:0;
 if(cfg.real62&&(p.off62||!cfg.energy62)&&(!stop||acc<0&&p.v<=0))acc=0;let v=p.v+(acc-9*slope(p.s)*cos(p.yaw))*dt;
 if(stop&&p.v>=0&&p.reverse<=.46)v=p.v===0?0:max(0,v);
 if(gas&&p.v<0&&v>0)v=0;
 p.v=Math.sign(v)*max(0,abs(v)-drag*dt);
 if(p.v>c.limit&&!p.boost)p.v=max(c.limit,p.v-6*dt);
 p.v=clamp(p.v,-12,c.limit+10);
 if(mode===4&&cfg.cap)p.v=min(p.v,cfg.cap/3.6);
 let speed=abs(p.v),gear=p.v<-.1?0:max(p.gear,1),ev=c.motor==='Электро';
 let ratio=(1-.012*tuning[4])*c.limit/82*[1,.91,1.09][cfg.ratio];
 if(hybrid&&gear){
  const kph=speed*3.6*gearScale;
  if(cfg.manual){gear=clamp(gear+manualShift,1,8);manualShift=0}
  else if(gear<8&&kph>c.shiftKph[gear])gear++;
  else if(gear>1&&kph<c.shiftKph[gear-1]*.78)gear--;
  p.v=min(p.v,c.shiftKph[gear]/(3.6*gearScale));
 }else if(classic&&gear){
  if(cfg.manual){gear=clamp(gear+manualShift,1,5);manualShift=0}
  else if(gear<5&&speed*perGear*c.gears[gear]*60> (gear===4?4800:5500))gear++;
  else if(gear>1&&speed*perGear*c.gears[gear-1]*60<3900)gear--;
  p.v=min(p.v,c.redline/(60*perGear*c.gears[gear]))
 }
 else if(ev)gear=gear?1:0;
 else if(cfg.manual&&gear){gear=clamp(gear+manualShift,1,6);manualShift=0;if(gear<6)p.v=min(p.v,transmission[gear]*ratio*1.06)}
 else if(gear&&gear<6&&speed>transmission[gear]*ratio)gear++;
 else if(gear>1&&speed<transmission[gear-1]*ratio*.84)gear--;
 if(gear!==p.gear){if(speed>7)rumble(12);p.shift=hybrid?.065:(gear>p.gear?.135:.09)/(response*(1+.08*tuning[4]));p.gear=gear}
 let rpm=speed/(gear?(hybrid?c.shiftKph[gear]/(3.6*gearScale):ev?c.limit:transmission[gear]*ratio):12);
 p.rpm=damp(p.rpm,p.launch?4200:hybrid?clamp(max(rpm*c.redline,3600*p.load),900,c.redline):classic?clamp(speed*perGear*c.gears[gear]*60,880,c.redline):mix(ev?0:880,c.redline,clamp(rpm+(ev?0:p.load*.066+sliding*.22),0,1)),p.shift>0?24:14,dt);
 if(p.off62)p.rpm=0;
 let power90=cfg.speed63?ease((speed-9)/39)*p.load*(cfg.speed63===2?1.2:1):0;
 p.flow90=damp(p.flow90||0,power90,power90>(p.flow90||0)?4.2:4.8,dt);
 p.air90=(p.air90||0)*exp(-5*dt);
 // Rear slip builds progressively. Steer against it to settle the rear axle.
 const counter=dir*p.slip<-.012;
 let entry=hand&&turning>.11&&!counter&&!stop;
 if(entry){p.driftTime=(build===1?.85:.64)+.08*wet+(c.drive==='RWD'?.14:0);p.side=Math.sign(p.steer)}
 else p.driftTime=max(0,p.driftTime-dt*(gas?1:2.6));
 if(stop||speed<5||counter)p.driftTime=0;
 const sustained=ease(p.driftTime/.53)*p.load;
 let amount=entry?p.hand69:max(sustained,p.hand69*.55);
 if(counter||stop)amount=0;
 let drift=amount>.085||sliding>.165;
 const tune=[.81,1,1.16][cfg.drift69];
 let normal=p.steer*(min(.061,speed*.00145)+(c.drive==='RWD'?.052:.018)*p.load*turning*min(1,speed/19));
 let sideSlip=(p.side||0)*(.52+.48*turning)*(.66+.34*p.load)*c.drift*tune*(.51+.16*slow)*ease((speed-4)/12);
 if(entry)sideSlip=p.steer*c.drift*tune*.59*ease((speed-4)/12);
 let goal=counter?0:mix(normal,sideSlip,amount)*(1+.12*wet+.11*hydro);
 let freq=counter?17:stop?15:entry?10.6:drift?8.4:cfg.esp?12:9;
 freq/=sqrt(tune70.inertia);
 goal*=1+(.5-tune70.front)*.48-.12*aero70;
 let err=clamp(goal,-.72,.72)-p.slip;
 let velocity=p.slipRate69||0;
 velocity+=(freq*freq*err-2*freq*velocity)*dt;
 let cap=counter?2.28:1.82;
 p.slipRate69=clamp(velocity,-cap,cap);
 p.slip+=p.slipRate69*dt;
 const bend=curve(p.s),a=angle(p.s);
 let steer=p.steer*(.66+.34*turning);
 // Blend the low-speed steering geometry into a lateral acceleration limit.
 let wheelbase=(c.axles[1]-c.axles[0])*c.size;
 let lock=(.34+.21*slow);
 let geometric=speed*Math.tan(lock)/wheelbase;
 let capacity=35*c.grip/(speed+9)*(1+.28*slow);
 let yawRate=steer*min(geometric,capacity)*Math.sign(p.v);
 yawRate*=(1-.13*p.pedal-.1*p.jet)*gripRoad*(1+cfg.tyres*.036)*(!cfg.absOn&&stop?.44:1);
 yawRate*=1-(c.drive==='FWD'?.154:c.drive==='AWD'?.057:.019)*turning*p.load-.18*p.pedal*turning;
 // Reduce remaining cornering capacity while braking hard. Use axle
 // relaxation rather than instant lateral force when the driver lets go.
 let brakeLoad=p.pedal*(1+.08*wet);
 yawRate*=sqrt(max(.52,1-.26*brakeLoad*brakeLoad));
 let loads=p.loads70||[.25,.25,.25,.25];
 let imbalance=abs(loads[2]-loads[3])+abs(loads[0]-loads[1]);
 yawRate*=1+(.51-tune70.front)*.55-.21*p.transfer-.085*imbalance**2+.065*aero70;
 yawRate+=p.slip*min(.64,19/(speed+4))*(counter?.3:1);
 let lag=tune70.inertia*clamp(.47/(speed+2),.021,.06)*(1+.38*hydro);
 p.cornerRate=damp(p.cornerRate||0,yawRate,(counter?1.46:1)/lag,dt);
 yawRate=(p.cornerRate+(cfg.wind60?.027*(p.wake80||0):0)+.066*p.flat+.043*p.bent+(cfg.wind60&&layout===1?.022*(1-wx.cover)*sin(time*1.8)*wx.gust*(wx.snow+wx.dust)*min(1,speed/60):0))*min(1,speed*2.5);
 if(p.tumbling){p.v=before*exp(-.012*dt);yawRate=p.cornerRate=0;p.slip*=exp(-dt*4)}
 // Integrate heading in world space. Only the road coordinate frame turns.
 const rateWorld=yawRate*(1+.12*ease((25-abs(p.v))/13));
 const move=vehiclePhysics?vehiclePhysics.step(p,c,rateWorld,dt,gripRoad):null;
 if(!move)p.yaw=delta(p.yaw+rateWorld*dt);
 const dx=move?move.x:dt*p.v*sin(p.yaw),dz=move?move.z:dt*p.v*cos(p.yaw);
 if(layout===2)cityDrive(dt,dx,dz);
 else{
  p.s+=dz/max(.67,1-bend*p.x);
  p.x+=dx;
  p.yaw=delta(p.yaw-delta(angle(p.s)-a));
 }
 settle58(p,dt);
 p.skid=abs(p.sway)>3||abs(p.twist)>.19||spinLoss>.15||!cfg.absOn&&stop&&u>15||p.hand69>.36||abs(p.slip)>.145;
 suspension(p,c,dt,(p.v-before)/dt,yawRate*speed);
 stepImpact(p,c,dt);
 speedTest(p,before,dt);
 if(time>(p.pulse80||0)&&u>9&&(p.skid||p.boost||cfg.pave63===2&&landscape()||p.rpm>c.redline*.93)){
  p.pulse80=time+(p.skid?.17:.32);rumble(p.skid?21:10)
 }
 if(!p.scraping&&!p.righting)p.spin+=p.v*dt/.357;
 p.wheelSlip=damp(p.wheelSlip||0,p.tumbling?0:max(0,spinLoss)*p.load,12,dt);
 p.driveSpin=wrap((p.driveSpin||0)+dt*p.wheelSlip*34,TAU);
 if(layout!==2)bound58(p);
 for(let [i,b] of bots.entries()){
 aiBase58(b);
 let dist=wrap(b.s-p.s+lengthM/2)-lengthM/2;
 let target=clamp(min(61,spec().limit*.84)+i*1.72-abs(curve(b.s+37))*825-clamp(dist*.025,-3.4,5.1),30,63);
 let lane=[4.9,-4.5,.45][i]+sin(b.s*.017+i)*1.55;
 if(dist>-39&&dist<12&&abs(lane-p.x)<3.2){
 let passSide=abs(p.x)>4?-Math.sign(p.x):Math.sign(b.x-p.x)||1;
 lane=clamp(p.x+passSide*3.65,-7,7);
 if(dist<-4.6&&dist>-13&&abs(b.x-p.x)<2.29)target=min(target,max(3,p.v-2))
 }
 for(let other of bots)if(b!==other&&other.s>b.s&&other.s-b.s<8&&abs(other.x-b.x)<2.45)target=min(target,other.v*.96);
 b.brake=b.v>target+1;b.v+=clamp(target-b.v,-15,10.5+i*.39-b.v*.075)*dt;
 b.v=followPlayer(b,b.v,p.v*cos(p.yaw),-dist,p.x-b.x,dt);b.s+=b.v*dt;b.spin+=b.v*dt/.357;b.yaw=clamp((lane-b.x)*.038,-.14,.14);b.x+=sin(b.yaw)*b.v*dt;
 settle58(b,dt)
 }
 if(bots.length)resolveCars58(bots);
 place=1;for(const bot of bots)if(bot.s>p.s)place++;
 if(p.skid&&u>8&&abs(p.slip)>.13&&p.hit<=0){combo+=dt*u*abs(p.slip)*9;chain=1.1}
 else if(combo>0&&(chain-=dt)<0){score+=floor(combo);if(mode===0&&score>cfg.best[0]){cfg.best[0]=score;save()}combo=0}
 driveEconomy(dt);collect81(p,from81,x81);peak=max(peak,p.v*3.6);if(layout)driveExtra(dt);journeyTick();
 if(trial&&trial.remaining<=0){endTrial();return}
 if(!layout&&p.s>=gate*gap){
 if(gate%gates===0){
 if(mode&&lap>=lapCount){gate++;finish();return}
 lap++;say('Круг  '+formatTime(time-lapStart));lapStart=time
 }else if(mode)say('КП   '+(gate%gates)+' / '+gates,1);
 gate++;tone(670,.09,.07)
 }
 if(visual67())wear=min(1,wear+wet*dt*u*.00004);recordFrame();effects(dt,p)
}
