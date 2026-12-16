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
entry.style.cssText = 'position:fixed;z-index:40;bottom:12px;left:50%;transform:translateX(-50%);background:#111b2b;color:white;border:1px solid #7684a0;border-radius:8px;padding:8px 12px;cursor:pointer';
const dialog = document.createElement('dialog');
dialog.style.cssText = 'background:#111b2b;color:white;border:1px solid #7684a0;border-radius:12px;width:min(360px,85vw);font:16px system-ui';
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
  <button id="logout" type="button" hidden>Выйти</button>
  <p id="account-status" role="status" aria-live="polite"></p>
`;
document.body.append(entry, dialog);
const form = dialog.querySelector('#credentials');
const google = dialog.querySelector('#google');
const logout = dialog.querySelector('#logout');
const status = dialog.querySelector('#account-status');
entry.onclick = () => dialog.showModal();
for (const type of ['keydown', 'keyup']) dialog.addEventListener(type, event => event.stopPropagation());
function syncAccountButton() {
  entry.hidden = typeof state !== 'undefined' && !['home', 'pause'].includes(state);
  requestAnimationFrame(syncAccountButton);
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

onAuthStateChanged(auth, user => {
  form.hidden = google.hidden = Boolean(user);
  logout.hidden = !user;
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
