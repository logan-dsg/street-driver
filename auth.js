import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import {
  getAuth, onAuthStateChanged, GoogleAuthProvider, signInWithPopup,
  signInWithEmailAndPassword, createUserWithEmailAndPassword,
  sendEmailVerification, sendPasswordResetEmail, signOut
} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import { firebaseConfig } from './firebase-config.js';

const auth = getAuth(initializeApp(firebaseConfig));
auth.languageCode = 'ru';
const entry = document.createElement('button');
entry.textContent = 'Аккаунт';
entry.style.cssText = 'position:fixed;z-index:40;top:4vh;left:50%;transform:translateX(-50%);min-height:44px;background:#111b2b;color:white;border:1px solid #7684a0;border-radius:8px;padding:8px 12px;cursor:pointer';
const dialog = document.createElement('dialog');
dialog.style.cssText = 'margin:auto;padding:22px;max-height:80vh;overflow:auto;touch-action:pan-y;background:#111b2b;color:white;border:1px solid #7684a0;border-radius:12px;width:min(360px,85vw);font:16px system-ui';
dialog.innerHTML = `
  <form method="dialog"><button aria-label="Закрыть" style="float:right">×</button></form>
  <h2>Аккаунт Street Driver</h2>
  <form id="credentials">
    <p><label>Почта <input name="email" type="email" required autocomplete="email"></label></p>
    <p><label>Пароль <input name="password" type="password" required autocomplete="current-password"></label></p>
    <button name="mode" value="login">Войти</button>
    <button name="mode" value="register">Зарегистрироваться</button>
    <p><button type="button" id="reset">Сбросить пароль</button></p>
  </form>
  <button id="google" type="button">Войти через Google</button>
  <section id="sync20" hidden><p><span id="cloudStatus" role="status">Проверяем облако…</span></p><button id="push20" type="button">Сохранить в облако</button><button id="pull20" type="button">Загрузить из облака</button><hr style="margin:12px 0"><button type="button" id="top20">Топ-10 · дистанция</button>
  <button type="button" id="share20">Опубликовать рекорд</button>
  <button type="button" id="unshare20">Убрать из рейтинга</button>
  <div id="board20" style="line-height:1.6;white-space:pre-line;touch-action:pan-y"></div></section>
  <button id="logout" type="button" hidden>Выйти</button>
  <p id="account-status" role="status" aria-live="polite"></p>
`;
document.body.append(entry, dialog);
for(const field of dialog.querySelectorAll('input,button')){
 field.style.cssText='font:15px system-ui;min-height:44px;padding:7px 11px;margin:4px;border-radius:8px;background:#26344b;color:white;border:1px solid #576479;touch-action:manipulation;user-select:auto';
}
dialog.querySelector('#google').style.background='#c44621';
const form = dialog.querySelector('#credentials');
const google = dialog.querySelector('#google');
const logout = dialog.querySelector('#logout');
const status = dialog.querySelector('#account-status');
entry.onclick = () => dialog.showModal();
for (const type of ['keydown', 'keyup']) dialog.addEventListener(type, event => event.stopPropagation());
function syncAccountButton() {
  const hide22 = !document.querySelector('#hud') || typeof cine66==="undefined" || cine66.active || typeof state !== 'undefined' && !['home', 'pause'].includes(state);
  if(entry.hidden!==hide22)entry.hidden=hide22;
  setTimeout(syncAccountButton,document.hidden?1000:100);
}
syncAccountButton();

let busy = false;
async function run(action) {
  if (busy) return;
  busy = true;
  status.textContent = 'Подождите…';
  try {
    status.textContent = await action() || '';
  } catch (error) {
    const messages = {
      'auth/invalid-credential': 'Не удалось войти. Проверьте почту и пароль.',
      'auth/email-already-in-use': 'Этот адрес уже зарегистрирован. Войдите или сбросьте пароль.',
      'auth/weak-password': 'Используйте пароль длиной не менее шести символов.',
      'auth/popup-closed-by-user': 'Вход через Google отменён.',
      'auth/popup-blocked': 'Разрешите всплывающие окна для входа через Google.'
    };
    status.textContent = messages[error.code] || 'Не удалось выполнить действие. Попробуйте ещё раз.';
  } finally {
    busy = false;
  }
}

import {connect} from './cloud.js?v=500';
const accountChanged=connect(auth,database20,entry,dialog);
onAuthStateChanged(auth, user => {
  accountChanged(user);
  form.hidden = google.hidden = Boolean(user);
  logout.hidden = !user;
  dialog.querySelector('#board20').textContent='';
  dialog.querySelector('#share20').hidden=!user?.emailVerified;
  dialog.querySelector('#sync20').hidden = !user;
  entry.textContent = user ? 'Мой аккаунт' : 'Аккаунт';
  status.textContent = user ? user.email + (user.emailVerified ? '' : ' · Почта не подтверждена') : '';
});
form.onsubmit = event => {
  event.preventDefault();
  const {email, password} = form.elements;
  run(async () => {
    if (event.submitter?.value === 'register') {
      const {user} = await createUserWithEmailAndPassword(auth, email.value.trim(), password.value);
      password.value = '';
      await sendEmailVerification(user);
      return 'Аккаунт создан. Подтвердите адрес по ссылке из письма.';
    }
    const {user} = await signInWithEmailAndPassword(auth, email.value.trim(), password.value);
    password.value = '';
    return user.emailVerified ? 'Вход выполнен.' : 'Вход выполнен. Подтвердите адрес по ссылке из письма.';
  });
};
dialog.querySelector('#reset').onclick = () => {
  const email = form.elements.email;
  if (!email.reportValidity()) return;
  run(async () => {
    await sendPasswordResetEmail(auth, email.value.trim());
    return 'Если аккаунт существует, на этот адрес придёт письмо.';
  });
};
google.onclick = () => run(async () => {
  await signInWithPopup(auth, new GoogleAuthProvider());
  return 'Вход выполнен.';
});
logout.onclick = () => run(async () => {
  await signOut(auth);
  return 'Вы вышли из аккаунта.';
});

async function database20(){
 const sdk=await import('https://www.gstatic.com/firebasejs/11.10.0/firebase-database.js');
 const db=sdk.getDatabase(auth.app,'https://street-driver-84f40-default-rtdb.europe-west1.firebasedatabase.app');
 return {sdk,db};
}
async function leaderboard20(action){
 const user=auth.currentUser;
 if(!user)return 'Войдите, чтобы открыть рейтинг.';
 const board=dialog.querySelector('#board20');
 const {sdk,db}=await database20();
 if(auth.currentUser?.uid!==user.uid||!dialog.open)return '';
 const row=sdk.ref(db,'scores/'+user.uid);
 if(action==='share'){
   const meters=Math.floor((progress.best[0]?.km||0)*1000);
   if(!user.emailVerified)return 'Сначала подтвердите адрес почты.';
   if(meters<100)return 'Завершите заезд от 100 м.';
   if(!confirm('Добавить '+cfg.nick62+' · '+(meters/1000).toFixed(2)+' км в рейтинг? Вошедшие игроки смогут увидеть ник, результат и ID аккаунта в топ-10.'))return 'Публикация отменена.';
   await sdk.set(row,{name:cfg.nick62,meters});
 }else if(action==='remove'){
   if(!confirm('Убрать запись из общего рейтинга? Личный рекорд сохранится.'))return 'Отменено.';
   await sdk.remove(row);
 }
 const query=sdk.query(sdk.ref(db,'scores'),sdk.orderByChild('meters'),sdk.limitToLast(10));
 const snap=await sdk.get(query),rows=[];
 if(auth.currentUser?.uid!==user.uid)return '';
 snap.forEach(item=>{
   const v=item.val();
   rows.unshift((item.key===user.uid?'★ ':'')+(legal62(v.name)?v.name:'Driver')+'   ·   '+(v.meters/1000).toFixed(2)+' км');
 });
 board.textContent=rows.length?'ТОП-10   /   ДИСТАНЦИЯ\n'+rows.map((line,i)=>(i+1)+'.  '+line).join('\n'):'В рейтинге пока нет результатов.';
 board.scrollIntoView({block:'nearest'});
 return action==='share'?'Результат отправлен.':action==='remove'?'Запись удалена.':'Результаты игроков без проверки заездов.';
}
for(const [id,action] of [['top20','view'],['share20','share'],['unshare20','remove']]){
 dialog.querySelector('#'+id).onclick=()=>run(()=>leaderboard20(action));
}
