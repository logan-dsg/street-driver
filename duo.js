'use strict';
// Session-only room. Never commit the host's route preferences to the guest profile.
let duo=null;
// Journey terrain revision bit is used only in non-driving frames, where bit 9 was free.
const journeyRev61=512,worldRev61=1024;
const route61=['density','trafficSpeed','flow','land','span','highWeather','day','tour60','city60','cap'];
const now61=()=>performance.now(),id61=()=>100000+crypto.getRandomValues(new Uint32Array(1))[0]%899999;
function exit61(){
 const d=duo;duo=null;if(!d)return;
 if(d.saved)Object.assign(cfg,d.saved);
 if(d.named){d.unsignal?.();d.unsubscribeClose?.();d.room?.close().catch(()=>{});}
 clearInterval(d.pump);for(let c of d.links80?.values()||[])c.pc.close();
 if(d.dc){
 d.dc.onmessage=d.dc.onclose=d.dc.onopen=null;
 if(!d.ended&&d.dc.readyState==='open')d.dc.send('bye')
 }
 if(d.ws)d.ws.onmessage=d.ws.onclose=null;
 setTimeout(()=>{d.pc?.close();d.ws?.close()},180);
 if(d.lan&&d.id)window.SV?.closeRoom()
}
function lobby61(lan=false,msg=''){
 stopNet();home();change('lan');
 duo={lan,msg,code:'',id:0,seq:0,seen:0,sent:[],rtt:0,samples:[],clock:0,host:false,live:false};
}
function fail61(d,msg){if(duo===d){if(d.named)openNamedLobby58(msg);else lobby61(d.lan,msg)}}
function room61(host){
 let d=duo;if(!d||d.id||!host&&d.code.length!==3)return;
 d.id=id61();d.host=host;d.created=now61();
 if(host)d.code=String(id61()%900+100);
 d.msg='Подключение…';
 if(d.lan){
 if(!window.SV?.openRoom())return fail61(d,'Для Wi-Fi нужен Android');
 d.ready=true;d.msg=host?'Ждём второго игрока':'Поиск комнаты…'
 }else try{signalServer61(d)}catch(e){return fail61(d,'Соединение недоступно')}
 d.pump=setInterval(()=>pump61(d),d.lan?50:40)
}
function signalServer61(d){
 const id=d.host?'svduo61-'+d.code:'svdrive61-'+d.id+'-'+id61();
 const ws=d.ws=new WebSocket('wss://0.peerjs.com/peerjs?key=peerjs&id='+id+'&token='+id61()+id61()+'&version=1.5.5');
 let open=false,lastBeat=now61();
 d.beat=()=>{if(ws.readyState===1&&now61()-lastBeat>4800){ws.send('{"type":"HEARTBEAT"}');lastBeat=now61()}};
 ws.onclose=()=>{if(duo===d&&!d.dc&&!d.pc)fail61(d,'Сервер недоступен. Проверьте интернет')};
 ws.onmessage=async e=>{
 if(duo!==d||typeof e.data!=='string'||e.data.length>32000)return;
 try{
 let m=JSON.parse(e.data),v=m.payload;
 if(m.type==='ID-TAKEN'&&d.host){lobby61(false);room61(true);return}
 if(m.type==='ERROR'||m.type==='EXPIRE'||m.type==='ID-TAKEN')return fail61(d,'Комната недоступна. Проверьте код');
 if(m.type==='OPEN'&&!open){
 open=d.ready=true;d.msg=d.host?'Сообщи код другу':'Поиск комнаты…';
 if(!d.host)await connect61(d,'svduo61-'+d.code,'dc_'+id61());
 return
 }
 if(m.type==='OFFER'&&d.host&&d.pc&&m.src===d.dest&&v?.connectionId===d.cid){
  await d.pc.setRemoteDescription(v.sdp);await flush61(d);
  await d.pc.setLocalDescription(await d.pc.createAnswer());
  ws.send(JSON.stringify({type:'ANSWER',dst:d.dest,payload:{type:'data',connectionId:d.cid,sdp:d.pc.localDescription}}));return
 }
 if(m.type==='OFFER'&&d.host&&!d.pc&&/^svdrive61-\d{6}-\d{6}$/.test(m.src)&&/^dc_\d{6}$/.test(v.connectionId)){
 await connect61(d,m.src,v.connectionId,v.sdp);return
 }
 if(!d.pc||m.src!==d.dest||v?.connectionId!==d.cid)return;
 if(m.type==='ANSWER'&&!d.host){await d.pc.setRemoteDescription(v.sdp);await flush61(d)}
 if(m.type==='CANDIDATE'&&d.queue.length<60){d.queue.push(v.candidate);if(d.pc.remoteDescription)await flush61(d)}
 }catch(err){fail61(d,'Не удалось согласовать соединение')}
 }
}
async function flush61(d){while(d.queue.length)await d.pc.addIceCandidate(d.queue.shift())}
async function connect61(d,dest,cid,offer){
 d.dest=dest;d.cid=cid;d.queue=[];d.neg=now61();d.msg='Соединяем машины…';
 let pc=d.pc=new RTCPeerConnection({iceServers:[{urls:'stun:stun.l.google.com:19302'}]});
 const send=(type,o)=>{if(duo===(d.parent||d)&&d.ws.readyState===1)d.ws.send(JSON.stringify({type,dst:dest,payload:{type:'data',connectionId:cid,...o}}))};
 if(!d.host)d.reconnect=async()=>{
  if(pc.signalingState!=='stable'||d.ws?.readyState!==1)return;
  await pc.setLocalDescription(await pc.createOffer({iceRestart:true}));
  send('OFFER',{sdp:pc.localDescription,label:'sv61',reliable:false,serialization:'raw'})
 };
 let pending=[],sent=false;
 pc.onicecandidate=e=>{if(e.candidate){if(sent)send('CANDIDATE',{candidate:e.candidate});else pending.push(e.candidate)}};
 function bind(c){
 if(duo!==(d.parent||d)||d.dc||c.label!=='sv61'){c.close();return}
 if(d.parent){d.dc=c;c.onmessage=e=>extra80(d,e.data);c.onclose=()=>drop80(d);return}
 d.dc=c;c.onmessage=e=>recv61(d,e.data);
 c.onclose=()=>setTimeout(()=>fail61(d,'Друг отключился'),0);
 c.onopen=()=>{d.msg='Обмен данными…'}
 }
 if(offer){
 pc.ondatachannel=e=>bind(e.channel);await pc.setRemoteDescription(offer);await flush61(d);
 await pc.setLocalDescription(await pc.createAnswer())
 }else{
 bind(pc.createDataChannel('sv61',{ordered:false,maxRetransmits:0}));
 await pc.setLocalDescription(await pc.createOffer())
 }
 send(offer?'ANSWER':'OFFER',{sdp:pc.localDescription,label:'sv61',reliable:false,serialization:'raw'});
 sent=true;for(let candidate of pending)send('CANDIDATE',{candidate})
}
function pump61(d){
 if(duo!==d)return;
 let t=now61();
 if(d.live&&!d.host&&!d.lan&&t-d.last>2300&&t>(d.reconnectAt||0)){
  d.reconnectAt=t+4000;d.reconnect?.().catch(()=>{})
 }
 if(d.live&&t-d.last>12000){if(d.named&&d.host)resetNamedPeer58(d);else return fail61(d,'Связь потеряна. Откройте комнату снова')}
 if(!d.live&&((!d.ready||!d.host)&&t-d.created>24000||d.neg&&t-d.neg>20000))return fail61(d,'Нет связи. Проверьте код или смените сеть');
 if(!d.live&&d.host&&t-d.created>300000)return fail61(d,'Истекло время ожидания');
 d.beat?.();
 if(!d.lan&&(d.dc?.readyState!=='open'||d.dc.bufferedAmount>2048))return;
 const p=player,on=d.live;
 let bits=on?(+p.brake|(+p.boost<<1)|(+high60(p)<<2)|((p.signal62===-1?3:p.signal62||0)<<4)|(+!!p.long62<<6)|((state!=='play'||count>0)<<3)):8;
 if(d.host&&d.journey)bits|=128;
 if(!on)bits|=journeyRev61|worldRev61;
 if(on){
  if(input.horn||keyState.KeyH)bits|=256;
  bits|=min(1023,passes)<<9;
  bits|=min(d.journey?2047:4095,floor((ride?.bestClean||0)/10))<<19;
  if(d.journey&&d.arrived)bits|=0x40000000;
  if(d.round)bits|=0x80000000
 }
 let seq=++d.seq;d.sent[seq%128]=t;
 let a=[61,+d.code,d.id,d.peer||0,d.host?1:0,seq,d.seen,on?1:0,cfg.model,cfg.paint,on?Math.round((p.s+distanceBase)*100):0,on?Math.round(p.x*100):0,on?Math.round(p.v*100):0,on?Math.round((p.yaw+p.slip+p.twist)*1000):0,bits,Math.round(d.clock*100),...route61.map(k=>+cfg[k]||0),encode63()];
 if(d.lan)[a[0],a[2]]=[a[2],a[0]];let msg=a.join(',');
 if(d.live&&d.peerCar&&t>=(d.nextBio||0)){
 d.nextBio=t+(d.peerCar.nick62?3000:550);
 if(d.lan)msg=profileFrame62(d);else d.dc.send(profileFrame62(d))
 }
 if(d.lan){let r=SV.exchange(msg);if(r)recv61(d,r)}
 else if(d.dc.readyState==='open'){
  if(d.named&&d.host&&t>=(d.nextRoomWeather||0)){
   d.nextRoomWeather=t+700;d.dc.send('W58,'+(+!!cfg.storm60+2*+!!cfg.wind60))
  }
  d.dc.send(msg);if(d.host&&on)relay80(d,a,t)
 }
}
function recv61(d,msg){
 if(d!==duo||typeof msg!=='string'||msg.length>180)return;
 if(!d.host&&d.live&&msg.startsWith('R,'))return replica80(d,msg.slice(2));
 if(msg==='bye'){if(d.named&&d.host)resetNamedPeer58(d);else{d.ended=true;setTimeout(()=>fail61(d,'Друг завершил заезд'),0)}return}
 if(d.named&&!d.host&&/^W58,[0-3]$/.test(msg)){
  const bits=+msg[4];d.roomWeather58={storm60:!!(bits&1),wind60:!!(bits&2)};
  if(d.live)Object.assign(cfg,d.roomWeather58);return
 }
 if(!/^[0-9,-]+$/.test(msg))return;
 const a=msg.split(',').map(Number);if(a[0]>=100000&&a[1]===62)return readProfile62(d,a);if(d.lan)[a[0],a[2]]=[a[2],a[0]];
 if(a.length!==27||!a.every(Number.isSafeInteger)||a[0]!==61||a[1]!==+d.code||a[2]===d.id||a[2]<100000||a[2]>999999||d.peer&&a[2]!==d.peer||a[3]&&a[3]!==d.id||a[4]!==+!d.host||a[5]<=d.seen||a[8]<0||a[8]>=fleet.length||a[9]<0||a[9]>7||abs(a[10])>1e9||abs(a[11])>1700||abs(a[12])>15000||abs(a[13])>6500||a[15]<0||a[15]>1e8)return;
 const t=now61();
 if(!d.live&&!a[7]&&(a[14]&journeyRev61))d.journeyRev=true;
 if(!d.live&&!a[7]&&(a[14]&worldRev61))d.worldRev=true;
 if(!d.live&&!d.host){
 let vals=a.slice(16,26);d.extra63=decode63(a[26]);if(!d.extra63)return;if(vals.some((n,i)=>n<0||n>[40,180,1,4,23,7,4,1,13,300][i])||vals[1]<20)return;
 d.route=Object.fromEntries(route61.map((k,i)=>[k,vals[i]]))
 }
 if(!d.live&&d.lan&&d.host&&!a[3])return;
 d.peer=a[2];d.last=t;d.seen=a[5];
 if(a[6]>0&&a[6]<=d.seq&&d.seq-a[6]<128){
 let delay=t-d.sent[a[6]%128];d.rtt=d.rtt?mix(d.rtt,delay,.18):delay
 }
 if(!d.live&&a[3]===d.id){
  if(!d.named&&(d.host?d.journey:!!(a[14]&128))&&!d.journeyRev)return fail61(d,'Для Journey обновите игру на обоих устройствах');
 const newTour=d.host?extraTour58():(d.route?.tour60&&d.route.city60>=7);
  if(!d.named&&newTour&&!(d.host?d.journey:(a[14]&128))&&!d.worldRev)return fail61(d,'Для новых локаций обновите игру на обоих устройствах');
 d.saved=d.named?namedRouteSnapshot58(false):Object.fromEntries([...route61,...options63].map(k=>[k,cfg[k]]));
 if(!d.host)Object.assign(cfg,d.route,d.extra63,d.roomWeather58||{});
 if(!d.host){d.journey=!!(a[14]&128);d.round=!!(a[14]&0x80000000)}
 d.live=true;start(4,null,d.journey);player.x=grid63(d.host);if(!d.host&&cfg.flow&&laneCount63()===2)player.s=-12;count=3;
 d.peerCar=entity(d.host&&cfg.flow&&laneCount63()===2?-12:0,grid63(!d.host),a[9]);d.peerCar.model=a[8];
 d.start=t;
  if(d.named&&!d.host){
   spawnNamedGuest58(d,a,t)
  }else if(!d.host&&a[15]>350){
  distanceBase=Math.round(a[10]/120000)*1200;
  player.s=a[10]/100-distanceBase-12;
  player.x=clamp(a[11]/100,-half63()+1.6,half63()-1.6);
  d.start=t-3000-a[15]*10;count=0
 }
 resetCam()
 }
 if(d.named&&d.host&&d.live&&!d.peerCar){d.peerCar=entity(player.s-24,grid63(false),a[9]);d.peerCar.model=a[8]}
 if(!d.live||!a[7])return;
 if(!!(a[14]&0x80000000)!==!!d.round){
  if(d.host)return;
  restartPair(d)
 }
 if(d.journey&&(a[14]&0x40000000)){
  d.peerArrived=true;completePair(d)
 }
 d.peerPasses=(a[14]>>>9)&1023;d.peerClean=((a[14]>>>19)&(d.journey?2047:4095))*10;
 if((a[14]&256)&&state==='play'&&abs(a[10]/100-distanceBase-player.s)<85&&t>(d.nextHorn||0)){
  d.nextHorn=t+165;tone(424,.22,.15,'triangle',424)
 }
 if(!d.host)d.sync=a[15]/100+min(.25,d.rtt/2000);
 let b=d.peerCar;b.model=a[8];b.paint=a[9];b.brake=!!(a[14]&1);b.boost=!!(a[14]&2);b.remoteLight=!!(a[14]&68);b.signal62=[0,1,2,-1][(a[14]>>4)&3];d.paused=!!(a[14]&8);
 d.frame80=a;d.samples.push({t,s:a[10]/100,x:a[11]/100,v:d.paused?0:a[12]/100,y:a[13]/1000});
 if(d.samples.length>16)d.samples.shift()
}
function update61(dt){
 let d=duo;if(!d?.live)return;
 d.clock=max(0,(now61()-d.start)/1000-3);
 if(!d.host&&d.sync!=null)d.clock=d.sync+min(1,(now61()-d.last)/1000);
 for(let [id,r] of d.other80||[]){
   let age=(now61()-r.at)/1000;
   if(age>2){d.other80.delete(id);continue}
   let c=r.car;c.s=damp(c.s,r.s-distanceBase+r.v*cos(c.yaw)*min(.16,age),19,dt);c.x=damp(c.x,r.x,19,dt);c.spin+=dt*r.v/.357
 }
 let b=d.peerCar,q=d.samples;if(!q.length)return;
 let target=now61()-(d.lan?80:66);
 while(q.length>2&&q[1].t<=target)q.shift();
 let a=q[0],z=q[1]||a,k=clamp((target-a.t)/max(1,z.t-a.t),0,1);
 let s=mix(a.s,z.s,k)+z.v*min(.18,max(0,target-z.t)/1000)*cos(z.y);
 b.s=s-distanceBase;b.x=mix(a.x,z.x,k);b.yaw=delta(a.y+delta(z.y-a.y)*k);b.v=z.v;
 if(now61()-d.last<400)b.spin+=dt*b.v/.357
}
function roomUI61(x,d){
 backTitle(d.lan?'Шоссе вдвоём':'Онлайн · вдвоём',x);
 let w=min(575,(W-2*x-32)*.5),r=x+w+32;
 box(x,142,w,491,'#091123ee',19,'#ffffff33');box(r,142,w,491,'#091123ee',19,'#ffffff33');
 text('01    /    СОЗДАТЬ',x+28,187,20,'#79e5fb');
 text('02    /    ВОЙТИ',r+28,187,20,'#79e5fb');
 let label=d.lan?'Общая сеть Wi-Fi':'Интернет   •   WebRTC';
 if(!d.id)btn(W-x-366,42,366,62,label,()=>lobby61(!d.lan));
 else text(label,W-x,74,22,white,'right');
 text(d.host&&d.ready?d.code:'–  –  –',x+w/2,302,110,d.host?orange:muted,'center',true);
 text(d.host?'Покажи код другу':'Ведущий выбирает условия заезда',x+w/2,385,18,white,'center');
 text('Поток   '+cfg.density+' авто     /     '+cfg.trafficSpeed+' км/ч',x+w/2,430,19,muted,'center');
 if(!d.id)btn(x+24,455,w-48,56,d.journey?'Journey · 12 км':'Бесконечное шоссе',()=>d.journey=!d.journey);
 if(!d.id)btn(x+24,522,w-48,78,'Создать комнату',()=>room61(true),true);
 else btn(x+24,522,w-48,78,'Отменить',()=>lobby61(d.lan));
 for(let i=0;i<3;i++){
 let a=r+w/2+(i-1)*86;box(a-36,218,72,79,'#233049',12);
 text(!d.host&&d.code[i]||'–',a,256,48,white,'center',true)
 }
 if(!d.id){
 let step=(w-48)/3;
 for(let i=0;i<12;i++){
 let a=r+24+i%3*step,b=319+floor(i/3)*72,k=['1','2','3','4','5','6','7','8','9','←','0','Войти'][i];
 box(a,b,step-7,64,i===11&&d.code.length===3?orange:'#1b2940',10);
 text(k,a+(step-7)/2,b+32,i===11?19:24,white,'center');
 tap(a,b,step-7,64,()=>digit61(k))
 }
 }else text(d.msg,r+w/2,412,22,white,'center',false,w-38);
 text(d.msg&&!d.id?d.msg:d.lan?'Подключите оба устройства к одной сети Wi-Fi':'Код виден сервису PeerJS. При прямом соединении друг может видеть ваш IP.',x,677,17,d.msg&&!d.id?orange:muted);
 if(!d.id)btn(W-x-285,645,285,57,'Спринт по Wi-Fi',joinNet)
}
function digit61(k){
 if(!duo||duo.id)return;
 if(k==='←')duo.code=duo.code.slice(0,-1);
 else if(k==='Войти')room61(false);
 else if(/^\d$/.test(k)&&duo.code.length<3)duo.code+=k
}
function restartPair(d){
 if(!d?.live)return;
 d.round=!d.round;d.samples.length=0;d.start=now61();d.clock=0;d.sync=null;
 d.completed=d.arrived=d.peerArrived=false;
 d.peerPasses=d.peerClean=0;start(4,null,d.journey);
 player.x=grid63(d.host);if(!d.host&&cfg.flow&&laneCount63()===2)player.s=-12;
 d.peerCar.s=0;d.peerCar.x=grid63(!d.host);count=3;resetCam()
}
function onlineHUD61(d){
 if(d.named&&!d.peerCar){box(W*.5-200,124,400,42,'#081323e3',11);text(d.room.name+'  ·  1/2  ·  '+(d.waiting?'Подключение':'В игре'),W*.5,145,17,white,'center',false,292);tile20(W*.5+210,122,150,46,'Пригласить',()=>inviteNamed58(d));return}
 let gap=Math.round(d.peerCar.s-player.s),delay=now61()-d.last;
 let s=delay>1200?'НЕТ ДАННЫХ':count>0?'СТАРТ':d.paused?'ДРУГ НА ПАУЗЕ':gap>0?'ВПЕРЕДИ  '+gap+' м':'ПОЗАДИ  '+(-gap)+' м';
 let x=W*.5;
 if(!d.lan){box(x+205,125,81,40,panelBg,11);text((1+netCars().length)+' / 2',x+246,146,16,ice64,'center')}
 box(x-199,124,398,42,'#081323e3',11);circ(x-179,145,5,delay>1200?orange:'#61e1b4');
 text(d.named?'СЕТЬ':d.code,x-162,145,18,white);text(d.peerArrived&&!d.arrived?'Друг на финише':d.peerCar.nick62&&!d.paused&&delay<1200?d.peerCar.nick62+'  '+(gap>0?'+':'')+gap+' м':s,x,145,16,white,'center',false,214);
 text(Math.round(d.rtt)+' мс',x+182,145,15,'#7adbed','right');
 const both=passes+(d.peerPasses||0);
 const label=d.peerCar.remoteLight&&delay<500?'ДАЛЬНИЙ СВЕТ':('Обгоны '+passes+' / '+(d.peerPasses||0)+'   ·   Чисто '+floor((ride?.bestClean||0)/10)*10+' / '+(d.peerClean||0)+' м   ·   Вместе '+min(30,both)+'/30');
 text(label,x,188,16,both>=30?mint20:white,'center',false,472);
 if(d.host&&count<=0)tile20(x-296,120,89,51,'Заново',()=>restartPair(d))
}
function together61(d){
 if(!d.samples.length||now61()-d.last>1500){say('Нет связи',1);return}
 let a=d.samples[d.samples.length-1],absolute=a.s-10,prior=distanceBase;
 distanceBase=Math.round(absolute/1200)*1200;d.peerCar.s+=prior-distanceBase;
 player.s=absolute-distanceBase;
 for(let b of traffic){
  b.s=player.s+wrap(b.origin61+b.cruise58*d.clock-absolute+170,680)-170;
  b.kx=b.kz=b.ox=b.oz=b.recover58=0;b.v=b.cruise58;
 }
 player.x=grid63(a.x<0);
 if(cfg.flow)player.x=grid63(a.x>=pitch63());
 player.v=clamp(a.v,0,spec().limit);player.yaw=player.slip=player.twist=player.sway=0;clearFX();resetCam();resume()
}

// Host distributes compact pose records. Primary connection owns the session clock.
function drop80(c){
 c.parent.links80.delete(c.dest);if(c.dc)c.dc.onclose=null;c.pc?.close()
}
function valid80(a){
 return a.length===10&&a.every(Number.isSafeInteger)&&a[0]>=100000&&a[0]<=999999&&a[1]>0&&a[2]>=0&&a[2]<fleet.length&&a[3]>=0&&a[3]<8&&abs(a[4])<=1e9&&abs(a[5])<=1700&&abs(a[6])<=15000&&abs(a[7])<=6500&&a[8]>=0&&a[8]<128&&a[9]>=0
}
const pose80=a=>[a[2],a[5],...a.slice(8,16)];
function replica80(d,msg){
 let a=msg.split(',').map(Number);
 if(!valid80(a)||a[0]===d.id||a[0]===d.peer)return;
 let all=d.other80??=new Map(),r=all.get(a[0]),s=a[4]/100,x=a[5]/100;
 if(!r){
  if(all.size>=6)return;
  r={car:entity(s-distanceBase,x,a[3]),seq:0};all.set(a[0],r)
 }
 if(a[1]<=r.seq)return;
 Object.assign(r,{seq:a[1],at:now61(),s,x,v:a[8]&8?0:a[6]/100});
 Object.assign(r.car,{model:a[2],paint:a[3],v:r.v,yaw:a[7]/1000,brake:!!(a[8]&1),boost:!!(a[8]&2),remoteLight:!!(a[8]&68)})
}
function extra80(c,msg){
 let d=c.parent;
 if(d!==duo||typeof msg!=='string'||msg.length>180)return;
 if(!d.host&&d.live&&msg.startsWith('R,'))return replica80(d,msg.slice(2));
 if(msg==='bye')return drop80(c);
 let a=msg.split(',').map(Number);
 if(a.length!==27||a[0]!==61||a[1]!==+d.code||a[2]!==Number(c.dest.split('-')[1])||a[3]&&a[3]!==d.id||a[4]!==0||a[5]<=c.seen||!valid80(pose80(a)))return;
 c.peer=a[2];c.seen=a[5];c.at=now61();
 if(a[7]&&d.live){c.frame80=a;replica80(d,pose80(a).join(','))}
}
function relay80(d,frame,t){
 let links=[...(d.links80?.values()||[])];
 if(!links.length)return;
 for(let link of links){
  if(t-(link.at||link.neg)>15000){drop80(link);continue}
  if(!link.peer||link.dc?.readyState!=='open'||link.dc.bufferedAmount>4096)continue;
  let a=frame.slice();a[3]=link.peer;a[6]=link.seen;
  link.dc.send(a.join(','));
  if(d.frame80)link.dc.send('R,'+pose80(d.frame80).join(','));
  for(let other of links)if(link!==other&&other.frame80&&t-other.at<1000)link.dc.send('R,'+pose80(other.frame80).join(','))
 }
 for(let link of links)if(link.frame80&&t-link.at<1000&&d.dc.bufferedAmount<4096)d.dc.send('R,'+pose80(link.frame80).join(','))
}
