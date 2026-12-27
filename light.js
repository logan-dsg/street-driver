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
 const t=(1-indoor)*(1-dusk);
 const sweep=cfg.day===0?.64*sin(time/36):cfg.day===4?.64*sin(hour63(duo?.live?duo.clock:time)*TAU/24):0;
 gl.uniform2f(u.lightSlope,-(.32+1.92*sweep)*t-.16,-1.91*t-.32);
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
 for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){
 vec3 c=texture(img,uv+vec2(i,j)*s*1.35).rgb;
 float v=max(c.r,max(c.g,c.b));
 float chroma=v-min(c.r,min(c.g,c.b));
 float lamp=smoothstep(.69,.98,v)*smoothstep(.18,.62,chroma);
 float whiteHot=smoothstep(.87,1.,v);
 sum+=c*c*max(lamp*1.35,whiteHot*.76);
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
