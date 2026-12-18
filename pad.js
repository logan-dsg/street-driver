'use strict';
// Button bits match standard Gamepad API indices. Android supplies equivalent
// snapshots directly even on WebViews without navigator.getGamepads().
const pad={native:false,web:false,active:false,buttons:0,edges:0,x:0,look:0,lift:0,gas:0,brake:0,screen:'',index:0};
const deadAxis=(n,d=.13)=>Math.sign(n)*clamp((abs(n)-d)/(1-d),0,1);
function snapshot(bits,x,look,gas,brake,analog,vertical=0){
 pad.edges|=bits&~pad.buttons;
 pad.buttons=bits;
 pad.x=deadAxis(x,landscape()?.075:.13);pad.look=deadAxis(look,.16);pad.lift=-deadAxis(vertical,.16);
 pad.gas=analog&128?deadAxis(gas,.045):Number(!!(bits&128));
 pad.brake=analog&64?deadAxis(brake,.045):Number(!!(bits&64));
 if(bits||pad.x||pad.look||pad.lift||pad.gas||pad.brake)pad.active=true
}
window.padInput=(...data)=>{pad.native=true;pad.web=false;snapshot(...data)};
window.padGone=()=>{
 const used=pad.active;
 snapshot(0,0,0,0,0,0);
 pad.edges=0;pad.web=false;pad.active=false;pad.screen='';
 if(used&&state==='play')pause()
};
function webPad(){
 if(pad.native||!navigator.getGamepads)return;
 let pads;
 try{pads=navigator.getGamepads()}catch(e){return}
 let g=Array.from(pads).find(v=>v&&v.connected&&v.mapping==='standard');
 if(!g){if(pad.web)window.padGone();return}
 pad.web=true;
 let bits=0;
 for(let i=0;i<16;i++)if(g.buttons[i]?.pressed)bits|=1<<i;
 snapshot(bits,g.axes[0]||0,g.axes[2]||0,g.buttons[7]?.value||0,g.buttons[6]?.value||0,192,g.axes[3]||0)
}
function padFocus(){
 if(pad.screen!==state){
 pad.screen=state;pad.index=['garage','modes','options'].includes(state)?1:0
 }
 if(pad.index>=buttons.length)pad.index=0;return buttons[pad.index]
}
function moveFocus(dx,dy){
 let b=padFocus();if(!b)return;
 let best=Infinity,pick=pad.index;
 buttons.forEach((a,i)=>{
 let x=a.x+a.w/2-b.x-b.w/2,y=a.y+a.h/2-b.y-b.h/2;
 let along=x*dx+y*dy,across=abs(y*dx-x*dy);
 if(along<10||dx&&across>30)return;
 let cost=along+across*.74;
 if(cost<best){best=cost;pick=i}
 });
 pad.index=pick
}
function readPad(dt){
 webPad();
 let e=pad.edges,b=pad.buttons;pad.edges=0;
 const modal=state==="home"&&document.getElementById?.("driverCode");if(modal?.open){if(e&2)modal.close();return}
 if(!pad.active||document.hidden)return;
 if(e&&skip66())return;if(e||pad.gas>0||pad.brake>0)initAudio();
 if(e&512){
 if(state==='play'){pause();return}
 
 if(state==='pause'){resume();return}
 }
 if(state==='play'){
 if(e&4096)manualShift=1;if(e&8192)manualShift=-1;
 if(e&1024)signal60();if(e&8)press('cam');
 if(e&16)press('reset');
 let x=(b&32768?1:0)-(b&16384?1:0)||pad.x;
 if(!stick&&!input.left&&!input.right)input.turn=x;
 input.gas=max(+!!input.gas,pad.gas,b&1?1:0);
 input.brake=max(+!!input.brake,pad.brake,b&4?1:0);
 input.hand=!!(input.hand||b&2);
 input.nitro=!!(input.nitro||b&32);
 return
 }
 if(!buttons.length||buttons[0].state!==state)return;
 if(e&2){backGame();return}
 if(state==='catalog'&&e&48){page65(cfg.catalog62+(e&32?1:-1));return}
 if(state==='catalog'&&e&8&&buttons[pad.index]?.car65){buttons[pad.index+1].fn();save();return}
 padFocus();
 if(['garage','photo','shop'].includes(state)){

 if(!desk64.modal&&state==='garage'&&e&48){select20(garage.owned[wrap(garage.owned.indexOf(garage.car)+(e&32?1:-1),garage.owned.length)])}
 }
 if(e&4096)moveFocus(0,-1);
 if(e&8192)moveFocus(0,1);
 if(e&16384)moveFocus(-1,0);
 if(e&32768)moveFocus(1,0);
 if(e&1){
 let item=padFocus();
 if(item&&item.state===state){tone(574,.075,.105);item.fn();save()}
 }
}
function padOverlay(){
 if(!pad.active||state==='play')return;
 let b=padFocus();
 if(b)box(b.x-3,b.y-3,b.w+6,b.h+6,'transparent',12,'#53ecff');
 if(state==='pause'||state==='home'){
 let msg=state==='pause'?'RT  Газ     LT  Тормоз     B  Ручник     RB  Нитро     Y  Камера     LB  Сброс':'ГЕЙМПАД     /     A  Выбрать     B  Назад';
 text(msg,state==='home'?W-max(51,W*.052):W/2,state==='home'?115:635,18,'#74edff',state==='home'?'right':'center')
 }
}
