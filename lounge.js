'use strict';
const gold20='#ff6720', mint20='#65f1c9', metal20='#b7bcc1', panel20='#181a1fea';
let browser20={id:grantaId,part:0,filter:0,make:0,drive:0,available:0,sort:0,flash:0};
const makes20=['Марка',...new Set(stock20.filter(c=>onSale(c.id)).map(c=>c.make))];
const drives20=['Привод','FWD','RWD','AWD'];
const filters20=['Все классы',...classes20];
const access20=['Все авто','По карману','Избранное','Не куплены','В гараже'];
function filtered20(){
 const f=browser20;
 const items=stock20.filter(c=>{
   if(careerPage===1)return onSale(c.id)&&garage.owned.includes(c.id);
   return onSale(c.id)&&(!f.filter||c.grade===f.filter-1)&&(!f.make||c.make===makes20[f.make])&&
    (!f.drive||c.drive===drives20[f.drive])&&[true,c.cost<=cfg.cash,progress.favs.includes(c.id),!garage.owned.includes(c.id),garage.owned.includes(c.id)][f.available];
 });
 if(f.sort===2)return items.sort((a,b)=>rating20(b)-rating20(a));
 if(f.sort===3)return items.sort((a,b)=>b.limit-a.limit);
 return f.sort===1?items.reverse():items;
}
function openPage20(page){
 garagePreset(0);zoomLevel=1;browser20.pan=null;browser20.roll=null;browser20.reveal=0;browser20.sheet=null;browser20.changed=0;careerPage=page;careerMessage='';browser20.id=page===3?grantaId:garage.car;
 open64('career');section66(1);
}
function tile20(x,y,w,h,label,action,hot=false,iconName=''){
 const pressed=Object.values(buttonDown).some(b=>b.x===x&&abs(b.y-y)<=5);
 press66(x,y,w,h,pressed);
 driverPanel(x,y,w,h,hot,pressed);
 if(iconName)dashboardIcon(iconName,x+14,y+h/2-13,26);
 if(label)text(label,x+w/2+(iconName?15:0),y+h/2,hot?25:18,white,'center',hot,w-(iconName?54:20));
 ui.restore();
 const padY=min(5,max(0,(44*H/height22()-h)/2));
 tap(x,y-padY,w,h+padY*2,action);
}
function bar20(x,y,w,t,col=gold20){
 box(x,y,w,6,'#ffffff26',3);
 if(t>0)box(x,y,w*min(1,t),6,col,3);
}
function rating20(c,parts=garage.parts[c.id]||[]){return Math.round(c.limit*4.3+c.power*15+c.grip*120+parts.reduce((a,b)=>a+b,0)*4)}
function goal20(x,y,w){
 const car=price20(garage.target);
 if(!car||!onSale(car.id)||garage.owned.includes(car.id))return;
 const left=max(0,car.cost-cfg.cash);
 text(car.name,x,y,24,white,'left',true,w*.65);
 text(Math.min(100,floor(100*cfg.cash/car.cost))+'%',x+w,y,18,mint20,'right');
 bar20(x,y+19,w,cfg.cash/car.cost,mint20);
 const runs=progress.earned?Math.ceil(left*progress.runs/progress.earned):0;
 text(left?'Ещё '+left.toLocaleString('ru')+' CR'+(runs?'  ·  ≈ '+runs+' заездов':''):'Можно купить',x,y+44,16,metal20,'left',false,w);
}
function heading20(x,label){
 box(0,0,W,145,gradient(0,0,0,145,'#090a0ef0','#090a0e00'));
 tile20(x,28,68,66,'',home,false,'home');
 text(upLabel63(label),x+87,59,43,white,'left',true,W*.53-110);
 box(W-x-min(245,W*.18),28,min(245,W*.18),65,slate25,9,'#ffffff20');
 text(cfg.cash.toLocaleString('ru')+' CR',W-x-12,58,28,mint20,'right',true,min(245,W*.18)-24);
}
function metricBars63(x,y,w,t){
 const n=12,gap=3,b=(w-gap*(n-1))/n;
 const ratio=clamp(Number(t)||0,0,1);
 for(let i=0;i<n;i++){
  box(x+i*(b+gap),y,b,4,i<Math.round(ratio*n)?mint20:'#ffffff20',1)
 }
}
function garageMetrics63(car){
 const stock=factoryRuns[car.id];
 return [
 ['Скорость',Math.round(car.limit*3.6)+' км/ч',car.limit/110,'gear'],
 ['0–100 · сток',stock[0]+' с',2/stock[0],'turbo'],
 car.hp?['Мощность',Number(car.hp.toFixed(1)).toLocaleString('ru')+' л.с.',car.hp/1050,'engine']:['Сцепление',Math.round(car.grip*100),car.grip/1.4,'tyre'],
 ['Масса',car.mass+' кг',car.mass/3000,'weight'],
 ['100–0 · сток',stock[1]+' м',22/stock[1],'brake']
 ]
}

function showroom20(x){
 const store=careerPage===3, f=browser20, r=W-x;
 if(f.reveal){
   const t=(performance.now()-f.reveal)/1000;
   box(0,0,W,H,'rgba(3,6,12,'+max(0,1-t*1.45)+')');
   if(t<2.2)tile20(r-202,39,202,65,'Пропустить',()=>{f.reveal=performance.now()-3000});
   if(t<1.65){
     const u=t/1.65;
     box(0,0,W,H,gradient(W*(u*1.8-.6),0,W*(u*1.8-.1),H*.25,'#ffffff00','#fff1cc36','#ffffff00'));
   }
   if(t>=1.4){
    ui.save();ui.globalAlpha*=min(1,(t-1.4)*2);
    text('В КОЛЛЕКЦИИ',W/2,66,20,mint20,'center');
    text(fleet[garage.car].name,W/2,117,51,white,'center',true,W*.57);
    ui.restore();
   }
   if(t>=2.2){
    tile20(W/2-281,578,270,83,'В гараж',()=>openPage20(1));
    tile20(W/2+11,578,270,83,'В заезд',()=>{home();change('modes')},true);
   }
   return;
 }
 heading20(x,store?'Автосалон':'Мой гараж');
 const width=(W-2*x-40)/5;
 if(store){text('В коллекции  ·  '+garage.owned.length+' / '+collectionSize(),x,136,20,ice25);tile20(r-225,108,225,62,'Мой гараж',()=>openPage20(1),false,'shop');
 }else{
  text('В гараже · '+garage.owned.length,x,136,20,ice25);
  bar20(x+204,133,210,garage.owned.length/collectionSize(),ice25);
  tile20(r-225,108,225,62,'Автосалон',()=>openPage20(3),false,'shop');
 }
 const list=filtered20();
 if(!list.length){
  text('Нет совпадений',W/2,305,36,white,'center',true);
  tile20(W/2-164,365,328,78,'Сбросить фильтры',reset25,true);
  if(f.sheet)sheet25(f);
  return;
 }
 let index=list.findIndex(c=>c.id===f.id);
 if(index<0){index=0;f.id=list[0].id}
 const car=list[index],owned=garage.owned.includes(car.id),active=car.id===garage.car,other=price20(garage.car);
 const stats=progress.stats[car.id]||{m:0,runs:0,top:0,cr:0},w=Math.min(338,W*.255),a=x+18;
 box(x,192,w,364,slate25,14,'#ffffff27');
 // Performance and actual personal records are independently visible;
 // never invent a manufacturer torque/acceleration value from the concept.
 text(car.name.toUpperCase(),a,228,34,white,'left',true,w-36);
 text(car.drive+'   /   КЛАСС '+classes20[car.grade]+'   /   '+car.motor,a,264,15,metal20,'left',false,w-36);
 line(a,278,x+w-18,278,'#ffffff23',1);
 const history=!store&&f.info63===1;
 if(!store){
  const bw=(w-42)/2;
  tile20(a,281,bw,43,'Характеристики',()=>{f.info63=0},!history);
  tile20(a+bw+6,281,bw,43,'Мои заезды',()=>{f.info63=1},history);
 }
 const rows=history?
 [['Пробег',(stats.m/1000).toFixed(1)+' км',null,'flag'],['Заезды',stats.runs,null,'race'],['Рекорд',Math.round(stats.top)+' км/ч',null,'cup'],['Доход',money25(stats.cr),null,'gift'],['Детали',levels20(car.id).reduce((v,n)=>v+n,0)+' / 45',null,'tune']]:
 garageMetrics63(car);
 const first=store?315:345;
 rows.forEach(([label,v,t,key],i)=>{
  const y=first+i*43;
  dashboardIcon(key,a,y-10,19);
  text(label,a+26,y,16,metal20,'left',false,w*.44-25);
  text(String(v),x+w-18,y,18,t!=null?mint20:white,'right',false,w*.46-14);
  if(t!=null)metricBars63(a+26,y+15,w-64,t);
  else if(i!==4)line(a+25,y+20,x+w-18,y+20,'#ffffff18',1);
 });
 const right=r-221;
 tile20(right,192,221,62,progress.favs.includes(car.id)?'★  В избранном':'☆  Избранное',()=>{
  const i=progress.favs.indexOf(car.id);if(i<0)progress.favs.push(car.id);else progress.favs.splice(i,1);save();
 });
 const target=()=>{garage.target=garage.target===car.id?null:car.id;save()};
 tile20(right,266,221,62,owned?'Тюнинг':garage.target===car.id?'Убрать цель':'Моя цель',owned?()=>{select20(car.id);openPage20(2)}:target);
 if(store&&!owned)tile20(right,410,221,58,'Тест-драйв · 60 с',()=>startTrial(car.id));
 if(!active)tile20(right,340,221,62,'Сравнить',()=>{f.sheet={compare:true};buttonDown={}});
 text((index+1)+'  /  '+list.length,W/2,542,19,white,'center');
 text(owned?(active?'За рулём':'В коллекции'):money25(car.cost),r,497,32,white,'right',true,246);
 const lack=car.cost-cfg.cash;
 if(!owned)text(lack>0?'Не хватает '+money25(lack):'Доступно',r,536,17,lack>0?'#ff986c':ice25,'right',false,269);
 const choose=id=>{f.id=id;f.changed=performance.now();careerMessage='';section66(1)};
 const end=r-262,slots=Math.min(5,list.length),step=(end-x-126)/slots;
 for(const dir of [-1,1]){
  const l=dir<0?x:end-58;
  box(l,579,54,111,'#182334',9);chevron(l+27,634,12,21,dir,slots>1?white:'#ffffff40');
  if(slots>1)tap(l,579,54,111,()=>choose(list[wrap(index+dir,list.length)].id));
 }
 f.stride=step;
 const rolling=f.roll&&list.length>5&&!f.sheet;
 const motion=rolling?f.roll.offset*(1-Math.min(1,(performance.now()-f.roll.at)/420))**3:0;
 const shift=list.length>5?(f.pan?.offset||motion):0;
 const base=Math.floor(-shift/step);
 ui.save();ui.beginPath();ui.rect(x+62,578,step*slots,113);ui.clip();
 for(let j=base;j<slots+base+(shift?1:0);j++){
  const c=list[list.length<=5?j:wrap(index-2+j,list.length)],l=x+62+j*step+shift,b=step-7,sel=c.id===car.id;
  box(l,579,b,111,sel?'#29221b':slate25,10,sel?gold20:'#ffffff22');
  if(sel)box(l+12,580,b-24,3,gold20,1);
  text(classes20[c.grade]+'  '+c.drive,l+b/2,593,12,ice25,'center',true,b-32);
  if(progress.favs.includes(c.id))text('★',l+b-12,593,13,gold20,'center');
  text(garage.owned.includes(c.id)?'В гараже':money25(c.cost),l+b/2,678,13,dim25,'center',false,b-10);
  const tw=min(105,b-10);
  if(c.revuelto)revCard(l+b/2,627,tw);else if(c.id===grantaId)grantaCard(l+b/2,627,tw);else if(atlas65.naturalWidth)ui.drawImage(atlas65,c.id%6*432,floor(c.id/6)*216,432,216,l+(b-tw)/2,627-tw/4,tw,tw/2);
  if(garage.owned.includes(c.id))circ(l+12,592,4,ice25);
  text(c.name,l+b/2,659,15,white,'center',false,b-12);
  if(l>=x+61&&l+b<=end-58)tap(l,579,b,111,()=>choose(c.id));
 }
 ui.restore();
 tile20(r-251,579,251,111,owned?active?'В заезд':'Выбрать':lack>0?garage.target===car.id?'Копить в заезде':'Сделать целью':'Купить',()=>{
  if(owned){select20(car.id);home();if(active)change('modes');return}
  if(lack>0){if(garage.target===car.id){home();change('modes')}else target();return}
  f.sheet={purchase:car.id};buttonDown={};
 },true);
 if(f.sheet)sheet25(f,car,other);
}
function reset25(){Object.assign(browser20,{filter:0,make:0,available:0,drive:0,sort:0,sheet:null})}
function sheet25(f,c,other){
 const s=f.sheet,close=()=>{f.sheet=null;buttonDown={}};
 buttons.length=0;
 const a=W/2-440;
 box(0,0,W,H,'#030811ce');
 box(a,88,880,544,'#101a28',19,'#ffffff30');
 tile20(a+716,111,140,62,'Закрыть',close);
 if(s.values){
  text(['Класс','Марка','Привод','Наличие','Сортировка'][['filter','make','drive','available','sort'].indexOf(s.key)],a+29,143,34,white,'left',true);
  s.values.slice(s.page*12,s.page*12+12).forEach((v,i)=>{
   const k=s.page*12+i;
   tile20(a+26+i%3*280,203+floor(i/3)*80,268,69,k||s.key==='sort'?v:'Все',()=>{f[s.key]=k;close()},f[s.key]===k);
  });
  tile20(a+26,535,257,68,'Сбросить фильтры',reset25);
  if(s.page)tile20(a+438,535,190,68,'Назад',()=>s.page--);
  if((s.page+1)*12<s.values.length)tile20(a+642,535,210,68,'Далее',()=>s.page++);
 }else if(s.compare){
  text('Сравнение',a+30,143,36,white,'left',true);
  const metrics=v=>[rating20(v),Math.round(v.limit*3.6),factoryRuns[v.id][0],Math.round(v.grip*100),v.mass,factoryRuns[v.id][1]];
  const left=metrics(other),right=metrics(c);
  [other,c].forEach((v,i)=>text(v.name,a+429+i*288,224,26,i?ice25:white,'center',true,260));
  ['Рейтинг','Скорость, км/ч','0–100 сток, с','Сцепление','Масса, кг','100–0 сток, м'].forEach((v,i)=>{
   let y=282+i*55,d=(right[i]-left[i])*([2,4,5].includes(i)?-1:1);
   line(a+30,y-32,a+850,y-32,'#ffffff18',1);
   text(v,a+34,y,19,dim25);
   text(left[i],a+429,y,24,white,'center',true);
   text(right[i],a+717,y,24,d>0?ice25:d<0?'#ff4655':white,'center',true);
  });
 }else{
  text('Покупка автомобиля',a+30,143,36,white,'left',true);
  text(c.name,W/2,246,46,white,'center',true,760);
  [ ['Баланс',cfg.cash],['Стоимость',c.cost],['Останется',cfg.cash-c.cost] ].forEach(([k,v],i)=>{
   text(k,a+102,327+i*59,21,dim25);text(money25(v),a+778,327+i*59,26,i===2?ice25:white,'right',true);
  });
  tile20(a+100,514,300,82,'Отмена',close);
  tile20(a+416,514,362,82,'Купить за '+money25(c.cost),()=>{
   if(f.sheet!==s||s.purchase!==c.id||window.saveBlocked22||state!=='career'||careerPage!==3||f.id!==c.id)return;
   close();if(!buy20(c.id))return;
   f.reveal=performance.now();garagePreset(0);tone(72,.85,.13,'sawtooth',165);tone(145,.7,.06,'triangle',315);
  },true);
 }
}
function workshop20(x){
 const f=browser20, r=W-x,levels=levels20(),slot=f.part,n=levels[slot],cost=upgradePrice(slot);
 heading20(x,'Мастерская');
 const w=275;
 for(let i=0;i<parts20.length;i++){
  const y=110+i*63,next=upgradePrice(i,levels[i]),selected=slot===i;
  tile20(x,y,w,56,'',()=>{f.part=i;careerMessage='';garagePreset([1.05,1,2.35,2.1,.6,.4,-.8,.3,-.55][i])},selected,['tyre','brake','engine','turbo','gear','spring','nos','weight','wing'][i]);
  text(parts20[i],x+51,y+19,17,white,'left',false,158);
  text(levels[i]+'/5',x+w-15,y+19,16,white,'right');
  text(next?money25(next):'Максимум',x+51,y+40,15,selected?white:next>cfg.cash?metal20:mint20,'left',false,193);
 }
 const a=r-314;
 box(a,110,314,327,panel20,14);
 text(parts20[slot],a+20,147,34,white,'left',true);
 text(['Сцепление','Тормозное усилие','Тяга','Тяга на оборотах','Смена передач','Устойчивость','Мощность нитро','Снижение массы','Прижим на скорости'][slot],a+20,192,18,metal20);
 const effect=[4,5,4,3,8,2,6,2,2][slot];
 text('+'+n*effect+'%',a+20,235,30,n===5?mint20:white,'left',true);
 if(n<5){
  line(a+92,235,a+116,235,mint20,3);chevron(a+112,235,11,14,1,mint20,3);
  text('+'+(n+1)*effect+'%',a+134,235,30,mint20,'left',true)
 }
 bar20(a+20,268,274,n/5);
 if(n<5){
  const enough=cfg.cash>=cost;
  text(enough?'Останется':'Не хватает',a+20,307,17,metal20);
  text(money25(abs(cfg.cash-cost)),a+294,307,18,enough?mint20:'#ffb547','right',false,157);
  if(enough)tile20(a+15,342,284,72,'Установить · '+money25(cost),()=>{
   if(levels20()[slot]!==n)return;
   careerMessage=upgrade20(slot,n)?'Установлено · −'+money25(cost):window.saveBlocked22?'Ошибка записи':'Недостаточно CR'
  },true);
  else{
   box(a+15,342,284,72,'#242d3d',10);
   text('Цена · '+money25(cost),a+157,378,22,white,'center',false,250)
  }
 }else text('Максимальный уровень',a+157,340,21,mint20,'center',false,269);
 const style=progress.styles[garage.car]||0;
 tile20(a,455,314,65,'Сборка · '+styles20[style],()=>{progress.styles[garage.car]=(style+1)%5;save()});
 tile20(a,535,314,65,'Внешний вид',()=>{open64('garage');tab64(1)},false,'paint');
 text(careerMessage,a,641,18,mint20);
}
function reports20(x){
 box(0,0,W,H,'#070d19cf');
 const a=W*.51,w=W/2-x-25;
 heading20(x,'Профиль и задания');
 refreshTasks();
 const colors=['#e14c27','#365cdd','#0f876e','#8245be','#c33870'];
 circ(x+32,151,31,colors[progress.avatar||0]);
 text(cfg.nick62.slice(0,1).toUpperCase(),x+32,151,31,white,'center',true);
 tap(x,115,72,79,()=>{progress.avatar=((progress.avatar||0)+1)%colors.length;save()});
 text(cfg.nick62+'  /  '+rank20(),x+78,145,32,white,'left',true,w-90);
 text('ID '+progress.id+'    ·    Уровень '+level20()+'    ·    Авто '+garage.owned.length,x+78,184,17,metal20);
 const fav=Object.entries(progress.stats).filter(([,v])=>v.m>0).sort((a,b)=>b[1].m-a[1].m)[0];
 text('Любимая   '+(fav?fleet[fav[0]].name:'—'),x,226,20,white);
 text((cfg.stats60.metres/1000).toFixed(1)+' км   ·   '+progress.wins+' побед   ·   '+progress.earned+' CR',x,261,19,metal20);
 tile20(x,293,w,63,'Никнейм и номер TJ',()=>edit62());
 text('ЛИЧНЫЙ ТОП   /   КМ',x,395,17,gold20);
 progress.best.slice(0,3).forEach((s,i)=>text((i+1)+'    '+s.name+'     '+s.km.toFixed(2)+' км   ·   '+s.top+' км/ч',x,432+i*33,18,white));
 progress.history.slice(0,3).forEach((s,i)=>text(s,x,552+i*35,18,mint20,'left',false,w-10));
 tile20(a,123,w,76,progress.claimed===day20()?'Бонус получен · '+progress.streak+'/7':'Забрать бонус дня',claimDay,true);
 for(let i=0;i<7;i++)bar20(a+i*w/7,212,w/7-7,i<progress.streak?1:0);
 [[progress.daily,'km',10,700,'Сегодня · 10 км'],[progress.daily,'passes',30,1500,'Сегодня · 30 обгонов'],[progress.daily,'clean',20,2000,'Без аварий · 20 км'],[progress.daily,'night',10,1000,'Ночью · 10 км'],[progress.daily,'slide',500,2500,'Дрифт · 500 м'],[progress.daily,'cruise',60,1800,'120 км/ч · 60 с'],[progress.week,'drift',60,3000,'Неделя · 60 с дрифта'],[progress.week,'km',150,5000,'Неделя · 150 км']].forEach(([period,key,target,reward,title],i)=>{
   const y=231+i*55,n=period[key]||0;
   text(title,a,y+14,17,white,'left',false,w*.61);
   text(period.done[key]?'Получено':n>=target?'Забрать +'+reward:'+'+reward+' CR',a+w,y+14,16,mint20,'right',false,w*.37);
   bar20(a,y+37,w-106,min(1,n/target));text(floor(n)+' / '+target,a+w,y+39,14,metal20,'right');
   if(n>=target&&!period.done[key])tap(a,y,w,54,()=>{
    if(period.done[key])return;
    period.done[key]=true;cfg.cash+=reward;
    if(!save()){delete period.done[key];cfg.cash-=reward}
   })
 });
}
function fit30(value,x,y,maxWidth,size,color=white,align='center',race=false){
 const str=String(value);
 if(/[^\x00-\x7F]/.test(str))race=false;
 const family=race?'Race':'Inter';
 ui.font=size+'px '+family+',sans-serif';
 const width=ui.measureText(str).width;
 const px=Math.min(size,size*maxWidth/Math.max(1,width));
 ui.font=px+'px '+family+',sans-serif';
 ui.fillStyle=color;ui.textAlign=align;ui.textBaseline='middle';
 ui.fillText(str,x,y,maxWidth);
}
function results20(){
 const center=W/2,w=min(892,W-72),left=center-w/2,a=left+30,b=w-60;
 box(left,46,w,628,panel20,22,'#ffffff25');
 const title=contractRun?(winner?'Контракт выполнен':'Контракт прерван'):(newBest?'Личный рекорд':'Итоги заезда');
 fit30(title,center,101,b,37);
 const rewards=['+'+ride.cr+' CR','+'+(progress.xp-ride.initialXP)+' XP'];
 rewards.forEach((v,i)=>fit30(v,a+b*(.25+i*.5),165,b*.46,50,gold20,'center',true));
 line(center,144,center,185,'#ffffff30',2);
 const metrics=[['Дистанция',(ride.metres/1000).toFixed(2)+' км'],['Макс. скорость',Math.round(ride.top)+' км/ч'],['Обгоны',passes],['Время',formatTime(time)]];
 const col=b/4;
 box(a,210,b,98,'#1b2737',12);
 metrics.forEach(([k,v],i)=>{
  const cx=a+(i+.5)*col;
  if(i)line(a+col*i,228,a+col*i,290,'#ffffff22',1);
  fit30(k,cx,237,col-22,17,metal20);
  fit30(v,cx,275,col-22,25);
 });
 const up=level20()>ride.level;
 const info=[ride.bonus?'Чистый заезд  +'+ride.bonus+' CR':'',up?'Уровень '+level20()+'  +'+level20()*100+' CR':rank20(),ride.record?'Рекорд скорости  +150 CR':''].filter(Boolean);
 info.forEach((s,i)=>fit30(s,a+b*(i+.5)/info.length,344,b/info.length-12,20,mint20));
 if(up)bar20(a,370,b,min(1,(performance.now()-(ride.showAt??=performance.now()))/800),mint20);
 const tasks=Number(progress.daily.cruise>=60)+Number(progress.daily.clean>=20)+Number(progress.daily.night>=10)+Number(progress.daily.slide>=500)+Number(progress.daily.km>=10)+Number(progress.daily.passes>=30)+Number(progress.week.km>=150)+Number(progress.week.drift>=60);
 const car=price20(garage.target);
 if(car&&onSale(car.id)&&!garage.owned.includes(car.id))goal20(a+8,409,b-16);
 else{
  fit30(fleet[garage.car].name,a+8,407,b*.62,25,white,'left',true);
  fit30('Баланс  '+money25(cfg.cash),a+b-8,407,b*.36,18,ice25,'right');
  bar20(a+8,431,b-16,garage.owned.length/collectionSize(),ice25);
  fit30('Коллекция   '+garage.owned.length+' из '+collectionSize(),a+8,458,b-16,17,metal20,'left');
 }
 fit30('Задания за день и неделю',a+8,511,b-230,19,metal20,'left');
 for(let j=0;j<8;j++)box(a+b-204+j*19,508,15,7,j<tasks?mint20:'#ffffff30',3);
 fit30(tasks+'/8',a+b-8,511,54,19,white,'right');
 const actions=[['Повторить',restartCareerRace],['Гараж',openCareerGarage],['Тюнинг',()=>{home();openPage20(2)}],['Главная',home]];
 const step=(b+12)/4;
 actions.forEach(([s,fn],i)=>tile20(a+i*step,553,step-12,89,s,fn,i===0));
}
function grantaCard(x,y,w){
 ui.save();ui.translate(x,y);ui.scale(w/100,w/100);
 const fill=(path,col)=>{ui.fillStyle=col;ui.fill(new Path2D(path))};
 fill('M1 8 L2 -6 L27 -8 L39 -20 L69 -20 L80 -8 L98 -7 L99 8Z','#0b0b0c');
 fill('M31 -8 L40 -18 L52 -18 L52 -8Z M55 -18 L68 -18 L77 -8 L55 -8Z','#647380');
 fill('M93 -6 L98 -5 L98 1 L94 0Z','#e42938');
 fill('M28 2 L71 1 L69 3 L28 4Z','#32333a');
 for(let a of [20,78]){circ(a,9,8,'#090b10');circ(a,9,5,'#abb2b8');circ(a,9,2,'#505660')}
 ui.restore()
}
