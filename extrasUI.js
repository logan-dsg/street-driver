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
 if(layout===1)box(x,33,218,175,gradient(x,33,x,208,'#060f1d24','#060f1d99'),8);else box(x,33,218,175,panelBg,15);
 if(layout===1){
 if(variable80()){
 for(let y=45;y<195;y+=5){
 let g=section80(distanceBase+p.s+(151-y)/.8),b=section80(distanceBase+p.s+(146-y)/.8);
 for(let d of [-1,1])line(x+109+d*g.w*5,y,x+109+d*b.w*5,y+5,'#ffbe69',2);
 for(let j=-3;j<=3;j++)if(abs(g.mid+j*4)<g.w-.6)line(x+109+(g.mid+j*4)*5,y,x+109+(b.mid+j*4)*5,y+5,'#ffffff40',1)
 }
 }else for(let i=0;i<=laneCount63();i++)line(x+25+168*i/laneCount63(),45,x+25+168*i/laneCount63(),195,i===0||i===laneCount63()?'#b5c2d0':'#ffffff38',2);
 for(const group of [traffic,netCars()])for(let a of group){
 let y=151-(a.s-p.s)*.8;
 if(y>49&&y<189)box(x+104+a.x*(variable80()?5:84/half63()),y-7,10,14,a.cop?'#467bff':a.sign===-1?'#ff683f':'#7adcea',2)
 }
 if(landscape()){let b=near81(distanceBase+p.s);if(b&&b.s-p.s<122){let u=x+109+b.x*(variable80()?5:84/half63()),v=151-(b.s-p.s)*.8;circ(u,v,8,b.gold?"#ffb62b":"#0cecff",white,2);line(u-4,v,u+4,v,ink,2);line(u,v-4,u,v+4,ink,2)}}
 circ(x+109+p.x*(variable80()?5:84/half63()),151,7,orange,white);
 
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
