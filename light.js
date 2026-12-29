'use strict';
// Orthographic projection of actual vehicle geometry into a local shadow mask.
function renderTexture(slot){
 const tex=gl.createTexture(),fb=gl.createFramebuffer();
 gl.activeTexture(gl.TEXTURE0+slot);gl.bindTexture(gl.TEXTURE_2D,tex);
 for(let t of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,t,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 let w=0,h=0;
 return {tex,bind(x,y){
  gl.activeTexture(gl.TEXTURE0+slot);gl.bindTexture(gl.TEXTURE_2D,tex);
  gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
  if(w!==x||h!==y){
   w=x;h=y;gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
   gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0)
  }
  gl.bindTexture(gl.TEXTURE_2D,null);gl.viewport(0,0,w,h)
 },end(){
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,view.width,view.height);
  gl.activeTexture(gl.TEXTURE0+slot);gl.bindTexture(gl.TEXTURE_2D,tex)
 }}
}
const shadeTarget=renderTexture(8),haloTarget=renderTexture(9);
gl.useProgram(main.p);gl.uniform1i(main.u.shadeMap,8);
// The shadow mask uses car-relative coordinates. Keep the car itself
// full resolution in the main view, showroom and planar reflections.
let castingMask=false;
const maskCache={owner:null,stamp:-1};
function castShadows(cars,pose,dusk){
 const u=main.u;
 const active=!inStudio&&perfManager.level<5&&cfg.quality>0&&cfg.sunShadows;
 gl.uniform1f(u.shadePower,active?.51-.21*dusk:0);
 if(!active){maskCache.owner=null;return}
 const n=perfManager.level>=2?320:[0,384,768,1024][cfg.quality];
 const t=(1-indoor)*(1-dusk),dir=sunDirection(dusk);
 // The vehicle and scenery now share the same physical lighting
 // direction. Bound night/very-low sun slopes within the 40-metre mask.
 const altitude=max(.15,dir[1]);
 gl.uniform2f(u.lightSlope,-dir[0]/altitude*t-.12,-dir[2]/altitude*t-.21);
 const cache=maskCache;
 if(state==='play'&&!player.tumbling&&cache.owner===player&&cache.size===n&&
    cache.model===cfg.model&&cache.count===cars.length&&abs(cache.yaw-player.yaw)<.02&&
    renderSeconds-cache.stamp<1/30-.0001)return;
 cache.owner=state==='play'&&!player.tumbling?player:null;cache.size=n;
 cache.model=cfg.model;cache.count=cars.length;cache.yaw=player.yaw;cache.stamp=renderSeconds;
 shadeTarget.bind(n,n);
 gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
 gl.disable(gl.DEPTH_TEST);gl.uniform1f(u.casting,1);
 castingMask=true;
 try{drawCar(player,true)}finally{castingMask=false}
 for(let c of cars)if(hypot(...sub(road(c.s,c.x),pose))<(perfManager.level>=2?13:22))drawCar(c,false);
 gl.uniform1f(u.casting,0);gl.enable(gl.DEPTH_TEST);shadeTarget.end()
}
const highlights=program(`
out vec2 uv;
void main(){uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(uv*2.-1.,0.,1.);}`,`
in vec2 uv;uniform sampler2D img;out vec4 frag;
void main(){
 vec2 s=1./vec2(textureSize(img,0));vec3 sum=vec3(0.);
 // Quarter-resolution local contrast rejects large bright panels and
 // continuous snowfields. Compare highlights to a wider four-tap surround.
 vec2 r=s*6.;
 vec3 surround=.25*(texture(img,uv+r).rgb+texture(img,uv-r).rgb+
   texture(img,uv+vec2(r.x,-r.y)).rgb+texture(img,uv+vec2(-r.x,r.y)).rgb);
 float background=max(surround.r,max(surround.g,surround.b));
 for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){
 vec3 c=texture(img,uv+vec2(i,j)*s*1.35).rgb;
 float v=max(c.r,max(c.g,c.b));
 float chroma=v-min(c.r,min(c.g,c.b));
 float lamp=smoothstep(.69,.98,v)*smoothstep(.18,.62,chroma);
 float whiteHot=smoothstep(.87,1.,v);
 float isolation=smoothstep(.105,.56,v-background);
 sum+=c*c*isolation*max(lamp*1.12,whiteHot*.83);
 }
 frag=vec4(sum/9.,1.);
}`);
function bloomPass(){
 haloTarget.bind(max(1,sw>>2),max(1,sh>>2));
 gl.useProgram(highlights.p);gl.uniform1i(highlights.u.img,5);
 gl.drawArrays(gl.TRIANGLES,0,3);haloTarget.end();
 gl.generateMipmap(gl.TEXTURE_2D);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
}

// Small independent camera pass, horizontally mirrored for the driver.
function rearMirror(dusk){
 if(state!=='play'||cfg.cam!==3||!cfg.rearMirror||rearPhase&&abs(rearYaw)>=1.74)return;
 if(perfManager.level>=5&&mirrorW&&perfManager.frame%2)return;
 let oldEye=eye,oldCam=cam,oldLens=lens;
 let p=player,mount=viewMount(p),forward=mount.frame.slice(6,9);
 eye=add(mount.origin,trans(mount.frame,[0,spec().height*.84,-2.39*spec().size]));
 let z=unit(add(mul(forward,-1),[0,-.056,0])),x=unit(cross(up,z));
 cam=[...mul(x,-1),...cross(z,x),...z];
 let w=min(perfManager.level>=5?288:480,view.width),h=min(view.height,Math.round(w*.28));
 lens=[.92,.92*w/h];
 let rect=[0,0,w,h];
 gl.uniform1f(main.u.mirror,0);gl.uniform1f(main.u.shadePower,0);
 gl.uniform1f(main.u.dampRoad,0);gl.uniform1f(main.u.mist,0);
 gl.enable(gl.SCISSOR_TEST);gl.scissor(...rect);gl.viewport(...rect);
 gl.enable(gl.DEPTH_TEST);gl.clearColor(.08,.09,.12,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 setup(main,dusk);gl.uniform1f(main.u.mirror,0);
 reflectPass=true;
 if(layout)drawRoutes();else drawTown();
 for(let list of [bots,traffic,netCars()])for(let a of list)if(visible(road(a.s,a.x),3,93))drawCar(a,false);
 reflectPass=false;backdrop(dusk);
 gl.activeTexture(gl.TEXTURE11);gl.bindTexture(gl.TEXTURE_2D,glassMap);
 if(w!==mirrorW||h!==mirrorH){
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,w,h,0,gl.RGB,gl.UNSIGNED_BYTE,null);mirrorW=w;mirrorH=h
 }
 gl.copyTexSubImage2D(gl.TEXTURE_2D,0,0,0,0,0,w,h);
 gl.disable(gl.SCISSOR_TEST);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.viewport(0,0,view.width,view.height);
 eye=oldEye;cam=oldCam;lens=oldLens;setup(main,dusk);
}

// Sun-space depth of the actual surroundings. A WebGL2 24-bit depth
// attachment (no color buffer) provides nearest triangle visibility
// with sub-centimetre storage precision, not quantized 8-bit MAX blending.
function renderSunDepth(){
 const tex=gl.createTexture(),fb=gl.createFramebuffer();
 let size=0,valid=false;
 gl.activeTexture(gl.TEXTURE14);gl.bindTexture(gl.TEXTURE_2D,tex);
 for(const t of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,t,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.NONE);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,1,1,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);
 gl.activeTexture(gl.TEXTURE0);
 return {bind(n){
  gl.activeTexture(gl.TEXTURE14);gl.bindTexture(gl.TEXTURE_2D,tex);
  gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
  if(n!==size){
   size=n;
   gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,n,n,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);
   gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,tex,0);
   gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);
   const state=gl.checkFramebufferStatus(gl.FRAMEBUFFER);
   // Real contexts return a status; Node test stubs return undefined.
   valid=state===gl.FRAMEBUFFER_COMPLETE||state===undefined;
  }
  // No feedback from the active texture into the depth-writing pass.
  gl.bindTexture(gl.TEXTURE_2D,null);gl.viewport(0,0,n,n);
  return valid
 },end(){
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,view.width,view.height);
  gl.activeTexture(gl.TEXTURE14);gl.bindTexture(gl.TEXTURE_2D,tex)
 }}
}
const sunTarget=renderSunDepth();
const sunDepth=program(`
layout(location=0) in vec3 pos;layout(location=3) in vec3 st;
uniform vec3 off,anchor;uniform mat3 basis,axes;
out vec3 matUV;
void main(){
 vec3 p=(basis*pos+off-anchor)*axes;
 // Positive light-space z points toward the sun. Formal near depth
 // is the negative clip coordinate, so LESS keeps the nearest blocker.
 matUV=st;gl_Position=vec4(p.xy/vec2(55.,34.),-p.z/155.,1.);
}`,`
in vec3 matUV;uniform sampler2D foliage;
${leafUv67}
void main(){
 int k=int(matUV.z+.5);
 if(foliageMat67(k)&&texture(foliage,leafCoord67(matUV.xy,k)).a<.47)discard;
 // Fixed-function depth writes; no opaque colour readback.
}`);
const solarCache={power:0,owner:null,anchor:[0,0,0],axes:I,valid:false};
function sunDirection(dusk){return unit([.51+solarSweep(),.54-.99*dusk,.973])}
function solarSweep(){
 return (cfg.day===0?.64*sin(time/36):cfg.day===4?.64*sin(hour63(duo?.live?duo.clock:time)*TAU/24):0)-.30*visualFrameAt31()[3]
}
// Only the longitudinal coordinate is rebased. Keep noise coordinates
// small, with a full repeat at every integer texture coordinate.
function cloudPhase(base,seconds){
 return (base*.00082+seconds*.001)%1
}
function traceSun(pose,dusk){
 const c=solarCache,enabled=layout===1&&!inStudio&&cfg.beams&&cfg.quality>=2&&perfManager.level<3&&dusk<.57&&indoor<.98;
 const strength=enabled?(1-ease((clamp(dusk,.26,.67)-.26)/.41))*(1-.67*wx.rain)*(1-.73*wx.snow)*(1-indoor):0;
 const sweep=solarSweep(),n=cfg.quality===3?768:448,k=floor(player.s/120);
 if(strength>.005&&(c.owner!==player||c.base!==distanceBase||c.n!==n||c.tile!==k||
    abs(sweep-c.sweep)>.006||abs(dusk-c.dusk)>.012||hypot(...sub(pose,c.anchor))>10)){
  const f=sunDirection(dusk),x=unit(cross(up,f)),y=cross(f,x);
  c.axes=[...x,...y,...f];
  // Quantise the light-plane origin to its texel grid; cached shadow
  // edges remain stationary across texture refreshes.
  const sx=110/n,sy=68/n,lx=dot(pose,x),ly=dot(pose,y);
  c.anchor=add(pose,add(mul(x,Math.round(lx/sx)*sx-lx),mul(y,Math.round(ly/sy)*sy-ly)));
  c.owner=player;c.base=distanceBase;c.tile=k;c.n=n;c.sweep=sweep;c.dusk=dusk;
  c.valid=sunTarget.bind(n);
  try{
   if(c.valid){
    gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.depthFunc(gl.LESS);
    gl.clearDepth(1);gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.useProgram(sunDepth.p);const u=sunDepth.u;
    gl.uniformMatrix3fv(u.axes,false,c.axes);gl.uniform3fv(u.anchor,c.anchor);gl.uniform1i(u.foliage,4);
    for(let j=k-1;j<=k+1;j++){
     const z=j*120,scenic=landscape();
     const draw=scenic?scenicPiece(j+Math.round(distanceBase/120)):routePieces[wrap(j,10)];
     if(draw)draw([0,0,scenic?z70(z+distanceBase)-z70(distanceBase):z],I,u)
    }
   }
  }finally{sunTarget.end()}
 }
 solarCache.power=c.valid&&strength>.005?strength:0;
 const seconds=duo?.live?duo.clock:clock;
 const phase=cloudPhase(layout===1?(landscape()?z70(distanceBase):distanceBase):0,seconds);
 for(const p of [sky,main]){
  gl.useProgram(p.p);
  gl.uniform2f(p.u.windPhase,(seconds*.004)%1,phase);
  gl.uniform1i(p.u.sunMap,14);
  gl.uniform1f(p.u.solarPower,solarCache.power);
  if(solarCache.power>.005){gl.uniform3fv(p.u.sunAnchor,c.anchor);gl.uniformMatrix3fv(p.u.sunAxes,false,c.axes)}
 }
}
