'use strict';
// Two-player LAN sprint. Only small, bounded numeric state messages.
let net={id:0,peer:0,text:'',remote:null,tick:0,last:0,result:0};
function stopNet(){exit61();
 if(net.id&&window.SV)SV.closeRoom();
 net.id=net.peer=0;net.remote=null
}
function joinNet(){
 stopNet();home();change('lan');
 net.id=1+floor(Math.random()*1e8);net.tick=0;net.result=net.other=0;
 net.text='Поиск второго игрока…';
 if(!window.SV||!SV.openRoom())net.text='Нужен Android и доступ к сети Wi-Fi'
}
function lanUI(x){if(duo)return roomUI61(x,duo);
 backTitle('Заезд по Wi-Fi',x);
 box(x,202,663,267,panelBg,16);
 text('804 М   /   ДВА ИГРОКА',x+32,249,34,white,'left',true);
 text('Подключите оба телефона к одной сети Wi-Fi.',x+32,307,21);
 text('Откройте этот режим на обоих устройствах.',x+32,345,21);
 text(net.text,x+32,416,20,orange);
}
const peersInRange=[];
function netCars(){
 peersInRange.length=0;
 if(duo?.live){
  if(duo.peerCar&&now61()-duo.last<2000)peersInRange.push(duo.peerCar);
  if(duo.other80)for(const remote of duo.other80.values())peersInRange.push(remote.car);
 }else if(mode===10&&net.remote)peersInRange.push(net.remote);
 return peersInRange;
}
function netUpdate(dt){if(duo)return update61(dt);
 if(!net.id||!window.SV)return;
 let now=performance.now()/1000;
 if((net.tick-=dt)>0)return;
 net.tick=.055;
 let active=mode===10&&state!=='lan';
 if(active&&state==='finish')net.result=time;
 let msg=[net.id,net.peer,active?player.s.toFixed(2):0,active?player.x.toFixed(2):0,cfg.model,cfg.paint,net.result,active?1:0].join(',');
 let reply=SV.exchange(msg);
 if(reply){
 let a=reply.split(',').map(Number);
 if(a.length===8&&a.every(Number.isFinite)&&a[0]!==net.id&&a[0]>0&&(!a[1]||a[1]===net.id)&&(!net.peer||a[0]===net.peer)){
 net.peer=a[0];net.last=now;
 if(state==='lan'&&a[1]===net.id){start(10);net.text='804 м';net.remote=entity(0,-player.x,1)}
 if(net.remote){
 Object.assign(net.remote,{s:clamp(a[2],-1600,1000),x:clamp(a[3],-9,9),model:clamp(floor(a[4]),0,fleet.length-1),paint:clamp(floor(a[5]),0,7)});
 net.text=a[6]?'Соперник  '+formatTime(a[6]):'Разрыв  '+Math.round(player.s-a[2])+' м';
 if(a[6])net.other=a[6];if(state==='finish'&&net.other)winner=time<=net.other
 }
 }}
 if(net.peer&&now-net.last>5){
 if(state==='lan')net.peer=0;
 else{net.text='Связь потеряна';net.remote=null}
 }
}
