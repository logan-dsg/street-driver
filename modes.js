'use strict';
// Original panoramas, rasterized once and shared across frames and resolutions.
const modeArt=[];
function panorama(id){
 if(modeArt[id])return modeArt[id];
 const image=document.createElement('canvas');image.width=900;image.height=540;
 const g=image.getContext('2d');g.scale(2.25,2.25);
 let seed=17+id;
 function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 function fill(c,...p){
  g.fillStyle=c;g.beginPath();g.moveTo(p[0],p[1]);
  for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);
  g.closePath();g.fill()
 }
 function rect(c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h)}
 function fade(y,end,...colors){
  const grad=g.createLinearGradient(0,y,0,end);
  colors.forEach((c,i)=>grad.addColorStop(i/(colors.length-1),c));return grad
 }
 function disc(c,x,y,r){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
 function glow(x,y,r,c){
  const a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,c);a.addColorStop(1,'transparent');disc(a,x,y,r)
 }
 const city=id===1,alpine=id===2;
 rect(city?fade(0,151,'#0a1034','#4249a4','#f07fa2'):alpine?fade(0,127,'#155478','#67baca','#fcdfbc'):fade(0,134,'#6a364e','#fa7650','#ffce77'),0,0,400,240);
 const sun=city?302:alpine?113:245;
 glow(sun,70,98,city?'#99bfff66':'#ffde9688');disc(city?'#def3ff':'#fff4c7',sun,70,city?18:alpine?26:40);
 for(let i=0;i<33;i++){
  const x=random()*440-40,y=random()*89,w=15+random()*112;
  if(city)disc('#ffffffa0',x,y,.3+random()*.6);
  else fill('#fff3d52b',x,y,x+w,y-4,x+w*.4,y+1)
 }
 if(city){
  for(let n=0;n<3;n++)for(let x=-10;x<400;){
   const w=9+random()*24,h=13+random()*(65+n*14),top=145-h+32*(1-Math.abs(x-210)/210),c=['#615394','#292e66','#111930'][n];
   rect(c,x,top,w,170-top);rect(c,x+w*.3,top-4,w*.4,5);
   rect('#080f2d55',x,top,w*.28,170-top);
   for(let a=x+3;a<x+w-2;a+=5)for(let y=top+5;y<148;y+=6)if(random()<.41)rect(random()>.5?'#ffb2a5':'#83defb',a,y,2.6,1.6);
   if(n===2)rect(x<180?'#35d6f6':'#ff4e85',x+1,top,w-2,1.7);
   x+=w+random()*5
  }
  // A lit crown and tapered mast dominate the skyline.
  fill('#18234c',221,152,230,37,250,37,261,152);
  rect('#94eaff',239,9,1.4,37);rect('#ff5e8c',229,36,22,3);
  for(let j=0;j<15;j++)rect('#65daff',231-j*.38,44+6*j,17+j*.65,1.6);
  for(let d of [-1,1])for(let j=0;j<4;j++){
   let w=38-j*8,x=200+d*(195-j*38),y=26+j*23,c=d===1?'#ff397f':'#58eeff';
   rect('#0d172d',x-w/2,y,w,170-y);rect(c,x-w/2,y,w,2);
   for(let k=0;k<6;k++)rect(c,x-w*.3,y+7+k*w*.41,w*.6,w*.24);
   glow(x,y+22,44,c+'55')
  }
 }else{
  for(let i=0;i<3;i++){
   let points=[-10,170];for(let x=-10;x<420;x+=9)points.push(x,100+15*i+11*Math.sin(x*.045+i)+random()*9);
   fill(alpine?['#76a5bc','#457e97','#29576c'][i]:['#db6951','#9a4150','#552c45'][i],...points,420,170)
  }
  if(alpine){
   for(const [x,y,w,c] of [[25,61,117,'#497993'],[172,52,116,'#598fa8'],[271,18,155,'#366681'],[374,64,128,'#194861']]){
    fill(c,x-w,144,x-w*.4,y+42,x,y,x+w*.33,y+30,x+w,149);
    fill('#13385988',x,y,x+w*.33,y+30,x+w,149,x-12,146,x+w*.12,y+52);
    fill('#e6f5f2',x-w*.4,y+42,x,y,x+w*.33,y+30,x+w*.11,y+20,x+w*.18,y+37,x,y+13,x-w*.19,y+42,x-w*.12,y+26)
   }
   for(let d of [-1,1])for(let i=0;i<83;i++){
    const x=random()*190,h=(1-x/205)*(10+random()*55),u=d>0?x:400-x;
    fill('#0b333e',u-h*.24,150,u,150-h,u+h*.24,150)
   }
  }else{
   for(let i=0;i<30;i++){
    const x=random()*400,h=9+random()*22;rect('#553048',x,138-h,random()*17,h)
   }
   const towers=[[-33,113],[50,35],[142,91],[312,51],[434,107]];
   for(let j=1;j<towers.length;j++){
    const [x,y]=towers[j-1],[end,top]=towers[j];
    g.beginPath();g.moveTo(x,y);
    for(let i=x;i<=end;i++){
     const f=(i-x)/(end-x),h=y+(top-y)*f+4*f*(1-f)*(114-(y+top)/2);
     g.lineTo(i,h);
     if(i%9===0)rect('#502942',i,h,1,129-h)
    }
    g.strokeStyle='#502942';g.lineWidth=1.9;g.stroke()
   }
   for(const [x,y] of towers){
    for(const d of [-1,1])rect('#4a263f',x+5*d-2,y-4,4,143-y);
    rect('#4a263f',x-7,y,14,5);rect('#4a263f',x-7,y+13,14,3)
   }
   rect('#47243a',0,125,400,7)
  }
 }
 const edge=city?'#6cf2ff':alpine?'#d1faf8':'#ffc577';
 rect(city?'#151932':alpine?'#103844':'#45283c',0,145,400,96);
 for(let i=0;i<100;i++){
  const u=i/100,y=141+i,c=alpine?189+Math.sin(u*5.6)*42:200+(city?0:27*u),w=10+320*u;
  rect(city?'#26274c':alpine?'#35616d':'#65405a',c-w,y,2*w,1.1);
  for(let d of [-1,1]){
   rect(edge,c+d*w,y,1+u*6,1.2);
   if(i%29<17)rect('#ffffffb3',c+d*w*.34,y,.7+u*5,1.4);
   rect(city&&d>0?'#ff5297':edge,c+d*w*1.36,y-6,2+u*17,1.1)
  }
 }
 if(city)for(let i=0;i<92;i++)rect(i%2?'#57cdff42':'#fb559b4a',random()*400,145+random()*62,random()*29,1);
 rect(fade(104,236,'#05091300','#070d1880','#070c16fa','#080e18'),0,104,400,138);
 return modeArt[id]=image
}
const modeGlyphs=[
 'M4 15C4 5 12 5 18 15S32 25 32 15 24 5 18 15 4 25 4 15Z',
 'M17 6a12 12 0 1 0 .01 0M14 2h6M17 6V2M17 18l6-6M27 9l2-2',
 'M5 29V5q7-4 14 0t12 0v15q-6 4-12 0t-14 0M5 12q7-4 14 0t12 0M12 4v14M24 7v14',
 'M4 29C5 18 26 24 21 4M13 30C14 22 35 24 29 4M6 16l3-5M11 8l2-4',
 'M3 9h15M7 16h16M3 23h15M23 6l9 10-9 10',
 'M2 7l8 9-8 9M13 7l8 9-8 9M24 7l8 9-8 9',
 'M3 25a15 15 0 1 1 28 0M17 20l9-9M6 18h3M11 10l2 3M18 8v3M26 18h3',
 'M6 26h23v4H6zM9 26l1-11q7-10 15 0l1 11M17 2v3M3 7l3 3M31 7l-3 3M2 18h3M30 18h3'
];
const modeNames=['Свободная езда','На время','Гонка','Дрифт','Драг · 402 м','Драг · 804 м','Радар','Погоня'];
const modeHints=['Без лимита','Один круг','Три соперника','Очки за занос','Короткий спринт','Длинный спринт','Скорость на 1 км','Продержись 60 с'];
const eventIds=[0,1,2,3,5,6,7,8];
function modes64(x){
 const w=W-2*x,gap=16,card=(w-2*gap)/3,small=(w-3*gap)/4;
 box(0,0,W,H,gradient(0,0,0,H,'#15181bef','#080a0dfb'));
 backTitle('Выбор режима',x);
 const step=checkpoint();
 const distance=step?(journeyStarts[step]/1000).toFixed(1):String(journeyLength/1000);
 const route=step?journeyPlaces[step]+' · '+['Продолжить с ','Resume at ','Идома аз '][cfg.lang||0]+distance+(cfg.lang===1?' km':' км'):'Душанбе → Худжанд · 12 км';
 const cards=[['Бесконечное шоссе','Настроить заезд',()=>open64('route')],['Свободный город','Душанбе · Свободная езда',()=>start(9)],['Journey · Северный маршрут',route,()=>start(4,null,true)]];
 const active=Object.values(buttonDown);
 for(let i=0;i<3;i++){
  const a=x+i*(card+gap),y=129,h=253,down=active.some(b=>b.x===a&&b.y===y);
  press66(a,y,card,h,down);
  ui.beginPath();ui.roundRect(a,y,card,h,16);ui.clip();
  const scale=max(card/400,h/240);
  const fallback=panorama(i),photo=typeof photoRouteCard63==='function'&&photoRouteCard63([5,3,3][i],a,y,card,h,i===2);
  if(!photo)ui.drawImage(fallback,a+(card-400*scale)/2,y+(h-240*scale)*.19,400*scale,240*scale);
  box(a,y+86,card,167,gradient(0,y+86,0,y+h,'#080a0c00','#0a0c10c9','#090b0d'));
  driverPanel(a+15,y+13,68,35,i===2);
  text('0'+(i+1),a+49,y+31,19,white,'center',true);
  if(photo)text('КОНЦЕПТ',a+card-16,y+27,12,white,'right',false,86);
  text(upLabel63(cards[i][0]),a+19,y+187,31,white,'left',true,card-84);
  text(cards[i][1],a+19,y+225,17,i===2&&step?mint20:'#d1dce8','left',false,card-80);
  circ(a+card-36,y+205,20,i===0?orange:'#ffffff22');
  chevron(a+card-35,y+205,9,14,1,white,3);
  if(step&&i===2)bar20(a+19,y+157,card-38,journeyStarts[step]/journeyLength,mint20);
  box(a,y,card,h,down?'#ffffff20':'transparent',16,down?white:'#ffffff30');
  ui.restore();tap(a,y,card,h,cards[i][2])
 }
 for(let row=0;row<2;row++){
  const top=426+row*149,color=row?'#ff8756':'#70dff5';
  text(row?'Испытания':'Кольцо',x,top-22,18,color);
  line(x+152,top-22,W-x,top-22,'#ffffff22',1);
  for(let j=0;j<4;j++){
   const i=row*4+j,a=x+j*(small+gap),down=active.some(b=>b.x===a&&b.y===top);
   press66(a,top,small,105,down);
   driverPanel(a,top,small,105,down);
   ui.save();ui.translate(a+15,top+36);ui.strokeStyle=color;ui.lineCap='round';ui.lineJoin='round';ui.lineWidth=2.3;
   if(typeof Path2D!=='undefined'){
    if(typeof modeGlyphs[i]==='string')modeGlyphs[i]=new Path2D(modeGlyphs[i]);
    ui.stroke(modeGlyphs[i])
   }
   ui.restore();
   text(modeNames[i],a+63,top+39,21,white,'left',false,small-78);
   text(modeHints[i],a+63,top+69,16,'#abbacd','left',false,small-78);
   ui.restore();tap(a,top,small,105,()=>start(eventIds[i]))
  }
 }
 tile20(W-x-434,40,195,72,'Карьера',()=>openPage20(0),false,'flag');
 const onlineX=W-x-225;
 tile20(onlineX,40,225,72,'Онлайн · комнаты',()=>openNamedLobby58(),false,'race');
 syncNamedEntry58(onlineX,40+16*(1-out66((performance.now()-transition)/285)),225,72)
}
