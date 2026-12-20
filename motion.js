'use strict';
const cine66={started:false,active:false,t:0,anchor:575,section:-1000,dialog:-1000,dir:1,values:new Map()};
const smooth66=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
const out66=t=>1-(1-clamp(t,0,1))**3;
function section66(dir=1){cine66.section=performance.now();cine66.dir=dir||1}
// Same approved SD road badge as the HTML loading and orientation screens.
const introBadge66=new Image();
introBadge66.src='icon192.png?v=sd-road';
function introLogo66(x,y,size){
 if(!introBadge66.complete||!introBadge66.naturalWidth)return;
 ui.save();ui.beginPath();ui.roundRect(x,y,size,size,size*.22);ui.clip();
 ui.drawImage(introBadge66,x,y,size,size);ui.restore()
}
function start66(){
 let m=cine66;m.started=true;
 if(state!=='home'||cfg.noIntro66||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 m.active=true;m.t=0;m.anchor=player.s
}
function skip66(){
 const m=cine66;if(!m.active)return false;
 m.active=false;m.t=4;player.s=m.anchor;player.v=player.spin=player.tilt=0;player.brake=false;
 transition=-1000;buttons=[];buttonDown={};return true
}
function arrive66(dt){
 const m=cine66;if(!m.active)return;
 if(state!=='home'){m.active=false;return}
 if(ready)m.t+=min(dt,.085);
 let t=clamp((m.t-.34)/1.93,0,1),q=1-t;
 // Constant initial approach, followed by progressive braking and release.
 let rest=24*q*q*q*(2-q);
 player.s=m.anchor-rest;player.v=24/1.93*(6*q*q-4*q*q*q);
 player.spin=-rest/.357;player.brake=t>.31&&t<1;
 player.tilt=-.032*sin(PI*t)**2;
 if(m.t>=3.37)skip66()
}
function introUI66(){
 let t=cine66.t;
 if(t<.34)box(0,0,W,H,"rgba(7,12,21,"+(.6*(1-smooth66(t/.34)))+")");
 if(t<2.28){
 ui.save();ui.globalAlpha=smooth66(t/.32)*(1-smooth66((t-1.93)/.35));
 introLogo66(51,27,92);text('ПРОПУСТИТЬ',W-86,652,17,white,'right');chevron(W-65,652,9,14);ui.restore();return
 }
 ui.globalAlpha=smooth66((t-2.28)/.42);menuUI();
 if(t<3.27)buttons=[]
}
function enter66(t,dx,dy){
 ui.save();let k=out66(t);ui.globalAlpha*=k;ui.translate((1-k)*dx,(1-k)*dy)
}
function homePart66(n){
 let m=cine66;
 let t=m.active?(m.t-2.28-n*.077)/.44:(performance.now()-transition-n*16)/275;
 enter66(t,n<5?-42:0,n<5?0:24)
}
function rowEnter66(i){
 enter66((performance.now()-max(transition,cine66.section)-i*17)/235,21*cine66.dir,0)
}
function switch66(o){
 const key=state+'/'+o.s,now=performance.now(),to=+o.on;
 let v=cine66.values.get(key);
 if(!v){v={start:now,from:to,to};cine66.values.set(key,v)}
 const pos=mix(v.from,v.to,smooth66((now-v.start)/160));
 if(to!==v.to)Object.assign(v,{start:now,from:pos,to});
 return pos
}
function press66(x,y,w,h,on){
 ui.save();
 if(on){
 let k=1-.038*out66((performance.now()-(cine66.down||0))/90);
 ui.translate((x+w*.5)*(1-k),(y+h*.5)*(1-k));ui.scale(k,k)
 }
}
