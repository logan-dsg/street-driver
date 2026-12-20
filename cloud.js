const prefs='quality eco detailPolicy auto60 fpsCap resolution positions controlLayout58 opacityMap touchMode touchGain touchPlacement buttonSize analog tiltControl volume sound'.split(' ');
function check(raw){
 const d=JSON.parse(raw),g=d?.career94,p=d?.progress20;
 if(!p?.id||!Array.isArray(p.history)||!p.stats||!Array.isArray(g?.owned)||!g.owned.includes(g.car)||!fleet[g.car]||!g.parts||!Number.isSafeInteger(d.cash)||d.cash<0)throw Error('invalid');
 return d;
}
function signature(d){
 return JSON.stringify([d.progress20,d.career94,d.cash,d.nick62,d.record,...paintKeys.map(k=>d[k])]);
}
function describe(d){return [d.nick62,d.career94.owned.length+' авто',d.cash+' CR',(d.progress20.xp||0)+' XP',d.progress20.runs+' заездов'].join(' · ')}
export function connect(auth,database,entry,dialog){
 let timer,epoch=0,active=false,again=false,blocked=false,last='',ready=false;
 const store=localStorage, label=dialog.querySelector('#cloudStatus');
 function show(icon,msg){
  entry.textContent='Мой аккаунт · '+icon;
  label.textContent=msg;
 }
 function queue(delay=700){
  if(!ready||blocked)return;
  clearTimeout(timer);
  timer=setTimeout(()=>sync(),delay);
 }
 async function sync(mode='auto'){
  if(!ready||!auth.currentUser)return;
  if(window.saveBlocked22)return show('!','Запись остановлена. Проверьте локальное сохранение.');
  if(window.navigator?.onLine===false)return show('…','Нет сети. Прогресс на устройстве. Повторим после подключения.');
  
  if(active){again=true;return}
  const uid=auth.currentUser.uid,token=epoch,live=()=>epoch===token&&auth.currentUser?.uid===uid;
  const key='sdSync:'+uid;
  active=true;
  blocked=false;
  show('…','Проверяем облако…');
  function stop(msg){blocked=true;show("!",msg)}
  let unsubscribe; const timeout=setTimeout(()=>{if(live())show('…','Ждём ответа Firebase. Прогресс хранится на устройстве.')},8000);
  try{
   const {sdk,db}=await database();
   const ref=sdk.ref(db,'saves/'+uid);
   unsubscribe=sdk.onValue(ref,()=>{},()=>{});
   const remote=(await sdk.get(ref)).val();
   if(!live()||window.saveBlocked22)return;
   const raw=store.getItem('sv1'),d=check(raw),sig=signature(d);
   if(d.progress20.id!==progress.id)throw Error('tab');
   const meta=JSON.parse(store.getItem(key)||'null');
   const linked=store.getItem('sdOwner')===uid&&meta?.id===d.progress20.id;
   const other=remote===null?null:check(remote.payload);
   if(other&&(!Number.isSafeInteger(remote.rev)||remote.rev<1))throw Error('invalid');
   const rev=remote?.rev||0;
   function mark(version){
    store.setItem(key,JSON.stringify({rev:version,id:d.progress20.id,sig}));
    store.setItem('sdOwner',uid);
    store.setItem('sdRev:'+uid,String(version));
    last=raw;
    show('✓','Синхронизировано · версия '+version);
   }
   if(other&&signature(other)===sig)return mark(rev);
   if(!other&&mode==='pull')return stop('Облачной копии пока нет. Выберите «Сохранить в облако».');
   const fresh=!window.hadDriverSave&&!d.progress20.runs&&!d.progress20.xp&&d.cash===300&&d.career94.owned.length===1&&!store.getItem('sdOwner');
   const conflict=other&&(!linked||meta.rev!==rev);
   const info=other?'На устройстве: '+describe(d)+'\nВ облаке: '+describe(other):describe(d);
   if(mode==='pull'||(mode==='auto'&&conflict)){
    if(document.hidden)return;
    if(state!=='home'){show('↓','Загрузка отложена до главного меню.');queue(3000);return}
    const safe=fresh||(linked&&meta.sig===sig&&rev>meta.rev);
    if((mode==='pull'||!safe)&&!confirm(info+'\nЗагрузить облачную копию? Отмена оставит обе версии без изменений.'))
     return stop('Выберите версию вручную. '+info);
    if(!live()||store.getItem('sv1')!==raw)return queue();
    store.setItem('sdBackup20',raw);
    for(const k of prefs)if(k in d)other[k]=d[k];
    window.saveBlocked22=true;
    try{store.setItem('sv1',JSON.stringify(other))}catch(e){window.saveBlocked22=false;throw e}
    ready=false;
    try{
     store.setItem('sdOwner',uid);
     store.setItem(key,JSON.stringify({rev,id:other.progress20.id,sig:signature(other)}));
    }catch{/* The restored save is already on disk. Reconcile after reload. */}
    location.reload();return;
   }
   if(mode==='push'||!linked||!other){
    if(document.hidden)return;
    if(state!=='home'){queue(3000);return}
    if(!confirm(info+'\nСохранить местный гараж в аккаунт '+auth.currentUser.email+'?'+(other?' Облачная версия будет заменена.':'')))
     return stop('Автосохранение приостановлено. Выберите копию в аккаунте.');
    if(other)store.setItem('sdCloudBackup:'+uid,remote.payload);
   }
   if(!live()||store.getItem('sv1')!==raw)return queue();
   const result=await sdk.runTransaction(ref,current=>{
    if(!live()||window.saveBlocked22||(current?.rev||0)!==rev||(current?.payload!==remote?.payload))return;
    return {rev:rev+1,payload:raw};
   },{applyLocally:false});
   if(!live())return;
   if(window.saveBlocked22)return stop('Вкладка устарела. Обновите страницу.');
   if(!result.committed)return stop('Версия изменилась. Загрузите облако или сравните копии перед записью.');
   mark(rev+1);
   if(store.getItem('sv1')!==raw)again=true;
  }catch(e){
   if(!live())return;
   if(e.name==='QuotaExceededError')return stop('Мало места для резервной копии. Освободите место без удаления данных игры.');
   if(e.message==='invalid'||e.message==='tab'||e instanceof SyntaxError)return stop('Копии различаются или повреждены. Обновите страницу. Запись остановлена.');
   if(/permission/i.test(e.code+' '+e.message))return stop('Firebase запретил доступ. Проверьте правила базы данных.');
   show('!','Синхронизация не завершена. Повтор через 15 секунд.');queue(15000);
  }finally{
   unsubscribe?.();clearTimeout(timeout);active=false;
   if(again){again=false;queue()}
  }
 }
 window.addEventListener('driver-save',()=>{if(ready&&!blocked&&store.getItem('sv1')!==last){show('…','Изменения ожидают отправки');queue()}});
 window.addEventListener('offline',()=>{if(ready&&!blocked)show('…','Нет сети. Сохранение на устройстве.')});
 window.addEventListener('online',()=>{if(ready&&!blocked)queue(0)});
 window.addEventListener('focus',()=>queue());
 document.addEventListener('visibilitychange',()=>queue(0));
 for(const [id,mode] of [['push20','push'],['pull20','pull']])
  dialog.querySelector('#'+id).onclick=()=>{if(state==='home')sync(mode);else show('!','Вернитесь в главное меню.')};
 return user=>{epoch++;ready=!!user;blocked=false;last='';clearTimeout(timer);if(user)queue(0)};
}
