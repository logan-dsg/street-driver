'use strict';

const dashboardIcons = {};
for (const [name, path] of Object.entries({
  home:'M3 11l9-8 9 8v9h-6v-6H9v6H3z',
  garage:'M3 21V8l9-5 9 5v13M6 21v-9h12v9M8 17h8M9 15h6',
  shop:'M3 17v-4l3-2 2-4h8l2 4 3 2v4H3zm3 0v3m12-3v3M8 11h8M6 14h2m8 0h2',
  tune:'M14 6l4-3 3 3-4 4-4 1-8 9-2-2 9-9zM5 3l4 4M15 15l5 5',
  flag:'M5 22V3m0 1c5-4 9 4 15 0v10c-6 4-10-4-15 0m5-11v10m5-9v10M5 9c5-4 9 4 15 0',
  race:'m6 3 13 9-13 9z',
  settings:'M12 7l4 2v6l-4 2-4-2V9zM12 2v3m0 14v3M3 7l3 2m12 6 3 2M3 17l3-2m12-6 3-2'
})) {
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24"><path d="'+path+'" fill="none" stroke="white" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const image = new Image();
  image.src = 'data:image/svg+xml,'+encodeURIComponent(svg);
  dashboardIcons[name]=image;
}

function dashboardIcon(name,x,y,size) {
  const image=dashboardIcons[name];
  if(image.complete&&image.naturalWidth)ui.drawImage(image,x,y,size,size);
}

function dashboardButton(x,y,w,h,label,key,action,primary=false) {
  ui.save();
  const down=buttons.some(b=>b.fn===action&&b.down);
  press66(x,y,w,h,down);
  box(x,y,w,h,primary?gradient(x,y,x+w,y+h,'#ff7549','#e74322'):'#1a202bd9',10,primary?'#ff875b':'#ffffff1d');
  dashboardIcon(key,x+15,y+(h-25)/2,25);
  text(label,x+w/2+15,y+h/2,primary?26:18,white,'center',primary,w-50);
  ui.restore();
  tap(x,y,w,h,action);
}

function launchCareerPage(page) {
  careerMessage='';
  careerPage=page;
  open64('career');
}

function streetHome(x) {
  const p=careerProgress(), r=W-x, car=spec();
  const selected=careerCars.find(entry=>entry.id===p.target && !p.owned.includes(entry.id));
  const contract=contracts[p.rank];
  ui.save();
  box(0,0,W,143,gradient(0,0,0,143,'#080b10ed','#080b1000'));
  box(0,520,W,200,gradient(0,520,0,720,'#090c1000','#090c10ff'));
  box(x,39,4,62,orange,2);
  text('STREET DRIVER',x+19,58,41,white,'left',true);
  const nick=String(cfg.nick62||'Водитель');
  text(nick+'  ·  РЕПУТАЦИЯ '+p.rank+'/'+contracts.length,x+21,93,16,'#b1b8c7');
  text(p.credits.toLocaleString('ru')+' CR',r-78,57,29,white,'right',true);
  dashboardButton(r-56,29,56,56,'','settings',()=>open64('options'));
  box(x+21,113,214,4,'#ffffff24',2);
  if(p.rank)box(x+21,113,214*p.rank/contracts.length,4,orange,2);
  text(car.name.toUpperCase(),x,534,44,white,'left',true,W*.49);
  text(car.drive+'  /  '+Math.round(car.limit*3.6)+' КМ/Ч',x+2,577,17,'#b6bfcd');
  const detailW=Math.min(390,W*.28);
  box(r-detailW,500,detailW,85,'#121923ec',11,'#ffffff25');
  text(selected?'ЦЕЛЬ':'КОНТРАКТ',r-detailW+15,522,14,orange);
  text(selected?fleet[selected.id].name:contract?.name||'Карьера пройдена',r-detailW+15,547,20,white,'left',true,detailW-30);
  if(selected)text(Math.min(p.credits,selected.cost)+' / '+selected.cost+' CR',r-14,522,14,white,'right');
  box(r-detailW+15,570,detailW-30,3,'#ffffff25',1);
  const fraction=selected?Math.min(1,p.credits/selected.cost):p.rank/contracts.length;
  if(fraction)box(r-detailW+15,570,(detailW-30)*fraction,3,orange,1);
  const gap=9, hot=225, w=(W-x*2-hot-5*gap)/5;
  const items=[
    ['Главная','home',()=>{}],
    ['Гараж','garage',()=>launchCareerPage(1)],
    ['Автосалон','shop',()=>launchCareerPage(3)],
    ['Тюнинг','tune',()=>launchCareerPage(2)],
    ['Карьера','flag',()=>launchCareerPage(0)]
  ];
  items.forEach(([label,key,action],i)=>dashboardButton(x+i*(w+gap),610,w,67,label,key,action));
  dashboardButton(r-hot,603,hot,81,'В ЗАЕЗД','race',()=>change('modes'),true);
  ui.restore();
}
