'use strict';
const orange='#ff6025',white='#fcfcfe',muted='#b9c1cf',ink='#121621',panelBg='rgba(12,17,27,.79)';
let buttons=[],holds=[],drag=null,prev='home',transition=0,buttonDown={};
const keyMap={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',KeyW:'gas',ArrowUp:'gas',ArrowDown:'brake',KeyS:'brake',Space:'hand',ShiftLeft:'nitro',KeyN:'nitro'};
let backGame=window.backGame=function(){
 if(skip66())return true;
 if(state==='home')return false;
 if(desk64.modal){close64();return true}
 if(state==='options'){if(desk64.fromPause)change('pause');else home();return true}
 if(state==='route'){if(desk64.origin==='modes')change('modes');else home();return true}
 if(state==='driver'||state==='edit'){change('options');prev=desk64.fromPause?'pause':'home';save();return true}
 if(state==='profile62'){change(card62.returnTo);card62=null;return true}
 if(state==='edit'){save();change('climate');return true}
 if(state==='replay'){endReplay();return true}
 if(state==='paint'){change('shop');return true}
 if(state==='map'){resume();return true}
 if(state==='photo'){panAt62=0;photoKeys62=[];cfg.clean=false;change(prev==='finish'?'finish':'pause');return true}
 if(state==='driver'||state==='effects'||state==='climate'){change('options');prev=prevOptions;return true}
 if(state==='shop'||state==='catalog'){change('garage');return true}
 if(state==='career'){home();return true}
 if(['route','lan'].includes(state)){stopNet();change('modes');return true}
 if(state==='play')pause();else if(state==='pause')resume();else if(state==='options'&&prev==='pause')change('pause');else home();
 return true
};
function change(s){prev=state;state=s;transition=performance.now();clearInput();buttonDown={};drag=null}
function pause(){if(state==='play'){change('pause');sound()}}
function resume(){initAudio();change('play');last=performance.now()}
window.suspendGame=()=>{pause();clearInput();if(ac)ac.suspend().catch(()=>{})};
document.addEventListener('visibilitychange',()=>{if(document.hidden)window.suspendGame()});
window.onblur=()=>{pause();clearInput();drag=null;buttonDown={}};
function press(key){
 if(key==='pause')pause();
 else if(key==='cam'){cfg.cam=(cfg.cam+1)%cams.length;save();resetCam();say(cams[cfg.cam],.82)}
 else if(key==='reset')resetCar()
}
window.onkeydown=e=>{if(skip66()){e.preventDefault();return}
 if(state==='profile62'&&e.key!=='Escape'){e.preventDefault();key62(e.key==='Enter'?'ok':e.key==='Backspace'?'←':e.key);return}
 if(e.repeat)return;
 if(state==='lan'&&duo){if(e.key==='Enter'||e.key==='Backspace'||/^\d$/.test(e.key)){digit61(e.key==='Enter'?'Войти':e.key==='Backspace'?'←':e.key);return}}
 initAudio();keyState[e.code]=true;
 if(e.code==='Escape'||e.code==='KeyP')backGame();
 if(e.code==='Enter'){if(state==='home')change('modes');else if(state==='modes')start(0);else if(state==='pause')resume();else if(state==='finish')restartCareerRace()}
 if(state==='play'){if(e.code==='KeyF')signal60();if(e.code==='KeyE')manualShift=1;if(e.code==='KeyQ')manualShift=-1;if(e.code==='KeyC')press('cam');if(e.code==='KeyR')press('reset')}
};
window.onkeyup=e=>delete keyState[e.code];
const xy=e=>rotate22()?[e.clientY/width22()*W,(innerWidth-e.clientX)/height22()*H]:[e.clientX/width22()*W,e.clientY/height22()*H];
matchMedia('(orientation: portrait) and (any-pointer: coarse)').addEventListener('change',()=>{
 clearInput();buttonDown={};drag=null;moving=null;stick=null;
});
function hitTest(arr,x,y){return arr.find(b=>!(b.car65&&x>=b.x+b.w-64&&y<b.y+60)&&x>=b.x&&y>=b.y&&x<b.x+b.w&&y<b.y+b.h)}
hud.onpointerdown=e=>{
 e.preventDefault();if(skip66())return;cine66.down=performance.now();pad.active=false;initAudio();hud.setPointerCapture(e.pointerId);
 if(state==='catalog'){let [sx,sy]=xy(e);gallery65.swipe={sx,sy,id:e.pointerId}}
 let [x,y]=xy(e),b=hitTest(buttons,x,y),h=state==='play'?hitTest(holds,x,y):null;
 if(state==='edit'&&!b){
 let c=hitTest(holds,x,y);if(c)moving={id:e.pointerId,key:c.id}
 }else if(b&&b.state===state)buttonDown[e.pointerId]=b;
 else if(h&&h.id==='wheel91'){
  if(!stick){
   let dx=x-h.cx,dy=y-h.cy;
   stick={wheel:true,id:e.pointerId,cx:h.cx,cy:h.cy,r:h.r,
    horizontal:hypot(dx,dy)<h.r*.46,angle:atan2(dy,dx),start:x,
    raw:player.steer,value:player.steer,initial:player.steer}
  }
 }else if(h&&h.id==='stick'){
 let cx=h.x+h.w*.5;
 stick={id:e.pointerId,cx,value:axis(x-cx)}
 }else if(h)touches.set(e.pointerId,h.id);
 else if(state==='photo'&&cfg.clean)cfg.clean=false;
 else if(!desk64.modal&&!drag&&['career','home','garage','shop','paint','photo','play'].includes(state))drag={x,y,id:e.pointerId}
};
function axis(d){return Math.sign(d)*clamp((abs(d)-(landscape()?5:10))/(landscape()?121:116),0,1)}
hud.onpointermove=e=>{
 let [x,y]=xy(e);
 if(state==='edit'&&moving?.id===e.pointerId)cfg.positions[moving.key]=[clamp(x/W,.075,.925),clamp(y,367,620)];
 if(stick?.id===e.pointerId){
  if(stick.wheel)turnWheel91(stick,x,y);
  else stick.value=axis(x-stick.cx)
 }
 if(drag&&drag.id===e.pointerId){
 const driver=state==='play'&&cfg.cam===3;
 const dx=x-drag.x,dy=y-drag.y;
 if(driver){
  const sign=cfg.dragCabin?-1:1;
  orbitBy(sign*dx*.0045,-sign*dy*.010)
 }else orbitBy(dx*.008,dy*.010);
 drag.x=x;drag.y=y}
 let active=touches.get(e.pointerId);
 if(active){
 let h=hitTest(holds,x,y),steering=k=>k==='left'||k==='right';
 if(h&&h.id!=='stick'&&h.id!=='wheel91'&&steering(active)===steering(h.id))touches.set(e.pointerId,h.id)
 }
};
hud.onpointerup=e=>{
 let [x,y]=xy(e),b=buttonDown[e.pointerId];if(moving?.id===e.pointerId)moving=null;if(stick?.id===e.pointerId)stick=null;touches.delete(e.pointerId);delete buttonDown[e.pointerId];if(drag&&drag.id===e.pointerId)drag=null;
 if(state==='catalog'&&gallery65.swipe?.id===e.pointerId){let {sx,sy}=gallery65.swipe;gallery65.swipe=null;if(abs(x-sx)>75&&abs(x-sx)>abs(y-sy)){page65(cfg.catalog62+Math.sign(sx-x));save();return}if(abs(x-sx)>28||abs(y-sy)>28)return}
 if(b&&b.state===state&&hitTest([b],x,y)){tone(574,.075,.105);b.fn();save()}
};
hud.onpointercancel=hud.onlostpointercapture=e=>{if(moving?.id===e.pointerId)moving=null;if(stick?.id===e.pointerId)stick=null;touches.delete(e.pointerId);delete buttonDown[e.pointerId];if(drag&&drag.id===e.pointerId)drag=null};
hud.oncontextmenu=e=>e.preventDefault();
function readInput(dt=1/60){
 for(let k in input)input[k]=false;
 for(let k of touches.values())input[k]=true;
 for(let key in keyMap)if(keyState[key])input[keyMap[key]]=true;
 readPad(dt);
 if(state==='play'){
 if(cfg.tiltControl&&window.SV?.tilt&&!input.turn&&!input.left&&!input.right&&!stick)input.turn=deadAxis(clamp(SV.tilt()-cfg.zero90,-1,1),.055);
 backLook=!!(input.rear||keyState.KeyV||(pad.buttons&2048))
 }
 updateLook(dt)
}
const fmt=n=>String(n).padStart(2,'0');
function formatTime(t){return fmt(floor(t/60))+':'+fmt(floor(t%60))+'.'+fmt(floor(t*100)%100)}
function text(s,x,y,size=22,col=white,align='left',race=false,maxW=1800){
 if(cfg.lang&&typeof s==='string'&&words[s])s=words[s][cfg.lang];
 ui.font=size+'px '+(race?'Race':'Inter')+',sans-serif';ui.textAlign=align;ui.textBaseline='middle';ui.fillStyle=col;ui.fillText(s,x,y,maxW)
}
function line(x,y,u,v,c,w=2){ui.strokeStyle=c;ui.lineWidth=w;ui.beginPath();ui.moveTo(x,y);ui.lineTo(u,v);ui.stroke()}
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
 box(x,45,62,62,panelBg,13,'#ffffff45');icon('back',x+31,76,17);tap(x,45,62,62,backGame,7);
 text(title,x+88,76,35,white)
}
function menuUI(){
 let x=max(51,W*.052),w=clamp(W*.284,337,438);
 let tint=gradient(0,0,W*.64,0,'#080d19fc','#0c1324d9','#12182a45','#09112000');
 if(state!=='home')box(0,0,W,H,tint);box(0,H-148,W,148,gradient(0,H-148,0,H,'#05091800','#070d1cee'));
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
function mapHud(x,y){
 box(x,y,224,185,'rgba(11,17,30,.69)',18,'#ffffff36');
 ui.save();ui.translate(x+112,y+95);let scale=.207;ui.lineJoin='round';
 function mapPos(p){return [(p[0]-335)*scale,(48-p[2])*scale]}
 ui.beginPath();for(let i=0;i<points.length;i+=11)ui.lineTo(...mapPos(points[i]));ui.closePath();
 ui.strokeStyle='#070b16';ui.lineWidth=11;ui.stroke();ui.strokeStyle='#abb1c0';ui.lineWidth=5;ui.stroke();
 for(let b of bots)circ(...mapPos(road(b.s,b.x)),5,'#36def5',ink,1);
 let next=mapPos(xyz(gate*gap));circ(...next,5,white,orange,2);
 ui.translate(...mapPos(road(player.s,player.x)));ui.rotate(angle(player.s)+player.yaw);
 ui.beginPath();ui.moveTo(0,-12);ui.lineTo(8,9);ui.lineTo(0,6);ui.lineTo(-8,9);ui.closePath();ui.fillStyle=orange;ui.fill();ui.lineWidth=2;ui.strokeStyle=white;ui.stroke();
 ui.restore()
}
function gauge(x,y){
 if(cfg.dial60)return altGauge60(x+48,y,player);
 let p=player,rpm=clamp(p.rpm/spec().redline,0,1),hot='#ff512b';
 ui.save();ui.translate(x,y);
 let haze=ui.createRadialGradient(0,0,12,0,0,155);
 haze.addColorStop(0,'#050914ed');haze.addColorStop(.62,'#070c19aa');haze.addColorStop(1,'#070c1900');
 ui.scale(1,.65);circ(0,0,155,haze);ui.scale(1,1/.65);
 const angle=f=>3.48+1.57*f;
 function sweep(a,b,w,c){
 ui.beginPath();ui.ellipse(35,64,174,126,0,angle(a),angle(b));ui.strokeStyle=c;ui.lineWidth=w;ui.stroke()
 }
 sweep(0,1,7,'#ffffff40');sweep(.82,1,7,'#ff482868');
 ui.shadowColor='#ffffff88';ui.shadowBlur=7;sweep(0,rpm,6,white);
 if(rpm>.82)sweep(.82,rpm,6,hot);
 ui.shadowBlur=0;
 let ticks=4*clamp(Math.round(spec().redline/1000),1,12);for(let i=0;i<=ticks;i++){
 let a=angle(i/ticks),c=cos(a),s=sin(a),n=i%4?5:10;
 line(35+181*c,64+133*s,35+(181+n)*c,64+(133+n)*s,i>=ticks*.82?hot:'#ffffffab',i%4?1:2);
 if(!(i%4))text(i/4,35+203*c,64+154*s,15,i>=ticks*.82?hot:white,'center',true)
 }
 ui.shadowColor='#000';ui.shadowBlur=6;
 text(Math.round(abs(p.v)*3.6),3,0,83,white,'center',true);
 text('КМ/Ч',93,15,14,white,'center');
 ui.save();ui.translate(-83,8);ui.transform(1,0,-.14,1,0,0);box(-19,-20,38,40,hot,4);ui.shadowBlur=0;
 text(p.gear?(spec().id===3?'D':p.gear):'R',0,0,28,white,'center',true);ui.restore();
 let charge=p.charge81>time,col=charge&&p.gold81?'#ffc03b':p.boost||charge?'#62edff':delay>0?'#8a98ae':white;
 text('N₂O',-91,56,15,col,'center');
 for(let i=0;i<14;i++){let u=-66+i*12;box(u,51,9,10,'#ffffff38',1);box(u,51,9*clamp(14*p.nos-i,0,1),10,col,1)}
 ui.restore()
}
function ctrl(id,x,y,r,accent=false){if(cfg.positions[id]){x=cfg.positions[id][0]*W;y=cfg.positions[id][1]}r*=[.85,1,1.1][cfg.buttonSize??1];
 ui.save();ui.globalAlpha*= [1,.8,.6,.4][cfg.fade20||0];let active=input[id];let col=id==='nitro'?'#5ae8ff':orange;
 ui.save();ui.shadowColor=active?col:'#03071488';ui.shadowBlur=active?16:5;
 circ(x,y,r,active?col:gradient(x,y-r,x,y+r,accent?'#ff5627c9':'#17223955',accent?'#de320da6':'#070e1c99'),active?white:accent?'#ff8158':'#ffffff65',active?4:2);
 ui.beginPath();ui.arc(x,y,r-5,-2.26,-.88);ui.strokeStyle=accent?white:id==='nitro'?col:'#ffffffad';ui.lineWidth=3;ui.stroke();ui.restore();
 
 icon(id,x,y,r*.446,active?white:id==='nitro'?col:white);
 ui.restore();holds.push({id,x:x-r-10,y:y-r-12,w:2*r+20,h:2*r+24})
}
const lock91=PI*.66;
function turnWheel91(s,x,y){
 let dx=x-s.cx,dy=y-s.cy;
 if(s.horizontal)s.raw=clamp(s.initial+(x-s.start)/s.r,-1,1);
 else{
  if(hypot(dx,dy)<s.r*.29){s.angle=null;return}
  let a=atan2(dy,dx);
  if(s.angle!==null)s.raw=clamp(s.raw+delta(a-s.angle)/lock91,-1,1);
  s.angle=a
 }
 s.value=deadAxis(s.raw,.024)
}
function wheel91(x,p){
 const r=107*[.85,1,1.10][cfg.buttonSize??1],pos=cfg.positions.wheel91;
 let cx=pos?clamp(pos[0]*W,r+12,W-r-12):x+145,cy=pos?clamp(pos[1],r+15,704-r):570;
 holds.push({id:'wheel91',x:cx-r-7,y:cy-r-7,w:2*r+14,h:2*r+14,cx,cy,r});
 let active=stick?.wheel,axis=active?stick.value:(p?.steer||0);
 ui.save();ui.translate(cx,cy);ui.scale(r/107,r/107);
 circ(0,0,108,'#050c1e69','#b4d6ea67',2);
 ui.lineCap='round';
 function arc(r,a,b,c,w){ui.beginPath();ui.arc(0,0,r,a,b);ui.strokeStyle=c;ui.lineWidth=w;ui.stroke()}
 arc(106,-PI/2+min(0,axis)*lock91,-PI/2+max(0,axis)*lock91,'#74e6ff',4);
 ui.rotate(axis*lock91);
 for(let a of [0,PI,PI/2]){
  ui.save();ui.rotate(a);line(18,0,90,0,'#111c30e8',23);line(23,0,85,0,'#8293a6',13);
  line(31,0,84,0,'#293749',8);ui.restore()
 }
 circ(0,0,88,null,'#090e18ec',25);
 circ(0,0,88,null,'#374351ee',18);
 circ(0,0,94,null,'#c8d4dc83',2);
 for(let a of [0,PI]){
  arc(88,a-.54,a+.54,active?'#162439':'#101a29',21);
  for(let i=-4;i<=4;i++)arc(88,a+i*.102-.008,a+i*.102+.008,'#a4b2c285',12)
 }
 arc(88,-PI/2-.053,-PI/2+.053,orange,19);
 circ(0,0,35,'#131e2df2','#91a4b9',2);
 circ(0,0,29,'#090f1e','#344759',2);
 for(let j=-1;j<2;j++)line(j*10-4,8,j*10+4,-8,j===1?orange:white,5);
 ui.restore()
}
function playing(){
 let p=player,x=max(35,W*.035),mid=W*.5,clean=cfg.cam===3&&cfg.cleanDriver&&!backLook;
 box(0,0,W,172,gradient(0,0,0,172,'#070c18a3','#0a0e1800'));
 box(0,500,W,220,gradient(0,500,0,720,'#0b0f1900','#080e1d88'));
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
 ui.restore();ui.save();ui.translate(x*.21,80);ui.scale(.79,.79);drivingMap(x);ui.restore()
 }else if(layout)drivingMap(x);else mapHud(x,33)}
 let xb=x+241;
 if(mode===2){
 if(W<1110)xb=x+208;
 box(xb,33,130,80,panelBg,13);text('ПОЗИЦИЯ',xb+16,54,14,muted);text(place+' / 4',xb+16,87,35,white,'left',true)
 }
 speedDisplay(x);if(cfg.fps)text(Math.round(fps)+' FPS',x,cfg.timer?370:290,15,white);
 if(!clean||![0,4].includes(mode)){
 let t=mode===0?time-lapStart:time;
 ui.save();ui.shadowBlur=7;ui.shadowColor='#000';
 text(formatTime(t),mid,58,43,white,'center',true);
 text(layout?statusLine():(mode===0?'КРУГ  '+lap:'КРУГ  '+lap+' / '+lapCount)+'      КП   '+((gate-1)%gates)+' / '+gates,mid,95,16,white,'center',false,300);ui.restore();
 }
 for(let [j,id] of ['pause','cam','reset'].entries()){
 let cx=W-x-33-j*85;circ(cx,60,29,'#070e1b61','#ffffff42',1.5);icon(id,cx,60,18);tap(cx-33,32,66,66,()=>press(id),6)
 }
 if(mode===3||score||combo>0){
 ui.save();ui.shadowColor='#000';ui.shadowBlur=6;let dy=cfg.timer?347:254;text('ДРИФТ',x,dy,16,white);text(String(score+floor(combo)),x+152,dy,31,orange,'right',true);ui.restore()
 }
 if(!layout&&mode&&count===0&&ttl<=0&&combo<1){
 let f=clamp((p.s-(gate-1)*gap)/gap,0,1);
 box(mid-120,110,240,3,'#ffffff38');box(mid-120,110,f*240,3,orange)
 }
 lanesHud80(mid);careerStatus(x);
 if(ride&&!clean){
   text('+'+ride.cr+' CR   ×'+ride.multi,x+160,62,22,mint20,'left',true,150);
 }
 if(count>0){
 circ(mid,260,72,'#111522b5');ui.beginPath();ui.arc(mid,260,70,-PI/2,-PI/2+TAU*(count%1));ui.strokeStyle=orange;ui.lineWidth=6;ui.stroke();
 text(Math.ceil(count),mid,254,113,white,'center',true)
 }else if(ttl>0){
 ui.globalAlpha=min(1,ttl*4);ui.save();ui.shadowColor='#000';ui.shadowBlur=7;text(notice,mid,duo?.live?235:178,26,white,'center',true,340);ui.restore();ui.globalAlpha=1
 }else if(p.v<-.5){box(mid-100,143,200,44,panelBg,12);text('Задний ход',mid,165,21,white,'center')}
 else if(combo>1){text('+'+floor(combo),mid,165,44,orange,'center',true)}
 else{
 let b=curve(p.s+clamp(p.v*1.52,28,80));if(abs(b)>(landscape()?.004:.009)&&p.v>14){
 let d=Math.sign(b);box(mid-62,145,124,49,'#161925ac',10);
 for(let j=-1;j<=1;j++)chevron(mid+j*30,169,16,23,d,orange,5)
 }}
 if(cfg.cam!==3||backLook||abs(lookYaw)>.5||abs(lookLift)>.7)gauge(W-x-135,cfg.dial60?184:206);
 if(cfg.manual&&spec().motor!=='Электро')for(let d of [-1,1]){
 let a=x+126+58*d;box(a-46,373,92,68,panelBg,14,'#ffffff55');text(d>0?'+':'−',a,406,33,white,'center');tap(a-46,373,92,68,()=>manualShift=d)
 }
 let rearX=W-x-208;
 beamUI60(rearX-162);hud60();
 circ(rearX,322,32,backLook?orange:'#0913258c','#ffffff66',1.8);
 box(rearX-19,312,38,19,'#ffffff13',6,white);
 line(rearX-7,311,rearX-3,306,white,2.6);line(rearX-3,306,rearX+4,306,white,2.6);
 for(let d of [-1,1])line(rearX+5*d,325,rearX+11*d,330,white,2);
 holds.push({id:'rear',x:rearX-40,y:282,w:80,h:80});
 if(cfg.analog===2)wheel91(x,p);else if(cfg.analog){
 let cx=x+167;
 box(x,538,334,105,panelBg,51,'#ffffff60');
 line(x+37,590,x+297,590,'#ffffff55',4);
 for(let i=-3;i<=3;i++)line(cx+i*37,578,cx+i*37,602,'#ffffff61',3);
 let sx=cx+126*(stick?stick.value:p.steer);
 circ(sx,590,44,orange,white,3);
 for(let d of [-1,1])chevron(sx+d*15,590,8,13,d,white,3);
 holds.push({id:'stick',x,y:500,w:334,h:177})
 }else{ctrl('left',x+77,590,76);ctrl('right',x+249,590,76)}
 ctrl('gas',W-x-88,577,85,true);ctrl('brake',W-x-265,608,65);
 ctrl('hand',W-x-239,449,62);ctrl('nitro',W-x-76,384,64);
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
function overlay(){
 box(0,0,W,H,'rgba(7,11,20,.68)');
 let x=W/2-220;
 
 if(state==='pause'){
 collisionSummary58(x);
 text('Пауза',W/2,131,51,white,'center');
 btn(x,215,440,84,'Продолжить',resume,true);if(duo?.live)btn(x,315,440,73,'К другу',()=>together61(duo));else btn(x,315,440,73,'Заново',restartCareerRace);btn(x,403,440,73,'Настройки',()=>open64('options'),false,'options');btn(x,491,440,73,mode===4&&!duo?'Завершить заезд':'В главное меню',()=>{if(mode===4&&!duo){state='play';winner=false;finish()}else home()});
 btn(x+466,215,236,65,'Фоторежим',()=>{cfg.clean=false;orbit=.8;change('photo')});if(!duo&&shots.length>4)btn(x+466,300,236,64,'Повтор',showReplay)
 }else{
 if(ride&&!duo){results20(x);return}
 text(mode===10?(net.result&&net.other?(winner?'Победа':'Второе место'):net.text==='Связь потеряна'?net.text:'Ожидание соперника'):career>=0?(winner?'Этап пройден':'Попробуйте ещё'):mode>=4?(winner?'Финиш':'Заезд проигран'):mode===2?place===1?'Победа':place+' место':'Финиш',W/2,142,52,white,'center');
 text(mode===7?Math.round(player.v*3.6)+' км/ч':mode===3?score+' ОЧКОВ':formatTime(time),W/2,246,76,orange,'center',mode!==3);
 text((contractRun?contractRun.mission.name:task60?runs60[task60]:newBest?'Новый рекорд':modes[mode])+'   +'+prize+' CR',W/2,318,24,white,'center');
 text(Math.round(peak)+' км/ч   •   '+hits+' столкн.   •   '+passes+' обг.',W/2,354,17,muted,'center');
 btn(x,392,440,81,contractRun&&winner?'В гараж':'Ещё заезд',contractRun&&winner?openCareerGarage:restartCareerRace,true);btn(x,491,440,73,'В главное меню',home);
 btn(x+466,215,236,65,'Фоторежим',()=>{cfg.clean=false;orbit=.8;change('photo')});if(!duo&&shots.length>4)btn(x+466,300,236,64,'Повтор',showReplay)
 }
}
function drawUI(menu,dusk){
 buttons=[];holds=[];ui.save();
 if(cine66.active){introUI66();ui.restore();return}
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
