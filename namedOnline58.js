'use strict';
// The directory handles admission and signaling only. Pose frames use WebRTC.
const namedWireRev58=1;
let namedDirectory58;
const loadNamed58=()=>namedDirectory58??=import('./roomDirectory58.mjs?v=530online58').catch(e=>{namedDirectory58=null;throw e});
const roomCode58=id=>String(100+([...id].reduce((n,c)=>Math.imul(31,n)+c.charCodeAt(0)|0,23)>>>0)%900);
function resetNamedPeer58(d){
 if(!d.named)return;
 if(d.dc)d.dc.onmessage=d.dc.onclose=d.dc.onopen=null;
 if(d.pc){d.pc.onicecandidate=null;d.pc.onconnectionstatechange=null;d.pc.close()}
 d.pc=d.dc=d.peerCar=d.attempt=null;
 d.samples.length=0;d.seen=d.peer=d.nextBio=0;
 d.last=undefined;d.ice=[];d.neg=d.nextRoomWeather=0;d.waiting=false;
 d.peerArrived=d.peerPasses=d.peerClean=0;
}
function startNamedHost58(d){
 d.live=true;d.saved??=namedRouteSnapshot58();
 start(4,null,d.journey);
 player.x=grid63(true);count=0;d.start=now61()-3000;d.clock=0;
 resetCam();say('Комната открыта',2);
}
function spawnNamedGuest58(d,a,t){
 const absolute=a[10]/100,hostX=a[11]/100;
 d.round=!!(a[14]&0x80000000);d.clock=a[15]/100;
 d.sync=d.clock;d.start=t-3000-a[15]*10;count=0;
 distanceBase=max(0,Math.round(absolute/1200)*1200);
 const hostS=absolute-distanceBase;
 // Restore shared traffic to the host's current point in the route and clock.
 for(const b of traffic){
  b.s=hostS+wrap(b.origin61+b.cruise58*d.clock-absolute+170,680)-170;
  if(variable80())merge80(b,0,true)
 }
 let choice=null;
 for(const behind of [26,40,56,74,98,126]){
  const s=hostS-behind, lanes=[];
  if(isJourney()&&distanceBase+s<0)continue;
  if(variable80()){
   const g=section80(s+distanceBase);
   for(let slot=-floor(g.left);slot<=floor(g.right);slot++){
    if(slot===0||cfg.flow&&slot<0)continue;
    lanes.push(g.mid+4*(slot-.5*Math.sign(slot)))
   }
  }else for(let i=cfg.flow?floor(laneCount63(s)/2):0;i<laneCount63(s);i++)lanes.push(laneX63(i));
  lanes.sort((x,y)=>abs(y-hostX)-abs(x-hostX));
  const x=lanes.find(x=>traffic.every(b=>abs(b.x-x)>2.65||abs(b.s-s)>23));
  if(x!==undefined){choice={s,x};break}
 }
 if(!choice)choice={s:max(isJourney()?-distanceBase:-Infinity,hostS-38),
  x:clamp(grid63(false),1.8-half63(hostS-38),half63(hostS-38)-1.8)};
 Object.assign(player,choice,{v:(a[14]&8)?0:clamp(a[12]/100,0,min(29,spec().limit)),yaw:0});
 d.peerCar.s=hostS;d.peerCar.x=hostX;d.peerCar.v=a[12]/100;d.peerCar.yaw=a[13]/1000;
}
async function iceNamed58(){
 // Optional same-origin login-gated TURN credential issuer supplied by deployment.
 const urls=[{urls:'stun:stun.l.google.com:19302'}];
 if(typeof window.sdRoomTurn58==='function'){
  try{const relay=await window.sdRoomTurn58();if(Array.isArray(relay))urls.push(...relay)}catch{}
 }
 return urls
}
function signalNamed58(d,type,payload={}){
 const attempt=d.attempt;
 return d.room.sendSignal({rev:namedWireRev58,type,attempt,...payload}).catch(()=>{
  if(d===duo&&d.attempt===attempt&&type!=='candidate')stopNamedConnection58(d,'Не удалось согласовать связь')
 })
}
function stopNamedConnection58(d,msg){
 if(d!==duo)return;
 if(d.host){resetNamedPeer58(d);if(state==='play')say(msg,2)}
 else fail61(d,msg)
}
async function setupNamedPeer58(d,attempt){
 const iceServers=await iceNamed58();
 if(d!==duo||d.attempt!==attempt)return;
 const pc=d.pc=new RTCPeerConnection({iceServers});
 d.ice=d.ice||[];d.outIce=[];d.localSent=false;
 const valid=()=>d===duo&&d.pc===pc&&d.attempt===attempt;
 pc.onicecandidate=e=>{
  if(!valid()||!e.candidate)return;
  const candidate=e.candidate.toJSON();
  if(d.localSent)signalNamed58(d,'candidate',{candidate});else d.outIce.push(candidate)
 };
 pc.onconnectionstatechange=()=>{
  if(!valid())return;
  if(pc.connectionState==='failed')stopNamedConnection58(d,'Нет прямого соединения. Попробуй другую сеть.')
 };
 function bind(dc){
  if(!valid()||dc.label!=='sd-room58'||d.dc){dc.close();return}
  d.dc=dc;dc.onmessage=e=>{if(valid())recv61(d,e.data)};
  dc.onopen=()=>{if(valid()){d.neg=0;if(d.host)d.last=now61();else{d.created=now61();d.msg='Въезжаем на карту…'}}};
  dc.onclose=()=>{if(valid())stopNamedConnection58(d,'Игрок отключился')};
 }
 if(d.host)pc.ondatachannel=e=>bind(e.channel);
 else bind(pc.createDataChannel('sd-room58',{ordered:false,maxRetransmits:0}));
 return pc
}
async function publishNamedSdp58(d,pc,type){
 await signalNamed58(d,type,{description:pc.localDescription.toJSON()});
 if(d.pc!==pc||d!==duo)return;
 d.localSent=true;
 const queued=d.outIce.splice(0);
 for(const candidate of queued)signalNamed58(d,'candidate',{candidate})
}
async function namedWire58(d,m){
 if(d!==duo||m?.rev!==namedWireRev58||!/^[a-f0-9]{24}$/.test(m.attempt||''))return;
 if((m.type==='offer'||m.type==='answer')&&(m.description?.type!==m.type||typeof m.description.sdp!=='string'||m.description.sdp.length>25000))return;
 if(m.type==='offer'&&d.host){
  if(d.pc&&m.attempt!==d.attempt)return;
  d.attempt=m.attempt;d.waiting=true;d.neg=now61();
  const pc=d.pc??await setupNamedPeer58(d,m.attempt);
  if(!pc||d!==duo||d.pc!==pc||pc.signalingState!=='stable')return;
  await pc.setRemoteDescription(m.description);
  while(d.ice.length)await pc.addIceCandidate(d.ice.shift());
  await pc.setLocalDescription(await pc.createAnswer());
  await publishNamedSdp58(d,pc,'answer');return
 }
 if(d.attempt!==m.attempt||!d.pc)return;
 if(m.type==='answer'&&!d.host&&d.pc.signalingState==='have-local-offer'){
  await d.pc.setRemoteDescription(m.description);
  while(d.ice.length)await d.pc.addIceCandidate(d.ice.shift())
 }else if(m.type==='candidate'&&m.candidate){
  if(d.pc.remoteDescription)await d.pc.addIceCandidate(m.candidate);
  else if(d.ice.length<48)d.ice.push(m.candidate)
 }
}
async function listenNamed58(d){
 let pending=Promise.resolve();
 d.unsignal=d.room.onSignal(msg=>{
  pending=pending.then(()=>namedWire58(d,msg)).catch(()=>stopNamedConnection58(d,'Не удалось установить игровую связь'))
 });
 d.unsubscribeClose=d.room.onClosed?.(()=>{if(d===duo)fail61(d,'Комната закрыта')});
 d.pump=setInterval(()=>{
  if(d.named&&d.host&&d.neg&&now61()-d.neg>24000){resetNamedPeer58(d);say('Игрок не подключился',2)}
  pump61(d)
 },40);
 if(!d.host){
  d.attempt=Array.from(crypto.getRandomValues(new Uint8Array(12)),n=>n.toString(16).padStart(2,'0')).join('');
  d.neg=now61();
  const pc=await setupNamedPeer58(d,d.attempt);
  if(!pc)return;
  d.reconnect=async()=>{
   if(pc!==d.pc||pc.signalingState!=='stable')return;
   await pc.setLocalDescription(await pc.createOffer({iceRestart:true}));
   await publishNamedSdp58(d,pc,'offer')
  };
  await pc.setLocalDescription(await pc.createOffer());
  await publishNamedSdp58(d,pc,'offer')
 }
}

// Match the canvas tile with a native button. Opening on click (rather
// than canvas pointerup) keeps the tap that opened the dialog off its close
// button, and avoids swallowed first gestures during mobile paint changes.
let namedEntry58=null;
function hideNamedEntry58(){
 if(namedEntry58&&!namedEntry58.hidden)namedEntry58.hidden=true
}
function syncNamedEntry58(x,y,w,h){
 if(state!=='modes'||rotate22()||cine66.active){hideNamedEntry58();return}
 if(!namedEntry58){
  const entry=document.getElementById('online-entry58');
  if(entry?.id!=='online-entry58')return;
  namedEntry58=entry;
  entry.addEventListener('click',e=>{
   e.stopPropagation();
   if(state!=='modes'||rotate22()||cine66.active||entry.hidden||namedDialog58?.open)return;
   tone(574,.075,.105);openNamedLobby58()
  });
  for(const name of ['keydown','keyup'])entry.addEventListener(name,e=>{
   if(e.key==='Enter'||e.key===' ')e.stopPropagation()
  });
 }
 const entry=namedEntry58;
 const label=['Онлайн-комнаты','Online rooms','Ҳуҷраҳои онлайн'][cfg.lang]||'Онлайн-комнаты';
 if(entry.getAttribute('aria-label')!==label)entry.setAttribute('aria-label',label);
 const layout={left:100*x/W+'%',top:100*y/H+'%',width:100*w/W+'%',height:100*h/H+'%'};
 for(const [key,value] of Object.entries(layout))if(entry.style[key]!==value)entry.style[key]=value;
 if(entry.hidden)entry.hidden=false
}

let namedSetup58=null;
function namedRouteSnapshot58(local=true){
 const keys=[...route61,...options63,'storm60','wind60',...(local?['run60','cam','esp','tcs','absOn']:[])];
 return Object.fromEntries(keys.map(k=>[k,cfg[k]]))
}
function beginNamedRoute58(data){
 if(namedBusy58||namedSetup58)return;
 namedSetup58={...data,saved:namedRouteSnapshot58(),msg:''};
 if(namedDialog58?.open)namedDialog58.close();
 open64('route')
}
function cancelNamedRoute58(){
 const setup=namedSetup58;if(!setup)return false;
 namedSetup58=null;namedOperation58++;namedBusy58=false;Object.assign(cfg,setup.saved);
 resetCam();change('modes');
 setTimeout(()=>{if(state==='modes'&&!namedSetup58)openNamedLobby58()},60);
 return true
}
function namedRouteStart58(){
 const setup=namedSetup58;
 if(!setup)return start(4);
 if(namedBusy58)return;
 launchNamed58(true,{name:setup.name,kind:setup.kind,journey:setup.journey,
  routeLabel:setup.journey?'Journey · 12 км':namedRoute58()},setup)
}
let namedDialog58=null,namedList58=null,namedGeneration58=0,namedBusy58=false,namedInvite58=null,namedSearchTimer58=0,namedOperation58=0,namedAuthenticated58=null;
const namedFields58=()=>namedDialog58.querySelector('form').elements;
function namedError58(e){
 const key=e?.code||e?.message;
 return ({
  'room/auth':'Войди в игровой аккаунт, чтобы открыть список комнат.',
  'login-required':'Войди в игровой аккаунт, чтобы открыть список комнат.',
  'room-full':'Кто-то уже занял свободное место.',
  'room-missing':'Комната закрыта или ссылка устарела.',
  'room-own':'В свою комнату нельзя войти со второго устройства под тем же аккаунтом.',
  'room-invalid':'Проверь название комнаты.',
  'permission-denied':'Каталог пока недоступен для этого аккаунта.'
 })[key]||'Нет ответа от сервера комнат. Попробуй обновить список или войти по коду.';
}
function namedStatus58(text){namedDialog58.querySelector('[data-status]').textContent=text}
function stopNamedList58(){
 namedGeneration58++;clearTimeout(namedSearchTimer58);namedList58?.();namedList58=null
}
function createNamedDialog58(){
 const d=document.createElement('dialog');
 d.id='named-room58';d.setAttribute('aria-labelledby','named-title58');
 d.dataset.page='create';
 d.innerHTML=`<header><h2 id="named-title58">Онлайн-комнаты</h2>
 <nav aria-label="Раздел онлайн-комнат"><button type="button" data-page-btn="create" aria-pressed="true">Создать</button><button type="button" data-page-btn="search" aria-pressed="false">Найти</button></nav>
 <button data-close type="button" aria-label="Закрыть">×</button></header>
 <main data-room-scroll><section data-panel="create"><h3>Создать комнату</h3>
 <form id="named-create-form58"><label class="room-name58">Название<input required name="roomTitle" maxlength="48" placeholder="Например, Ночной Токио" autocomplete="off"></label>
 <label>Доступ<select name="roomVisibility"><option value="public">Публичная · в каталоге</option><option value="private">Закрытая · по ссылке</option></select></label>
 <p data-route>Маршрут, погода и трафик на следующем экране.</p></form></section>
 <section data-panel="search"><h3>Найти комнату</h3><label>Поиск по названию<input data-search type="search" maxlength="48" placeholder="Например, Токио" autocomplete="off"></label>
 <div data-list aria-label="Комнаты"></div></section></main>
 <footer><p data-status role="status" aria-live="polite"></p><div data-actions>
 <button data-legacy type="button">По коду / Wi-Fi</button><button data-account type="button">Войти в аккаунт</button>
 <button data-refresh type="button">Обновить список</button>
 <button class="primary" type="submit" form="named-create-form58" data-online>Настроить заезд</button></div></footer>`;
 d.addEventListener('cancel',e=>{e.preventDefault();d.close()});
 d.addEventListener('close',()=>{if(d.open)return;namedOperation58++;namedBusy58=false;stopNamedList58();clearInput()});
 for(const ev of ['keydown','keyup','pointerdown','pointerup','pointermove','touchstart','touchend','touchmove','wheel','contextmenu'])d.addEventListener(ev,e=>e.stopPropagation());
 const q=s=>d.querySelector(s);
 for(const b of d.querySelectorAll('[data-page-btn]'))b.onclick=()=>setNamedPage58(d,b.dataset.pageBtn);
 const viewport=window.visualViewport;
 const fit=()=>{if(d.open)fitNamedViewport58(d)};
 viewport?.addEventListener('resize',fit);viewport?.addEventListener('scroll',fit);
 q('[data-close]').onclick=()=>d.close();
 q('[data-legacy]').onclick=()=>{d.close();lobby61()};
 q('[data-account]').onclick=()=>window.sdRoomAccount?.();
 q('[data-refresh]').onclick=()=>refreshNamed58();
 q('[data-search]').oninput=()=>{stopNamedList58();namedSearchTimer58=setTimeout(refreshNamed58,220)};
 q('form').onsubmit=e=>{
  e.preventDefault();const {roomTitle,roomVisibility}=namedFields58();
  if(!roomTitle.value.trim()){namedStatus58('Введи название комнаты.');return}
  beginNamedRoute58({name:roomTitle.value.trim(),kind:roomVisibility.value,journey:false})
 };
 document.body.append(d);return d
}
function fitNamedViewport58(d){
 const vv=window.visualViewport;
 if(!vv)return;
 d.style.setProperty('--room-vv-height',Math.round(vv.height)+'px');
 d.style.setProperty('--room-vv-y',Math.round(vv.offsetTop)+'px');
 d.classList.toggle('room-keyboard58',vv.height+64<(window.innerHeight||vv.height));
}
function setNamedPage58(d,name){
 d.dataset.page=name;
 for(const b of d.querySelectorAll('[data-page-btn]'))b.setAttribute('aria-pressed',String(b.dataset.pageBtn===name));
 d.querySelector('[data-room-scroll]').scrollTop=0;
 if(name==='search'&&!namedBusy58)refreshNamed58()
}
function namedRoute58(){return (cfg.tour60?places60[cfg.city60]:zones[cfg.land])||'Бесконечное шоссе'}
function renderNamedRows58(rows){
 const container=namedDialog58.querySelector('[data-list]');container.replaceChildren();
 if(!rows.length){
  const p=document.createElement('p');p.textContent='Нет активных комнат с таким названием.';container.append(p);return
 }
 for(const r of rows){
  const row=document.createElement('div'),info=document.createElement('div'),name=document.createElement('b'),detail=document.createElement('small'),button=document.createElement('button');
  name.textContent=r.name;detail.textContent=r.routeLabel+' · '+(r.full?'2/2 · занято':'1/2 · в игре');
  info.append(name,detail);button.textContent=r.full?'Занято':'Войти';button.type='button';button.disabled=r.full;button.onclick=()=>launchNamed58(false,r);
  row.append(info,button);container.append(row)
 }
}
async function refreshNamed58(){
 if(!namedDialog58?.open||namedBusy58)return;
 stopNamedList58();const generation=namedGeneration58;
 namedDialog58.querySelector('[data-list]').replaceChildren();
 namedStatus58('Загружаем список…');
 const guard=()=>namedDialog58?.open&&generation===namedGeneration58&&!namedBusy58;
 try{
  const api=await loadNamed58();if(!guard())return;
  const stop=await api.listRooms(namedDialog58.querySelector('[data-search]').value,rows=>{if(guard()){renderNamedRows58(rows);namedStatus58('')}}); 
  if(!guard())stop();else namedList58=stop
 }catch(e){if(guard())namedStatus58(namedError58(e))}
}
function openNamedLobby58(msg=''){
 if(typeof HTMLDialogElement==='undefined'||typeof HTMLDialogElement.prototype.showModal!=='function'){lobby61(false,msg);return}
 if(duo?.named)home();
 if(!namedDialog58)namedDialog58=createNamedDialog58();
 if(!namedDialog58.open){clearInput();namedDialog58.showModal();fitNamedViewport58(namedDialog58)}
 namedDialog58.querySelector('[data-account]').hidden=namedAuthenticated58===true;
 for(const b of namedDialog58.querySelectorAll('[data-online]'))b.disabled=false;
 namedStatus58(msg);
 if(msg){namedDialog58.querySelector('[data-list]').replaceChildren()}else refreshNamed58();
}
async function launchNamed58(host,data,setup=null){
 if(namedBusy58||host&&!setup)return;
 namedBusy58=true;stopNamedList58();const op=++namedOperation58;
 const current=()=>op===namedOperation58&&(setup?namedSetup58===setup&&state==='route':namedDialog58?.open);
 const selected=setup?namedRouteSnapshot58():null;
 if(setup)setup.msg='Открываем комнату…';
 else{
  for(const b of namedDialog58.querySelectorAll('button[data-online],[data-list] button'))b.disabled=true;
  namedStatus58('Подключаемся…')
 }
 let room=null,d=null;
 try{
  const api=await loadNamed58();
  if(!current())return;
  room=host?await api.createRoom(data,waiting=>{
   if(!d||d!==duo)return;
   if(d.pc||d.peerCar)resetNamedPeer58(d);
   d.waiting=waiting
  }):await api.joinRoom(data.id,data.kind);
  if(!current()){await room.close();return}
  namedInvite58=null;
  if(setup){
   Object.assign(cfg,setup.saved);namedSetup58=null
  }else namedDialog58.close();
  lobby61(false,host?'Комната открыта':'Подключаемся…');
  d=duo;Object.assign(d,{id:id61(),code:roomCode58(room.id),room,named:true,ready:true,host,journey:room.journey,created:now61(),saved:setup?.saved??null,round:false});
  if(host){Object.assign(cfg,selected);startNamedHost58(d);if(room.kind==='private')inviteNamed58(d)}
  await listenNamed58(d);
 }catch(e){
  if(d&&duo===d){fail61(d,namedError58(e));return}
  if(room)await room.close().catch(()=>{});
  if(current()){
   if(setup)setup.msg=namedError58(e);
   else{
    namedStatus58(namedError58(e));namedDialog58.querySelector('[data-online]').disabled=false;
    for(const b of namedDialog58.querySelectorAll('[data-list] button'))if(b.textContent==='Войти')b.disabled=false
   }
  }
 }finally{if(op===namedOperation58)namedBusy58=false}
}
function inviteNamed58(d){
 if(d!==duo||!d.room)return;
 const url=new URL(location.href);url.search='';url.hash='room='+d.room.kind+'.'+d.room.id;
 let dialog=document.getElementById('named-invite58');
 if(!dialog){
  dialog=document.createElement('dialog');dialog.id='named-invite58';
  dialog.innerHTML='<form method="dialog"><h3>Пригласить друга</h3><p>Друг сможет войти по ссылке, пока ты в комнате.</p><input aria-label="Ссылка на комнату" readonly><button type="button" data-copy>Копировать</button><button>Готово</button><p data-copy-status role="status"></p></form>';
  for(const ev of ['keydown','keyup','pointerdown','pointerup','pointermove','touchstart','touchend','touchmove','wheel','contextmenu'])dialog.addEventListener(ev,e=>e.stopPropagation());
  document.body.append(dialog)
 }
 const field=dialog.querySelector('input');field.value=url.href;
 const status=dialog.querySelector('[data-copy-status]');status.textContent='';
 dialog.querySelector('[data-copy]').onclick=async()=>{
  try{await navigator.clipboard.writeText(field.value);status.textContent='Ссылка скопирована.'}
  catch{field.focus();field.select();status.textContent='Скопируй выделенную ссылку.'}
 };
 if(!dialog.open)dialog.showModal()
}
function namedInviteOnLoad58(){
 const hash=location.hash||'';
 const m=/^#room=(public|private)\.([a-f0-9]{32})$/.exec(hash);
 if(!m)return;
 namedInvite58={kind:m[1],id:m[2]};
 const check=()=>{
  if(!namedInvite58)return;
  if(typeof ready==='undefined'||!ready||cine66.active){setTimeout(check,500);return}
  openNamedLobby58('Вход по приглашению');
  if(namedAuthenticated58!==false)launchNamed58(false,namedInvite58)
 };
 setTimeout(check,500)
}
window.namedAuth58=signed=>{
 namedAuthenticated58=signed;
 if(!signed&&duo?.named){fail61(duo,'Для комнаты нужен игровой аккаунт');return}
 if(!namedDialog58?.open)return;
 namedDialog58.querySelector('[data-account]').hidden=signed;
 if(signed&&namedInvite58&&!namedBusy58)launchNamed58(false,namedInvite58);
 else if(!namedBusy58)refreshNamed58()
};
window.addEventListener?.('hashchange',namedInviteOnLoad58);
if(location.hash)namedInviteOnLoad58();
