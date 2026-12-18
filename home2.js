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
  settings:'M12 7l4 2v6l-4 2-4-2V9zM12 2v3m0 14v3M3 7l3 2m12 6 3 2M3 17l3-2m12-6 3-2'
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
  box(x,y,w,h,primary?gradient(x,y,x+w,y+h,'#ff7549','#e74322'):'#1a202bd9',10,primary?'#ff875b':'#ffffff1d');
  dashboardIcon(key,x+15,y+(h-25)/2,25);
  text(label,x+w/2+15,y+h/2,primary?26:18,white,'center',primary,w-50);
  ui.restore();
  tap(x,y,w,h,action);
}

function launchCareerPage(page) {
  openPage20(page);
}

const ice25='#43e6ad',dim25='#9ca8b8',slate25='#141923ed';
function money25(n){return n.toLocaleString('ru')+' CR'}
function badge25(x,y,c){
 box(x,y,108,36,ice25,5);box(x+40,y+3,65,30,'#11202c',4);
 text(classes20[c.grade],x+20,y+18,22,ink,'center',true);
 text(rating20(c),x+72,y+18,21,white,'center',true);
}
function streetHome(x){
 const r=W-x,p=careerProgress(),car=price20(garage.car),target=price20(p.target);
 const goal=target&&onSale(target.id)&&!garage.owned.includes(target.id)?target:null;
 const level=level20(),xp=(progress.xp-300*(level-1)**2)/(300*(2*level-1));
 box(0,0,W,222,gradient(0,0,0,222,'#040a15fa','#040a1500'));
 box(0,420,W,300,gradient(0,420,0,720,'#05091100','#050911fc','#050911'));
 box(x,28,64,64,'#ff5722',10);
 text(level,x+32,59,37,white,'center',true);
 text(String(cfg.nick62||'Водитель'),x+80,43,24,white,'left',false,216);
 text(rank20()+'   ·   '+progress.xp+' XP',x+80,73,16,dim25,'left',false,215);
 bar20(x+80,90,185,xp,ice25);
 tap(x,20,305,86,()=>openPage20(4));
 text(money25(cfg.cash),r-158,58,31,white,'right',true,195);
 tile20(r-140,26,64,64,'',()=>change('records'),false,'cup');
 tile20(r-66,26,66,64,'',()=>open64('options'),false,'settings');
 text('STREET',x,145,27,white,'left',true);
 text('DRIVER',x+82,145,27,orange,'left',true);
 text('ДУШАНБЕ    /    5.0.11 PREVIEW',x,175,15,dim25);
 tile20(x,207,202,76,'Ввести код',openCheatDialog);
 badge25(x,484,car);
 text(car.drive+'     /     '+car.motor+'     /     '+Math.round(car.limit*3.6)+' КМ/Ч',x+128,503,18,white,'left',false,W*.46-128);
 text(car.name.toUpperCase(),x,554,53,white,'left',true,W*.51);
 const w=Math.min(400,W*.31),a=r-w;
 box(a,116,w,112,slate25,12,'#ffffff25');
 text(goal?'МОЯ ЦЕЛЬ':'СЛЕДУЮЩИЙ КОНТРАКТ',a+19,140,15,ice25);
 text(goal?goal.name:contracts[p.rank]?.name||'Карьера пройдена',a+19,177,25,white,'left',true,w-66);
 chevron(r-25,174,10,17);bar20(a+19,205,w-38,goal?cfg.cash/goal.cost:p.rank/contracts.length,ice25);
 tap(a,116,w,112,()=>{openPage20(goal?3:0);if(goal){reset25();browser20.id=goal.id}});
 const nav=[['Гараж','garage',1],['Автосалон','shop',3],['Тюнинг','tune',2],['Карьера','flag',0],['Профиль','tasks',4]];
 const hot=Math.min(310,W*.21),step=(W-2*x-hot)/5;
 nav.forEach(([label,key,page],i)=>{
  let a=x+i*step;
  box(a,588,step-10,104,buttonDown&&Object.values(buttonDown).some(b=>b.x===a)?'#344158':'#202735',10,'#ffffff18');
  dashboardIcon(key,a+17,602,31);
  text(label,a+17,663,21,white,'left',false,step-36);
  if(i===0)text(garage.owned.length+'/'+collectionSize(),a+step-24,616,15,ice25,'right');
  if(i===4&&progress.claimed<day20())circ(a+step-32,615,6,orange);
  tap(a,588,step-10,104,()=>openPage20(page));
 });
 box(r-hot,588,hot,104,gradient(r-hot,588,r,692,'#ff803b','#f03c19'),11);
 text('В ЗАЕЗД',r-hot+24,640,37,white,'left',true,hot-94);
 for(let j=0;j<2;j++)chevron(r-46+j*15,640,16,25,1,j?white:'#ffffff80',5);
 tap(r-hot,588,hot,104,()=>change('modes'));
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
