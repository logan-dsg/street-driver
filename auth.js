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
entry.type = 'button';
entry.id = 'sd-account-entry';
entry.setAttribute('aria-haspopup', 'dialog');
entry.textContent = 'Аккаунт';
const accountStyle = document.createElement('style');
accountStyle.textContent = `
#sd-account-entry{position:fixed;z-index:40;top:max(3vh,env(safe-area-inset-top));left:50%;transform:translateX(-50%);min-height:44px;padding:6px 12px;background:#131e30;color:#f5f7fa;border:1px solid #65738a;border-radius:10px;font:700 13px system-ui,sans-serif;cursor:pointer}
#sd-account{--acct-border:#43556f;box-sizing:border-box;inset:0;margin:auto;padding:0;width:min(700px,calc(100vw - max(20px,env(safe-area-inset-left) + env(safe-area-inset-right))));max-width:none;max-height:calc(100vh - 20px);max-height:calc(100dvh - max(20px,env(safe-area-inset-top) + env(safe-area-inset-bottom)));overflow:hidden;background:#111b2b;color:#f5f7fa;border:1px solid var(--acct-border);border-radius:16px;box-shadow:0 20px 55px #050a13ba;font:14px/1.4 system-ui,sans-serif}
#sd-account[open]{display:flex;flex-direction:column}
#sd-account [hidden]{display:none!important}
#sd-account::backdrop{background:#080d16a1}
#sd-account .acct-head,#sd-account .acct-foot{flex:none;padding:8px 16px;background:#152134}
#sd-account .acct-head{display:flex;align-items:center;justify-content:space-between;gap:12px;border-bottom:1px solid var(--acct-border)}
#sd-account h2{font-size:clamp(18px,3.2vw,24px);line-height:1.1}
#sd-account .acct-brand{color:#ff9a69;font-size:10px;letter-spacing:.1em;font-weight:800}
#sd-account .acct-body{min-height:0;padding:12px 16px;overflow:auto;overscroll-behavior:contain;touch-action:pan-y;scrollbar-width:thin}
#sd-account .acct-body *{touch-action:pan-y}
#sd-account .acct-layout{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);align-items:start;gap:16px}
#sd-account .acct-layout>*{min-width:0}
#sd-account .acct-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
#sd-account label{display:grid;gap:4px;color:#d0d9e7;min-width:0;font-size:12px;font-weight:700}
#sd-account button,#sd-account input{box-sizing:border-box;min-height:44px;border:1px solid var(--acct-border);border-radius:9px;background:#223149;color:inherit;font:inherit;touch-action:manipulation}
#sd-account input{width:100%;min-width:0;padding:6px 9px;background:#0a1321;font-size:16px;user-select:text;-webkit-user-select:text}
#sd-account button{padding:6px 10px;cursor:pointer;line-height:1.2;font-weight:700}
#sd-account button:focus-visible,#sd-account input:focus-visible{outline:2px solid #ff956a;outline-offset:1px}
#sd-account .acct-close{flex:none;width:44px;padding:0;font-size:23px}
#sd-account .acct-primary{background:#bd431e;border-color:#ef6b40}
#sd-account .acct-buttons{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
#sd-account .acct-buttons button{flex:1 0 auto}
#sd-account #reset{background:transparent;border-color:transparent;color:#cad9ef;padding-inline:4px}
#sd-account #google{width:100%;display:flex;justify-content:center;align-items:center;gap:8px;background:#f2f5fa;color:#152236;border-color:#e5ebf5}
#sd-account #google svg{flex:none}
#sd-account .acct-hint{color:#afbdd1;font-size:12px}
#sd-account .acct-alt{border-left:1px solid var(--acct-border);padding-left:15px}
#sd-account .acct-foot{border-top:1px solid var(--acct-border);display:flex;align-items:center;gap:8px}
#sd-account .acct-foot:has([hidden]):not(:has(#account-status:not(:empty))){display:none}
#sd-account #account-status{flex:1;min-width:0;font-size:12px;overflow-wrap:anywhere}
#sd-account #board20{padding-top:6px;white-space:pre-line;overflow-wrap:anywhere}
@media(max-width:510px){#sd-account .acct-layout{grid-template-columns:minmax(0,1fr);gap:10px}#sd-account .acct-alt{grid-row:1;border-left:0;border-bottom:1px solid var(--acct-border);padding:0 0 10px}#sd-account .acct-alt .acct-hint{display:none}}
@media(max-width:348px){#sd-account .acct-fields{grid-template-columns:minmax(0,1fr)}}
@media(max-height:360px){#sd-account .acct-head,#sd-account .acct-foot{padding-block:4px}#sd-account .acct-body{padding-block:8px}}
`;
document.head.append(accountStyle);
const dialog = document.createElement('dialog');
dialog.id = 'sd-account';
dialog.setAttribute('aria-labelledby','sd-account-title');
dialog.innerHTML = `
  <header class="acct-head">
    <div><div class="acct-brand">STREET DRIVER</div><h2 id="sd-account-title">Аккаунт</h2></div>
    <form method="dialog"><button class="acct-close" aria-label="Закрыть" autofocus>×</button></form>
  </header>
  <div class="acct-body">
    <div class="acct-layout">
      <form id="credentials">
        <div class="acct-fields">
          <label>Почта<input name="email" type="email" required autocomplete="email"></label>
          <label>Пароль<input name="password" type="password" required autocomplete="current-password"></label>
        </div>
        <div class="acct-buttons">
          <button class="acct-primary" type="submit" name="mode" value="login">Войти</button>
          <button type="submit" name="mode" value="register">Создать аккаунт</button>
          <button type="button" id="reset">Сбросить пароль</button>
        </div>
      </form>
      <div class="acct-alt" id="acct-alt">
        <button id="google" type="button"><svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.2 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.71 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.58-.15-3.1-.38-4.55H24v9.02h12.94a11.08 11.08 0 0 1-4.8 7.27l7.73 6C44.38 38.12 46.98 31.98 46.98 24.55z"/><path fill="#FBBC05" d="M10.53 28.59a14.4 14.4 0 0 1 0-9.18l-7.98-6.19a24 24 0 0 0 0 21.56z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.87-5.71l-7.73-6c-2.15 1.45-4.92 2.31-8.14 2.31-6.26 0-11.57-4.21-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>Войти через Google</button>
        <p class="acct-hint">Без отдельного пароля для игры.</p>
      </div>
    </div>
    <section id="sync20" hidden aria-label="Облако и рейтинг">
      <p id="cloudStatus" role="status">Проверяем облако…</p>
      <div class="acct-buttons"><button id="push20" type="button">Сохранить в облако</button><button id="pull20" type="button">Загрузить из облака</button></div>
      <div class="acct-buttons"><button id="top20" type="button">Топ‑10: дистанция</button><button id="share20" type="button">Опубликовать рекорд</button><button id="unshare20" type="button">Убрать из рейтинга</button></div>
      <div id="board20"></div>
    </section>
  </div>
  <footer class="acct-foot"><p id="account-status" role="status" aria-live="polite"></p><button id="logout" type="button" hidden>Выйти</button></footer>
`;
document.body.append(entry, dialog);
const form = dialog.querySelector('#credentials');
const google = dialog.querySelector('#google');
const logout = dialog.querySelector('#logout');
const status = dialog.querySelector('#account-status');
entry.onclick = () => { dialog.showModal(); dialog.querySelector('.acct-body').scrollTop = 0; };
for (const type of ['keydown', 'keyup']) dialog.addEventListener(type, event => event.stopPropagation());
function syncAccountButton() {
  const hide22 = !document.querySelector('#hud') || typeof cine66==="undefined" || cine66.active || typeof state !== 'undefined' && !['home', 'pause'].includes(state);
  if(entry.hidden!==hide22)entry.hidden=hide22;
  setTimeout(syncAccountButton,document.hidden?1000:100);
}
syncAccountButton();

window.sdRoomAccess=async()=>{
 await auth.authStateReady();
 const user=auth.currentUser;
 if(!user)throw Object.assign(Error('sign-in'),{code:'room/auth'});
 const access=await database20();
 if(auth.currentUser?.uid!==user.uid)throw Object.assign(Error('sign-in'),{code:'room/auth'});
 return {...access,uid:user.uid}
};
window.sdRoomAccount=()=>{if(!dialog.open)entry.onclick()};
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
      'auth/unauthorized-domain': 'Вход через Google пока не настроен для этого адреса игры. Можно войти через почту.',
      'auth/popup-closed-by-user': 'Вход через Google отменён.',
      'auth/popup-blocked': 'Разрешите всплывающие окна для входа через Google.'
    };
    status.textContent = messages[error.code] || 'Не удалось выполнить действие. Попробуйте ещё раз.';
  } finally {
    busy = false;
  }
}

import {connect} from './cloud.js?v=touchlayout58';
const accountChanged=connect(auth,database20,entry,dialog);
onAuthStateChanged(auth, user => {
  accountChanged(user);
  window.namedAuth58?.(!!user);
  form.hidden = dialog.querySelector('#acct-alt').hidden = Boolean(user);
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
