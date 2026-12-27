'use strict';

const dashboardIcons = {};
for (const [name, path] of Object.entries({
  tyre:'M12 2a10 10 0 1 0 .01 0M12 6a6 6 0 1 0 .01 0M12 7v10M7 10l10 4M7 14l10-4',
  brake:'M21 13A9 9 0 1 1 11 3M12 9a3 3 0 1 0 .01 0M14 3q7 0 7 7h-4l-3-3z',
  engine:'M3 9h3l2-3h8l2 3h3v9h-4l-2 2H8l-2-3H3zM9 3h6M12 3v3M9 13h6',
  turbo:'M20 13a8 8 0 1 1-8-9h9v4h-6a5 5 0 1 1-6 5 3 3 0 1 1 3 3',
  gear:'M6 5v14M12 5v14M18 5v7H6M4 4h4M10 4h4M16 4h4M4 20h4M10 20h4',
  spring:'M12 2v4M6 6h12L6 10l12 3-12 4h12M12 17v5',
  nos:'M9 3h6M12 3v4M7 10l3-3h4l3 3v11H7zM13 10l-3 5h4l-3 4',
  weight:'M9 7a3 3 0 1 1 6 0M6 8h12l3 12H3zM10 13h4',
  wing:'M2 6h19l-2 4H5zM8 10l-2 8M16 10l2 8M3 18h18',
  paint:'M3 10h14v4H3zM7 14l-1 7h4l2-7M7 3h6l-1 7H8zM19 9l3-2M19 12h3M19 15l3 2',
  tasks:'M6 4H4v17h16V4h-2M9 2h6v4H9zM8 13l3 3 5-6',
  cup:'M6 3h12v6q-1 7-6 7T6 9zM6 5H2q0 8 6 7M18 5h4q0 8-6 7M12 16v5M7 21h10',
  home:'M3 11l9-8 9 8v9h-6v-6H9v6H3z',
  garage:'M3 21V8l9-5 9 5v13M6 21v-9h12v9M8 17h8M9 15h6',
  shop:'M3 17v-4l3-2 2-4h8l2 4 3 2v4H3zm3 0v3m12-3v3M8 11h8M6 14h2m8 0h2',
  tune:'M14 6l4-3 3 3-4 4-4 1-8 9-2-2 9-9zM5 3l4 4M15 15l5 5',
  flag:'M5 22V3m0 1c5-4 9 4 15 0v10c-6 4-10-4-15 0m5-11v10m5-9v10M5 9c5-4 9 4 15 0',
  race:'m6 3 13 9-13 9z',
  settings:'M12 7l4 2v6l-4 2-4-2V9zM12 2v3m0 14v3M3 7l3 2m12 6 3 2M3 17l3-2m12-6 3-2',
  online:'M12 3a9 9 0 1 0 .01 0M3 12h18M12 3c-6 4-6 14 0 18m0-18c6 4 6 14 0 18',
  gift:'M3 10h18v11H3zM2 6h20v4H2zM12 6v15M12 6C1 6 6-3 12 6m0 0C23 6 18-3 12 6',
  person:'M12 3a4.2 4.2 0 1 0 .01 0M4 21v-3q0-5 8-5t8 5v3'
})) {
  if(typeof Path2D!=='undefined')dashboardIcons[name]=new Path2D(path);
}
function dashboardIcon(name,x,y,size) {
 const path=dashboardIcons[name];
 if(!path)return;
 ui.save();ui.translate(x,y);ui.scale(size/24,size/24);
 ui.lineCap='round';ui.lineJoin='round';ui.strokeStyle=white;ui.lineWidth=1.65;
 ui.stroke(path);ui.restore();
}

function dashboardButton(x,y,w,h,label,key,action,primary=false) {
  const down=Object.values(buttonDown).some(b=>b.x===x&&b.y===y);
  press66(x,y,w,h,down);
  driverPanel(x,y,w,h,primary,down);
  dashboardIcon(key,x+19,y+(h-25)/2,25);
  text(upLabel63(label),x+60,y+h/2,primary?27:23,white,'left',true,w-100);
  chevron(x+w-29,y+h/2,9,14,1,primary?white:'#b9bfc5',2.5);
  ui.restore();
  tap(x,y,w,h,action);
}

function launchCareerPage(page) {
  openPage20(page);
}

const ice25='#65f1c9',dim25='#afb5ba',slate25='#171a1fe8';
function money25(n){return n.toLocaleString('ru')+' CR'}
function badge25(x,y,c){
 box(x,y,108,36,ice25,5);box(x+40,y+3,65,30,'#11202c',4);
 text(classes20[c.grade],x+20,y+18,22,ink,'center',true);
 text(rating20(c),x+72,y+18,21,white,'center',true);
}
function streetHome(x){
 // Independent navigation, actual studio camera and factual player progress.
 // Native account/install/fullscreen controls remain unchanged.
 const r=W-x,p=careerProgress(),car=price20(garage.car),target=price20(p.target);
 const goal=target&&onSale(target.id)&&!garage.owned.includes(target.id)?target:null;
 const level=level20(),xp=clamp((progress.xp-300*(level-1)**2)/(300*(2*level-1)),0,1);
 const w=min(322,W*.28),a=r-min(300,W*.24),profileX=x+200,profileW=min(204,W*.165);
 box(0,0,W,170,gradient(0,0,0,170,'#08090df7','#08090d9c','#08090d00'));
 box(0,0,x+w+120,H,gradient(x+w*.58,0,x+w+120,0,'#07080adf','#07080a00'));
 box(0,500,W,220,gradient(0,500,0,720,'#08090a00','#08090ad8','#08090a'));
 // Sport wordmark is native text, not a pasted graphic.
 text('STREET',x+4,48,43,white,'left',true,w-8);
 text('DRIVER',x+5,84,43,white,'left',true,w-8);
 text('ONLINE',x+4,118,29,'#ff6b20','left',true,w*.47);
 line(x+min(w*.53,134),116,x+w-20,116,'#ff6720',3);
 text('DRIVING SIMULATOR',x+4,145,12,dim25,'left',true,w);
 box(profileX,25,profileW,75,gradient(0,25,0,100,'#1e2025df','#101216ec'),11,'#ffffff22');
 circ(profileX+29,55,20,'#0b1014','#d5d9db55',1.5);
 dashboardIcon('person',profileX+18,44,22);
 text(String(cfg.nick62||'Водитель'),profileX+56,47,20,white,'left',false,profileW-66);
 text('LVL '+level+' · '+progress.xp+' XP',profileX+56,72,15,dim25,'left',true,profileW-68);
 bar20(profileX+10,89,profileW-20,xp,orange);
 tap(profileX,25,profileW,75,()=>openPage20(4));
 const moneyW=min(216,W*.17);
 box(r-149-moneyW,26,moneyW,65,slate25,9,'#ffffff26');
 circ(r-129-moneyW,58,12,null,'#ffac6f',1.7);
 text('C',r-129-moneyW,58,13,'#ffac6f','center',true);
 text(money25(cfg.cash),r-163,58,25,white,'right',true,moneyW-42);
 tile20(r-140,26,64,64,'',()=>change('records'),false,'cup');
 tile20(r-66,26,66,64,'',()=>open64('options'),false,'settings');

 const nav=[
  ['В заезд','flag',()=>change('modes')],
  ['Онлайн','online',()=>{change('modes');setTimeout(()=>{if(state==='modes')openNamedLobby58()},90)}],
  ['Гараж','garage',()=>openPage20(1)],
  ['Тюнинг','tune',()=>openPage20(2)],
  ['Автосалон','shop',()=>openPage20(3)],
  ['Карьера','cup',()=>openPage20(0)],
  ['Профиль','tasks',()=>openPage20(4)]
 ];
 nav.forEach(([label,key,fn],i)=>dashboardButton(x,170+i*62,w,55,label,key,fn,i===0));
 if(progress.claimed<day20())circ(x+w-50,170+6*62+15,4,orange);
 dashboardButton(x,617,w,55,'Ввести код','gift',openCheatDialog);
 box(a,129,r-a,114,slate25,10,'#ffffff26');
 box(a+12,142,3,40,orange,1.5);
 text(goal?'МОЯ ЦЕЛЬ':'СЛЕДУЮЩИЙ КОНТРАКТ',a+25,148,15,ice25,'left',false,r-a-48);
 text(goal?goal.name:contracts[p.rank]?.name||'Карьера пройдена',a+25,182,24,white,'left',true,r-a-65);
 chevron(r-24,181,10,16,1,'#ffffffbf',3);
 bar20(a+25,216,r-a-50,goal?clamp(cfg.cash/goal.cost,0,1):p.rank/contracts.length,orange);
 tap(a,129,r-a,114,()=>{openPage20(goal?3:0);if(goal){reset25();browser20.id=goal.id}});
 // Offset the car descriptor below the actual 3D vehicle, no UI over its body.
 const minX=x+w+35,maxW=r-minX;
 text('ВАШ АВТОМОБИЛЬ',r,556,15,dim25,'right',false,maxW);
 text(car.name.toUpperCase(),r,600,57,white,'right',true,maxW);
 text(car.drive+'    /    '+car.motor+'    /    '+Math.round(car.limit*3.6)+' КМ/Ч',r,641,20,'#d4d8dc','right',false,maxW);
 badge25(r-108,660,car);
 text('Гараж: '+garage.owned.length+' / '+collectionSize(),r-122,679,18,ice25,'right',false,maxW-120);
}

function redeemDriverCode(value){
 if(state!=='home'||trial)return 'Код доступен только в главном меню';
 const code=value.trim().toLowerCase();
 if(!code)return 'Введите код';
 if(code!=='million')return 'Неизвестный код';
 const before=cfg.cash;
 if(!Number.isSafeInteger(before+1000000))return 'Достигнут лимит баланса';
 cfg.cash=before+1000000;
 if(save())return '';
 cfg.cash=before;
 return 'Не удалось сохранить баланс'
}
function openCheatDialog(){
 const dialog=document.getElementById('driverCode');
 if(dialog.open||state!=='home')return;
 const form=dialog.querySelector('form'),field=form.elements.code;
 const status=form.querySelector('output'),apply=form.querySelector('[type=submit]');
 let credited=false;
 clearInput();buttonDown={};
 dialog.onkeydown=dialog.onkeyup=e=>e.stopPropagation();
 form.querySelector('[type=button]').onclick=()=>dialog.close();
 field.value='';field.hidden=false;apply.hidden=false;
 status.textContent='';status.style.color='#ffb547';
 field.oninput=()=>{status.textContent=''};
 form.onsubmit=e=>{
  e.preventDefault();
  if(credited||!dialog.open)return;
  const error=redeemDriverCode(field.value);
  if(error){status.textContent=error;field.focus();field.select();return}
  credited=true;field.value='';field.hidden=true;apply.hidden=true;
  status.style.color='#43e6ad';status.textContent='+1 000 000 CR · Баланс обновлён';
  form.querySelector('[type=button]').focus()
 };
 dialog.showModal();field.focus()
}
