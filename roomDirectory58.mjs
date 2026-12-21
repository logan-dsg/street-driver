const LEASE=55000,BEAT=12000,LIMIT=60,ID=/^[a-f0-9]{32}$/;
const kinds=new Set(['public','private']);
const code=name=>Object.assign(new Error(name),{code:name});
const clean=v=>String(v??'').normalize('NFKC').replace(/[\p{Cc}\p{Cf}]/gu,'').replace(/\s+/gu,' ').trim();
const key=v=>clean(v).toLocaleLowerCase('ru');
const newID=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
async function access(){
 if(typeof window.sdRoomAccess!=='function')throw code('login-required');
 const {sdk,db,uid}=await window.sdRoomAccess();
 if(!uid)throw code('login-required');
 const offset=await new Promise(resolve=>{
  let unsub=()=>{};
  const done=n=>{clearTimeout(timer);queueMicrotask(()=>unsub());resolve(Number(n)||0)};
  const timer=setTimeout(()=>done(0),1400);
  unsub=sdk.onValue(sdk.ref(db,'.info/serverTimeOffset'),snap=>done(snap.val()),()=>done(0),{onlyOnce:true})
 });
 return {sdk,db,uid,now:()=>Date.now()+offset}
}
function roomData(r,now){return r&&Number.isFinite(r.expiresAt)&&r.expiresAt>now?r:null}
function publicRow(id,kind,r,now){return {id,kind,name:r.name,routeLabel:r.routeLabel,journey:r.journey,full:!!roomData(r.guest,now)}}
export async function listRooms(text,callback){
 const {sdk,db,now}=await access(),name=key(text).slice(0,48),root=sdk.ref(db,'sdRooms58/public');
 const q=sdk.query(root,sdk.orderByChild('expiresAt'),sdk.startAt(now()),sdk.limitToFirst(LIMIT));
 let latest=null,stopped=false,stop=()=>{},timer=0,last='';
 const publish=()=>{
  if(stopped||!latest)return;
  const at=now(),rows=[];
  latest.forEach(s=>{const r=roomData(s.val(),at);if(r&&ID.test(s.key)&&(!name||r.nameKey.includes(name)))rows.push(publicRow(s.key,'public',r,at))});
  rows.sort((a,b)=>Number(a.full)-Number(b.full)||a.name.localeCompare(b.name,'ru'));
  const sig=JSON.stringify(rows);
  if(sig!==last){last=sig;callback(rows)}
 };
 const close=()=>{if(!stopped){stopped=true;stop();clearInterval(timer)}};
 try{
  latest=await sdk.get(q);publish();
  stop=sdk.onValue(q,s=>{latest=s;publish()},()=>{if(!stopped){callback([]);close()}});
  timer=setInterval(publish,4500);
  return close
 }catch(e){close();throw e}
}
export async function createRoom(data,onGuest){
 const name=clean(data.name),routeLabel=clean(data.routeLabel),kind=data.kind;
 if(!name||name.length>48||!routeLabel||routeLabel.length>48||!kinds.has(kind))throw code('room-invalid');
 const ac=await access(),{sdk,db,uid,now}=ac,id=newID();
 const path=sdk.ref(db,'sdRooms58/'+kind+'/'+id);
 const entry={name,nameKey:key(name),routeLabel,journey:!!data.journey,owner:uid,expiresAt:now()+LEASE};
 await sdk.set(path,entry);
 const disconnect=sdk.onDisconnect(path);
 try{await disconnect.remove()}catch(e){await sdk.remove(path).catch(()=>{});throw e}
 return session(ac,{path,id,kind,entry,disconnect,host:true,onGuest})
}
export async function joinRoom(id,kind){
 if(!ID.test(id)||!kinds.has(kind))throw code('room-missing');
 const ac=await access(),{sdk,db,uid,now}=ac,path=sdk.ref(db,'sdRooms58/'+kind+'/'+id);
 const entry=roomData((await sdk.get(path)).val(),now());
 if(!entry)throw code('room-missing');
 if(entry.owner===uid)throw code('room-own');
 const seat=newID(),guest=sdk.child(path,'guest');
 let tx;
 try{tx=await sdk.runTransaction(guest,old=>roomData(old,now())?undefined:{uid,seat,expiresAt:now()+LEASE},{applyLocally:false})}
 catch(e){if(!roomData((await sdk.get(path)).val(),now()))throw code('room-missing');if(roomData((await sdk.get(guest)).val(),now()))throw code('room-full');throw e}
 if(!tx.committed)throw code('room-full');
 const disconnect=sdk.onDisconnect(guest);
 try{await disconnect.remove()}catch(e){await releaseGuest(sdk,guest,uid,seat).catch(()=>{});throw e}
 return session(ac,{path,id,kind,entry,disconnect,host:false,seat})
}
function releaseGuest(sdk,path,uid,seat){return sdk.runTransaction(path,o=>o?.uid===uid&&o?.seat===seat?null:undefined,{applyLocally:false})}
function session({sdk,db,uid,now},{path,id,kind,entry,disconnect,host,seat,onGuest}){
 const guest=sdk.child(path,'guest'),own=host?path:guest,listeners=new Set(),lost=new Set();
 let activeSeat=seat??null,closed=false,reason=null,seenRoom=entry,stopRoom=()=>{},stopSignal=()=>{},mailbox=null,timer=0;
 const signalRef=direction=>sdk.ref(db,'sdSignals58/'+kind+'/'+id+'/'+activeSeat+'/'+direction);
 const watchSignals=()=>{
  const wanted=!!(activeSeat&&listeners.size&&!closed);
  if(wanted&&mailbox===activeSeat)return;
  stopSignal();stopSignal=()=>{};mailbox=wanted?activeSeat:null;
  if(!wanted)return;
  stopSignal=sdk.onChildAdded(signalRef(host?'guest':'host'),s=>{
   if(closed||!listeners.size)return;
   let value;
   try{value=JSON.parse(s.val())}catch{return}
   sdk.remove(s.ref).catch(()=>{});
   for(const fn of listeners)fn(value)
  },()=>{});
 };
 const stop=why=>{
  if(closed)return false;
  closed=true;reason=why;clearInterval(timer);stopRoom();stopSignal();
  if(why)for(const fn of lost)fn(why);
  lost.clear();listeners.clear();return true
 };
 const refresh=row=>{
  if(closed)return;
  seenRoom=row;
  const r=roomData(row,now());
  if(!r||r.owner!==entry.owner){stop('room-closed');return}
  const slot=roomData(r.guest,now());
  if(!host){if(slot?.uid!==uid||slot?.seat!==seat)stop('room-closed');return}
  const next=slot?.seat??null;
  if(activeSeat!==next){activeSeat=next;watchSignals();onGuest?.(!!next)}
 };
 const onClosed=fn=>{
  if(reason){queueMicrotask(()=>fn(reason));return ()=>{}}
  if(!closed)lost.add(fn);return ()=>lost.delete(fn)
 };
 stopRoom=sdk.onValue(path,s=>refresh(s.val()),()=>stop('room-closed'));
 timer=setInterval(()=>{
  refresh(seenRoom);if(closed)return;
  sdk.set(sdk.child(own,'expiresAt'),now()+LEASE).catch(e=>{if(e.code==='PERMISSION_DENIED'||e.code==='permission-denied')stop('room-closed')})
 },BEAT);
 return {
  ...publicRow(id,kind,entry,now()),host,onClosed,onRoomClosed:onClosed,
  onSignal(fn){if(!closed){listeners.add(fn);watchSignals()}return ()=>{listeners.delete(fn);watchSignals()}},
  async sendSignal(payload){
   if(closed||!activeSeat)throw code('room-closed');
   const msg=JSON.stringify(payload);if(!msg||msg.length>30000)throw code('room-invalid-signal');
   await sdk.set(sdk.push(signalRef(host?'host':'guest')),msg)
  },
  async close(){
   if(!stop(null))return;
   try{if(host)await sdk.remove(path);else await releaseGuest(sdk,guest,uid,seat)}
   finally{await disconnect.cancel().catch(()=>{})}
  }
 }
}
