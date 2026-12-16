'use strict';
const gold20='#ff693e', mint20='#74f2cb', metal20='#b4bdca', panel20='#10141cec';
let browser20={id:7,part:0,filter:0,make:0,drive:0,available:0,sort:0,flash:0};
const makes20=['Марка',...new Set(stock20.map(c=>c.make))];
const drives20=['Привод','FWD','RWD','AWD'];
const filters20=['Все классы',...classes20];
const access20=['Все авто','По карману','Избранное','Не куплены'];
function filtered20(){
 const f=browser20;
 const items=stock20.filter(c=>{
   if(careerPage===1)return garage.owned.includes(c.id);
   return (!f.filter||c.grade===f.filter-1)&&(!f.make||c.make===makes20[f.make])&&
    (!f.drive||c.drive===drives20[f.drive])&&[true,c.cost<=cfg.cash,progress.favs.includes(c.id),!garage.owned.includes(c.id)][f.available];
 });
 return f.sort?items.reverse():items;
}
function openPage20(page){
 garagePreset(0);zoomLevel=1;browser20.reveal=0;careerPage=page;careerMessage='';browser20.id=garage.car;
 open64('career');section66(1);
}
function tile20(x,y,w,h,label,action,hot=false,iconName=''){
 const pressed=Object.values(buttonDown).some(b=>b.x===x&&abs(b.y-y)<=5);
 press66(x,y,w,h,pressed);
 box(x,y,w,h,hot?gradient(x,y,x+w,y+h,'#ff7545','#ec4321'):pressed?'#495365':'#202734f3',10,hot?null:'#ffffff15');
 if(iconName)dashboardIcon(iconName,x+14,y+h/2-13,26);
 if(label)text(label,x+w/2+(iconName?15:0),y+h/2,hot?25:18,white,'center',hot,w-(iconName?54:20));
 ui.restore();
 const padY=min(5,max(0,(44*H/innerHeight-h)/2));
 tap(x,y-padY,w,h+padY*2,action);
}
function bar20(x,y,w,t,col=gold20){
 box(x,y,w,6,'#ffffff26',3);
 if(t>0)box(x,y,w*min(1,t),6,col,3);
}
function rating20(c,parts=levels20(c.id)){return Math.round(c.limit*4.3+c.power*15+c.grip*120+parts.reduce((a,b)=>a+b,0)*4)}
function goal20(x,y,w){
 const car=price20(garage.target);
 if(!car||garage.owned.includes(car.id))return;
 const left=max(0,car.cost-cfg.cash);
 text(car.name,x,y,24,white,'left',true,w*.65);
 text(Math.min(100,floor(100*cfg.cash/car.cost))+'%',x+w,y,18,mint20,'right');
 bar20(x,y+19,w,cfg.cash/car.cost,mint20);
 const runs=progress.earned?Math.ceil(left*progress.runs/progress.earned):0;
 text(left?'Ещё '+left.toLocaleString('ru')+' CR'+(runs?'  ·  ≈ '+runs+' заездов':''):'Можно купить',x,y+44,16,metal20,'left',false,w);
}
function heading20(x,label){
 tile20(x,28,68,66,'',home,false,'home');
 text(label,x+87,59,38,white,'left',true);
 text(cfg.cash.toLocaleString('ru')+' CR',W-x,58,31,gold20,'right',true);
}
function showroom20(x){
 const store=careerPage===3, f=browser20, r=W-x;
 if(f.reveal){
   const t=(performance.now()-f.reveal)/1000;
   box(0,0,W,H,'rgba(3,6,12,'+max(0,1-t*1.45)+')');
   if(t<2.7)tile20(r-202,39,202,65,'Пропустить',()=>{f.reveal=performance.now()-3000});
   if(t>=1.4){
    ui.save();ui.globalAlpha*=min(1,(t-1.4)*2);
    text('В КОЛЛЕКЦИИ',W/2,66,20,mint20,'center');
    text(fleet[garage.car].name,W/2,117,51,white,'center',true,W*.57);
    ui.restore();
   }
   if(t>=2.7){
    tile20(W/2-281,578,270,83,'В гараж',()=>openPage20(1));
    tile20(W/2+11,578,270,83,'В заезд',()=>{home();change('modes')},true);
   }
   return;
 }
 heading20(x,store?'Автосалон':'Мой гараж');
 const list=filtered20(),w=min(355,W*.27);
 if(store){
   const width=(W-2*x-40)/5;
   [['filter',filters20],['make',makes20],['drive',drives20],['available',access20],['sort',['Цена ↑','Цена ↓']]].forEach(([key,values],i)=>{
     const a=x+i*(width+10);
     tile20(a,110,width,61,values[f[key]],()=>{f[key]=wrap(f[key]+1,values.length);careerMessage=''});
   });
 }else text(garage.owned.length+' / '+fleet.length+'    ·    '+Math.round(garage.owned.length*100/fleet.length)+'% коллекции',x,135,20,mint20);
 if(!list.length){tile20(x,246,335,70,'Сбросить фильтры',()=>Object.assign(f,{make:0,filter:0,drive:0,available:0}));return}
 let index=list.findIndex(c=>c.id===f.id);
 if(index<0){index=0;f.id=list[0].id}
 const car=list[index],owned=garage.owned.includes(car.id),stats=carStats(car.id);
 box(x,192,w,369,panel20,16);
 text(classes20[car.grade]+'   /   '+rating20(car),x+20,225,26,gold20,'left',true);
 text(car.name,x+20,268,32,white,'left',true,w-40);
 const info=store?[['Привод',car.drive],['Скорость',Math.round(car.limit*3.6)+' км/ч'],['0–100 · оценка',(36/car.power).toFixed(1)+' с'],['Тяга',car.power.toFixed(1)+' м/с²'],['Сцепление',Math.round(car.grip*100)],['Торможение',(11.25*Math.sqrt(car.grip)*clamp(1+(1620-car.mass)*.000069,.93,1.035)).toFixed(1)+' м/с²'],['Рейтинг',rating20(car)+' / '+rating20(car,Array(9).fill(5))]]:
 [['Пробег',(stats.m/1000).toFixed(1)+' км'],['Заезды',stats.runs],['Рекорд',Math.round(stats.top)+' км/ч'],['Заработок',stats.cr+' CR'],['Детали',levels20(car.id).reduce((a,b)=>a+b,0)+' / 45'],['Сравнение',rating20(car)-rating20(price20(garage.car))+' PI']];
 info.forEach(([k,v],i)=>{text(k,x+20,309+i*37,17,metal20);text(String(v),x+w-18,309+i*37,18,white,'right')});
 const width=245;
 tile20(r-width,192,width,64,progress.favs.includes(car.id)?'В избранном':'В избранное',()=>{
   const a=progress.favs,at=a.indexOf(car.id);if(at<0)a.push(car.id);else a.splice(at,1);save();
 });
 if(!owned)tile20(r-width,270,width,64,garage.target===car.id?'Отменить цель':'Моя цель',()=>{garage.target=garage.target===car.id?null:car.id;save()});
 if(owned)tile20(r-width,270,width,64,'В мастерскую',()=>{select20(car.id);openPage20(2)});
 text(careerMessage||(!owned?car.cost.toLocaleString('ru')+' CR':car.id===garage.car?'Активная машина':'В коллекции'),r,540,29,white,'right',true,360);
 if(car.id!==garage.car){
   const other=price20(garage.car);
   const delta=rating20(car)-rating20(other);
   text('Сравнение с '+other.name,r,390,18,white,'right',false,260);
   text('Рейтинг  '+(delta>=0?'+':'')+delta,r,424,23,delta>=0?mint20:gold20,'right');
   const dv=Math.round((car.limit-other.limit)*3.6);
   text((dv>=0?'+':'')+dv+' км/ч',r,457,20,white,'right');
 }
 const thumb=(W-2*x-310)/5;
 for(let j=0;j<min(5,list.length);j++){
   const i=wrap(index-2+j,list.length),c=list[i],a=x+j*thumb;
   box(a,586,thumb-7,100,c.id===car.id?'#513225fa':panel20,12,c.id===car.id?orange:'#ffffff20');
   if(atlas65.naturalWidth)ui.drawImage(atlas65,c.id%6*432,floor(c.id/6)*216,432,216,a+thumb/2-66,591,124,62);
   text(c.name,a+thumb/2-4,665,15,white,'center',false,thumb-20);
   tap(a,586,thumb-7,100,()=>{f.id=c.id;careerMessage='';section66(1)});
 }
 tile20(r-297,586,297,100,owned?'Выбрать':'Купить',()=>{
   if(owned){select20(car.id);home();return}
   if(!buy20(car.id)){careerMessage='Нужно ещё '+(car.cost-cfg.cash)+' CR';return}
   careerMessage='В коллекции';f.reveal=performance.now();garagePreset(0);tone(72,.85,.13,'sawtooth',165);tone(145,.7,.06,'triangle',315);
 },true);
 if(performance.now()-f.flash<800&&f.flash)box(0,0,W,H,'rgba(255,222,190,'+(.6*(1-(performance.now()-f.flash)/800))+')');
}
function workshop20(x){
 const f=browser20, r=W-x,levels=levels20(),slot=f.part,n=levels[slot],cost=upgradePrice(slot);
 heading20(x,'Мастерская');
 const w=275;
 for(let i=0;i<9;i++)tile20(x,110+i*63,w,56,parts20[i]+'   '+levels[i]+'/5',()=>{f.part=i;careerMessage='';garagePreset([1.05,1,2.35,2.1,.6,.4,-.8,.3,-.55][i])},slot===i,['tyre','brake','engine','turbo','gear','spring','nos','weight','wing'][i]);
 const a=r-314;
 box(a,110,314,327,panel20,14);
 text(parts20[slot],a+20,147,34,white,'left',true);
 text(['Сцепление','Тормозное усилие','Тяга','Тяга на оборотах','Скорость смены','Устойчивость','Мощность нитро','Снижение массы','Прижим на скорости'][slot],a+20,192,18,metal20);
 const effect=[4,5,4,3,8,2,6,2,2][slot];
 text('+'+n*effect+'%   →   +'+min(5,n+1)*effect+'%',a+20,235,30,mint20,'left',true);
 bar20(a+20,268,274,n/5);
 text(n===5?'Максимум':cost+' CR   ·   Остаток '+max(0,cfg.cash-cost),a+20,307,17,white);
 if(n<5)tile20(a+15,342,284,72,'Установить',()=>{careerMessage=upgrade20(slot)?'Установлено':'Недостаточно CR'},true);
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
 [[progress.daily,'km',10,700,'Сегодня · 10 км'],[progress.daily,'passes',30,900,'Сегодня · 30 обгонов'],[progress.week,'drift',60,3000,'Неделя · 60 с дрифта'],[progress.week,'km',150,5000,'Неделя · 150 км']].forEach(([period,key,target,reward,title],i)=>{
   const y=251+i*105;
   text(title,a,y+16,20,white);
   text(period.done[key]?'Получено':'+'+reward+' CR',a+w,y+16,18,mint20,'right');
   bar20(a,y+45,w,period[key]/target);
   text(floor(period[key])+' / '+target,a,y+71,16,metal20);
   if(period[key]>=target&&!period.done[key]){
     text('Забрать',a+w,y+71,18,orange,'right');
     tap(a,y,w,95,()=>{if(period.done[key])return;period.done[key]=true;cfg.cash+=reward;save()});
   }
 });
}
function results20(x){
 const center=W/2,w=min(900,W-2*x),left=center-w/2;
 box(left,75,w,565,panel20,22);
 text(contractRun?(winner?'Контракт выполнен':'Контракт прерван'):(newBest?'Личный рекорд':'Итоги заезда'),center,135,48,white,'center',true);
 text('+'+ride.cr+' CR    /    +'+(progress.xp-ride.initialXP)+' XP',center,213,49,gold20,'center',true);
 text((ride.metres/1000).toFixed(2)+' км     ·     '+Math.round(ride.top)+' км/ч     ·     '+passes+' обгонов     ·     '+formatTime(time),center,279,22,white,'center');
 text((ride.bonus?'Чистый заезд  +'+ride.bonus+' CR    ':'')+(level20()>ride.level?'Новый уровень '+level20():rank20()),center,322,21,mint20,'center');
 if(ride.level<level20()){
   const phase=(performance.now()-(ride.showAt??=performance.now()))/800;
   bar20(left+80,349,w-160,min(1,phase),mint20);
   text('Награда за уровень   +'+level20()*100+' CR',center,369,17,mint20,'center');
 }
 const tasks=Number(progress.daily.km>=10)+Number(progress.daily.passes>=30)+Number(progress.week.km>=150)+Number(progress.week.drift>=60);
 text((ride.record?'Рекорд скорости +150 CR     ':'')+'Задания за день и неделю   '+tasks+'/4',center,477,19,metal20,'center');
 goal20(left+55,385,w-110);
 const actions=[['Повторить',restartCareerRace],['Гараж',openCareerGarage],['Тюнинг',()=>{home();openPage20(2)}],['Главная',home]];
 actions.forEach(([s,fn],i)=>tile20(left+20+i*(w-30)/4,519,(w-30)/4-10,77,s,fn,i===0));
}
