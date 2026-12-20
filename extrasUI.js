'use strict';
let levelMsg='',layoutPage='route',prevOptions='home';
const cycleVal=(k,values)=>[values[cfg[k]],d=>cfg[k]=wrap(cfg[k]+d,values.length)];
const toggle=k=>[cfg[k]?'Вкл':'Выкл',()=>cfg[k]=!cfg[k]];
function choice(x,y,w,label,value,fn){
 box(x,y,w,57,panelBg,10,'#ffffff25');
 text(label,x+16,y+29,19,white,'left',false,w*.50);
 text(String(value),x+w*.76,y+29,19,orange,'center',false,w*.28);
 for(let d of [-1,1]){
 let cx=x+w*.76+d*w*.178;chevron(cx,y+29,9,15,d);
 tap(cx-31,y,62,57,()=>{fn(d);save()})
 }
}
function optionList(x,y,w,rows){
 rows.forEach((row,i)=>choice(x,y+i*65,w,...row))
}
function careerMenu(x){drawCareer(x)}
function drivingMap(x){
 let p=player;
 const mx=x+109,my=120,R=87;
 circ(mx,my,R,'#09131ecf');
 ui.save();ui.beginPath();ui.arc(mx,my,R-3,0,TAU);ui.clip();
 if(layout!==1){ui.translate(mx,my);ui.scale(.78,.78);ui.translate(-mx,-my)}
 if(layout===1){
 const scale=.84/(1+min(1.3,abs(p.v)/55)),origin=p.s+distanceBase;
 const yaw=landscape()?yaw63(origin):0,bx=landscape()?bend63(origin):0;
 const bz=landscape()?z70(origin):0,cyaw=cos(yaw),syaw=sin(yaw);
 function center(d){
  if(!landscape())return x+109;
  const curve=(bend63(origin+d)-bx)*cyaw-(z70(origin+d)-bz)*syaw;
  return x+109+60*Math.tanh(curve/45)
 }
 ui.save();ui.beginPath();ui.rect(x,34,218,173);ui.clip();
 let last,prevWidth;
 const step=perfManager.level>=3?8:4;
 for(let y=207;y>=35;y-=step){
  const d=(151-y)/scale,c=center(d),w=half63(p.s+d)*2.65;
  if(last!=null){
   line(last,y+step,c,y,'#273440',w+prevWidth);
   for(let side of [-1,1])line(last+side*prevWidth,y+step,c+side*w,y,'#f8bb69',1.8);
   line(last,y+step,c,y,'#f6a66c',2.5)
  }
  last=c;prevWidth=w
 }
 if(landscape()){
  const first=floor((origin-56/scale)/120),lastTile=floor((origin+116/scale)/120);
  for(let k=first;k<=lastTile;k++){
   const d=120*k-origin;
   if(cfg.events63&&wrap(k,11)===4){
    for(let j=9;j<=105;j+=12){
     const xx=center(d+j)+2.65*(half63(p.s+d+j)-1),yy=151-(d+j)*scale;
     line(xx-3,yy+2,xx+3,yy-2,'#ff9d42',3)
    }
   }
   if(!isJourney()||k<0||k>100)continue;
   if(k%20===0&&k>0){
    const xx=center(d),yy=151-d*scale,w=half63(p.s+d)*2.65;
    line(xx-w,yy,xx+w,yy,k===100?white:mint20,3);
    for(let j=-w;j<w;j+=9)line(xx+j,yy,xx+j+4,yy,'#111923',3)
   }
   if(k%20===19){
    const xx=center(d+62)+2.65*half63(p.s+d+62)+10,yy=151-(d+62)*scale;
    box(xx-7,yy-9,14,18,'#12694f',3);
    text('АЗС',xx,yy,9,white,'center',false,14)
   }
  }
 }
 for(const group of [traffic,netCars()])for(const a of group){
  const d=a.s-p.s,y=151-d*scale;
  if(y>35&&y<207)circ(center(d)+2.65*a.x,y,group===traffic?4:7,group===traffic?(a.sign===-1?'#ff8055':'#c4d5df'):'#43e6ad')
 }
 if(landscape()){
  const b=near81(origin);
  if(b)circ(center(b.s-p.s)+2.65*b.x,151-(b.s-p.s)*scale,5,b.gold?'#ffba45':ice25,white)
 }
 ui.translate(x+109+2.65*p.x,151);ui.rotate(p.yaw);
 line(-6,6,0,-8,orange,4);line(0,-8,6,6,orange,4);ui.restore();

 }else{
 let cx=x+109,cy=117;
 for(let i=-5;i<=5;i++){
 line(cx-74,cy+i*14.8,cx+74,cy+i*14.8,'#ffffff39',1.8);line(cx+i*14.8,cy-74,cx+i*14.8,cy+74,'#ffffff39',1.8)
 }
 let px=cx+p.x*.123,py=cy-p.s*.123,dx=cx+sites[point][1]*.123,dy=cy-sites[point][2]*.123;
 let vx=abs(p.x-Math.round(p.x/120)*120)<abs(p.s-Math.round(p.s/120)*120);line(px,py,vx?px:dx,vx?dy:py,'#f57836',3);line(vx?px:dx,vx?dy:py,dx,dy,'#f57836',3);circ(dx,dy,5,orange,white);
 ui.save();ui.translate(px,py);ui.rotate(p.yaw);line(0,4,0,-8,white,4);line(-4,-3,0,-8,white,3);line(4,-3,0,-8,white,3);ui.restore();
 tap(x,33,218,175,()=>change('map'))
 }
 ui.restore();circ(mx,my,R,null,'#ffffff55',1.5)
}
function bigMap(){
 box(0,0,W,H,'#070d19ed');
 backTitle('Карта города',54);
 let cx=W*.33,cy=401;
 for(let i=-5;i<=5;i++){
 line(cx-255,cy+i*51,cx+255,cy+i*51,'#516072',9);line(cx+i*51,cy-255,cx+i*51,cy+255,'#516072',9)
 }
 sites.forEach(([n,x,z],i)=>{
 let y=105+i*63;
 circ(cx+x*.425,cy-z*.425,14,i===point?orange:'#112544',white);text(''+(i+1),cx+x*.425,cy-z*.425,14,white,'center');
 btn(W*.60,y,W*.35,54,(i+1)+'   '+n,()=>{point=i;resume()},point===i)
 });
 circ(cx+player.x*.425,cy-player.s*.425,8,'#56eff8',white)
}
function statusLine(){
 switch(mode){
 case 4:return (max(0,distanceBase+player.s)/1000).toFixed(2)+' КМ   /   '+zoneLabel(zoneAt(distanceBase+player.s)).toUpperCase();
 case 8:return 'ОТРЫВ   '+Math.ceil(60-time)+' с    •    ЗАХВАТ '+Math.round(escapeTime*100/3)+'%';
 case 9:return sites[point][0]+'   '+Math.round(siteDist())+' м';
 case 10:return net.text||'804 м';
 default:return Math.round(player.s)+' / '+(mode===5?402:mode===7?1000:804)+' М'
 }
}
function photoUI(){
 if(!cfg.clean){
 photoBar62();btn(30,35,212,57,'Назад',backGame);
 btn(W-252,35,222,57,'Скрыть UI',()=>cfg.clean=true);
 choice(30,625,340,'Фильтр',...cycleVal('grade62',['Ориг.','Тепло','Холод','Ч/Б','Неон']));
 choice(W-370,625,340,'Свет',...cycleVal('exp62',['70%','85%','100%','115%','130%']));
 choice(W/2-202,625,404,'Расстояние',photoZoom.toFixed(1),d=>photoZoom=clamp(photoZoom+d*.5,3.9,14))
 }
}
function rumble(ms){if(cfg.vibrate&&window.SV)SV.pulse(ms)}
let moving=null;
function editor(){
 box(0,0,W,H,'#070d19e5');
 btn(48,46,232,62,'Назад',backGame);
 let x=max(35,W*.035);
 text('СХЕМА УПРАВЛЕНИЯ',W/2,150,33,white,'center');
 text(''+(['Удерживайте стрелки или проведите от одной к другой.','Вращайте обод пальцем. Отпустите для возврата в центр.','Перемещайте ползунок влево и вправо. Отпустите для возврата.'][cfg.touchMode])+'',W/2,212,21,white,'center',false,W-100);
 text('Удерживайте фары или гудок слева. Задний обзор — справа над газом.',W/2,240,20,muted,'center',false,W-100);
 const n=buttons.length;
 quick34(x,player);pedals34(x);buttons.length=n;holds.length=0;
 text('Поворот',steeringCenter(x),439,21,white,'center');
 text('Тормоз',W-x-258,538,17,white,'center');
 text('Газ',W-x-87,694,17,white,'center')
}

function seatSettings(x){
 backTitle('Салон и обзор',x);
 const step=(field,cm)=>[(cfg[field]>0?'+':'')+(cfg[field]*cm).toFixed(1)+' см',d=>cfg[field]=clamp(cfg[field]+d,-3,3)];
 optionList(x,145,683,[
 ['Высота посадки',...step('seatY',1.8)],
 ['Сдвиг вперёд',...step('seatZ',2.5)],
 ['Свайп вправо',cfg.dragCabin?'Тянуть кадр':'Взгляд вправо',()=>cfg.dragCabin=!cfg.dragCabin],
 ['Зеркала',...toggle('rearMirror')],['Минимальный интерфейс',...toggle('cleanDriver')]
 ]);
 btn(x,492,334,64,'Сбросить посадку',()=>{cfg.seatY=cfg.seatZ=0});
 btn(x+350,492,333,64,'Включить салон',()=>{cfg.cam=3;resetCam();if(prevOptions==='pause')resume();else home()},true);
 text('«Тянуть кадр» — салон движется за пальцем. Правый стик всегда задаёт направление взгляда.',x,616,19,white,'left',false,W-2*x)
}
