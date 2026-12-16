'use strict';
const desk64={route:0,garage:0,options:0,modal:null,origin:'home',fromPause:false};
const tint64='#182638ed',border64='#ffffff20',ice64='#79dfee';
function tab64(n){cine66.tabState=state;cine66.oldTab=desk64[state];section66(Math.sign(n-desk64[state]));desk64[state]=n;buttonDown={};pad.index=n+1}
function close64(){pad.index=desk64.modal.index;desk64.modal=null;buttonDown={};drag=null}
function popup64(o){cine66.dialog=performance.now();desk64.modal={...o,index:pad.index};pad.index=o.items?o.value+1:0;buttonDown={};drag=null}
function open64(s){
 desk64.origin=state;desk64.fromPause=state==='pause';
 if(s==='garage'){garagePreset(0);zoomLevel=1;desk64.garage=0}
 if(s==='route')desk64.route=0;
 change(s)
}
function action64(x,y,w,h,label,fn,hot=false,id=''){
 let down=Object.values(buttonDown).some(b=>b.x===x&&b.y===y);
 press66(x,y,w,h,down);
 box(x,y,w,h,down?'#38506b':hot?gradient(x,y,x+w,y+h,'#ff782d','#f34b18'):tint64,13,hot?null:border64);
 if(id)icon(id,x+32,y+h/2,17);
 text(label,x+w/2+(id?15:0),y+h/2+1,hot?24:21,white,'center',false,w-(id?75:28));
 ui.restore(); tap(x,y,w,h,fn)
}
function home64(x){
 const w=clamp(W*.30,371,488),r=W-x;
 homePart66(0);logo(x-13,-1,1.19);text('ДУШАНБЕ     /     9.3',x+127,63,17,muted);
 text('STREET',x,143,95,white,'left',true,w);
 text('VELOCITY',x-2,226,116,orange,'left',true,w+30);
 ui.restore();homePart66(1); btn(x,312,w,81,'ИГРАТЬ',()=>change('modes'),true);
 ui.restore();homePart66(2); btn(x,405,w,74,'Гараж и тюнинг',()=>open64('garage'),false,'garage');
 ui.restore();homePart66(3); btn(x,491,w,74,'Настройки',()=>open64('options'),false,'options');
 ui.restore();homePart66(4); btn(x,577,w,74,'Рекорды',()=>change('records'),false,'records');
 ui.restore();homePart66(5); badge62(r-353,25);
 ui.restore();homePart66(6); let s=x+w+34;
 text('БЫСТРЫЙ ДОСТУП',s,555,15,muted);
 action64(s,580,177,71,'Шоссе',()=>open64('route'));
 action64(s+186,580,172,71,'Вдвоём',()=>lobby61());
 let width=max(130,r-s-383);
 text(spec().name.toUpperCase(),r,598,36,white,'right',true,width);
 text(spec().motor+'   /   '+spec().drive+'   /   '+Math.round(spec().limit*3.6)+' км/ч',r,636,18,muted,'right',false,width)
 ui.restore()
}
function modes64(x){
 box(0,0,W,H,'#060d1d94');backTitle('Выбор режима',x);
 const cols=(W-2*x-32)/3;
 let sets=[
 ['Кольцо',...modes.slice(0,4).map((s,i)=>[s,()=>start(i)])],
 ['Открытая дорога',['Бесконечное шоссе',()=>open64('route')],['Свободный город',()=>start(9)],['Онлайн · до 8',()=>lobby61()],['Карьера · 6 этапов',()=>change('career')]],
 ['Испытания',['Драг · 402 м',()=>start(5)],['Драг · 804 м',()=>start(6)],['Радар · 1 км',()=>start(7)],['Погоня · 60 с',()=>start(8)]]];
 sets.forEach(([name,...list],i)=>{
 let l=x+i*(cols+16);
 text(name,l+4,183,28);line(l,216,l+cols,216,border64);line(l,216,l+65,216,orange,4);
 list.forEach(([s,fn],j)=>btn(l,243+103*j,cols,88,s,fn,i===1&&!j))
 })
}
function rows64(){
 const c=(s,k,a,after)=>({s,a,v:+(cfg[k]??1),set:v=>{cfg[k]=typeof cfg[k]==='boolean'?!!v:v;if(after)after()}}),
 t=(s,k)=>({s,on:!!cfg[k],fn:()=>cfg[k]=!cfg[k]}),
 f=(s,label,fn)=>({s,label,fn}),
 num=(s,k,minV,maxV,step,unit='')=>c(s,k,Array.from({length:1+(maxV-minV)/step},(_,i)=>(minV+i*step)+unit)),
 range=(s,k,start,end,step,unit='')=>({...num(s,k,start,end,step,unit),v:Math.round((cfg[k]-start)/step),set:i=>cfg[k]=start+step*i}),
 cam=c('Камера','cam',cams,resetCam),levels=['Выкл','Мало','Средне','Много'];
 if(state==='route')return [
 ['Заезд',c('Режим','run60',runs60),c('Маршрут','tour60',['По регионам','Мировой тур']),cfg.tour60?c('Старт','city60',places60):c('Старт','land',zones),c('Смена локаций','span',spans.map(n=>n?n/1000+' км':'Без смены')),cam],
 ['Дорога',c('Количество полос','lanes63',['4','6','8','2','Случайно · 3–8','3']),c('Повороты','bend63',['Прямая','Плавные','Частые']),c('Рельеф','hill63',['Равнина','Холмы','Перевалы']),c('Покрытие','pave63',['Асфальт','Старый асфальт','Грунт']),t('Дорожные работы','events63')],
 ['Трафик',t('Патруль','patrol80'),range('Машин на 680 м','density',0,40,4),range('Скорость потока','trafficSpeed',20,180,10,' км/ч'),c('Движение','flow',['Попутное','Встречное']),c('Транспорт','mix63',['Смешанный','Легковые','Фургоны']),t('Перестроения','smartCars'),t('Час пик по времени старта','rush63')],
 ['Погода',c('Погода на шоссе','highWeather',skyTypes),t('Переменная интенсивность','front63'),t('Грозы','storm60'),t('Боковой ветер','wind60')],
 ['Время',c('Освещение','day',['Смена суток','Утро','Закат','Ночь','Часы']),{s:'Время старта',a:Array.from({length:48},(_,i)=>fmt(floor(i/2))+':'+fmt(i%2*30)),v:cfg.mins63/30,set:i=>{cfg.mins63=i*30;cfg.day=4}},c('Ход часов','rate63',['Пауза','×1','×5','×10','×30'],()=>cfg.day=4)],
 ['Помощники',c('Руль на шоссе','high90',['Комфорт','Спорт','Аркада','Экстрим']),{s:'Лимит скорости',a:['Выкл',...Array.from({length:9},(_,i)=>60+i*30+' км/ч')],v:cfg.cap?cfg.cap/30-1:0,set:v=>cfg.cap=v?(v+1)*30:0},t('Помощь в поворотах','assist'),t('Стабилизация ESP','esp'),t('Контроль тяги','tcs'),t('ABS','absOn')]
 ];
 if(state==='garage')return [
 ['Машина',c('Модель','model',fleet.map(a=>a.name)),f('Каталог',fleet.length+' машин',()=>{open65()}),f('Номер TJ',mark62(cfg),()=>edit62(1))],
 ['Цвет',c('Краска','coat',['Глянец','Матовая','Хром','Карбон','Хамелеон']),c('Полосы','vinyl',['Нет','Чёрные','Белые','Красные']),t('Свой цвет RGB','custom'),...[0,1,2].map(i=>({s:['Красный','Зелёный','Синий'][i],a:Array.from({length:18},(_,j)=>j*15),v:Math.round(cfg.rgb[i]/15),set:j=>{cfg.rgb[i]=j*15;cfg.custom=true}}))],
 ['Кузов',c('Аэродетали','body80',['Стандарт','Расширители','GT + жабры']),c('Обвес','kit60',['Заводской','Спорт','Карбон']),t('Спойлер','wing'),c('Тонировка','tint',['Светлая','Средняя','Тёмная','Чёрная']),c('Подсветка','neon',['Нет','Голубая','Розовая','Лайм','Оранжевая']),c('Свет фар','bulb60',['Лёд','Тёплый','Белый'])],
 ['Ходовая',c('Резина','compound80',['Универсал','Полуслик','Зимняя']),c('Диски','rims',['Штатные','Графит','Бронза','Титан','Мультиспицы']),c('Занижение','lower',['0 см','2 см','4 см','6 см']),c('Развал','camber',['0°','2°','4°','6°']),c('Пружины','spring60',['Штатные','Мягкие','Спорт'])],
 ['Мотор',c('Двигатель','swap60',engines60),c('Наддув','air60',['Штатный','Турбо','Компрессор']),c('Передачи','ratio',['Стандарт','Короткие','Длинные']),t('Launch Control','launch60')],
 ['Улучшения',...['stage','tyres','pads','n2'].map((k,i)=>{
 let n=cfg[k],cost=(i?450:750)*(n+1),s=['Двигатель','Шины','Тормоза','Нитро'][i];
 return f(s+'  '+n+'/3',n===3?'Максимум':cost+' CR',()=>popup64({s,cost,n,k}))
 })],
 ['Осмотр',...['Левая дверь','Правая дверь','Капот','Багажник'].map((s,i)=>({s,on:open68[i],fn:()=>{open68[i]=!open68[i];if(open68[i])garagePreset([1.23,-1.23,2.45,.58][i]-.84)}})),f('Все панели','Закрыть',()=>open68.fill(false))],
 ['Детали',c('Крыша','roof68',['Кузов','Чёрная','Акцент']),c('Полосы сбоку','side68',['Нет','Одна','Двойные']),c('Акцент','accent68',['Графит','Белый','Красный','Голубой']),t('Цвет зеркал','mirror68'),c('Цвет дисков','rim68',['Заводской','Чёрный','Золото','Серебро','Красный']),c('Колея','track68',['Штатная','+ 44 мм','+ 88 мм','+ 132 мм'])]
 ];
 return [
 ['Управление',{s:'Поворот',a:['Кнопки','Ползунок','Руль'],v:Number(cfg.analog),set:i=>{cfg.analog=i;stick=null;if(i===2)cfg.tiltControl=false}},{...range('Чувствительность','sens',50,160,10,'%'),v:Math.round(cfg.sens*10)-5,set:i=>cfg.sens=(5+i)/10},t('Наклон телефона','tiltControl'),c('Размер кнопок','buttonSize',['85%','100%','110%']),f('Размещение кнопок','Изменить',()=>change('edit')),c('Коробка передач','manual',['Автомат','Ручная'])],
 ['Вождение',c('Режим езды','profile',['Комфорт','Спорт','Трек']),t('Помощь в поворотах','assist'),t('ABS','absOn'),t('Стабилизация ESP','esp'),t('Контроль тяги','tcs'),t('Реализм','real62')],
 ['Камера',cam,t('Вибрация камеры','shakeOn'),c('Эффект скорости','speed63',['Выкл','Норма','Спорт']),t('Зеркало в салоне','rearMirror'),t('Минимум приборов в салоне','cleanDriver'),c('Высота камеры','height90',['Низко','Норма','Высоко']),f('Посадка и обзор','Открыть',()=>change('driver'))],
 ['Графика',c('Качество графики','quality',['Низкая','Средняя','Высокая','Ультра']),c('Разрешение','resolution',['Авто','60%','75%','90%','100%']),t('Авторазрешение','auto60'),c('Дальность','dist60',['Стандарт','Близко','Далеко']),c('Лимит FPS','fpsCap',['Авто','30','60','90','120 Спорт']),t('Показывать FPS','fps')],
 ['Эффекты',c('Свечение','halo',levels),c('Частицы','particles',levels),t('Тени машин','sunShadows'),t('Отражения','reflect'),t('Световые лучи','beams'),c('Фильтр','grade62',['Оригинал','Тепло','Холод','Ч/Б','Неон'])],
 ['Симуляция',t('Износ шин','tires60'),{s:'Повреждения авто',on:!!cfg.failure60,fn:()=>{cfg.failure60=!cfg.failure60;clean67(player)}},{s:'Внешние повреждения',on:visual67(),fn:()=>{if(cfg.failure60)cfg.cosmetic67=!cfg.cosmetic67;clean67(player)}},t('Замедление при ударе','slow60'),t('Замеры разгона','timer'),c('Погода вне шоссе','weather',['Сухо','Мокро','Дождь','Туман','Снег'])],
 ['Система',t('Звук','sound'),{...range('Громкость','volume',0,10,1),a:Array.from({length:11},(_,i)=>i*10+'%')},t('Вибрация','vibrate'),c('Язык меню','lang',['Русский','English','Тоҷикӣ']),c('Спидометр','dial60',['Цифровой','Круглый']),t('Подсказки на трассе','guide')]
 ]
}
function row64(o,x,y,w,h){
 let cy=y+h/2,compact=state==='garage',part=w<470?w*.37:compact?w*.40:w*.51;
 box(x,y,w,h,'#132032f5',12,border64);
 text(o.s,x+20,cy,compact?20:22,white,'left',false,part-29);
 if('on' in o){
 box(x+w-91,cy-18,70,36,o.on?orange:'#42536b',18);
 circ(x+w-73+34*switch66(o),cy,13,white);
 text(o.on?'Вкл':'Выкл',x+w-111,cy,18,o.on?white:muted,'right');
 tap(x,y,w,h,o.fn)
 }else if(o.a){
 let l=x+part,r=x+w,arrow=w<470?46:66;
 for(let d of [-1,1]){
 let b=d<0?l:r-arrow;
 box(b+4,y+5,arrow-8,h-10,'#23344b',9);
 chevron(b+arrow/2,cy,10,17,d);
 tap(b,y,arrow,h,()=>o.set(wrap(o.v+d,o.a.length)))
 }
 text(String(o.a[o.v]),(l+r)/2,cy,21,ice64,'center',false,r-l-2*arrow-10);
 let show=()=>{if(o.s==='Модель'){open65()}else popup64({s:o.s,items:o.a,value:o.v,set:o.set})};
 tap(l+arrow,y,r-l-2*arrow,h,show)
 }else{
 text(o.label,x+w-56,cy,21,ice64,'right',false,w-part-60);chevron(x+w-28,cy,10,16);
 tap(x,y,w,h,o.fn)
 }
}
function modal64(){
 let m=desk64.modal;
 buttons=[];box(0,0,W,720,'#030812da');
 if(m.items){
 let cols=Math.ceil(m.items.length/6),n=Math.ceil(m.items.length/cols),w=min(W-130,max(525,cols*302)),x=(W-w)/2,y=(720-118-n*82)/2;
 box(x,y,w,118+n*82,'#101d30',18,border64);
 text(m.s,x+24,y+45,26,white,'left',false,w-181);
 action64(x+w-147,y+12,130,64,'Назад',close64);
 let a=(w-32)/cols;
 m.items.forEach((s,i)=>action64(x+16+i%cols*a+4,y+93+floor(i/cols)*82,a-8,73,String(s),()=>{m.set(i);close64()},i===m.value))
 }else{
 let x=W/2-317,ok=m.n<3&&cfg.cash>=m.cost;
 box(x,201,634,318,'#122036',20,border64);
 text(m.s+'   /   '+m.n+' из 3',x+34,253,29);
 text(m.n===3?'Максимальный уровень':ok?'Повысить до уровня '+(m.n+1)+' за '+m.cost+' CR?':'Не хватает '+(m.cost-cfg.cash)+' CR',x+34,319,24);
 text('Улучшение действует на все автомобили',x+34,365,19,muted);
 action64(x+30,411,ok?265:574,76,ok?'Отмена':'Понятно',close64);
 if(ok)action64(x+311,411,293,76,'Купить',()=>{if(cfg[m.k]===m.n&&cfg.cash>=m.cost){cfg[m.k]++;cfg.cash-=m.cost}close64()},true)
 }
}
function dashboard64(x){
 let garage=state==='garage',roadMenu=state==='route',tabs=rows64(),idx=desk64[state],rows=tabs[idx].slice(1),r=W-x,w=r-x;
 if(!garage)box(0,0,W,H,'#07101dc9');
 backTitle(garage?'Гараж':roadMenu?'Бесконечное шоссе':'Настройки',x);
 text(garage?cfg.cash+' CR':roadMenu?spec().name:'Сохраняется автоматически',r,76,garage?27:21,garage?orange:muted,'right',false,w*.45);
 let bw=(w+9)/tabs.length;
 tabs.forEach(([s],i)=>{
 let a=x+i*bw,sel=i===idx;
 box(a,130,bw-9,69,sel?'#fa5c20':'#19283df5',11,sel?null:border64);
 text(s,a+(bw-9)/2,165,22,sel?white:'#c4d2e4','center',false,bw-25);
 tap(a,130,bw-9,69,()=>tab64(i))
 });
 let f=cine66.tabState===state?out66((performance.now()-cine66.section)/260):1;
 let marker=x+bw*mix(cine66.oldTab??idx,idx,f)+bw/2-4;
 box(marker-27,202,54,3,'#ff9255',2);
 if(garage){
 let width=clamp(w*.40,465,580),start=x+width+24,available=r-start;
 rows.forEach((o,i)=>{rowEnter66(i);row64(o,x,221+i*78,width,70);ui.restore()});
 if(!idx){
 let owns=cfg.collection80.includes(cfg.model);
 action64(x,459,width*.56,47,owns?'Убрать с витрины':'На витрину',()=>{
  cfg.collection80=owns?cfg.collection80.filter(i=>i!==cfg.model):[cfg.model,...cfg.collection80].slice(0,8);save()
 });
 action64(x+width*.58,459,width*.42,47,'Мои авто · '+cfg.collection80.length,()=>{
   if(!cfg.collection80.length)return;
   let ids=cfg.collection80;
   popup64({s:'Мои авто',items:ids.map(i=>fleet[i].name),value:max(0,ids.indexOf(cfg.model)),set:i=>{cfg.model=ids[i];save()}})
 });
 for(let i=0;i<8;i++){
 let a=x+(i+.5)*width/8;
 circ(a,551,23,'#'+palette[i].toString(16).padStart(6,'0'),'#ffffff60',2);
 if(!cfg.custom&&i===cfg.paint)circ(a,551,28,null,white,3);
 tap(a-width/16,514,width/8,74,()=>{cfg.paint=i;cfg.custom=false})
 }
 action64(x,609,width,72,'Настроить цвет и полосы',()=>tab64(1))
 }
 if(idx===5)text('Покупки действуют на все машины',x,584,19,muted);
 box(start,555,available,130,gradient(start,555,start,685,'#07101b88','#081222fc'),14);
 text(spec().name,start+17,585,27,white,'left',true,available*.55);
 text(spec().drive+'   /   '+Math.round(spec().limit*3.6)+' км/ч',r-16,585,18,ice64,'right',false,available*.39);
 let z=(available-12)/4;
 ['Спереди','Сбоку','Сзади',zoomLevel===1?'×1.0':zoomLevel===.82?'×1.2':'×1.5'].forEach((v,i)=>action64(start+6+i*z,611,z-5,67,v,()=>{if(i===3)zoomLevel=zoomLevel===1?.82:zoomLevel===.82?.68:1;else garagePreset([PI,PI/2,0][i]-.84)}))
 }else{
 let side=clamp(w*.321,306,480),l=r-side,ww=w-side-21;
 rows.forEach((o,i)=>{rowEnter66(i);row64(o,x,219+i*(rows.length>6?67:79),ww,rows.length>6?60:71);ui.restore()});
 box(l,219,side,465,'#101e32f7',15,border64);
 let title=roadMenu?runs60[cfg.run60]:tabs[idx][0];
 text(roadMenu?'ВАШ ЗАЕЗД':'РАЗДЕЛ   /   '+fmt(idx+1),l+24,256,16,ice64);
 text(title,l+24,306,31,white,'left',false,side-48);
 line(l+24,341,r-24,341,border64);
 if(roadMenu){
 let total=count63(cfg.run60,[4,6,8,2,8,3][cfg.lanes63]);let details=[cfg.tour60?places60[cfg.city60]:zones[cfg.land],['4 полосы','6 полос','8 полос','2 полосы','3–8 полос','3 полосы'][cfg.lanes63]+'   /   '+['Прямая','Плавные','Частые'][cfg.bend63],skyTypes[cfg.highWeather],total?total+' авто   /   '+cfg.trafficSpeed+' км/ч':'Без трафика'];
 details.forEach((s,i)=>text(s,l+24,374+39*i,21,white,'left',false,side-48));
 if(pass82())text('Варзоб через '+(pass82().first/1000).toFixed(1)+' км',l+24,527,17,ice64,'left',false,side-48);
 text(goals60[cfg.run60],l+24,555,18,ice64,'left',false,side-48);
 action64(l+17,587,side-34,80,'НА СТАРТ',()=>start(4),true)
 }else{
 let notes=[['Перемещайте педали','и кнопки в разделе','«Размещение кнопок».'],['Помощники действуют','во всех заездах.'],['Для вида от первого лица','выберите камеру «Салон».'],['Для плавной игры снизьте','разрешение и дальность.'],['Для свечения и теней','выберите среднюю графику','или выше.'],cfg.failure60?['Внешние повреждения','отвечают за вмятины,','фары и детали кузова.']:['Машина защищена.','Чтобы включить урон кузова,','включите повреждения авто.'],['Язык, звук и приборы','сохраняются на устройстве.']][idx];
 if(idx!==0&&idx!==2&&idx!==1)notes.forEach((s,i)=>text(s,l+24,388+37*i,20,muted,'left',false,side-48));
 if(idx===0){
 row64({s:'Возврат',v:cfg.return90,a:['Мягкий','Норма','Быстро'],set:i=>cfg.return90=i},l+7,358,side-14,69);
 text('Держите телефон ровно',l+19,462,17,muted,'left',false,side-38);
 action64(l+16,484,side-32,68,window.SV?.tilt?'Калибровка наклона':'Наклон · Android',()=>{if(window.SV?.tilt){cfg.zero90=SV.tilt();cfg.tiltControl=true;tone(770,.16,.1);rumble(32)}})
 }
 if(idx===1){
 row64({s:'Шоссе',v:cfg.high90,a:['Комфорт','Спорт','Аркада','Экстрим'],set:i=>cfg.high90=i},l+7,348,side-14,65);
 row64({s:'Руль',v:cfg.lock69,a:['Мягкий','Точный','Острый'],set:i=>cfg.lock69=i},l+7,424,side-14,65);
 row64({s:'Дрифт',v:cfg.drift69,a:['Лёгкий','Норма','Спорт'],set:i=>cfg.drift69=i},l+7,500,side-14,65)
 }
 if(idx===2){
 row64({s:'Дистанция',v:cfg.distance90,a:['Ближе','Норма','Дальше'],set:i=>cfg.distance90=i},l+7,354,side-14,62);
 row64({s:'Угол обзора',v:cfg.fov68,a:['−12°','−6°','Стандарт','+6°','+12°'],set:i=>cfg.fov68=i},l+7,424,side-14,65);
 row64({s:'Инерция',v:cfg.head68,a:['Выкл','Норма','Спорт'],set:i=>cfg.head68=i},l+7,500,side-14,65)
 }
 if(idx===6)row64({s:'Заставка',on:!cfg.noIntro66,fn:()=>cfg.noIntro66=!cfg.noIntro66},l+10,491,side-20,74);
 action64(l+17,587,side-34,80,desk64.fromPause?'К меню паузы':'Готово',backGame,true)
 }
 }
 if(desk64.modal){enter66((performance.now()-cine66.dialog)/215,0,26);modal64();ui.restore()}
}
const atlas65=new Image();
atlas65.src='fleet65.webp';
const gallery65={favorites:false,sort:0,swipe:null};
cfg.stars65??=[];
function list65(){
 let a=fleet.filter(c=>!gallery65.favorites||cfg.stars65.includes(c.id));
 if(gallery65.sort===1)a.sort((a,b)=>b.limit-a.limit);
 if(gallery65.sort===2)a.sort((a,b)=>a.name.localeCompare(b.name));
 return a
}
function open65(){
 gallery65.favorites=false;cfg.catalog62=floor(list65().findIndex(c=>c.id===cfg.model)/6);
 change('catalog')
}
function page65(i){section66(Math.sign(i-cfg.catalog62));
 let pages=max(1,Math.ceil(list65().length/6));
 cfg.catalog62=wrap(i,pages);buttonDown={};pad.index=list65().length?1:0
}
function star65(x,y,on){
 ui.beginPath();
 for(let j=0;j<10;j++){
 let a=j*PI/5-PI/2,r=j%2?7.8:16;
 ui.lineTo(x+cos(a)*r,y+sin(a)*r)
 }
 ui.closePath();ui.strokeStyle=on?'#ffcd56':'#e3eafa';ui.lineJoin='round';ui.lineWidth=2.4;
 if(on){ui.fillStyle='#ffcd56';ui.fill()}ui.stroke()
}
function catalog64(x){
 const arr=list65(),pages=max(1,Math.ceil(arr.length/6)),page=clamp(cfg.catalog62||0,0,pages-1);
 const w=(W-2*x-32)/3,h=231,r=W-x;
 box(0,0,W,H,'#08101dfb');backTitle('Выбор машины',x);
 text(String(arr.length),x+388,77,27,ice64,'center',true);
 arr.slice(page*6,page*6+6).forEach((c,j)=>{
 let i=c.id,l=x+j%3*(w+16),y=126+floor(j/3)*245,active=cfg.model===i,mid=l+w/2;
 let over=pad.active&&pad.index===1+2*j||Object.values(buttonDown).some(b=>b.x===l&&b.y===y);
 let highlight=active||over;
 rowEnter66(j);ui.save();box(l,y,w,h,gradient(l,y,l+w,y+h,highlight?'#633123':'#1c3049',highlight?'#a54826':'#394e68','#182438'),15);
 ui.clip();
 for(let k=0;k<3;k++){
 let a=l+w*.53+k*45;ui.beginPath();ui.moveTo(a,y);ui.lineTo(a+30,y);ui.lineTo(a-78,y+163);ui.lineTo(a-108,y+163);ui.closePath();ui.fillStyle='#ffffff0a';ui.fill()
 }
 box(l,y+115,w,52,gradient(l,y+115,l,y+167,'#06102100','#07101c99'));
 ui.beginPath();ui.ellipse(mid,y+134,w*.35,12,0,0,TAU);ui.fillStyle='#07101cac';ui.fill();
 let tw=min(383,w*.96);
 if(atlas65.naturalWidth)ui.drawImage(atlas65,i%6*432,floor(i/6)*216,432,216,mid-tw/2,y+88-tw/4,tw,tw/2);
 box(l,y+163,w,68,'#111d2ff5');
 text(c.name,l+17,y+185,25,white,'left',true,w-135);
 text(c.motor+'    /    '+c.drive,l+18,y+213,16,'#b6cae0');
 text(String(Math.round(c.limit*3.6)),l+w-20,y+188,30,highlight?'#ff9858':ice64,'right',true);
 text('КМ/Ч',l+w-19,y+215,13,muted,'right');
 box(l+12,y+11,active?108:49,29,active?orange:'#091526ca',7);
 text(active?'В ГАРАЖЕ':fmt(i+1),l+(active?66:36),y+26,16,white,'center');
 star65(l+w-31,y+29,cfg.stars65.includes(i));
 ui.restore();
 box(l,y,w,h,'transparent',15,highlight?orange:'#58718a74');
 if(highlight){ui.lineWidth=4;ui.stroke()}
 ui.restore();tap(l,y,w,h,()=>{cfg.model=i;zoomLevel=1;garagePreset(0);change('garage')});
 let b=buttons.at(-1);b.car65=true;
 tap(l+w-64,y,64,60,()=>{
 cfg.stars65=cfg.stars65.includes(i)?cfg.stars65.filter(n=>n!==i):[...cfg.stars65,i];
 page65(min(page,max(0,Math.ceil(list65().length/6)-1)))
 })
 });
 if(!arr.length){
 text('В избранном пока нет машин',W/2,298,32,white,'center');
 text('Нажмите звезду на карточке машины',W/2,351,21,muted,'center');
 action64(W/2-142,406,284,70,'Все машины',()=>{gallery65.favorites=false;page65(0)},true)
 }
 action64(r-541,42,253,65,gallery65.favorites?'Все машины':'Избранное  ·  '+cfg.stars65.length,()=>{gallery65.favorites=!gallery65.favorites;page65(0)},gallery65.favorites);
 action64(r-276,42,276,65,['По номеру','По скорости','По названию'][gallery65.sort],()=>{gallery65.sort=(gallery65.sort+1)%3;page65(0)});
 let bw=82,left=W/2-(pages+2)*bw/2;
 if(pages>1)for(let j=-1;j<=pages;j++){
 let a=left+(j+1)*bw;
 if(j<0||j===pages){let d=j<0?-1:1;box(a,621,73,66,tint64,12,border64);chevron(a+36,654,13,19,d);tap(a,621,73,66,()=>page65(page+d))}
 else action64(a,621,73,66,String(j+1),()=>page65(j),j===page)
 }
}
