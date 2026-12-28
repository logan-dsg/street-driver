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
 const p=player,mx=x+109,my=120,R=87;
 const world=layout===1&&landscape(),origin=p.s+(layout===1?distanceBase:0);
 const guide=world?yaw63(origin):0,heading=guide+p.yaw;
 const ownHeading=(cfg.minimap54??0)!==1;
 const scale=layout===1?.76/(1+min(1.25,abs(p.v)/57)):.37/(1+min(.62,abs(p.v)/80));
 const map=hudMapFrame54(p,layout,ownHeading?heading:0,scale);
 const c=cos(map.heading),s=sin(map.heading),k=map.scale;
 const bx=world?bend63(origin):0,bz=world?z70(origin):origin;
 const playerX=layout===1?bx+cos(guide)*p.x:p.x,playerZ=layout===1?bz-sin(guide)*p.x:p.s;
 const anchorY=my+(ownHeading?20:0);
 const mapX=(x,z)=>mx+((x-playerX)*c-(z-playerZ)*s)*k;
 const mapY=(x,z)=>anchorY-((x-playerX)*s+(z-playerZ)*c)*k;
 const land=['#19242e','#26312f','#3a322a','#23382f','#343b30'];
 circ(mx,my,R,world?land[zoneAt(origin)]||land[0]:land[0]);
 ui.save();ui.beginPath();ui.arc(mx,my,R-3,0,TAU);ui.clip();
 ui.lineCap='round';ui.lineJoin='round';
 if(layout===1){
  const reach=(R+28)/k,lo=origin-reach,hi=origin+reach,n=perfManager.level>=3?18:30;
  // Exact lateral road edges and world-space centreline, the same parameters
  // sampled by highwayMesh63 and road(), without compressing hard curves.
  const stations=[];
  for(let i=0;i<=n;i++){
   const a=lo+(hi-lo)*i/n,b=world?yaw63(a):0;
   stations.push({a,x:world?bend63(a):0,z:world?z70(a):a,c:cos(b),s:sin(b),w:half63(a-distanceBase)});
  }
  function project(row,d){
   const x=row.x+row.c*d,z=row.z-row.s*d;
   return [mapX(x,z),mapY(x,z)]
  }
  function waterAt(row){
   if(!world)return null;
   if(typeof routeWater==='function'){
    const bands=routeWater(row.a);
    if(bands?.length)return bands
   }
   if(extraTour58())return null;
   // Use the actual rendering shoreline in lane-local coordinates.
   const centre=floor(row.a/120)*120+60,coast=typeof coastLandline56==='function';
   if(coast&&visualWeights31(centre)[4]>.18)return [[row.w+coastLandline56(centre)-10,row.w+388]];
   return !coast&&zoneAt(centre)===4?[[row.w+13,row.w+388]]:null
  }
  function projectBank(row,d){
   // Decorative stations outside the carriageway retain their extra width.
   const t=clamp(d,-row.w-11,row.w+11),x=row.x+d+t*(row.c-1),z=row.z-t*row.s;
   return [mapX(x,z),mapY(x,z)]
  }
  const bands=stations.map(waterAt);
  const nBands=bands.reduce((n,row)=>max(n,row?.length??0),0);
  function paintBand(j,from,to){
   if(to<=from)return;
   ui.beginPath();ui.moveTo(...projectBank(stations[from],bands[from][j][0]));
   for(let i=from+1;i<=to;i++)ui.lineTo(...projectBank(stations[i],bands[i][j][0]));
   for(let i=to;i>=from;i--)ui.lineTo(...projectBank(stations[i],bands[i][j][1]));
   ui.closePath();ui.fillStyle='#26728a';ui.fill()
  }
  // One polygon per continuous visible bank, so antialiasing cannot expose
  // hairline gaps at the edges of independently painted sections.
  for(let j=0;j<nBands;j++){
   let begin=-1;
   for(let i=0;i<=stations.length;i++){
    if(bands[i]?.[j]){if(begin<0)begin=i}
    else if(begin>=0){paintBand(j,begin,i-1);begin=-1}
   }
  }
  ui.beginPath();ui.moveTo(...project(stations[0],-stations[0].w));
  for(const row of stations)ui.lineTo(...project(row,-row.w));
  for(let i=stations.length-1;i>=0;i--)ui.lineTo(...project(stations[i],stations[i].w));
  ui.closePath();ui.fillStyle='#101820';ui.fill();
  function strokeRoad(offset,color,width,from=lo,to=hi){
   ui.beginPath();let begun=false;
   for(const row of stations){
    if(row.a<from||row.a>to)continue;
    const q=project(row,offset*row.w);
    if(begun)ui.lineTo(...q);else ui.moveTo(...q);
    begun=true
   }
   ui.strokeStyle=color;ui.lineWidth=width;ui.stroke()
  }
  strokeRoad(-1,'#778794',1.2);strokeRoad(1,'#778794',1.2);
  strokeRoad(0,'#607f7a',1);
  strokeRoad(0,'#68eccc',2.5,origin-4,hi);
  function mark(a,x,r,color,edge){
   if(abs(a-origin)>reach)return;
   const b=world?yaw63(a):0,xx=(world?bend63(a):0)+cos(b)*x,zz=(world?z70(a):a)-sin(b)*x;
   const px=mapX(xx,zz),py=mapY(xx,zz);
   if((px-mx)**2+(py-my)**2<(R-2)**2)circ(px,py,r,color,edge)
  }
  for(const a of traffic)mark(a.s+distanceBase,a.x,3,a.sign===-1?'#ff8055':'#c4d5df');
  for(const a of netCars())mark(a.s+distanceBase,a.x,5,'#43e6ad');
  if(world){
   const b=near81(origin);
   if(b)mark(b.m,b.x,4,b.gold?'#ffba45':ice25,white);
   if(isJourney()){
    const next=(typeof journeyStarts!=='undefined'?journeyStarts[stageAt(origin)+1]??journeyLength:(stageAt(origin)+1)*stageLength);
    mark(next,0,6,white,orange);
   }
   if(cfg.events63){
    for(let t=floor(lo/120);t<=floor(hi/120);t++)if(wrap(t,11)===4)mark(t*120+55,half63(t*120+55-distanceBase)-1,3.5,'#ff9d42');
   }
  }
 }else{
  for(let i=-5;i<=5;i++){
   const q=i*120,a=-600,b=600;
   line(mapX(a,q),mapY(a,q),mapX(b,q),mapY(b,q),'#ffffff39',2);
   line(mapX(q,a),mapY(q,a),mapX(q,b),mapY(q,b),'#ffffff39',2)
  }
  const [,destX,destZ]=sites[point];
  const xFirst=abs(p.x-Math.round(p.x/120)*120)<abs(p.s-Math.round(p.s/120)*120);
  const tx=xFirst?p.x:destX,tz=xFirst?destZ:p.s,dx=mapX(destX,destZ),dy=mapY(destX,destZ);
  line(mx,anchorY,mapX(tx,tz),mapY(tx,tz),'#68eccc',3);
  line(mapX(tx,tz),mapY(tx,tz),dx,dy,'#68eccc',3);
  circ(dx,dy,5,orange,white);
  tap(x,33,218,175,()=>change('map'))
 }
 ui.save();ui.translate(mx,anchorY);ui.rotate(heading-map.heading);
 ui.beginPath();ui.moveTo(0,-9);ui.lineTo(6,7);ui.lineTo(0,4);ui.lineTo(-6,7);ui.closePath();
 ui.fillStyle=orange;ui.fill();ui.strokeStyle=white;ui.lineWidth=1.15;ui.stroke();ui.restore();
 ui.restore();circ(mx,my,R,null,'#ffffff55',1.5)
}
function closeRaceMap54(){
 if(prev==='pause')change('pause');else resume()
}
function bigMap(){
 if(layout===2){cityMap54();return}
 const x=max(48,W*.045),w=W*.59-x,side=x+w+20,sw=W-side-x;
 box(0,0,W,H,'#070d19cf');
 backTitle('Карта маршрута',x);
 const touring=isJourney(),now=layout?max(0,distanceBase+player.s):wrap(player.s);
 const length=touring?(typeof journeyLength!=='undefined'?journeyLength:journeyPlaces.length*stageLength):lengthM;
 const from=touring||!layout?0:max(0,now-420),end=touring||!layout?length:from+1800;
 const count=touring?160:96;
 const world=m=>layout?(landscape()?[z70(m),bend63(m)]:[m,0]):[xyz(m)[0],-xyz(m)[2]];
 let coords=[],left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity;
 for(let i=0;i<=count;i++){
  const m=mix(from,end,i/count),v=world(m);coords.push(v);
  left=min(left,v[0]);right=max(right,v[0]);top=min(top,v[1]);bottom=max(bottom,v[1])
 }
 box(x,142,w,505,'#142234d9',18,'#ffffff30');box(side,142,sw,505,'#142234d9',18,'#ffffff30');
 const scale=min((w-70)/max(1,right-left),423/max(1,bottom-top));
 const project=([u,v])=>[x+w*.5+(u-(right+left)*.5)*scale,394+(v-(bottom+top)*.5)*scale];
 for(let k=1;k<7;k++)line(x+20+k*(w-40)/7,174,x+20+k*(w-40)/7,616,'#8491a128',1.1);
 for(let k=1;k<8;k++)line(x+20,174+k*442/8,x+w-20,174+k*442/8,'#8491a128',1.1);
 ui.save();ui.lineJoin='round';ui.lineCap='round';
 ui.beginPath();for(let i=0;i<coords.length;i++){
  const [u,v]=project(coords[i]);if(i)ui.lineTo(u,v);else ui.moveTo(u,v)
 }
 ui.strokeStyle='#090f19';ui.lineWidth=13;ui.stroke();ui.strokeStyle='#f5aa73';ui.lineWidth=5;ui.stroke();
 if(touring){
  const starts=typeof journeyStarts!=='undefined'?journeyStarts:journeyPlaces.map((_,i)=>i*stageLength),current=stageAt(now);
  text('КОНТРОЛЬНЫЕ ТОЧКИ',side+22,180,18,'#ffa575','left',false,sw-44);
  journeyPlaces.forEach((name,i)=>{
   const y=228+i*51,mark=starts[i];
   const [u,v]=project(world(mark));
   circ(u,v,6,i===current?orange:'#7196ad','#0b1521',2.5);
   if(i===current)box(side+12,y-22,sw-24,43,'#633a2d',8);
   text(name,side+25,y,20,i===current?'#ffd1b7':white,'left',false,sw-133);
   text((mark/1000).toFixed(1)+' км',side+sw-21,y,17,muted,'right')
  });
  text('До финиша  '+(max(0,end-now)/1000).toFixed(2)+' км',side+22,598,23,white,'left',false,sw-44)
 }else{
  text(layout?'УЧАСТОК ШОССЕ':'КОЛЬЦЕВАЯ ТРАССА',side+24,189,19,'#ffa575','left',false,sw-48);
  text(layout?(now/1000).toFixed(2)+' км':(lengthM/1000).toFixed(2)+' км',side+24,244,38,white,'left',false,sw-44);
  text(layout?'Пройдено от старта':'Длина круга',side+24,284,19,muted);
  if(layout&&landscape())text(zoneLabel(zoneAt(now)),side+24,342,22,white,'left',false,sw-44)
 }
 const [px,py]=project(world(clamp(now,from,end)));
 circ(px,py,10,'#44dff9','#0b1521',3);
 ui.restore();
}
function cityMap54(){
 box(0,0,W,H,'#070d19da');
 backTitle('Карта города',54);
 let cx=W*.33,cy=401;
 for(let i=-5;i<=5;i++){
 line(cx-255,cy+i*51,cx+255,cy+i*51,'#516072',9);line(cx+i*51,cy-255,cx+i*51,cy+255,'#516072',9)
 }
 sites.forEach(([n,x,z],i)=>{
 let y=113+i*62;
 circ(cx+x*.425,cy-z*.425,14,i===point?orange:'#112544',white);text(''+(i+1),cx+x*.425,cy-z*.425,14,white,'center');
 btn(W*.60,y,W*.35,54,(i+1)+'   '+n,()=>{point=i;closeRaceMap54()},point===i)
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
// Street Photo: export the actual rendered scene, never the HUD or a concept image.
const photoRatios65=[16/9,4/3,1];
const photo65={aspect:0,grid:false,signature:false,grade:null,ev:0,queued:false,busy:false,url:null,serial:0,message:''};
function photoCrop65(w,h,aspect){
 const r=photoRatios65[aspect]||photoRatios65[0];
 const cw=Math.max(1,Math.min(w,Math.round(h*r))),ch=Math.max(1,Math.min(h,Math.round(w/r)));
 return {x:Math.floor((w-cw)/2),y:Math.floor((h-ch)/2),w:cw,h:ch}
}
function resetPhoto65(){
 photo65.serial++;photo65.queued=photo65.busy=false;
 if(photo65.url)URL.revokeObjectURL(photo65.url);
 Object.assign(photo65,{url:null,message:'',grade:null,ev:0,aspect:0,grid:false,signature:false})
}
function requestPhoto65(){
 if(state!=='photo'||photo65.busy||photo65.queued)return;
 photo65.queued=true;photo65.message='Подготовка снимка…'
}
function photoLocation65(){
 return landscape()?String(zoneLabel(zoneAt(player.s+distanceBase))||'Street Driver'):'Street Driver'
}
function capturePhoto65(){
 if(!photo65.queued)return;
 photo65.queued=false;
 if(state!=='photo')return;
 const serial=++photo65.serial;photo65.busy=true;
 const fail=()=>{if(serial===photo65.serial){photo65.busy=false;photo65.message='Не удалось создать снимок. Повторите.'}};
 try{
  const crop=photoCrop65(view.width,view.height,photo65.aspect);
  if(view.width<2||view.height<2)throw Error('Frame unavailable');
  const canvas=document.createElement('canvas');
  canvas.width=crop.w;canvas.height=crop.h;
  const ctx=canvas.getContext('2d');
  if(!ctx)throw Error('Canvas unavailable');
  // Called in the same frame, after the WebGL post-pass and before the HUD.
  ctx.drawImage(view,crop.x,crop.y,crop.w,crop.h,0,0,crop.w,crop.h);
  if(photo65.signature){
   const size=Math.max(12,Math.round(crop.h*.036)),margin=Math.round(crop.h*.038);
   ctx.font='600 '+size+'px system-ui, sans-serif';ctx.textBaseline='bottom';
   ctx.shadowColor='rgba(0,0,0,.85)';ctx.shadowBlur=size*.45;
   ctx.fillStyle='#ff782e';ctx.fillText('STREET PHOTO',margin,crop.h-margin-size*1.35,crop.w-margin*2);
   ctx.fillStyle='#fff';ctx.fillText(photoLocation65(),margin,crop.h-margin,crop.w-margin*2)
  }
  canvas.toBlob(blob=>{
   if(serial!==photo65.serial||state!=='photo')return;
   if(!blob){fail();return}
   try{
    const url=URL.createObjectURL(blob);
    if(photo65.url)URL.revokeObjectURL(photo65.url);
    photo65.url=url;photo65.busy=false;photo65.message='Готово · '+crop.w+' × '+crop.h;
   }catch{fail()}
  },'image/png')
 }catch{fail()}
}
function savePhoto65(){
 if(state!=='photo'||!photo65.url)return;
 const a=document.createElement('a');a.href=photo65.url;
 a.download='StreetPhoto-'+new Date().toISOString().replace(/[:.]/g,'-')+'.png';
 a.click()
}
function photoChip65(x,y,w,h,label,fn,active=false){
 box(x,y,w,h,active?'#a8491cdb':'#121519d9',9,active?'#ff782e':'#ffffff44');
 text(label,x+w/2,y+h/2,19,white,'center',false,w-12);
 tap(x,y,w,h,fn)
}
function photoUI(){
 if(cfg.clean)return;
 const crop=photoCrop65(view.width,view.height,photo65.aspect);
 const x=crop.x*W/view.width,y=crop.y*H/view.height,w=crop.w*W/view.width,h=crop.h*H/view.height;
 // Frame guides follow actual pixel dimensions, including ultrawide phones.
 if(x>0){box(0,0,x,H,'#06080ab5');box(x+w,0,W-x-w,H,'#06080ab5')}
 if(y>0){box(x,0,w,y,'#06080ab5');box(x,y+h,w,H-y-h,'#06080ab5')}
 if(photo65.grid){
  for(let i=1;i<3;i++){line(x+w*i/3,y,x+w*i/3,y+h,'#ffffff65',1);line(x,y+h*i/3,x+w,y+h*i/3,'#ffffff65',1)}
  box(x+1,y+1,w-2,h-2,'transparent',0,'#ffffff55')
 }
 photoBar62();
 photoChip65(24,35,120,57,'‹  Назад',backGame);
 text('STREET PHOTO',24,116,22,white);
 photoChip65(W-204,35,180,57,'Скрыть UI',()=>cfg.clean=true);
 const bottom=H-74,bx=20,bw=W-40,gap=8;
 box(10,H-149,W-20,139,'#101215dd',16,'#ffffff26');
 // Second row matches the compact camera reference: ratio, grid, exposure, signature, shutter, download.
 const weights=[1,1,1,1.18,.8,1.1,.8,1.45,1.4,1.42],sum=weights.reduce((a,b)=>a+b,0),unit=(bw-gap*(weights.length-1))/sum;
 let px=bx,i=0;
 const chip=(label,fn,active=false)=>{const ww=weights[i++]*unit;photoChip65(px,bottom,ww,55,label,fn,active);px+=ww+gap};
 ['16:9','4:3','1:1'].forEach((label,j)=>chip(label,()=>photo65.aspect=j,photo65.aspect===j));
 chip('Сетка',()=>photo65.grid=!photo65.grid,photo65.grid);
 chip('−',()=>photo65.ev=Math.max(-4,photo65.ev-1));
 chip((photo65.ev>0?'+':'')+(photo65.ev*.25).toFixed(2)+' EV',()=>photo65.ev=0,photo65.ev!==0);
 chip('+',()=>photo65.ev=Math.min(4,photo65.ev+1));
 chip('Подпись',()=>photo65.signature=!photo65.signature,photo65.signature);
 chip(photo65.busy||photo65.queued?'…':'●  Снимок',requestPhoto65,true);
 chip(photo65.url?'↓ Скачать':'Нет фото',savePhoto65,!!photo65.url);
 const rowY=H-139,third=(bw-2*gap)/3,filters=['Оригинал','Тепло','Холод','Ч/Б','Неон','Кино','Альпы'];
 const filter=photo65.grade??cfg.grade62;
 photoChip65(bx,rowY,third,52,'Фильтр · '+filters[filter],()=>photo65.grade=(filter+1)%filters.length,filter!==0);
 photoChip65(bx+third+gap,rowY,third*.47,52,'− Зум',()=>photoZoom=clamp(photoZoom-.5,3.9,14));
 photoChip65(bx+third+gap+third*.47+gap,rowY,third*.53-gap,52,'+ '+photoZoom.toFixed(1),()=>photoZoom=clamp(photoZoom+.5,3.9,14));
 text(photo65.message||'Сохраняется настоящий кадр без интерфейса',bx+2*(third+gap)+14,rowY+26,18,white,'left',false,third-26)
}
function rumble(ms){if(cfg.vibrate&&window.SV)SV.pulse(ms)}
let moving=null,currentControl58='gas',layoutControls58=[];
const controlLabels58=Object.freeze({
 left:'Поворот влево',right:'Поворот вправо',wheel:'Руль',slider:'Ползунок',
 gas:'Газ',cruise34:'Полгаза',brake:'Тормоз',hand:'Ручник',nitro:'Нитро',beam:'Дальний свет',
 horn:'Гудок',rear:'Задний обзор',signalLeft:'Левый поворотник',signalRight:'Правый поворотник',
 hazard:'Аварийка',shiftDown:'Передача −',shiftUp:'Передача +'
});
function layoutData58(){
 if(!cfg.controlLayout58||typeof cfg.controlLayout58!=='object'||Array.isArray(cfg.controlLayout58))cfg.controlLayout58={};
 return cfg.controlLayout58
}
function updateControl58(id,patch){
 if(!Object.hasOwn(controlLabels58,id))return;
 const all=layoutData58(),old=controlPreference58(id)||{};
 all[id]={...old,...patch};
}
function editorArea58(){const zoom=.72;return {zoom,left:W*(1-zoom)/2,top:105}}
function editPoint58(x,y){const a=editorArea58();return [(x-a.left)/a.zoom,(y-a.top)/a.zoom]}
function startControlEdit58(id,x,y){
 if(moving)return false;
 const [sx,sy]=editPoint58(x,y);
 let t=null,dist=Infinity;
 for(const g of layoutControls58){
  const d=Math.hypot(sx-g.cx,sy-g.cy);
  if(abs(sx-g.cx)<=g.w/2&&abs(sy-g.cy)<=g.h/2&&d<dist){t=g;dist=d}
 }
 if(!t)return false;
 currentControl58=t.id;
 moving={id,key:t.id,g:t,sx,sy,original:controlPreference58(t.id),changed:false};
 clearInput();return true
}
function moveControlEdit58(x,y){
 if(!moving)return;
 const [sx,sy]=editPoint58(x,y),m=moving;
 if(!m.changed&&Math.hypot(sx-m.sx,sy-m.sy)<5)return;
 m.changed=true;
 updateControl58(m.key,{x:clamp((m.g.cx+sx-m.sx)/W,0,1),y:clamp((m.g.cy+sy-m.sy)/H,0,1)})
}
function finishControlEdit58(commit){
 const m=moving;moving=null;
 if(!m||!m.changed)return;
 if(commit)save();
 else if(m.original)layoutData58()[m.key]=m.original;
 else delete layoutData58()[m.key]
}
function cycleControl58(d){
 if(!layoutControls58.length)return;
 const i=layoutControls58.findIndex(g=>g.id===currentControl58);
 currentControl58=layoutControls58[wrap(max(0,i)+d,layoutControls58.length)].id
}
function sizeControl58(d){
 const size=controlPreference58(currentControl58)?.s,old=Number.isFinite(size)?size:1;
 updateControl58(currentControl58,{s:clamp(Math.round((old+d*.10)*100)/100,.70,1.55)});save()
}
function editor(){
 const x=max(35,W*.035),mid=W/2,preview=editorArea58();
 box(0,0,W,H,'#070d19e5');
 action64(40,21,165,57,'Готово',backGame,true);
 text('РАССТАНОВКА УПРАВЛЕНИЯ',mid,41,28,white,'center',false,W-780);
 text('Коснись кнопки и перетащи. Скрытые кнопки остаются пунктиром.',mid,79,19,muted,'center',false,W-144);
 action64(W-330,21,56,57,'‹',()=>cycleControl58(-1));
 action64(W-265,21,56,57,'›',()=>cycleControl58(1));
 action64(W-199,21,159,57,['Кнопки','Руль','Ползунок'][cfg.touchMode]||'Кнопки',()=>{finishControlEdit58(true);clearInput();cfg.touchMode=wrap((cfg.touchMode??0)+1,3);save()});
 ui.save();
 ui.translate(preview.left,preview.top);ui.scale(preview.zoom,preview.zoom);
 box(0,0,W,H,'#0d1925ef',15,'#ffffff44');
 box(0,0,W,102,'#0a121cb0',10);
 line(0,102,W,102,'#ffffff22',1.7);
 text('ЗОНА ПРИБОРОВ И МЕНЮ',mid,54,19,muted,'center');
 // Shared painting code collects hit geometry but never registers or activates
 // driving actions in the editor.
 controlPreview58=[];
 try{quick34(x,player);manualControls58(x,true);pedals34(x);layoutControls58=controlPreview58}
 finally{controlPreview58=null}
 let g=layoutControls58.find(t=>t.id===currentControl58);
 if(!g){g=layoutControls58.find(t=>t.id==='gas')||layoutControls58[0];if(g)currentControl58=g.id}
 for(const h of layoutControls58){
  const selected=h===g;
  if(h.hidden){box(h.x,h.y,h.w,h.h,'#070d19dd',12);ui.setLineDash([8,6])}
  if(h.hidden||selected)box(h.x+1,h.y+1,h.w-2,h.h-2,'transparent',11,selected?'#ff9866':'#728098');
  ui.setLineDash([]);
  if(h.hidden)text('СКРЫТА',h.cx,h.cy,19,selected?'#ff9866':muted,'center',false,h.w-6)
 }
 ui.restore();
 if(!g)return;
 const y=648, gap=9, widths=[84,84,164,166,164],total=widths.reduce((a,b)=>a+b,0)+4*gap;
 const name=controlLabels58[g.id],left=W-39-total;
 text(name+'  ·  '+Math.round(g.size*100)+'%',43,y+26,23,white,'left',false,left-57);
 const entries=[
  ['−',()=>sizeControl58(-1)],
  ['+',()=>sizeControl58(1)],
  [g.hidden?'Показать':'Скрыть',()=>{updateControl58(g.id,{hidden:!g.hidden});save()}],
  ['Сброс кнопки',()=>{delete layoutData58()[g.id];save()}],
  ['Сбросить всё',()=>{cfg.controlLayout58={};save()}]
 ];
 let ax=left;
 entries.forEach(([label,action],i)=>{action64(ax,y,widths[i],55,label,action,i===2);ax+=widths[i]+gap});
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
