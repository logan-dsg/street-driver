'use strict';
const portraitQuery=matchMedia('(orientation: portrait) and (any-pointer: coarse)');
const rotate22=()=>portraitQuery.matches;
const width22=()=>rotate22()?innerHeight:innerWidth;
const height22=()=>rotate22()?innerWidth:innerHeight;

const view=document.querySelector('#view'),hud=document.querySelector('#hud'),ui=hud.getContext('2d');
document.title='Street Driver 6.11';
function context22(options){try{return view.getContext('webgl2',options)}catch{return null}}
// Avoid multisampling the entire back buffer on memory-constrained devices.
const limitedGPU=(navigator.deviceMemory>0&&navigator.deviceMemory<=2)||
 (navigator.hardwareConcurrency>0&&navigator.hardwareConcurrency<=4&&matchMedia('(any-pointer: coarse)').matches);
const gl=context22({alpha:false,antialias:!limitedGPU,depth:true,powerPreference:'high-performance'})||context22({alpha:false,antialias:false,depth:true})||context22({});
if(!gl){
 const fallback=document.createElement('template');
 fallback.innerHTML='<main style="max-width:540px;margin:15vh auto;color:white;font:18px system-ui;padding:24px"><h1 style="color:#ff693e">Street Driver</h1><p style="margin:24px 0">Браузер не смог запустить WebGL 2. Включите аппаратное ускорение или откройте игру в обновлённом Chrome, Safari или Firefox.</p><a href="./" style="color:#7fe9d4">Повторить запуск</a></main>'; 
 const main=fallback.content.firstElementChild;
 const install=document.getElementById('install-game');
 const help=document.getElementById('install-help');
 if(install){main.append(install);install.classList.add('install-fallback')}
 document.body.replaceChildren(main,...(help?[help]:[]));
 throw Error('WebGL2 required');
}
view.onwebglcontextlost=e=>{e.preventDefault();window.suspendGame?.();const message=document.createElement('p');message.textContent='Восстанавливаем графику…';message.style.cssText='position:fixed;inset:40% 0 auto;text-align:center;color:white;background:#101827;padding:16px;z-index:9999';document.body.append(message)};view.onwebglcontextrestored=()=>location.reload();
const {sin,cos,min,max,hypot,abs,sqrt,floor,PI,atan2,exp,pow}=Math,TAU=2*PI;
const clamp=(x,a,b)=>max(a,min(b,x)),mix=(a,b,t)=>a+(b-a)*t;
let seed=24891;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul=(a,t)=>[a[0]*t,a[1]*t,a[2]*t],unit=a=>mul(a,1/(hypot(...a)||1)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const up=[0,1,0],zero=[0,0,0],I=[1,0,0,0,1,0,0,0,1];
function rot(y=0,p=0,r=0){
 let f=[sin(y)*cos(p),sin(p),cos(y)*cos(p)],x=[cos(y),0,-sin(y)],v=cross(f,x);
 return [...add(mul(x,cos(r)),mul(v,sin(r))),...sub(mul(v,cos(r)),mul(x,sin(r))),...f]
}
function trans(m,a){
 const x=a[0],y=a[1],z=a[2];
 return [m[0]*x+m[3]*y+m[6]*z,m[1]*x+m[4]*y+m[7]*z,m[2]*x+m[5]*y+m[8]*z]
}
function compose(m,b){
 const out=new Array(9);
 for(let i=0;i<9;i+=3){
  let x=b[i],y=b[i+1],z=b[i+2];
  out[i]=m[0]*x+m[3]*y+m[6]*z;out[i+1]=m[1]*x+m[4]*y+m[7]*z;out[i+2]=m[2]*x+m[5]*y+m[8]*z
 }
 return out
}
function program(v,f){
 let p=gl.createProgram();
 for(let [t,s] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){
 let h=gl.createShader(t);gl.shaderSource(h,'#version 300 es\nprecision highp float;\n'+s);gl.compileShader(h);
 if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
 let u={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){let n=gl.getActiveUniform(p,i).name;u[n]=gl.getUniformLocation(p,n)}
 return {p,u}
}
const cameraGL='uniform vec3 eye; uniform mat3 cam; uniform vec2 lens; uniform float dusk;\n';
let eye,cam,lens,W,H;
const quietScenery31=Object.freeze([1,0,0,0,0,0,0]);
let visualDistance31=NaN,visualFrame31=null,skyTint58=null;
const plainSky58=[0,0,0,0];
function visualFrameAt31(){
 if(inStudio||!player||!landscape())return quietScenery31;
 const m=player.s+distanceBase;
 if(visualDistance31!==m||!visualFrame31){visualDistance31=m;visualFrame31=visualWeights31(m);skyTint58=extraTour58()?tourSky58(m):plainSky58}
 return visualFrame31
}
function inTokyo32(){return visualFrameAt31()[5]>.5}
function setup(p,d){
 gl.useProgram(p.p);let u=p.u;if(u.solarPower)gl.uniform1f(u.solarPower,solarCache.power);if(u.sunDir67)gl.uniform3fv(u.sunDir67,sunDirection(d));const visual=visualFrameAt31();if(u.tintTour58)gl.uniform4fv(u.tintTour58,!inStudio&&player&&landscape()?skyTint58||plainSky58:plainSky58);if(u.tokyo31)gl.uniform1f(u.tokyo31,visual[5]);if(u.detail30)gl.uniform1f(u.detail30,perfManager.compact?-1:cfg.quality);if(u.solar60){let t=time-(player?.bolt??-9);gl.uniform3f(u.solar60,solarSweep(),t>=0&&t<.37?exp(-7*t):0,visual[6])}if(u.climate)gl.uniform4f(u.climate,visual[1],visual[2],visual[3],visual[4]);if(u.storm)gl.uniform4f(u.storm,wx.rain,wx.snow,wx.dust,wx.fog);gl.uniform3fv(u.eye,eye);gl.uniformMatrix3fv(u.cam,false,cam);gl.uniform2fv(u.lens,lens);gl.uniform1f(u.dusk,d)
}
let bank90=0;
function begin(a,b,fov,d=0,scale=1){
 visualDistance31=NaN;
 const aspect=width22()/height22();
 const limit=perfManager.pixelHeightLimit(aspect);
 let h=max(1,Math.round(min(limit,min(1080,height22()*devicePixelRatio)*scale))),w=max(1,Math.round(h*aspect));
 if(view.width!==w||view.height!==h){view.width=w;view.height=h;gl.viewport(0,0,w,h)}
 H=720;W=max(1200,H*width22()/height22());
 let hh=Math.round(min(height22()*devicePixelRatio,960)),ww=Math.round(hh*width22()/height22());
 if(hud.width!==ww||hud.height!==hh){hud.width=ww;hud.height=hh}
 ui.setTransform(ww/W,0,0,hh/H,0,0);ui.clearRect(0,0,W,H);
 eye=a;let z=unit(sub(b,a)),x=unit(cross(up,z));cam=compose([...x,...cross(z,x),...z],rot(0,0,bank90));let fy=1/Math.tan(fov*PI/360);lens=[fy*h/w,fy];
 gl.clearColor(.83,.54,.5,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.enable(gl.DEPTH_TEST);setup(main,d);gl.uniform1f(main.u.tunnelLight,indoor);gl.uniform1f(main.u.rockOrigin,landscape()?z70(distanceBase):0);gl.uniform1f(main.u.tm,clock);gl.uniform3fv(main.u.driver,driverPos);gl.uniform1f(main.u.speed,blur);
 const headlights=!inStudio&&player&&cfg.beams&&cfg.quality>0&&!player.tumbling;
 const high=headlights&&(high60(player)||player.long62);
 const power=headlights?(high?1:max(d,indoor,wx.fog*.7)):0;
 gl.uniform3f(main.u.beamPower,power&&!lamp60(player,-1)?power:0,power&&!lamp60(player,1)?power:0,high?55:33);
 if(power)gl.uniformMatrix3fv(main.u.beamFrame,false,frameFor(player,true));
}
function color(c){return typeof c=='number'?[(c>>16&255)/255,(c>>8&255)/255,(c&255)/255,1]:c}
// Every Mesh emits the same two triangles per quad. Share their GPU indices.
const indexPool35=new Map();
function quadIndices35(count){
 let size=256;
 while(size<count)size*=2;
 if(!indexPool35.has(size)){
  let small=size<16384;
  const data=small?new Uint16Array(size*6):new Uint32Array(size*6);
  for(let j=0,i=0;j<size*6;j+=6,i+=4){
   data[j]=i;data[j+1]=i+1;data[j+2]=i+2;data[j+3]=i;data[j+4]=i+2;data[j+5]=i+3
  }
  indexPool35.set(size,{data,type:small?5123:5125})
 }
 return indexPool35.get(size)
}
class Mesh{
 constructor(){this.vertices=new Float64Array(52*8);this.used=0;this.frame=I;this.origin=zero}
 get data(){return this.view35||(this.view35=this.vertices.subarray(0,this.used))}
 get ids(){return quadIndices35(this.used/52).data.subarray(0,this.used/52*6)}
 at(p=zero,r=I){this.frame=r;this.origin=p;return this}
 q(a,b,c,d,col,k=0,uv=[0,0,1,1],ns=null){
 const m=this.frame,o=this.origin,cc=color(col);
 let n=ns?null:unit(cross(sub(b,a),sub(d,a)));
 if(n&&m!==I)n=trans(m,n);
 let t=this.used,v=this.vertices;
 if(t+52>v.length){this.vertices=new Float64Array(v.length*2);this.vertices.set(v);v=this.vertices}
 this.view35=null;
 for(let i=0;i<4;i++){
  let p=i===0?a:i===1?b:i===2?c:d,j=ns?ns[i]:n;
  if(m!==I){p=trans(m,p);if(ns)j=trans(m,j)}
  v[t++]=p[0]+o[0];v[t++]=p[1]+o[1];v[t++]=p[2]+o[2];
  v[t++]=j[0];v[t++]=j[1];v[t++]=j[2];v[t++]=cc[0];v[t++]=cc[1];v[t++]=cc[2];v[t++]=cc[3];
  v[t++]=uv[i===0||i===3?0:2];v[t++]=uv[i<2?1:3];v[t++]=k
 }
 this.used=t
 }
 box(x,y,z,w,h,l,c,k=0){
 let a=x-w/2,b=x+w/2,d=y-h/2,e=y+h/2,f=z-l/2,g=z+l/2;
 this.q([a,d,f],[a,d,g],[a,e,g],[a,e,f],c,k);this.q([b,d,g],[b,d,f],[b,e,f],[b,e,g],c,k);
 this.q([a,d,g],[b,d,g],[b,e,g],[a,e,g],c,k);this.q([b,d,f],[a,d,f],[a,e,f],[b,e,f],c,k);
 this.q([a,e,g],[b,e,g],[b,e,f],[a,e,f],c,k);this.q([a,d,f],[b,d,f],[b,d,g],[a,d,g],c,k)
 }
 bake(capacity=0){
 let vao=gl.createVertexArray();gl.bindVertexArray(vao);let buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(this.data),gl.STATIC_DRAW);
 let i=0,offset=0;for(let n of [3,3,4,3]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i++,n,gl.FLOAT,false,52,offset);offset+=n*4}
 const idx=this.triangleIndices?{data:this.triangleIndices,type:5123}:quadIndices35(this.used/52),count=this.triangleIndices?.length??this.used/52*6;
 if(!idx.buffer){
  idx.buffer=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,idx.buffer);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,idx.data,gl.STATIC_DRAW)
 }else gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,idx.buffer);
 if(capacity){
 let buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,capacity*16,gl.DYNAMIC_DRAW);
 gl.enableVertexAttribArray(4);gl.vertexAttribPointer(4,4,gl.FLOAT,false,16,0);gl.vertexAttribDivisor(4,1);
 return function(data,n){
 gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferSubData(gl.ARRAY_BUFFER,0,data,0,n*4);
 gl.uniform3fv(main.u.off,zero);gl.uniformMatrix3fv(main.u.basis,false,I);
 gl.drawElementsInstanced(gl.TRIANGLES,count,idx.type,0,n)
 }
 }
 const ownIndices=!!this.triangleIndices;let draw=function(o=zero,r=I,u=main.u){gl.uniform3fv(u.off,o);gl.uniformMatrix3fv(u.basis,false,r);gl.bindVertexArray(vao);gl.drawElements(gl.TRIANGLES,count,idx.type,0)}
 draw.instances35=(o,r,extra,n)=>{
  const u=main.u;
  gl.uniform3fv(u.off,o);gl.uniformMatrix3fv(u.basis,false,r);
  gl.uniformMatrix4fv(u['instance35[0]'],false,extra,0,(n-1)*16);
  gl.bindVertexArray(vao);gl.drawElementsInstanced(gl.TRIANGLES,count,idx.type,0,n)
 };
 draw.triangles=count/3;draw.dispose=()=>{if(ownIndices)gl.deleteBuffer(idx.buffer);gl.deleteVertexArray(vao);gl.deleteBuffer(buf)};return draw
 }
}

function backdrop(d){
 gl.depthFunc(gl.LEQUAL);gl.depthMask(false);setup(sky,d);gl.uniform1f(sky.u.skyTime,clock);gl.bindVertexArray(null);
 // Sky and main use mutually exclusive textures on the last guaranteed slot.
 // Keep all existing main-material bindings intact for following passes.
 gl.activeTexture(gl.TEXTURE0+15);gl.bindTexture(gl.TEXTURE_2D,skyPanorama67);
 gl.uniform1f(sky.u.cloudReady67,skyReady67?1:0);gl.drawArrays(gl.TRIANGLES,0,3);
 gl.bindTexture(gl.TEXTURE_2D,graniteMap);gl.activeTexture(gl.TEXTURE0);
 gl.depthMask(true);gl.depthFunc(gl.LESS);gl.useProgram(main.p)
}
