(() => {
 'use strict';
 const display = ['fullscreen', 'standalone', 'minimal-ui'].map(mode => matchMedia(`(display-mode: ${mode})`));
 const isInstalled = () => navigator.standalone === true || display.some((query, i) => query.matches && (i !== 0 || !document.fullscreenElement));
 let deferred = null, installedThisVisit = false, requesting = false, onHome = true;
 let game, portrait, dialog, instructions;
 const refresh = () => {
  if (!game) return;
  const hide = installedThisVisit || isInstalled();
  game.hidden = hide || !onHome;
  if (portrait) portrait.hidden = hide;
  game.disabled = requesting;
  if (portrait) portrait.disabled = requesting;
  if (hide && dialog.open) dialog.close();
 };
 window.streetInstall = { showOnHome(show) { onHome = show; refresh(); } };
 window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  deferred = event;
  refresh();
 });
 window.addEventListener('appinstalled', () => {
  deferred = null;
  installedThisVisit = true;
  refresh();
 });
 for (const query of display) query.addEventListener?.('change', refresh);
 document.addEventListener('fullscreenchange', refresh);

 function showHelp() {
  const ua = navigator.userAgent;
  if (/iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) {
   instructions.textContent = 'Открой игру в Safari. Нажми «Поделиться» → «На экран “Домой”» → «Добавить».';
  } else if (/Android/i.test(ua)) {
   instructions.textContent = 'Открой street-driver.online в Chrome. В меню ⋮ выбери «Установить приложение» или «Добавить на главный экран». Если ты открыл ссылку внутри другого приложения, сначала выбери «Открыть в браузере».';
  } else {
   instructions.textContent = 'Открой игру в Chrome или Edge и нажми значок установки в адресной строке или пункт установки в меню браузера.';
  }
  if (!dialog.open) dialog.showModal();
 }

 async function install() {
  if (installedThisVisit || isInstalled() || requesting) return;
  if (!deferred) { showHelp(); return; }
  const promptEvent = deferred;
  deferred = null;
  requesting = true;
  refresh();
  try {
   const choice = await promptEvent.prompt();
   if ((choice || await promptEvent.userChoice).outcome === 'accepted') installedThisVisit = true;
  } catch { showHelp(); }
  finally { requesting = false; refresh(); }
 }

 document.addEventListener('DOMContentLoaded', () => {
  game = document.getElementById('install-game');
  portrait = document.getElementById('install-portrait');
  dialog = document.getElementById('install-help');
  instructions = document.getElementById('install-instructions');
  for (const button of [game, portrait]) button?.addEventListener('click', install);
  for (const element of [game, portrait, dialog]) {
   for (const type of ['keydown', 'keyup']) element?.addEventListener(type, event => event.stopPropagation());
  }
  refresh();
 }, { once: true });
})();
