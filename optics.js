'use strict';
// Reflection view, drawn below the local road plane into a reduced viewport.
const reflectionTex=gl.createTexture();
let reflectPass=false,reflectionSize='';
gl.activeTexture(gl.TEXTURE6);gl.bindTexture(gl.TEXTURE_2D,reflectionTex);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
for(let k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);
gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,1,1,0,gl.RGB,gl.UNSIGNED_BYTE,null);
gl.useProgram(main.p);gl.uniform1i(main.u.reflections,6);
// Reuse only consecutive captures of the same view. Invalidate on camera
// cuts, steering, sudden changes of FOV, resize, respawn or a new race.
const planar={frame:-2,stamp:-1,owner:null,axes:new Float32Array(9)};
let probeStamp=-1,probeOwner=null;
function reusePlanar(ground){
 const m=planar,frame=perfManager.frame;
 const consecutive=frame===m.frame+1;
 m.frame=frame;
 const interval=1/(perfManager.level>=1?30:abs(player.v)>42?60:30);
 if(consecutive&&m.owner===player&&m.cam===cfg.cam&&m.q===cfg.quality&&
    m.w===view.width&&m.h===view.height&&m.layout===layout&&
    renderSeconds-m.stamp<interval-.0001&&abs(ground-m.y)<.25&&
    abs(lens[1]-m.zoom)<.012&&abs(eye[0]-m.x)<1.95&&abs(eye[2]-m.z)<1.95&&
    abs(eye[1]-m.height)<.15){
   let stable=true;
   for(let i=0;i<9;i++)if(abs(cam[i]-m.axes[i])>.012){stable=false;break}
   if(stable)return true
 }
 m.owner=player;m.cam=cfg.cam;m.layout=layout;m.q=cfg.quality;
 m.w=view.width;m.h=view.height;m.y=ground;m.zoom=lens[1];
 m.x=eye[0];m.z=eye[2];m.height=eye[1];m.axes.set(cam);m.stamp=renderSeconds;
 return false
}
function mirrorBasis(v,n){
 const h=2*dot(v,n);
 return [v[0]-h*n[0],v[1]-h*n[1],v[2]-h*n[2]]
}
// Render-only moisture/ice; never write the wet value consumed by driving.
function visualWet67(water,snow){return clamp(max(water,.22*snow),0,1)}
function optics(cars,ground,dusk){
 let u=main.u;const film=visualWet67(wet,wx.snow);
 gl.uniform2f(u.viewport,view.width,view.height);
 gl.uniform1f(u.dampRoad,film);gl.uniform1f(u.mist,inStudio?0:wx.fog);
 gl.uniform1f(u.mirror,0);gl.uniform1f(u.coat,0);gl.uniform1f(u.tint,1);

 if(perfManager.compact)return;
 if(inStudio?cfg.quality===0:perfManager.level>=6||film<.1||!cfg.reflect||cfg.quality<1)return;
 if(!inStudio&&state==='play'&&!player.tumbling&&reusePlanar(ground)){
  gl.uniform1f(u.mirror,-1);return
 }

 let oldEye=eye,oldCam=cam;
 const pitch=inStudio?0:slope(player.s),yaw=inStudio?0:angle(player.s);
 const normal=unit([-pitch*sin(yaw),1,-pitch*cos(yaw)]);
 gl.uniform3fv(u.planeNormal,normal);
 const anchor=[driverPos[0],ground,driverPos[2]];
 eye=add(anchor,mirrorBasis(sub(eye,anchor),normal));
 cam=[...mirrorBasis(cam.slice(0,3),normal),...mirrorBasis(cam.slice(3,6),normal),...mirrorBasis(cam.slice(6,9),normal)];
 const scale=cfg.quality===3?.60:cfg.quality===2?.36:.34;
 let w=max(1,floor(view.width*scale)),h=max(1,floor(view.height*scale));
 gl.viewport(0,0,w,h);reflectPass=true;setup(main,dusk);gl.uniform1f(u.mirror,1);
 if(inStudio){
 gl.clearColor(.16,.196,.235,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);drawCar(player,true)
 }else{
 if(layout)drawRoutes();else drawTown();
 if(cfg.cam<3||state==='photo')drawCar(player,true);
 for(let v of cars)if(v!==player&&hypot(...sub(road(v.s,v.x),driverPos))<65)drawCar(v,false);
 backdrop(dusk);}
 gl.activeTexture(gl.TEXTURE6);gl.bindTexture(gl.TEXTURE_2D,reflectionTex);
 if(reflectionSize!==w+'x'+h){
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,w,h,0,gl.RGB,gl.UNSIGNED_BYTE,null);reflectionSize=w+'x'+h
 }
 gl.copyTexSubImage2D(gl.TEXTURE_2D,0,0,0,0,0,w,h);
 eye=oldEye;cam=oldCam;reflectPass=false;
 gl.viewport(0,0,view.width,view.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);setup(main,dusk);
 gl.uniform1f(u.mirror,-1)
}
// A four-face strip in world space. Only the highest preset refreshes this.
// Amortise updates over four frames and never sample the active capture.
const roadCube=gl.createTexture();
let face56=0,signature56='',last56=zero;
gl.activeTexture(gl.TEXTURE12);gl.bindTexture(gl.TEXTURE_2D,roadCube);
gl.texStorage2D(gl.TEXTURE_2D,8,gl.RGB8,512,128);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
gl.useProgram(main.p);gl.uniform1i(main.u.localMap,12);
function roadProbe(dusk,pose){
 let u=main.u;
 gl.uniform1f(u.useLocal,0);
 if(inStudio||perfManager.compact||perfManager.level>=4||cfg.quality!==3||!cfg.reflect||cfg.cam===3&&state==='play'||min(view.width,view.height)<128){signature56='';return}
 let key=[layout,cfg.land,cfg.span,cfg.highWeather,cfg.weather,cfg.day,Math.round(indoor*4)].join(':');
 let fresh=probeOwner!==player||key!==signature56||hypot(...sub(pose,last56))>30;
 const faceHz=perfManager.level?30:abs(player.v)>30?60:40;
 if(!fresh&&renderSeconds-probeStamp<1/faceHz-.0001){gl.uniform1f(u.useLocal,1);return}
 probeStamp=renderSeconds;probeOwner=player;signature56=key;last56=pose;
 let old=[eye,cam,lens];
 eye=add(pose,[0,1.13,0]);lens=[1,1];
 gl.uniform1f(u.mirror,0);gl.uniform1f(u.shadePower,0);
 gl.uniform1f(u.dampRoad,0);gl.uniform1f(u.mist,wx.fog);
 gl.enable(gl.SCISSOR_TEST);gl.scissor(0,0,128,128);gl.viewport(0,0,128,128);
 reflectPass=true;
 for(let i=0;i<(fresh?4:1);i++){
  let j=face56++%4;
  cam=rot(j*PI*.5);setup(main,dusk);
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  if(layout)drawRoutes();else drawTown();
  for(let list of [bots,traffic])for(let a of list)if(visible(road(a.s,a.x),3,40))drawCar(a,false);
  backdrop(dusk);
  gl.activeTexture(gl.TEXTURE12);gl.bindTexture(gl.TEXTURE_2D,roadCube);
  gl.copyTexSubImage2D(gl.TEXTURE_2D,0,j*128,0,0,0,128,128)
 }
 gl.generateMipmap(gl.TEXTURE_2D);
 reflectPass=false;
 gl.disable(gl.SCISSOR_TEST);gl.viewport(0,0,view.width,view.height);
 gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 [eye,cam,lens]=old;setup(main,dusk);gl.uniform1f(u.useLocal,1)
}
