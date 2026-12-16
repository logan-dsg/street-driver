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

function streetHome(x) {
  const p=careerProgress(), r=W-x, car=spec();
  const selected=stock20.find(entry=>entry.id===p.target && !p.owned.includes(entry.id));
  const contract=contracts[p.rank];
  ui.save();
  box(0,0,W,143,gradient(0,0,0,143,'#080b10ed','#080b1000'));
  box(0,520,W,200,gradient(0,520,0,720,'#090c1000','#090c10ff'));
  box(x,39,4,62,orange,2);
  text('STREET DRIVER',x+19,58,41,white,'left',true);
  const nick=String(cfg.nick62||'Водитель');
  text(nick+'  ·  '+level20()+'  /  '+rank20(),x+21,93,16,'#b1b8c7');
  text(p.credits.toLocaleString('ru')+' CR',r-78,57,29,white,'right',true);
  dashboardButton(r-56,29,56,56,'','settings',()=>open64('options'));
  box(x+21,113,214,4,'#ffffff24',2);
  bar20(x+21,113,214,(progress.xp-300*(level20()-1)**2)/(300*(2*level20()-1)));
  tap(x,30,285,95,()=>openPage20(4));
  tile20(r-306,29,56,56,'',()=>openPage20(4),false,'tasks');
  tile20(r-370,29,56,56,'',()=>change('records'),false,'cup');
  text(car.name.toUpperCase(),x,534,44,white,'left',true,W*.49);
  text(classes20[price20(car.id).grade]+' '+rating20(car)+'  /  '+car.drive+'  /  '+Math.round(car.limit*3.6)+' КМ/Ч',x+2,577,17,'#b6bfcd');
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
    ['Профиль','home',()=>openPage20(4)],
    ['Гараж','garage',()=>launchCareerPage(1)],
    ['Автосалон','shop',()=>launchCareerPage(3)],
    ['Тюнинг','tune',()=>launchCareerPage(2)],
    ['Карьера','flag',()=>launchCareerPage(0)]
  ];
  items.forEach(([label,key,action],i)=>dashboardButton(x+i*(w+gap),610,w,67,label,key,action));
  dashboardButton(r-hot,603,hot,81,'В ЗАЕЗД','race',()=>change('modes'),true);
  ui.restore();
}
