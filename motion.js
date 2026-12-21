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
// Canvas feedback is read-only with respect to menus, gestures and driving.
// Shared clock is never used: a paused game still responds visually.
const uiFeedback66={active:new Map(),fading:[],press:new Map()};
const lessMotion66=matchMedia('(prefers-reduced-motion: reduce)');
function resetTouchFeedback66(){
 uiFeedback66.active.clear();uiFeedback66.fading.length=0;uiFeedback66.press.clear()
}
function touchFeedback66(id,x,y,kind){
 if(!Number.isFinite(x)||!Number.isFinite(y)||lessMotion66.matches)return;
 const now=performance.now(),m=uiFeedback66;
 if(m.active.size>=8)m.active.delete(m.active.keys().next().value);
 m.active.set(id,{x,y,sx:x,sy:y,at:now,points:[{x,y,at:now}],kind,swipe:false,w:W,h:H})
}
function moveTouchFeedback66(id,x,y){
 const t=uiFeedback66.active.get(id);
 if(!t||!Number.isFinite(x)||!Number.isFinite(y))return;
 const now=performance.now();
 if(t.w!==W||t.h!==H){
  Object.assign(t,{x,y,sx:x,sy:y,w:W,h:H,at:now,swipe:false});t.points=[{x,y,at:now}];return
 }
 t.x=x;t.y=y;
 if(t.kind==='control'||lessMotion66.matches)return;
 if(!t.swipe&&Math.hypot(x-t.sx,y-t.sy)<15)return;
 t.swipe=true;
 const last=t.points.at(-1);
 if(now-last.at<17||Math.hypot(x-last.x,y-last.y)<7)return;
 t.points.push({x,y,at:now});
 if(t.points.length>7)t.points.shift()
}
function finishTouchFeedback66(id,x,y,cancelled=false){
 const m=uiFeedback66,t=m.active.get(id);
 if(!t)return;
 m.active.delete(id);
 if(cancelled||lessMotion66.matches||t.w!==W||t.h!==H)return;
 if(Number.isFinite(x)&&Number.isFinite(y)){t.x=x;t.y=y}
 t.end=performance.now();
 if(m.fading.length>=10)m.fading.shift();
 m.fading.push(t)
}
function drawTouchFeedback66(){
 const m=uiFeedback66;
 if(lessMotion66.matches){if(m.active.size||m.fading.length||m.press.size)resetTouchFeedback66();return}
 if(typeof player!=='undefined'&&player?.noHud&&state==='play'&&!m.active.size&&!m.fading.length)return;
 if(!m.active.size&&!m.fading.length)return;
 const now=performance.now();
 if(typeof player!=='undefined'&&player?.noHud&&state==='play'){m.active.clear();m.fading.length=0;return}
 m.fading=m.fading.filter(t=>now-t.end<240&&t.w===W&&t.h===H);
 ui.save();ui.lineCap='round';ui.lineJoin='round';
 for(const collection of [m.fading,m.active.values()])for(const t of collection){
  if(t.w!==W||t.h!==H)continue;
  if(t.swipe){
   for(let i=1;i<t.points.length;i++){
    const a=t.points[i-1],b=t.points[i],weight=Math.max(0,1-(now-b.at)/150);
    if(weight>0){ui.globalAlpha=.45*weight;line(a.x,a.y,b.x,b.y,'#ffad7b',2.5)}
   }
   const fade=t.end==null?Math.max(0,1-(now-t.points.at(-1).at)/150):Math.max(0,1-(now-t.end)/210);
   if(fade>0){ui.globalAlpha=.45*fade;circ(t.x,t.y,4,'#ffe1c9')}
  }
  const age=now-(t.end??t.at),length=t.end==null?170:230;
  if(age<length){
   const k=Math.max(0,Math.min(1,age/length)),radius=t.kind==='control'?12:t.kind==='button'?24:16;
   const x=t.end!=null?t.x:t.sx,y=t.end!=null?t.y:t.sy;
   ui.globalAlpha=(1-k)*(t.kind==='control'?.38:.68);
   circ(x,y,4+radius*out66(k),null,'#ffd2af',1.8)
  }
 }
 ui.restore()
}
function press66(x,y,w,h,on){
 ui.save();
 if(lessMotion66.matches)return;
 const items=uiFeedback66.press;
 if(!on&&!items.size)return;
 const key=state+'/'+[x,y,w,h].map(Math.round).join('/');
 const now=performance.now();let item=items.get(key);
 if(on&&!item){
  if(items.size>=28)items.delete(items.keys().next().value);
  item={at:now,last:now,on:true,scale:.018,release:0};items.set(key,item)
 }
 if(!item)return;
 if(now-item.last>325&&!on){items.delete(key);return}
 if(on){if(!item.on){item.on=true;item.at=now;item.release=0}item.scale=.018+.034*out66((now-item.at)/95)}
 else{
  if(item.on){item.on=false;item.release=now;item.releaseScale=item.scale}
  const phase=(now-item.release)/165;
  if(phase>=1){items.delete(key);return}
  item.scale=phase<.62?item.releaseScale*(1-out66(phase/.62)):-.012*Math.sin(Math.PI*(phase-.62)/.38)
 }
 item.last=now;
 const k=1-item.scale;ui.translate((x+w*.5)*(1-k),(y+h*.5)*(1-k));ui.scale(k,k)
}
