'use strict';
const orange='#ff6724',white='#f5f7fa',muted='#aeb5bc',ink='#16181d',panelBg='rgba(13,15,18,.79)';
let buttons=[],holds=[],drag=null,prev='home',transition=0,buttonDown={};
const keyMap={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',KeyW:'gas',ArrowUp:'gas',ArrowDown:'brake',KeyS:'brake',Space:'hand',ShiftLeft:'nitro',KeyN:'nitro'};
let backGame=window.backGame=function(){if(state==='opacity'){change('options');prev=desk64.fromPause?'pause':'home';save();return}
 if(skip66())return true;
 if(state==='career'&&browser20.sheet){browser20.sheet=null;buttonDown={};return true}
 if(state==='home')return false;
 if(desk64.modal){close64();return true}
 if(state==='options'){if(desk64.fromPause)change('pause');else home();return true}
 if(state==='route'){if(cancelNamedRoute58())return true;if(desk64.origin==='modes')change('modes');else home();return true}
 if(state==='driver'||state==='edit'){if(state==='edit')finishControlEdit58(true);change('options');prev=desk64.fromPause?'pause':'home';save();return true}
 if(state==='profile62'){change(card62.returnTo);card62=null;return true}
 if(state==='replay'){endReplay();return true}
 if(state==='paint'){change('shop');return true}
 if(state==='map'){closeRaceMap54();return true}
 if(state==='pauseCars'){change('pause');return true}
 if(state==='photo'){panAt62=0;photoKeys62=[];cfg.clean=false;change(prev==='finish'?'finish':'pause');return true}
 if(state==='driver'||state==='effects'||state==='climate'){change('options');prev=prevOptions;return true}
 if(state==='shop'||state==='catalog'){change('garage');return true}
 if(state==='career'){home();return true}
 if(['route','lan'].includes(state)){stopNet();change('modes');return true}
 if(state==='play')pause();else if(state==='pause')resume();else if(state==='options'&&prev==='pause')change('pause');else home();
 return true
};
function change(s){if(state==='photo'&&s!=='photo')resetPhoto65();prev=state;state=s;if(s!=='modes')hideNamedEntry58();transition=performance.now();clearInput();buttonDown={};drag=null;window.streetInstall?.showOnHome(s==='home');window.streetFullscreen?.showOnHome(s==='home')}
function pause(){if(trial){endTrial();return}if(state==='play'){pauseNotice54='';change('pause');sound()}}
function resume(){initAudio();change('play');last=performance.now()}
window.suspendGame=()=>{pause();clearInput();if(ac)ac.suspend().catch(()=>{})};
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(typeof resetTouchFeedback66==='function')resetTouchFeedback66();window.suspendGame()}});
window.onblur=()=>{if(typeof resetTouchFeedback66==='function')resetTouchFeedback66();if(state==='edit')finishControlEdit58(false);pause();clearInput();drag=null;buttonDown={}};
function press(key){
 if(key==='pause')pause();
 else if(key==='cam'){cfg.cam=(cfg.cam+1)%cams.length;save();const old=lastView;resetCam();if(!old?.rear&&cameraCanFollow(old,player,.12))cameraBlend={old,offset:old.offset,age:0,absolute:old.absolute,x:old.x};say(cams[cfg.cam],.82)}
 else if(key==='reset')resetCar()
}
window.onkeydown=e=>{if(skip66()){e.preventDefault();return}
 if(state==='profile62'&&e.key!=='Escape'){e.preventDefault();key62(e.key==='Enter'?'ok':e.key==='Backspace'?'←':e.key);return}
 if(e.repeat)return;
 if(state==='modes'&&e.code.startsWith('Arrow')){
  e.preventDefault();pad.active=true;
  moveFocus(Number(e.code==='ArrowRight')-Number(e.code==='ArrowLeft'),Number(e.code==='ArrowDown')-Number(e.code==='ArrowUp'));
  return
 }
 if(state==='lan'&&duo){if(e.key==='Enter'||e.key==='Backspace'||/^\d$/.test(e.key)){digit61(e.key==='Enter'?'Войти':e.key==='Backspace'?'←':e.key);return}}
 initAudio();keyState[e.code]=true;
 if(e.code==='Escape'||e.code==='KeyP')backGame();
 if(e.code==='Enter'){if(state==='home')change('modes');else if(state==='modes'){const item=padFocus();if(item?.state==='modes')item.fn();else open64('route')}else if(state==='pause')resume();else if(state==='finish')restartCareerRace()}
 if(state==='play'){if(e.code==='KeyZ')switch34(player,-1);if(e.code==='KeyX')switch34(player,2);if(e.code==='KeyB')switch34(player,1);if(e.code==='KeyH')horn34();if(e.code==='KeyF')signal60();if(e.code==='KeyE')manualShift=1;if(e.code==='KeyQ')manualShift=-1;if(e.code==='KeyC')press('cam');if(e.code==='KeyR')press('reset')}
};
window.onkeyup=e=>{delete keyState[e.code];if(e.code==='KeyH')releaseSignal()};
const xy=e=>rotate22()?[e.clientY/width22()*W,(innerWidth-e.clientX)/height22()*H]:[e.clientX/width22()*W,e.clientY/height22()*H];
matchMedia('(orientation: portrait) and (any-pointer: coarse)').addEventListener('change',()=>{
 clearInput();buttonDown={};drag=null;if(state==='edit')finishControlEdit58(false);else moving=null;stick=null;
});
function hitTest(arr,x,y){
 const rx=typeof width22==='function'?22*W/width22():0;
 const ry=typeof height22==='function'?22*H/height22():0;
 let nearest,dist=Infinity;
 for(const b of arr){
  if(b.car65&&x>=b.x+b.w-64&&y<b.y+60)continue;
  const dx=abs(x-b.x-b.w/2),dy=abs(y-b.y-b.h/2);
  if(dx<=b.w/2&&dy<=b.h/2)return b;
  if(dx<=max(rx,b.w/2)&&dy<=max(ry,b.h/2)){
   const d=dx*dx+dy*dy;
   if(d<dist){dist=d;nearest=b}
  }
 }
 return nearest
}
hud.onpointerdown=e=>{
 e.preventDefault();if(skip66())return;cine66.down=performance.now();pad.active=false;initAudio();hud.setPointerCapture(e.pointerId);
 if(state==='career'&&[1,3].includes(careerPage)&&!browser20.sheet&&!browser20.reveal){
  const [sx,sy]=xy(e);
  if(sy>570&&sx<W-310)browser20.pan={sx,id:e.pointerId,at:performance.now(),car:browser20.id};
 }
 if(state==='catalog'){let [sx,sy]=xy(e);gallery65.swipe={sx,sy,id:e.pointerId}}
 let [x,y]=xy(e),b=hitTest(buttons,x,y),h=state==='play'?hitTest(holds,x,y):null;
 if(typeof touchFeedback66==='function')touchFeedback66(e.pointerId,x,y,b&&b.state===state?'button':h?'control':'surface');
 if(state==='edit'&&!b&&startControlEdit58(e.pointerId,x,y))return;
 if(b&&b.state===state&&(!h||x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h))buttonDown[e.pointerId]=b;
 else if(h?.id==='steerTouch'){
  if(!stick){
   stick={...h,id:e.pointerId,value:0,angle:null,travel:0};
   moveSteering(x,y)
  }
 }
 else if(h){
  touches.set(e.pointerId,h.id);
  if(h.id==='beam')signal60();
  if(h.id==='horn')horn34()
 }
 else if(state==='photo'&&cfg.clean)cfg.clean=false;
 else if(!(state==='career'&&(browser20.sheet||browser20.pan?.id===e.pointerId))&&!desk64.modal&&!drag&&['career','home','garage','shop','paint','photo','play'].includes(state))drag={x,y,w:W,h:H,id:e.pointerId}
};
hud.onpointermove=e=>{
 let [x,y]=xy(e);
 if(typeof moveTouchFeedback66==='function')moveTouchFeedback66(e.pointerId,x,y);
 if(state==='edit'&&moving?.id===e.pointerId){moveControlEdit58(x,y);return}
 if(stick?.id===e.pointerId){moveSteering(x,y);return}
 if(state==='career'&&browser20.pan?.id===e.pointerId){
  browser20.pan.offset=x-browser20.pan.sx;return
 }
 if(drag&&drag.id===e.pointerId){
 // A changing drawable size (browser chrome, orientation) can move
 // logical pointer coordinates with no real swipe. Re-anchor this gesture.
 if(drag.w!=null&&(drag.w!==W||drag.h!==H)){
  Object.assign(drag,{x,y,w:W,h:H});
  return
 }
 const driver=state==='play'&&cfg.cam>=2;
 const dx=x-drag.x,dy=y-drag.y;
 if(driver){
  const sign=cfg.dragCabin?-1:1;
  orbitBy(sign*dx*.0045,-sign*dy*.010)
 }else orbitBy(dx*.008*(1200/W),dy*.010);
 drag.x=x;drag.y=y}
 let active=touches.get(e.pointerId);
 if(active){
 let h=hitTest(holds,x,y);
 // Sliding is intentional between arrows and between the two pedal levels.
 // A slide from gas must never engage the handbrake or nitro.
 if(h&&[['left','right'],['gas','cruise34','brake']].some(group=>group.includes(active)&&group.includes(h.id)))touches.set(e.pointerId,h.id)
 }
};
hud.onpointerup=e=>{
 let [x,y]=xy(e),b=buttonDown[e.pointerId];
 if(typeof finishTouchFeedback66==='function')finishTouchFeedback66(e.pointerId,x,y);
 if(state==='edit'&&moving?.id===e.pointerId){finishControlEdit58(true);return}if(moving?.id===e.pointerId)moving=null;if(stick?.id===e.pointerId)stick=null;touches.delete(e.pointerId);releaseSignal();delete buttonDown[e.pointerId];if(drag&&drag.id===e.pointerId)drag=null;
 if(state==='career'&&browser20.pan?.id===e.pointerId){
  const pan=browser20.pan;browser20.pan=null;
  const delta=pan.sx-x,list=filtered20();
  if(abs(delta)>32&&list.length){
   const steps=clamp(Math.round(abs(delta)/155+abs(delta)/max(80,performance.now()-pan.at)),1,6);
   browser20.id=list[wrap(list.findIndex(c=>c.id===pan.car)+Math.sign(delta)*steps,list.length)].id;
   browser20.changed=performance.now();
   browser20.roll={at:browser20.changed,offset:Math.sign(delta)*steps*browser20.stride-delta};return
  }
 }
 if(state==='catalog'&&gallery65.swipe?.id===e.pointerId){let {sx,sy}=gallery65.swipe;gallery65.swipe=null;if(abs(x-sx)>75&&abs(x-sx)>abs(y-sy)){page65(cfg.catalog62+Math.sign(sx-x));save();return}if(abs(x-sx)>28||abs(y-sy)>28)return}
 if(b&&b.state===state&&hitTest([b],x,y)){tone(574,.075,.105);b.fn();save()}
};
hud.onpointercancel=hud.onlostpointercapture=e=>{if(typeof finishTouchFeedback66==='function')finishTouchFeedback66(e.pointerId,0,0,true);if(state==='edit'&&moving?.id===e.pointerId)finishControlEdit58(false);if(state==='career'&&browser20.pan?.id===e.pointerId)browser20.pan=null;if(moving?.id===e.pointerId)moving=null;if(stick?.id===e.pointerId)stick=null;touches.delete(e.pointerId);releaseSignal();delete buttonDown[e.pointerId];if(drag&&drag.id===e.pointerId)drag=null};
hud.oncontextmenu=e=>e.preventDefault();
function hasArrowTouch(sign){for(const id of touches.values())if(id===(sign>0?"right":"left"))return true;return false}
function readInput(dt=1/60){
 for(let k in input)input[k]=false;
 for(let k of touches.values())input[k]=true;
 for(let key in keyMap)if(keyState[key])input[keyMap[key]]=true;
 readPad(dt);
 if(stick)input.turn=stick.value;
 else if(cfg.touchGain!==1&&cfg.touchGain!=null&&(input.left||input.right)&&!input.turn){
  const sign=Number(!!input.right)-Number(!!input.left);
  if(sign&&hasArrowTouch(sign)){

   if(readInput.side!==sign)readInput.held=0;
   readInput.side=sign;readInput.held+=dt;
   input.turn=sign*(cfg.touchGain===0?min(1,.32+readInput.held*2.6):1);
   input.touchFast=cfg.touchGain===2
  }
 }else readInput.side=0;
 if(state==='play'){
 if(input.cruise34&&!input.gas)input.gas=.52;
 backLook=!!(input.rear||keyState.KeyV||(pad.buttons&2048))
 }
 updateLook(dt)
}
const fmt=n=>String(n).padStart(2,'0');
function formatTime(t){return fmt(floor(t/60))+':'+fmt(floor(t%60))+'.'+fmt(floor(t*100)%100)}
function text(s,x,y,size=22,col=white,align='left',race=false,maxW=1800){
 if(cfg.lang&&typeof s==='string'&&words[s])s=words[s][cfg.lang];
 if(race&&/[А-Яа-яЁё]/u.test(String(s))){race=false;size*=.84}
 ui.font=size+'px '+(race?'Race':'Inter')+',sans-serif';ui.textAlign=align;ui.textBaseline='middle';ui.fillStyle=col;ui.fillText(s,x,y,maxW)
}
function upLabel63(s){
 const label=cfg.lang&&typeof words!=='undefined'&&words[s]?.[cfg.lang]||s;
 return String(label).toUpperCase()
}
function line(x,y,u,v,c,w=2){ui.strokeStyle=c;ui.lineWidth=w;ui.beginPath();ui.moveTo(x,y);ui.lineTo(u,v);ui.stroke()}
function driverPanel(x,y,w,h,active,pressed=false){
 const cut=Math.min(15,h*.2,w*.13);
 ui.beginPath();ui.moveTo(x+cut,y);ui.lineTo(x+w,y);ui.lineTo(x+w-cut,y+h);ui.lineTo(x,y+h);ui.closePath();
 ui.fillStyle=active?gradient(x,y,x+w,y+h,'#ff9838','#e85007','#ac3309'):pressed?'#3f3833':gradient(x,y,x,y+h,'#282a2eed','#101215ed');
 ui.fill();ui.lineWidth=1.4;ui.strokeStyle=active?'#ffbb7b':'#ffffff29';ui.stroke();
 line(x+cut+5,y+2,x+w-7,y+2,active?'#ffd9aeaa':'#ffffff14',1);
 if(active||pressed)line(x+4,y+h-2,x+w-cut-3,y+h-2,active?'#ff702c':'#ff8a49',2)
}
function box(x,y,w,h,c,r=0,edge=null){
 ui.beginPath();if(r)ui.roundRect(x,y,w,h,r);else ui.rect(x,y,w,h);ui.fillStyle=c;ui.fill();
 if(edge){ui.lineWidth=1.6;ui.strokeStyle=edge;ui.stroke()}
}
function circ(x,y,r,c,edge=null,lw=2){
 ui.beginPath();ui.arc(x,y,r,0,TAU);if(c){ui.fillStyle=c;ui.fill()}if(edge){ui.strokeStyle=edge;ui.lineWidth=lw;ui.stroke()}
}
function gradient(x,y,u,v,...cols){
 let g=ui.createLinearGradient(x,y,u,v);cols.forEach((c,i)=>g.addColorStop(i/(cols.length-1),c));return g
}
function chevron(x,y,w,h,dir=1,c=white,lw=4){line(x-dir*w*.4,y-h*.5,x+dir*w*.4,y,c,lw);line(x+dir*w*.4,y,x-dir*w*.4,y+h*.5,c,lw)}
function icon(id,x,y,r=17,c=white){
 ui.save();ui.translate(x,y);ui.scale(r/18,r/18);ui.lineCap='round';ui.lineJoin='round';
 if(id==='pause'){box(-10,-12,7,24,c,1);box(3,-12,7,24,c,1)}
 if(id==='reset'){ui.beginPath();ui.arc(0,0,12,-1.48,3.57);ui.strokeStyle=c;ui.lineWidth=3.2;ui.stroke();line(0,-12,5,-17,c,3);line(0,-12,5,-7,c,3)}
 if(id==='cam'){box(-15,-9,30,21,'transparent',4,c);circ(0,1,6,null,c,2.5);box(-7,-13,14,5,c,1)}
 if(id==='back')chevron(0,0,13,22,-1,c);
 if(id==='right'||id==='left'){chevron(0,0,18,32,id==='left'?-1:1,c,5)}
 if(id==='options'){circ(0,0,10,null,c,3);circ(0,0,3.5,c);for(let i=0;i<8;i++){ui.rotate(PI/4);line(12,0,15,0,c,4)}}
 if(id==='garage'){line(-13,-2,-9,-11,c,2.6);line(-9,-11,9,-11,c,2.6);line(9,-11,13,-2,c,2.6);box(-16,-3,32,13,'transparent',4,c);for(let s of [-1,1]){circ(10*s,3,2.5,c);line(12*s,10,12*s,13,c,4)}}
 if(id==='records'){line(-11,13,-11,0,c,6);line(0,13,0,-12,c,6);line(11,13,11,-5,c,6)}
 if(id==='hand'){circ(0,0,11,null,c,2.5);text('!',0,0,17,c,'center');for(let a of [-1,1]){ui.beginPath();ui.arc(0,0,16,a<0?2.34:-.8,a<0?3.94:.8);ui.strokeStyle=c;ui.lineWidth=2.5;ui.stroke()}}
 if(id==='nitro'){ui.rotate(.39);box(-7,-9,14,25,'transparent',4,c);line(0,-10,0,-15,c,4);line(-4,-15,4,-15,c,3);line(-3,2,2,-4,c,2);line(-3,2,3,2,c,2);line(3,2,-2,9,c,2)}
 if(id==='gas'||id==='brake'){
 ui.rotate(.13);let gas=id==='gas',w=gas?18:29,h=gas?32:21;
 box(-w/2,-h/2,w,h,'transparent',3,c);
 for(let i=-1;i<=1;i++)line(i*w*.23,-h*.31,i*w*.23,h*.31,c,2.2)
 }
 ui.restore()
}
function tap(x,y,w,h,fn,pad=0){buttons.push({x:x-pad,y:y-pad,w:w+pad*2,h:h+pad*2,fn,state})}
function btn(x,y,w,h,s,fn,hot=false,id=''){
 let hover=Object.values(buttonDown).some(b=>b.x===x&&b.y===y);
 press66(x,y,w,h,hover);
 box(x,y,w,h,hot?gradient(x,y,x+w,y+h,hover?'#fe9753':'#ff7432','#f74516'):hover?'#424650':panelBg,12,hot?null:'#ffffff33');
 if(hot)line(x+18,y+2,x+w-23,y+2,'#ffd39777',1.7);if(id)icon(id,x+34,y+h/2,19,hot?white:'#ccd2da');
 text(s,x+(id?70:24),y+h/2+1,hot?27:22,white,'left',false,w-(id?122:78));
 chevron(x+w-30,y+h/2,10,16,1,hot?white:'#c7cedc',3);
 ui.restore(); tap(x,y,w,h,fn)
}
function backTitle(title,x=60){
 driverPanel(x,45,62,62,false);icon('back',x+31,76,17);tap(x,45,62,62,backGame,7);
 text(title,x+88,76,35,white,'left',true)
}
function menuUI(){
 let x=max(51,W*.052),w=clamp(W*.284,337,438);
 let tint=gradient(0,0,W*.64,0,'#0a0d10fc','#101318d9','#1a1c2145','#0c0d1000');
 if(state!=='home'&&!pauseRaceView54())box(0,0,W,H,tint);
 if(!pauseRaceView54())box(0,H-148,W,148,gradient(0,H-148,0,H,'#090b0d00','#0a0c0fee'));
 if(state==='profile62'){profileUI62(x);return}
 if(state==='home')home64(x);
 else if(state==='modes')modes64(x);
 else if(['garage','route','options'].includes(state))dashboard64(x);
 else if(state==='career'){
   if(careerPage===0)careerMenu(x);
   else if(careerPage===2)workshop20(x);
   else if(careerPage===4)reports20(x);
   else showroom20(x)
 }
 else if(state==='lan')lanUI(x);
 else if(state==='driver'){prevOptions=desk64.fromPause?'pause':'home';seatSettings(x)
 }else if(state==='catalog'){
 catalog64(x);
 }else if(state==='records'){
 backTitle('Рекорды',x);stats60(x);
 let t=cfg.trip62;text('ЗАДАНИЕ ДНЯ    /    10 КМ     +1200 CR',x,652,18,white);
 box(x,679,548,6,'#64758d',3);box(x,679,min(1,t.metres/10000)*548,6,orange,3);
 text(t.done?'Выполнено':(t.metres/1000).toFixed(1)+' км',x+548,652,19,'#75e3ff','right');
 for(let i=0;i<5;i++){
 let y=172+i*91,val=cfg.best[i];
 box(x,y,548,78,panelBg,10,'#ffffff22');text(['Дрифт в свободной езде','На время','Гонка','Дрифт','Победы'][i],x+24,y+39,21);
 text(i===4?cfg.wins:val?i===0||i===3?val+' очк.':formatTime(val):'—',x+521,y+39,25,orange,'right')
 }
 }
}
// Per-player display state only; the map never alters steering or position.
let hudMapMotion54=null;
function hudMapFrame54(p,mode,heading,scale){
 const now=clock,m=hudMapMotion54;
 if(!m||m.p!==p||m.mode!==mode||now<m.now||now-m.now>.4){
  return hudMapMotion54={p,mode,heading,scale,now}
 }
 const dt=Math.min(.10,Math.max(0,now-m.now)),angleMix=1-Math.exp(-dt*9),difference=heading-m.heading;
 m.heading+=Math.atan2(Math.sin(difference),Math.cos(difference))*angleMix;
 m.scale+=(scale-m.scale)*(1-Math.exp(-dt*4));
 m.now=now;return m
}
function mapHud(x,y){
 const mx=x+105,my=y+93,R=88,p=player,yaw=angle(p.s)+p.yaw;
 const follow=(cfg.minimap54??0)!==1;
 const map=hudMapFrame54(p,layout,follow?yaw:0,.154-.027*clamp(abs(p.v)/86,0,1));
 circ(mx,my,R,'#202c31');
 ui.save();ui.beginPath();ui.arc(mx,my,R-3,0,TAU);ui.clip();
 ui.translate(mx,my);ui.rotate(-map.heading);ui.lineJoin='round';
 function mapPos(v){return [(v[0]-335)*map.scale,(48-v[2])*map.scale]}
 ui.beginPath();for(let i=0;i<points.length;i+=11)ui.lineTo(...mapPos(points[i]));ui.closePath();
 ui.strokeStyle='#090e12';ui.lineWidth=10;ui.stroke();ui.strokeStyle='#74e8c9';ui.lineWidth=3.5;ui.stroke();
 for(const b of bots)circ(...mapPos(road(b.s,b.x)),4,'#77deee',ink,1);
 const next=mapPos(xyz(gate*gap));circ(...next,5,white,orange,2);
 ui.translate(...mapPos(road(p.s,p.x)));ui.rotate(yaw);
 ui.beginPath();ui.moveTo(0,-9);ui.lineTo(6,7);ui.lineTo(0,4);ui.lineTo(-6,7);ui.closePath();
 ui.fillStyle=orange;ui.fill();ui.lineWidth=1.15;ui.strokeStyle=white;ui.stroke();
 ui.restore();circ(mx,my,R,null,'#ffffff55',1.5)
}
function opacityMenu(){
 box(0,0,W,H,'#090b10f5');btn(46,32,205,60,'Назад',backGame);
 text('Прозрачность кнопок',W/2,65,30,white,'center');
 const ids=['left','right','steerTouch','gas','cruise34','brake','hand','nitro','beam','horn','rear','signals'];
 const names=['Влево','Вправо','Руль / ползунок','Газ','Полгаза','Тормоз','Ручник','Нитро','Фары','Сигнал','Задний вид','Поворотники'];
 ids.forEach((id,i)=>{
  const x=52+floor(i/6)*(W/2-32),y=126+i%6*89;
  const o=cfg.opacityMap||={};
  choice(x,y,W/2-80,names[i],o[id]==null?'Общая':o[id]*20+'%',d=>{
   const v=wrap((o[id]??4)+d,5);if(v===4)delete o[id];else o[id]=v;save()
  })
 })
}
function controlAlpha(id){
 return [1,.8,.6,.4][cfg.opacityMap?.[id]??cfg.fade20??0]||1
}
// Geometry is shared by painting, input targets and the layout editor.
// Positions are normalized so saved layouts still fit a different viewport.
let controlPreview58=null;
function controlPreference58(id){
 const all=cfg.controlLayout58;
 return all&&typeof all==='object'&&Object.hasOwn(all,id)&&all[id]&&typeof all[id]==='object'?all[id]:null
}
function controlSlot58(id,cx,cy,w,h){
 const row=controlPreference58(id),size=Number.isFinite(row?.s)?clamp(row.s,.70,1.55):1;
 w*=size;h*=size;
 if(row){
  cx=clamp(Number.isFinite(row.x)?row.x*W:cx,w/2+8,W-w/2-8);
  cy=clamp(Number.isFinite(row.y)?row.y*H:cy,102+h/2,H-h/2-8)
 }
 const o={id,cx,cy,x:cx-w/2,y:cy-h/2,w,h,size,hidden:row?.hidden===true};
 if(controlPreview58){controlPreview58.push(o);return o}
 return o.hidden?null:o
}
function customButton58(g,fn){if(!controlPreview58)tap(g.x,g.y,g.w,g.h,fn)}
let rpmNeedle54=null,pedalMotion54=null;
function controlPress54(car,id,on){
 const t=clock;
 if(!pedalMotion54||pedalMotion54.car!==car||t<pedalMotion54.t||t-pedalMotion54.t>.35)pedalMotion54={car,t,values:Object.create(null)};
 pedalMotion54.t=t;
 let m=pedalMotion54.values[id],target=+!!on;
 if(!m){pedalMotion54.values[id]={t,v:target};return target}
 const dt=Math.min(.10,Math.max(0,t-m.t));m.t=t;
 m.v+=(target-m.v)*(1-Math.exp(-dt*(on?25:17)));
 return m.v
}
function gauge(x,y){
 const car=player;
 const t=clock,dt=Math.max(0,Math.min(.1,t-(car.dialTime??t)));car.dialTime=t;
 car.dialNos=(car.dialNos??car.nos)+(car.nos-(car.dialNos??car.nos))*(1-Math.exp(-dt*9));
 const gx=x+48;
 if(cfg.dial60){
  const tags=[cfg.absOn?'ABS':'',cfg.tcs?'TCS':'',cfg.esp?'ESP':'',high60(car)?'ДАЛЬНИЙ':'',car.rpm>spec().redline*.88?'↑ SHIFT':''].filter(Boolean).join('  ');
  if(tags)text(tags,gx,y+96,15,car.rpm>spec().redline*.88?'#ff6545':ice25,'center',false,220);
  if(cfg.dial60===2)return classicDial(gx,y,car);
  return altGauge60(gx,y,car)
 }
 const redline=spec().redline,target=clamp(car.rpm/redline,0,1.05);
 if(!rpmNeedle54||rpmNeedle54.car!==car||t<rpmNeedle54.t||t-rpmNeedle54.t>.35)rpmNeedle54={car,t,rpm:target};
 const needle=rpmNeedle54,step=Math.min(.10,Math.max(0,t-needle.t));
 needle.t=t;needle.rpm+=(target-needle.rpm)*(1-Math.exp(-step*15));
 const rpm=needle.rpm,red=target>=.88;
 const first=2.38,span=4.66;
 const arc=(radius,from,to,color,width)=>{
  ui.beginPath();ui.arc(0,0,radius,from,to);ui.strokeStyle=color;ui.lineWidth=width;ui.stroke()
 };
 ui.save();ui.translate(gx,y+8);ui.lineCap='round';
 circ(0,0,86,gradient(0,-86,0,86,'#171b20c6','#07090c90'),'#ffffff40',1.1);
 const top=first+span;
 arc(76,first,top,'#ffffff30',2.7);
 arc(76,first+span*.88,top,'#ff5d45',3.7);
 // Labels correspond to the actual engine's 1000-RPM increments, not a
 // fixed 8k dial on an engine that redlines elsewhere.
 const marks=Math.floor(redline/1000);
 for(let i=0;i<=marks;i++){
  const frac=i*1000/redline,a=first+span*frac,c=Math.cos(a),v=Math.sin(a);
  line(c*67,v*67,c*73,v*73,frac>=.88?'#ff7c60':'#e4ebefae',i%2?1.3:2);
  text(i,c*58,v*58,12,frac>=.88?'#ff8c73':'#dbdfe1','center',true,26)
 }
 const a=first+span*min(1,rpm);
 if(rpm>.002)arc(76,first,a,red?'#ff7052':'#59e7ca',3.7);
 line(64*Math.cos(a),64*Math.sin(a),80*Math.cos(a),80*Math.sin(a),'#fff7ec',2.4);
 const gear=car.gear?(spec().motor==='Электро'?'D':car.gear):'R';
 text(Math.round(abs(car.v)*3.6),0,-7,56,red?'#ff9868':'#78ffdf','center',true,106);
 text('КМ/Ч',0,28,13,white,'center');
 box(32,44,29,26,'#171b21da',6,'#ffffff53');
 text(gear,46.5,57,22,red?'#ff795e':white,'center',true,23);
 box(-54,54,73,4,'#ffffff29',2);
 if(car.dialNos>.003)box(-54,54,73*clamp(car.dialNos,0,1),4,car.charge81>time&&car.gold81?'#ffce53':'#58e7ff',2);
 const tags=[cfg.absOn?'ABS':'',cfg.tcs?'TCS':'',cfg.esp?'ESP':''].filter(Boolean);
 tags.forEach((name,i)=>{
  const x=(i-(tags.length-1)*.5)*34;
  box(x-15,84,30,13,'#0b0f129b',5,'#ffffff42');
  text(name,x,90.5,9.5,white,'center',false,28)
 });
 if(high60(car))text('ДАЛЬНИЙ',-67,88,12,ice25,'right',false,100);
 ui.restore()
}
// One 720-unit layout for landscape and rotated portrait. Padding never overlaps.
function steeringCenter(x){
 const extra=cfg.touchPlacement===1?-min(x-6,32):cfg.touchPlacement===2?max(0,min(70,W*.5-x-276)):0;
 return x+171+extra
}
function moveSteering(x,y){
 const s=stick,dx=x-s.cx,dy=y-s.cy,gain=[.72,1,1.42][cfg.touchGain]||1;
 if(s.mode===2){
  const v=clamp(dx/s.radius,-1,1);
  s.value=Math.sign(v)*Math.pow(max(0,(abs(v)-.035)/.965),1/gain);
  return
 }
 if(dx*dx+dy*dy<.065*s.radius*s.radius){s.angle=null;return}
 const angle=Math.atan2(dy,dx);
 if(s.angle!==null){
  const d=angle-s.angle;
  s.travel=clamp(s.travel+Math.atan2(sin(d),Math.cos(d))*gain,-2.15,2.15);
  s.value=s.travel/2.15
 }
 s.angle=angle
}
function touchSteering(x,size){
 const mode=cfg.touchMode,baseRadius=(mode===1?(cfg.manual?91:100):135)*size,baseW=2*baseRadius+30;
 const g=controlSlot58(mode===1?'wheel':'slider',steeringCenter(x),cfg.manual?600:586,baseW,mode===1?baseW:126);
 if(!g)return;
 const {cx,cy,w,h}=g,radius=baseRadius*g.size;
 if(!controlPreview58)holds.push({id:'steerTouch',mode,cx,cy,radius,x:g.x,y:g.y,w,h});
 const v=stick?.value??clamp(player.steer||0,-1,1),accent=stick?'#ff8056':'#c5d5e6';
 ui.save();ui.translate(cx,cy);ui.lineCap='round';
 if(mode===1){
  ui.rotate(v*2.15);
  circ(0,0,radius,'#090b103f',stick?'#ff80566a':'#1118239c',11);
  circ(0,0,radius+5,null,'#ffffff55',1.4);
  for(let a of [-1,1])line(0,6,a*(radius-5),-10,'#c0cedeaa',7);
  line(0,0,0,radius-6,'#8492a4b8',8);
  circ(0,0,23,'#141923a0',accent,1.8);
  line(-8,-radius,8,-radius,accent,5)
 }else{
  box(-w/2,-28,w,56,'#090b1077',23,'#ffffff40');
  line(-radius,0,radius,0,'#526174',4);
  for(let i=-4;i<=4;i++)line(i*radius/4,-11,i*radius/4,11,i?'#ffffff55':white,2);
  line(0,0,radius*v,0,accent,4);circ(radius*v,0,17,'#141923d4',accent,1.8);
  line(radius*v,-8,radius*v,8,white,3)
 }
 ui.restore()
}
function pedals34(x){
 const r=W-x,size=[.85,1,1.1][cfg.buttonSize]||1;
 const zones=[
  ['left',x+87,576,168,184],['right',x+265,576,168,184],
  ['brake',r-254,618,154,124],['hand',r-254,467,138,124],
  ['nitro',r-398,467,122,124],['gas',r-86,474,162,160],['cruise34',r-86,622,162,120]
 ];
 ui.save();const initialAlpha=ui.globalAlpha;ui.globalAlpha*=controlAlpha("steerTouch");
 const analog=cfg.touchMode===1||cfg.touchMode===2;
 if(analog)touchSteering(x,size);
 for(const [id,baseX,cy,w,h] of zones){
  const arrow=id==='left'||id==='right';
  if(analog&&arrow)continue;
  const g=controlSlot58(id,baseX+(arrow?steeringCenter(x)-x-171:0),cy,w,h);
  if(!g)continue;
  let steer=id==='left'||id==='right',gas=id==='gas'||id==='cruise34',brake=id==='brake';
  const raw=id==='gas'?input.gas>.6:input[id],press=controlPress54(player,id,raw),active=press>.13,accent='#ff8056';
  let tw=w*(size/1.1),th=h*(size/1.1);
  if(gas)th=h;
  if(!controlPreview58)holds.push({id,x:g.x,y:g.y,w:g.w,h:g.h});
  ui.save();ui.globalAlpha=initialAlpha*controlAlpha(id);ui.translate(g.cx,g.cy);const scale=(.91-.07*press)*g.size;ui.scale(scale,scale);ui.lineCap='round';ui.lineJoin='round';
  if(active){const alpha=ui.globalAlpha;ui.globalAlpha=alpha*press*.23;circ(0,0,(steer?61:55)*size,'#ff591e');ui.globalAlpha=alpha}
  if(steer){
   let d=id==='left'?-1:1;
   box(-62*size,-56*size,124*size,112*size,active?'#ff80564a':gradient(0,-56*size,0,56*size,'#30343a78','#080a0d4d'),18*size,active?accent:'#ffffff55');
   chevron(0,0,39*size,55*size,d,active?'#ffb178':'#ffffffdc',6*size)
  }else{
   let fill=active?accent+Math.round(23+46*press).toString(16):'#0b131f56';
   if(gas||brake){
    // Clearly separated full/half gas, brake and tactile (slotted) pedal
    // faces without changing any hitbox or held-input behavior.
    const full=id==='gas',half=id==='cruise34';
    const pw=tw*(full?.60:half?.74:.83),ph=th*(full?.90:half?.74:.79);
    ui.save();ui.rotate(full?-.11:half?-.05:.03);
    box(-pw/2,-ph/2,pw,ph,active?gradient(0,-ph/2,0,ph/2,'#ff9d656e','#ff612c55'):gradient(0,-ph/2,0,ph/2,'#b9c2c87a','#343a4290'),11,active?'#ffae74':'#d7dce69c');
    box(-pw/2+4,-ph/2+4,pw-8,ph-8,'transparent',8,active?'#ffb48266':'#ffffff44');
    const slotW=pw*.115,innerH=ph*(full?.52:.42);
    for(let i=-1;i<=1;i++){
     const tx=i*pw*.24;
     ui.save();ui.translate(tx,-ph*.09);ui.rotate(-.39);
     box(-slotW/2,-innerH/2,slotW,innerH,active?'#4d200ace':'#0b1014b8',3);
     ui.restore()
    }
    text(full?'ГАЗ':half?'½':'ТОРМОЗ',0,ph*.37,full?12:half?19:11,active?'#ffdbc2':white,'center',false,pw-8);
    ui.restore()
   }else{
    circ(0,0,49*size,fill,active?accent:'#ffffff56');
    if(id==='hand'){
     ui.scale(size,size);line(-24,20,23,20,white,5);line(-19,17,12,-17,white,5);line(5,-10,21,-26,active?accent:white,10);circ(-19,16,5,white)
    }else icon(id,0,0,23*size,active?accent:'#d9ebf5')
   }
  }
  ui.restore()
 }
 ui.restore()
}
function switch34(p,v){p.signal62=p.signal62===v?0:v}
function indicators34(x,p){
 const y=372,cx=x+135;
 ui.save();ui.lineCap='round';ui.lineJoin='round';
 for(let v of [-1,2,1]){
  const d=v===2?0:v,on=p.signal62===v,lit=on&&sin(clock*10)>0,c=d?'#64ffbd':'#ff674d';
  const g=controlSlot58(d<0?'signalLeft':d>0?'signalRight':'hazard',cx+d*90,y,90,80);
  if(!g)continue;
  ui.save();ui.translate(g.cx,g.cy);ui.scale(g.size,g.size);
  circ(0,0,34,on?(lit?'#ff80564a':'#ff805622'):'#0b142065',on?'#ff8056':'#ffffff40',1.4);
  if(d){
   line(-17*d,0,14*d,0,on?c:white,4);chevron(7*d,0,24,29,d,on?c:white,4)
  }else{
   ui.beginPath();ui.moveTo(0,-20);ui.lineTo(21,16);ui.lineTo(-21,16);ui.closePath();ui.strokeStyle=c;ui.lineWidth=4;ui.stroke();
   line(0,-5,0,3,c,3);circ(0,9,1.8,c)
  }
  ui.restore();
  customButton58(g,()=>switch34(p,v))
 }
 ui.restore()
}
function quick34(x,p){
 const alpha=ui.globalAlpha;
 ui.save();ui.globalAlpha=alpha*controlAlpha("beam");beamUI60(x+93,258);
 for(const [id,cx,cy] of [['rear',W-x-86,323],['horn',x+222,288]]){
  const g=controlSlot58(id,cx,cy,80,80);
  if(!g)continue;
  const rear=id==='rear',on=rear?backLook:input.horn||keyState.KeyH;
  ui.save();ui.globalAlpha=alpha*controlAlpha(id);ui.translate(g.cx,g.cy);ui.scale(g.size,g.size);
  circ(0,0,32,on?'#ff805656':'#09132565',on?'#ff8056':'#ffffff42',1.4);
  if(rear){
   box(-19,-10,38,19,'#ffffff13',6,white);
   for(let d of [-1,1])line(5*d,3,11*d,8,white,2)
  }else{
   box(-17,-5,9,11,white,2);
   for(let d of [-1,1])line(-8,d*4,4,d*13,white,3);
   line(4,-13,4,13,white,3);
   for(let d of [-1,0,1])line(11,5*d,18,9*d,white,2.6)
  }
  ui.restore();
  if(!controlPreview58)holds.push({id,x:g.x,y:g.y,w:g.w,h:g.h})
 }
 ui.globalAlpha=alpha*controlAlpha("signals");indicators34(x,p);ui.restore();
}
function manualControls58(x,preview=false){
 if(!preview&&(!cfg.manual||spec().motor==='Электро'))return;
 for(let d of [-1,1]){
  const g=controlSlot58(d<0?'shiftDown':'shiftUp',x+126+58*d,448,64,64);
  if(!g)continue;
  circ(g.cx,g.cy,29*g.size,'#09132565','#ffffff42',1.4);text(d>0?'+':'−',g.cx,g.cy,30*g.size,white,'center');
  customButton58(g,()=>manualShift=d)
 }
}
function horn34(){
 requestYield();
 startHorn()
}
function releaseSignal(){
 if(!keyState.KeyH){
  for(const id of touches.values())if(id==='horn')return;
  if(typeof stopHorn==='function')stopHorn()
 }
}
function playing(){
 let p=player,x=max(35,W*.035),mid=W*.5,clean=cfg.cam===3&&cfg.cleanDriver&&!backLook;
 box(0,0,W,135,gradient(0,0,0,135,'#06080b89','#090b0c00'));
 box(0,540,W,180,gradient(0,540,0,720,'#090b0d00','#080a0c72'));
 if(cfg.speed63&&((p.flow90||0)>.02||p.jet>.01||p.air90>.01)){
 let flow=p.flow90||0,jet=p.jet||0;
 ui.save();ui.globalAlpha=min(.62,.31*flow+.31*jet+.22*(p.air90||0))*(clean?.5:1);
 for(let i=0;i<(cfg.speed63===2?64:42);i++){let side=i%2?1:-1,dist=mid*(.64+wrap(i*.618+time*(.58+.065*(i%6)),.47)),dy=sin(i*32.1)*445;
 let end=1.06+.05*flow+.1*jet;line(mid+side*dist,311+dy,mid+side*dist*end,311+dy*end,!p.boost||i%3?'#ffffff79':'#3edbff99',1+(i%3)*(.38+jet*.46))}
 ui.restore()
 }
 if(!clean||![0,4].includes(mode)){if(layout===1){
 ui.save();ui.shadowColor='#040814';ui.shadowBlur=7;
 line(x,35,x,90,'#ff502a',5);text('ОБГОНЫ',x+15,40,15,white);
 text(String(passes).padStart(2,'0'),x+12,77,52,white,'left',true);
 ui.restore();if((cfg.minimap54??0)!==2){ui.save();ui.translate(x*.21,80);ui.scale(.79,.79);drivingMap(x);ui.restore()}
 }else if((cfg.minimap54??0)!==2){if(layout)drivingMap(x);else mapHud(x,33)}}
 let xb=x+241;
 if(mode===2){
 if(W<1110)xb=x+208;
 driverPanel(xb,33,130,80,false);text('ПОЗИЦИЯ',xb+16,54,14,muted);text(place+' / 4',xb+16,87,35,white,'left',true)
 }
 speedDisplay(x);if(cfg.fps)text(Math.round(fps)+' FPS',cfg.timer?x+186:x,cfg.timer?151:290,15,white);
 if(!clean||![0,4].includes(mode)){
 let t=mode===0?time-lapStart:time;
 ui.save();ui.shadowBlur=7;ui.shadowColor='#000';
 box(mid-99,29,198,55,'#1114198a',8,'#ffffff22');
 text(formatTime(t),mid,58,40,'#8df0d5','center',true);
 text(layout?statusLine():(mode===0?'КРУГ  '+lap:'КРУГ  '+lap+' / '+lapCount)+'      КП   '+((gate-1)%gates)+' / '+gates,mid,95,16,white,'center',false,300);ui.restore();
 }
 if(!trial){
  const sx=W-x-288,eye=sx-82;
  circ(eye,60,29,'#090b109e','#ffffff42',1.5);
  circ(eye,60,12,'#ffffff12',white,2);circ(eye,60,4,white);
  line(eye-14,74,eye+14,46,white,2);
  tap(eye-34,26,68,68,()=>{p.noHud=true;p.restoreHint=clock+1.8});
  circ(sx,60,29,'#090b109e','#ffffff42',1.5);dashboardIcon('settings',sx-17,43,34);
  tap(sx-34,26,68,68,()=>{pause();open64('options')})
 }
 for(let [j,id] of ['pause','cam','reset'].entries()){
 let cx=W-x-33-j*85;circ(cx,60,29,'#070e1b61','#ffffff42',1.5);icon(id,cx,60,18);tap(cx-33,32,66,66,()=>press(id),6)
 }
 if(mode===3||score||combo>0){
 ui.save();ui.shadowColor='#000';ui.shadowBlur=6;let dy=204;ui.translate(245,0);text('ДРИФТ',x,dy,16,white);text(String(score+floor(combo)),x+152,dy,31,orange,'right',true);ui.restore()
 }
 if(!layout&&mode&&count===0&&ttl<=0&&combo<1){
 let f=clamp((p.s-(gate-1)*gap)/gap,0,1);
 box(mid-120,110,240,3,'#ffffff38');box(mid-120,110,f*240,3,orange)
 }
 lanesHud80(mid);careerStatus(x);
 if(ride&&!clean){
   const rewardX=x+(layout===1?160:212),rewardY=mode===2?121:0;
   if(ride.chain>0&&ride.expires>time){
    box(rewardX,rewardY+80,135,3,'#ffffff33',1);
    box(rewardX,rewardY+80,135*min(1,(ride.expires-time)/9),3,mint20,1)
   }
   if(time<ride.skillEnd)text(ride.skill,rewardX,rewardY+39,14,'#ffbe62','left',false,151);
   text('+'+ride.cr+' CR   ×'+ride.multi,rewardX,rewardY+62,22+5*max(0,1-(time-(ride.pulse??-1))*3),mint20,'left',true,150);
 }
 if(count>0){
 circ(mid,260,72,'#111522b5');ui.beginPath();ui.arc(mid,260,70,-PI/2,-PI/2+TAU*(count%1));ui.strokeStyle=orange;ui.lineWidth=6;ui.stroke();
 text(Math.ceil(count),mid,254,113,white,'center',true)
 }else if(ttl>0){
 ui.globalAlpha=min(1,ttl*4);ui.save();ui.shadowColor='#000';ui.shadowBlur=7;text(notice,mid,isJourney()?(duo?.live?306:208):duo?.live?235:178,26,white,'center',true,340);ui.restore();ui.globalAlpha=1
 }else if(isJourney()){}else if(p.v<-.5){box(mid-100,143,200,44,panelBg,12);text('Задний ход',mid,165,21,white,'center')}
 else if(combo>1){text('+'+floor(combo),mid,165,44,orange,'center',true)}
 else{
 let b=curve(p.s+clamp(p.v*1.52,28,80));if(abs(b)>(landscape()?.004:.009)&&p.v>14){
 let d=Math.sign(b);box(mid-62,145,124,49,'#161925ac',10);
 for(let j=-1;j<=1;j++)chevron(mid+j*30,169,16,23,d,orange,5)
 }}
 if(cfg.cam!==3||backLook||abs(lookYaw)>.5||abs(lookLift)>.7){
   gauge(W-x-135,184);
 }
 manualControls58(x);
 if(trial)tile20(mid-140,115,280,62,'Завершить  ·  '+Math.ceil(trial.remaining/120)+' с',endTrial);
 hud60();journeyHud();
 if(p.offer90&&p.offer90.until>time&&!p.duel80&&!trial&&abs(p.offer90.car.s-p.s)<95){
  tile20(mid-120,isJourney()?179:122,240,60,'Спринт 800 м',()=>{
   const b=p.offer90?.car;
   if(!b||p.offer90.until<time||abs(b.s-p.s)>=95)return;
   p.offer90=null;p.duel80={rival:b,end:distanceBase+p.s+800,base:b.cruise58||b.v}
  })
 }
 quick34(x,p);
 pedals34(x);
 worldHud80(p);dashboard62(x,p);if(p.skid&&abs(p.slip)>.13){
 let deg=Math.round(abs(p.slip)*180/PI);
 box(mid-80,202,160,38,panelBg,11);text('ЗАНОС   '+deg+'°',mid,221,17,orange,'center')
 }
 if(cfg.guide&&count<=0&&p.v>19&&ttl<=0){
 let ahead=abs(curve(p.s+clamp(p.v*1.18,25,95)));
 if(ahead*p.v*p.v>32*spec().grip&&!p.skid){
 box(mid-99,205,198,37,'#a62528de',9);text('ТОРМОЗИ',mid,224,18,white,'center')
 }}
 if(flash>0)box(0,0,W,H,'rgba(255,85,30,'+flash*.32+')')
}
function pauseRaceView54(){
 return ['pause','pauseCars','map'].includes(state)||desk64.fromPause&&['options','opacity','driver','edit','effects','climate'].includes(state)
}
let pauseNotice54='',pauseCarPage54=0;
function openPause54(){pauseNotice54='';pauseCarPage54=0;change('pauseCars')}
function coDriver54(){return !!(duo||mode===10)}
function canSwapPause54(){
 return !coDriver54()&&!trial&&career<0&&!contractRun&&(mode===0||mode===4&&!task60)&&count<=0&&abs(player.v)<.5&&!player.tumbling&&!player.lift&&!player.righting
}
function swapPause54(id){
 if(!canSwapPause54()||id===cfg.model||!garage.owned.includes(id)||!onSale(id)||!save())return;
 const old=cfg.model,oldLook=snapshotPaint(),prior=progress.looks[garage.car];
 if(!select20(id)){
  garage.car=cfg.model=old;Object.assign(cfg,oldLook);cfg.rgb=[...cfg.rgb];
  if(prior)progress.looks[old]=prior;else delete progress.looks[old];
  pauseNotice54='Не удалось сохранить выбор';return
 }
 const p=player,loc={yaw:p.yaw,nos:p.nos,signal62:p.signal62,saveAt:p.saveAt};
 player=Object.assign(entity(p.s,p.x,cfg.paint),loc);
 if(ride){recordIncome();ride.id=id}
 clearFX();resetCam();pauseNotice54='Выбран '+spec().name;change('pause')
}
function recoverPause54(){
 if(count>0)return;
 const paused=state;state='play';
 try{resetCar()}finally{state=paused}
 pauseNotice54='Машина возвращена на дорогу';
}
function pauseSheet54(){
 const x=max(45,W*.043),w=min(610,W*.51),button=(w-51)/2;
 box(0,0,W,H,gradient(0,0,W*.84,0,'#060c17de','#0913218f','#07111a18'));
 box(x-10,45,w+12,614,'#0d1724ae',20,'#ffffff24');
 text('ЗАЕЗД   /   '+(isJourney()?'ПУТЕШЕСТВИЕ':mode===4?'ШОССЕ':mode===9?'ГОРОД':'STREET DRIVER'),x+16,79,17,'#ffa36d');
 text('Пауза',x+16,125,53,white);
 text(spec().name,x+16,180,23,white,'left',false,w*.49);
 text(formatTime(time),x+w-24,180,22,muted,'right');
 line(x+16,204,x+w-24,204,'#ffffff33');
 const entries=[
  ['Продолжить',resume,true],['Сменить машину',openPause54],
  ['Карта маршрута',()=>change('map')],['Фоторежим',()=>{cfg.clean=false;orbit=.8;change('photo')}],
  ['Настройки',()=>open64('options')],['Восстановить авто',count>0?null:recoverPause54],
  ['Начать заново',coDriver54()?null:()=>{pauseNotice54='';restartCareerRace()}],['Главное меню',()=>{pauseNotice54='';home()}]
 ];
 entries.forEach(([label,action,hot],i)=>{
  const l=x+16+i%2*(button+13),y=223+floor(i/2)*82;
  if(action)action64(l,y,button,69,label,action,hot);
  else{box(l,y,button,69,'#16223199',13,'#ffffff22');text(label,l+button/2,y+35,20,muted,'center',false,button-26)}
 });
 const extras=duo?.live?['К другу',()=>together61(duo)]:shots.length>4&&!coDriver54()?['Повтор',showReplay]:null;
 if(extras)action64(x+16,556,button,52,...extras);
 if(mode===4&&!coDriver54())action64(x+29+button,556,button,52,'Завершить заезд',()=>{state='play';winner=false;finish()});
 text(pauseNotice54||(coDriver54()?'Сессия с другом активна':''),x+16,632,17,muted,'left',false,w-38);
 if(player.lastImpact&&W-x-w>305)collisionSummary58(W-25);
}
function pauseCars54(){
 const x=max(45,W*.043),w=min(645,W*.55),r=x+w;
 box(0,0,W,H,gradient(0,0,W*.84,0,'#060c17de','#0913218f','#07111a18'));
 box(x-12,44,w+20,615,'#0d1724d4',20,'#ffffff24');backTitle('Машины в гараже',x);
 const eligible=canSwapPause54(),ids=garage.owned.filter(onSale);
 const n=max(1,Math.ceil(ids.length/5));
 pauseCarPage54=clamp(pauseCarPage54,0,n-1);
 text(eligible?'Смена без перезапуска заезда':coDriver54()?'В сетевом заезде машина фиксирована':(trial||career>=0||contractRun||(mode!==0&&(mode!==4||task60)))?'Смена доступна только в свободной езде':'Остановись на дороге, чтобы сменить машину',x+9,150,21,eligible?'#ffa36d':muted,'left',false,w-18);
 ids.slice(pauseCarPage54*5,pauseCarPage54*5+5).forEach((id,i)=>{
  const car=fleet[id],y=188+i*72,active=id===cfg.model;
  if(eligible&&!active)action64(x+8,y,w-16,62,car.name,()=>swapPause54(id));
  else{box(x+8,y,w-16,62,active?'#66402c':'#172438c3',12,active?orange:'#ffffff22');
   text(car.name+(active?'   ·   Текущая':''),x+25,y+31,23,active?white:muted,'left',false,w-52)}
 });
 if(n>1){
  action64(x+8,565,152,59,'Назад',()=>pauseCarPage54=wrap(pauseCarPage54-1,n));
  action64(r-160,565,152,59,'Дальше',()=>pauseCarPage54=wrap(pauseCarPage54+1,n));
  text((pauseCarPage54+1)+' / '+n,x+w*.5,591,18,white,'center')
 }
 if(pauseNotice54)text(pauseNotice54,x+8,644,17,muted,'left',false,w-15);
}
function overlay(){
 if(state==='pause'){pauseSheet54();return}
 if(state==='pauseCars'){pauseCars54();return}
 box(0,0,W,H,'rgba(7,11,20,.68)');
 let x=W/2-220;
 {
 if(ride&&!duo){results20();return}
 text(mode===10?(net.result&&net.other?(winner?'Победа':'Второе место'):net.text==='Связь потеряна'?net.text:'Ожидание соперника'):career>=0?(winner?'Этап пройден':'Попробуйте ещё'):mode>=4?(winner?'Финиш':'Заезд проигран'):mode===2?place===1?'Победа':place+' место':'Финиш',W/2,142,52,white,'center');
 text(mode===7?Math.round(player.v*3.6)+' км/ч':mode===3?score+' ОЧКОВ':formatTime(time),W/2,246,76,orange,'center',mode!==3);
 text((contractRun?contractRun.mission.name:task60?runs60[task60]:newBest?'Новый рекорд':modes[mode])+'   +'+prize+' CR',W/2,318,24,white,'center');
 text(Math.round(peak)+' км/ч   •   '+hits+' столкн.   •   '+passes+' обг.',W/2,354,17,muted,'center');
 btn(x,392,440,81,contractRun&&winner?'В гараж':'Ещё заезд',contractRun&&winner?openCareerGarage:restartCareerRace,true);btn(x,491,440,73,'В главное меню',home);
 btn(x+466,215,236,65,'Фоторежим',()=>{cfg.clean=false;orbit=.8;change('photo')});if(!duo&&shots.length>4)btn(x+466,300,236,64,'Повтор',showReplay)
 }
}
function drawUI(menu,dusk){
 drawBaseUI66(menu,dusk);if(typeof drawTouchFeedback66==='function')drawTouchFeedback66()
}
function drawBaseUI66(menu,dusk){
 buttons=[];holds=[];ui.save();
 if(state!=='modes'||cine66.active||rotate22())hideNamedEntry58();
 if(cine66.active){introUI66();ui.restore();return}
 if(state==='play'&&player.noHud&&!menu){
  ui.globalAlpha=0;pedals34(max(35,W*.035));ui.restore();
  if(clock<player.restoreHint)text('Коснись сверху по центру, чтобы вернуть интерфейс',W/2,64,21,white,'center');
  tap(W*.5-165,0,330,140,()=>player.noHud=false);return
 }
 if(state==='opacity'){opacityMenu();padOverlay();ui.restore();return}
 if(state==='edit'){editor();padOverlay();ui.restore();return}
 if(state==='replay'){btn(38,40,255,54,'Выйти из повтора',endReplay);choice(W-384,40,345,'Скорость',...cycleVal('play62',['1×','0.5×','0.25×','0.1×']));ui.restore();return}
 if(state==='map'){bigMap();padOverlay();ui.restore();return}
 if(state==='photo'){photoUI();ui.restore();return}


 if(menu){
 let k=out66((performance.now()-transition)/285);
 ui.globalAlpha=.28+.72*k;ui.translate(0,16*(1-k));menuUI()
 }
 else if(state==='play'){playing();if(duo?.live){peerName62(duo.peerCar);onlineHUD61(duo)}}else {enter66((performance.now()-transition)/220,0,22);overlay();ui.restore()}
 padOverlay();
 ui.restore()
}
