'use strict';
const worldCards58=[
 ['ЯПОНИЯ','Неоновые улицы','city','#15214f','#e25591','#394c88'],
 ['АЛЬПЫ','Высокогорный перевал','snow','#24376a','#d7e0f0','#6b87aa'],
 ['ОАЭ','Пустынный мегаполис','city','#665089','#ffc987','#cc7c69'],
 ['ТАДЖИКИСТАН','Столичный проспект','city','#2f4568','#f0b28c','#9b6763'],
 ['США','Пальмы и океан','coast','#344c84','#f6aa91','#347b8d'],
 ['ГЕРМАНИЯ','Широкая скоростная трасса','fields','#354f5f','#b6cbad','#5d7f67'],
 ['НОРВЕГИЯ','Скалы и фьорд','fjord','#23345b','#b4c7db','#39748c'],
 ['США · НЕВАДА','Неоновый Стрип','vegas','#22163d','#ffae96','#6c3d77'],
 ['ВЕЛИКОБРИТАНИЯ','Нагорье, замки и озёра','scotland','#263d60','#b0c9b9','#488377'],
 ['КИТАЙ','Ночная гавань и высотки','hongkong','#182055','#e281a0','#34598a'],
 ['США · АРИЗОНА','Красные каньоны','arizona','#564466','#ffb67f','#a95846'],
 ['ИСЛАНДИЯ','Базальт и водопады','iceland','#294355','#aec8ce','#536b75'],
 ['ИТАЛИЯ','Серпантин у моря','amalfi','#335581','#ffdcb0','#438982'],
 ['НИДЕРЛАНДЫ','Порт, мосты и краны','rotterdam','#334970','#ffc5a2','#507690']
];
const worldArtCache58=new Map();
function worldCardArt58(id){
 if(worldArtCache58.has(id))return worldArtCache58.get(id);
 const [, ,kind,sky,light,ground]=worldCards58[id];
 const cv=document.createElement('canvas');cv.width=360;cv.height=170;
 const g=cv.getContext('2d'),w=360,h=170;
 let rng=(id+5)*9263;
 const random=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng/4294967296};
 const shape=(c,...ps)=>{g.beginPath();g.moveTo(...ps[0]);for(let i=1;i<ps.length;i++)g.lineTo(...ps[i]);g.closePath();g.fillStyle=c;g.fill()};
 const stroke=(c,n,...ps)=>{g.beginPath();g.moveTo(...ps[0]);for(let i=1;i<ps.length;i++)g.lineTo(...ps[i]);g.strokeStyle=c;g.lineWidth=n;g.lineJoin='round';g.lineCap='round';g.stroke()};
 const rect=(x,y,a,b,c)=>{g.fillStyle=c;g.fillRect(x,y,a,b)};
 const sun=(x,y,r,c,fill=true,th=1)=>{g.beginPath();g.arc(x,y,r,0,Math.PI*2);if(fill){g.fillStyle=c;g.fill()}else{g.strokeStyle=c;g.lineWidth=th;g.stroke()}};
 const grad=g.createLinearGradient(0,0,0,155);grad.addColorStop(0,sky);grad.addColorStop(1,light);rect(0,0,w,h,grad);
 sun(kind==='iceland'?239:275,35,14,'#ffefccac');
 const hill=(peak,base,c,n=8)=>{
  const vs=[[0,h]];for(let i=0;i<=n;i++)vs.push([w*i/n,base-peak*random()]);vs.push([w,h]);shape(c,...vs)
 };
 const water=(x,y,a,b,c)=>{
  rect(x,y,a,b,c);
  for(let i=0;i<28;i++){const X=x+random()*a,Y=y+random()*b;rect(X,Y,Math.min(a-(X-x),5+random()*23),.8,i%3===0?'#f4f1f346':'#cbe9f52c')}
 };
 const trees=(front=false)=>{
  for(let i=0;i<(front?6:17);i++){
   const y=front?108+random()*30:91+random()*13,x=random()*360,r=front?10+random()*12:4+random()*8;
   shape(front?'#263a46':'#4a6669',[x-r*.47,y],[x,y-r],[x+r*.47,y]);rect(x-.8,y,1.6,3,'#6d5756');
  }
 };
 const buildings=(glow,waterfront=false)=>{
  const colors=[sky,'#303b61','#403453','#46516b'];
  const floor=waterfront?110:121;
  for(let i=0,x=-3;i<32&&x<w;i++){
   const b=8+random()*16,T=13+random()*(waterfront?73:45);
   rect(x,floor-T,b,T,colors[i%4]);
   for(let y=floor-T+4;y<floor-3;y+=4)if(random()>.21)rect(x+3,y,b*(.18+random()*.37),1,i%4===0?glow:'#eadabb83');
   if(i%5===0)rect(x+b*.5,floor-T-7,1.2,6,'#fcc5a2');
   x+=b+2+random()*5;
  }
 };
 const road=(vx=184,dip=88,c='#343748',side='#f2af897f')=>{
  shape(c,[vx-7,dip],[vx+7,dip],[w+12,h-2],[w+10,h],[-12,h]);
  stroke(side,1,[vx-7,dip],[20,h]);stroke(side,1,[vx+7,dip],[326,h]);
  for(let q=0;q<7;q++){
   const k=(q/7)**1.7,step=(dip+(h-dip)*k),rx=vx+(170-vx)*k;
   stroke('#fae3b699',.8+2.5*k,[rx,step],[rx-2-5*k,step+2+7*k]);
  }
 };
 if(kind==='city'||kind==='vegas'||kind==='hongkong'){
  hill(21,105,'#777290',9);
  if(kind==='hongkong'){
   buildings('#ff94c8',true);water(0,109,w,61,'#286688');
   shape('#10182f',[207,105],[207,36],[212,26],[223,36],[228,106]);
   stroke('#91efff',1.1,[213,28],[222,52],[211,75],[226,99]);stroke('#91efff',1,[216,27],[214,13]);
   stroke('#f7b57f',1.6,[0,141],[102,138],[209,139],[w,143]);
   shape('#b25858',[229,143],[251,143],[248,147],[235,147]);rect(237,138,9,4,'#ffce88');
  }else{
   buildings(kind==='vegas'?'#ff709e':'#ed98ee');road(175,96);
   if(kind==='vegas'){
    rect(22,49,44,60,'#253155');stroke('#ff6686',2,[29,110],[29,51],[60,51],[60,110]);
    rect(30,54,29,11,'#b4496388');stroke('#ffb487',1.5,[36,60],[54,60]);
    sun(294,65,30,'#ffc88d',false,1.3);
    for(let i=0;i<12;i++){let a=i*Math.PI/6;stroke('#f2a2a38e',.7,[294,65],[294+30*Math.cos(a),65+30*Math.sin(a)]);sun(294+30*Math.cos(a),65+30*Math.sin(a),1.7,i%2?'#ffa4d2':'#ffd3a1')}
    stroke('#b9b0d2',1.7,[283,113],[294,64],[308,113]);
    stroke('#f78dbd',2,[106,80],[113,73],[136,73],[141,80],[137,88],[112,88],[106,80]);rect(122,87,2,22,'#c3a1c3');
   }else if(id===0){
    shape('#c45a79',[55,127],[70,41],[72,30],[75,65],[90,126]);stroke('#ffc88a',2,[70,66],[80,66]);stroke('#ffb194',1,[72,48],[72,22]);
   }else if(id===2){
    shape('#35466a',[258,117],[261,54],[281,54],[281,117]);shape('#546583',[264,55],[268,43],[278,43],[282,56]);stroke('#ffd9b1',1.5,[273,43],[273,25]);
   }else{
    rect(69,77,13,41,'#d4a777');stroke('#ffe2b5',2,[75,76],[75,59]);shape('#da9887',[60,117],[94,117],[91,111],[63,111]);
   }
  }
 }else if(kind==='snow'||kind==='fjord'||kind==='scotland'||kind==='iceland'){
  hill(45,99,kind==='scotland'?'#617b7a':'#778caa');
  const dark=kind==='scotland'?'#38675c':kind==='iceland'?'#394351':'#526784';
  shape(dark,[0,158],[0,86],[42,57],[71,66],[94,54],[131,95],[182,110],[222,84],[252,65],[276,76],[302,59],[360,110],[360,170]);
  if(kind==='snow'){
   shape('#d8e7f1',[14,77],[42,57],[71,66],[94,54],[115,78],[94,70],[83,76],[68,72],[53,79],[41,66]);
   shape('#d8e7f1',[233,77],[252,65],[276,76],[302,59],[325,82],[304,73],[287,86],[277,83],[255,72]);trees();road(180,103);
  }else{
   water(0,110,360,60,ground);
   if(kind==='iceland'){
    shape('#222a34',[0,96],[31,89],[51,73],[102,72],[143,82],[169,99],[170,123],[0,137]);
    for(let i=0;i<9;i++){const x=21+i*14;rect(x,80+(i%4)*4,10,26+(i%3)*6,['#495461','#303845','#64727c'][i%3])}
    shape('#c8ecf5da',[82,76],[94,76],[95,101],[101,132],[77,132],[84,107]);stroke('#e8faffb0',1.4,[87,79],[85,116],[81,131]);sun(88,132,8,'#c7edf15e')
   }else if(kind==='scotland'){
    shape('#5c706b',[0,155],[0,102],[52,94],[119,102],[163,123],[138,154]);
    rect(66,84,39,23,'#4b5555');rect(59,76,12,32,'#465455');rect(92,69,14,36,'#4b5555');
    for(let i=0;i<5;i++)rect(58+i*10,76+(i>2?-7:0),5,4,'#475150');
    rect(78,96,8,12,'#242e38')
   }else{
    for(let i=0;i<5;i++){const x=272+i*15,y=109+i%2*4;rect(x,y,11,7,'#bf7058');shape('#574856',[x-2,y],[x+6,y-6],[x+13,y]);rect(x+3,y+3,1.8,2.3,'#ffe2a9')}
   }
   stroke('#aaaaad',4,[0,157],[48,146],[132,142],[238,145],[w,155]);
   stroke('#484e54',1.4,[0,156],[48,144],[132,140],[238,143],[w,153]);
  }
 }else if(kind==='arizona'){
  const mesas=[[-11,83,100,17],[91,93,82,14],[193,67,113,27],[294,88,85,17]];
  for(let j=0;j<mesas.length;j++){
   const [x,y,b,n]=mesas[j];
   shape(j%2?'#a55653':'#9d4c44',[x,130],[x+10,y+n],[x+26,y],[x+b*.63,y-1],[x+b*.75,y+n*.58],[x+b,129]);
   stroke('#d98765',2,[x+13,y+n+5],[x+b*.63,y+n+3],[x+b*.79,y+n+10]);
   stroke('#a34b407f',4,[x+17,y+n+11],[x+b*.7,y+n+11],[x+b*.93,116]);
  }
  hill(15,128,'#a65e4b',8);road(190,110,'#574349');
  for(const x of [31,74,311,332]){const y=137+random()*19,d=10+random()*13;stroke('#53614d',3,[x,y],[x,y-d]);stroke('#53614d',2,[x,y-d*.54],[x+5,y-d*.73],[x+5,y-d*.86])}
 }else if(kind==='coast'||kind==='amalfi'){
  water(0,81,360,89,ground);
  if(kind==='amalfi'){
   shape('#766d61',[0,163],[0,40],[43,46],[77,39],[107,72],[131,80],[171,108],[185,148],[208,165]);
   for(let i=0;i<20;i++){
    const x=7+i*6+random()*8,t=24+Math.round(i/4)*11+random()*8,b=12+random()*11;
    rect(x,t+12,b,13+random()*16,['#edbd8d','#df9193','#e1c69b','#a7b4ad','#d6ab88'][i%5]);
    shape('#83635d',[x-1,t+12],[x+b*.54,t+7],[x+b+1,t+12]);rect(x+3,t+15,2,3,'#8b6a64');rect(x+8,t+15,2,3,'#8b6a64');
   }
   stroke('#cfad96',8,[0,120],[34,115],[88,124],[125,117],[156,106]);
   stroke('#5e5a61',3,[0,117],[34,112],[88,121],[125,114],[156,103]);
  }else{
   shape('#e8bc9b',[0,105],[115,99],[181,112],[243,135],[360,143],[360,170],[0,170]);road(111,99);
   for(let i=0;i<8;i++){
    const x=161+i*26,y=128+i*2.5,h=16+random()*12;
    stroke('#795b52',2,[x,y],[x+3,y-h]);
    for(const d of [-10,-5,5,10])stroke('#52766c',1.5,[x+3,y-h],[x+3+d*.65,y-h-4],[x+3+d,y-h+1])
   }
  }
 }else if(kind==='rotterdam'){
  buildings('#ffc5a0',true);water(0,108,360,62,ground);
  for(const [x,y] of [[28,88],[72,84],[299,87],[325,94]]){
   stroke('#38415a',3,[x-8,112],[x,y],[x+7,112]);stroke('#e79575',2,[x-4,y],[x+27,y-10]);
   stroke('#636275',1,[x+21,y-8],[x+21,111]);
   rect(x+16,105,12,5,x%2?'#bb746b':'#ecab83')
  }
  stroke('#e4d0bb',2,[175,127],[198,62],[235,126]);
  stroke('#454a67',4,[196,131],[198,61],[203,132]);
  for(let x=139;x<=246;x+=11)stroke('#e5bcaa',.7,[199,67],[x,133]);
  stroke('#a3adc4',4,[0,145],[108,133],[239,133],[360,145]);
  stroke('#364357',3,[0,142],[108,130],[239,130],[360,142]);
 }else{
  hill(34,110,'#7d9a84');hill(22,130,'#58796e');road(186,102);trees();stroke('#c3cbd37c',1,[0,117],[360,116])
 }
 worldArtCache58.set(id,cv);return cv
}
function openWorldPicker58(){
 const selected=Number.isInteger(cfg.city60)&&worldCards58[cfg.city60]&&places60[cfg.city60]?cfg.city60:0;
 const showNew=!cfg.tour60||selected>=7;
 const choices=[selected<7?selected:0,selected>=7?selected:7];
 const page=showNew&&places60[7]?1:0;
 popup64({world58:true,page,selected:choices[page],choices});
}
function worldSelect58(id,startNow){
 if(!Number.isInteger(id)||!worldCards58[id]||!places60[id])return false;
 const oldTour=cfg.tour60,oldCity=cfg.city60;
 cfg.tour60=true;cfg.city60=id;
 if(!save()){cfg.tour60=oldTour;cfg.city60=oldCity;return false}
 close64();
 if(startNow)start(4);
 return true
}
function drawWorldPicker58(m){
 const margin=max(24,min(54,W*.035)),w=W-2*margin,ix=margin+18,inner=w-36;
 const title=['Мировой тур','World Tour','Саёҳати ҷаҳонӣ'][cfg.lang]||'Мировой тур';
 const t=(ru,en,tj)=>[ru,en,tj][cfg.lang]||ru;
 box(margin,24,w,672,'#101727f9',24,'#ffffff31');
 const label=t('ВЫБОР СТАРТОВОЙ ЛОКАЦИИ','CHOOSE YOUR STARTING LOCATION','ИНТИХОБИ ҶОЙИ ОҒОЗ');
 text(label,ix+6,56,16,'#ffae82');
 text(title,ix+6,91,39,white,'left',false,inner-190);
 action64(W-ix-142,50,142,56,t('Назад','Back','Бозгашт'),close64);
 const ids=m.page?[7,8,9,10,11,12,13]:[0,1,2,3,4,5,6];
 const fresh=places60.filter((_,i)=>i>=7&&worldCards58[i]).length;
 const tab=(id)=>{m.page=id;m.selected=places60[m.choices[id]]?m.choices[id]:0;m.error=false};
 action64(ix,126,211,55,t('Новые','New','Нав')+' · '+fresh,()=>tab(1),m.page===1);
 action64(ix+221,126,211,55,t('Знакомые','Classic','Шинос')+' · 7',()=>tab(0),m.page===0);
 text(t('Настройки заезда сохраняются','Keeps current race settings','Танзимоти пойга нигоҳ дошта мешавад'),W-ix-5,155,19,'#b1bfd3','right',false,inner-454);
 const gap=12,card=(inner-3*gap)/4,active=Object.values(buttonDown);
 ids.forEach((id,i)=>{
  const title=places60[id],meta=worldCards58[id];if(!title||!meta)return;
  const a=ix+i%4*(card+gap),y=198+(i>=4?178:0),h=166,sel=m.selected===id;
  const down=active.some(b=>b.x===a&&b.y===y);
  press66(a,y,card,h,down);
  ui.save();ui.beginPath();ui.roundRect(a,y,card,h,16);ui.clip();
  const v=worldCardArt58(id),z=max(card/v.width,h/v.height);
  ui.drawImage(v,a+(card-v.width*z)/2,y+(h-v.height*z)*.30,v.width*z,v.height*z);
  box(a,y+48,card,h-48,gradient(0,y+48,0,y+h,'#0b122000','#0b1320bb','#0b1320fa'));
  box(a+11,y+11,88,22,'#161d31bc',8);
  text(m.page?t('НОВАЯ','NEW','НАВ'):t('КЛАССИКА','CLASSIC','ШИНОС'),a+55,y+22,12,'#fbe2d3','center',false,76);
  text(title,a+14,y+116,24,white,'left',false,card-56);
  text(meta[1],a+14,y+144,16,'#c8d1df','left',false,card-28);
  if(sel){circ(a+card-24,y+24,12,'#ff6b33');strokeWorldCheck58(a+card-24,y+24)}
  ui.restore();
  box(a+1,y+1,card-2,h-2,down?'#ffffff13':'transparent',15,sel?'#ff935c':'#ffffff35');
  ui.restore();tap(a,y,card,h,()=>{m.selected=id;m.choices[m.page]=id;m.error=false});
 });
 const chosen=places60[m.selected]||places60[0];
 const by=608,chooseW=172,startW=236,buttonsX=W-ix-chooseW-startW-gap;
 text(t('СТАРТ','START','ОҒОЗ')+'   /   '+chosen,ix+4,617,20,'#ffad7f','left',false,buttonsX-ix-23);
 text(m.error?t('Не удалось сохранить настройки','Could not save settings','Сабт нашуд'):t('Один тап выбирает карточку','Tap a card to choose','Кортро интихоб кунед'),ix+4,647,17,'#becadd','left',false,buttonsX-ix-23);
 action64(buttonsX,by,chooseW,59,t('Применить','Apply','Сабт'),()=>{m.error=!worldSelect58(places60[m.selected]?m.selected:0,false)});
 action64(buttonsX+chooseW+gap,by,startW,59,t('Начать заезд','Start driving','Оғози пойга'),()=>{m.error=!worldSelect58(places60[m.selected]?m.selected:0,true)},true);
}
function strokeWorldCheck58(x,y){line(x-5,y,x-1,y+4,white,2);line(x-1,y+4,x+6,y-4,white,2)}
