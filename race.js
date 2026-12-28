'use strict';
let ready=false,camYaw=0,camDistance=0,camFov=60,last=0,accum=0,fps=60,rev=0;
function resetCam(){normalizeCamera();cameraBlend=null;lastView=null;resetDriveLook();resetCameraFeel();camYaw=angle(player.s)+player.yaw;camDistance=0;camFov=57;rev=0}
// Time auxiliary passes independently of display refresh and physics.
let renderSeconds=0;
// A few entry points (start/home) set state directly. Keep native overlays in
// sync with the actual screen, including direct test drives and online starts.
let htmlHome63=null;
function syncHomeControls63(){
 const home=state==='home';
 if(htmlHome63===home)return;
 htmlHome63=home;
 window.streetInstall?.showOnHome(home);
 window.streetFullscreen?.showOnHome(home)
}
function rendering(dt){
 syncHomeControls63();normalizeCamera();renderSeconds+=dt;
 const model=cfg.model;
 const preview=state==='career'&&[1,3].includes(careerPage);
 const look=preview&&browser20.id!==model?snapshotPaint():null;
 if(preview){
   cfg.model=browser20.id;
   if(look)Object.assign(cfg,progress.looks[cfg.model]||factoryPaint);
 }
 if(preview&&browser20.reveal)orbit=3.45*(1-ease((performance.now()-browser20.reveal)/2200));
 try{renderScene20(dt)}finally{cfg.model=model;if(look)Object.assign(cfg,look)}
}
function speedLens(kmh){
 return kmh<=60?60+kmh*.05:kmh<=180?63+(kmh-60)/12:73+5*min(1,(kmh-180)/70)
}
let orbitViewState='';
function renderScene20(dt){
 const enteringOrbitState=orbitViewState!==state;orbitViewState=state;
 animate68(dt);arrive66(dt);if(!visual67())clean67(player);
 const p=player,pose=road(p.s,p.x),speed=abs(p.v),menu=['road63','profile62','tune60','home','garage','catalog','modes','records','options','route','shop','paint','driver','effects','opacity','climate','career','lan'].includes(state);
 const pausedView=typeof pauseRaceView54==='function'?pauseRaceView54():state==='options'&&prev==='pause';
 inStudio=!pausedView&&['career','home','garage','shop','paint','catalog'].includes(state);
 const dusk=visualDusk67(inStudio?.06:sun63(duo?.live?duo.clock:time),player.s+distanceBase,inStudio);
 sampleWeather(p);
 let target,from,fov,a=angle(p.s);
 driverPos=pose;indoor=wx.cover;blur=cfg.speed63?max((p.flow90||0)*.29,(speed-40)/40):0;
 plateTexture();
 if(state==='photo'){
 photoSlide62();const shot=orbitSpring(photoOrbitView,p,'photo',orbit,photoHeight,dt,enteringOrbitState||!!panAt62);
 let theta=shot.yaw+a+p.yaw;
 from=add(pose,[-photoZoom*sin(theta),shot.lift,-photoZoom*cos(theta)]);
 target=add(pose,[0,.79,0]);fov=43
 }else if(menu&&!pausedView){
 const scene=state==='career'?state+':'+careerPage:state;
 const inspection=inStudio?orbitSpring(studioOrbitView,p,scene,orbit,garageLift,dt,state==='career'&&!!browser20.reveal):null;
 const turn=inspection?.yaw??orbit;
 let theta=state==='career'?turn+.83+.08*sin(clock*.4):state==='home'?turn+.94:['garage','shop','paint','catalog'].includes(state)?turn+.84:.77+.18*sin(clock*.34);
 let dist=(inStudio?(spec().id===21?8.53:8.05)*zoomLevel:7.65)*max(1,spec().size),side=['home','career'].includes(state)?0:inStudio?.162:.118;
 if(state==='career'){
  dist*=1.35;
  if([1,3].includes(careerPage)&&!browser20.reveal){
   side=.032;
   const fade=browser20.changed?max(0,1-(performance.now()-browser20.changed)/430):0;
   theta+=fade*fade*.21;dist+=fade*fade*.7;
  }
 }

 let y=inStudio?1.93+inspection.lift:1.78+.19*sin(clock*.389),ar=width22()/height22();
 let lift68=state==="garage"?ease(hinges68[3]):0;dist+=2.1*lift68;y+=.82*lift68;let focus=pose;
 if(cine66.active){
 let k=1-smooth66((cine66.t-.18)/2.58);
 let center=mix(cine66.anchor,p.s,.38);focus=road(center,0);a=angle(center);
 theta=mix(theta,2.88,k);dist+=k*2.3;y=mix(y,1.17,k);side=mix(side,.005,k)
 }
 let x=-dist*sin(theta),z=-dist*cos(theta);fov=32.7+max(0,2.07-ar)*17;
 let shift=side*2*dist*Math.tan(fov*PI/360)*ar;
 let offset=mul([cos(theta),0,-sin(theta)],-shift);
 from=add(focus,trans(rot(a),add([x,y,z],offset)));
 target=add(focus,trans(rot(a),add([0,spec().height*.54+(state==='home'?-.39:.045)+.46*lift68,0],offset)))
 }else{
 const lookFrame=orbitSpring(roadOrbitView,p,cfg.cam,lookYaw,lookLift,dt);
 animateRear(dt,lookFrame.yaw,lookFrame.lift);
 let far=cfg.cam===1,hood=!externalCamera(cfg.cam);
 pose[1]+=p.lift*.65;
 const look=clamp(p.cornerRate*.14,-.145,.145)*ease(speed/7);
 p.turnView=damp(p.turnView||0,p.tumbling?0:look,9,dt);
 rev=damp(rev,p.v<-.45?1:0,5,dt);
 // A hint of actual travel direction stabilizes the view through lane changes
 // without following body slip all the way around in a skid.
 const track=clamp(atan2(p.sway||0,max(7,speed)),-.38,.38)*ease(speed/10);
 let yaw=a+p.yaw+p.slip*.25+p.twist*.255+p.turnView*.56+(hood||p.tumbling||p.v<0?0:.36*track);
 camYaw+=delta(yaw-camYaw)*(1-exp(-dt*(hood?(landscape()?6.9:7.9):5.8)));const hit=p.lastImpact,age=hit?time-hit.at:99;
 const pulse=cfg.shakeOn&&age>=0&&age<.48?sin(age*14)*exp(-age*8)*min(1,hit.dv/14):0;
 const feel=hood?null:chaseFeel(p,speed,dt);
 camDistance=feel?.distance||0;
 const baseLens=cfg.cam===3?68:hood?64:far?62:60;
 const dynamic=cfg.speed63?speedLens(speed*3.6)-60:0;
 const aspect=Math.min(1,1.7778/(W/H||1.7778));
 camFov=damp(camFov,min(84,baseLens+dynamic*(.68+.32*aspect)+(cfg.speed63?p.jet*7:0)),5,dt);
 fov=camFov;
 let z=far?-8.35:-5.46,dist=z-camDistance+(1-cfg.distance90)*1.22;
 let bump=.008*sin(clock*31)*min(speed/25,1)*(cfg.head68?1:0);
 p.driftCam=damp(p.driftCam||0,clamp(p.slip||0,-.6,.6)*min(1,speed/12),4,dt);
 const lag=feel?clamp(feel.x-p.x,-.45,.45)*(reduceCameraMotion.matches?.36:1):0;
 const boomYaw=camYaw;
 const chaseHeight=(far?3.64:2.17)+(cfg.height90-1)*.63+(spec().suv?.64:0)+bump+speed*.003;
 from=add(pose,trans(rot(boomYaw,slope(p.s)*cos(boomYaw-a)),[bump+p.driftCam+lag,chaseHeight,dist]));
 target=add(pose,trans(rot(camYaw,slope(p.s)*cos(camYaw-a)),[bump+lag*.20,far?.58:.72,4.75]));
 if(hood){
 const mount=viewMount(p);
 const point=(x,y,z)=>add(mount.origin,trans(mount.frame,[x,y,z]));
 if(cfg.cam===2){from=point(0,spec().height*.78+.324,.92);target=point(0,.86,10.54)}
 if(cfg.cam===3){let h=spec().height*.787+.089+cfg.seatY*.018;from=point(-.37,h,.06+cfg.seatZ*.025);target=point(-.37,h-1.65,18);fov=camFov}
 if(cfg.cam===4){from=point(0,.51,2.8);target=point(0,.69,15)}
 const gain=cfg.cam===3?.55:cfg.cam===2?.8:1;
 target=add(target,trans(mount.frame,[p.turnView*gain*hypot(...sub(target,from)),0,0]));
 }
 if(rev>.001&&!hood){
 let next=add(pose,trans(rot(camYaw,slope(p.s)*cos(camYaw-a)),[0,4.35,dist-1.87]));
 from=add(mul(from,1-rev),mul(next,rev));target=add(mul(target,1-rev),mul(pose,rev))
 }
 if(!hood){
 [from,target]=chaseOrbit(p,pose,a,from,target,rearYaw,rearLift);
 [from,target]=protectView(p,pose,a,from,target)
 }else {if(cfg.cam===3&&!p.tumbling)[from,target]=head68(p,dt,from,target);target=localLook(from,target,rearYaw,rearLift)}
 if(cfg.speed63){
  fov+=(p.flow90||0)*2.65+(p.air90||0)*1.6;
  if(cfg.shakeOn&&!hood){
   let tremor=.014*ease((speed-69)/22)*sin(clock*71);
   from[1]+=tremor;from[0]+=.68*tremor
  }
 }
 fov=clamp(fov+6*(cfg.fov68-2),40,84);
 p.heaveView=damp(p.heaveView||0,clamp(p.bounce||0,-.16,.16),7,dt);
 const sway=(p.wake80||0)*.047+pulse*(hit?.x||0)*.105;
 const push=pulse*(hit?.z||0)*.047;
 const offset=[cos(camYaw)*sway+sin(camYaw)*push,p.heaveView*.58,-sin(camYaw)*sway+cos(camYaw)*push];
 from=add(from,offset);target=add(target,mul(offset,.66));
 [from,target,fov]=steadyView(p,from,target,fov,dt,pose);
 }
 bank90=damp(bank90,!menu&&landscape()&&externalCamera(cfg.cam)&&state==='play'&&cfg.shakeOn?-.032*p.steer*ease(speed/36):0,6,dt);
 solarCache.power=0;
 begin(from,target,fov,dusk,perfManager.renderScale);
 let cars=collectCars(perfManager.compact?145:[194,120,258][cfg.dist60]);
 gl.uniform1f(main.u.studio,inStudio?1:0);
 gl.uniform3f(main.u.pave63,landscape()?(isJourney()?-1:cfg.pave63):0,half63(),pitch63());gl.uniform1f(main.u.freeway,layout===1?1:0); roadProbe(dusk,pose);rearMirror(dusk);castShadows(cars,pose,dusk);optics(cars,pose[1],dusk);
 traceSun(pose,dusk);
 if(inStudio){
  studioScene(dusk,pose);
  if(state==='garage'&&!desk64.garage){
    let display=cfg.collection80.filter(id=>id!==cfg.model).slice(0,2);
    for(let [i,id] of display.entries()){
      let car=entity(p.s+5.7,p.x+(i?3.6:-3.6),(id+4)%8);
      car.model=id;car.yaw=i?-.42:.42;drawCar(car,false)
    }
  }
 }else if(layout)drawRoutes();else drawTown();
 if(cfg.cam<3||state==='photo'||menu&&!pausedView)cars.push(p);
 for(let v of cars)drawCar(v,v===p);if(!inStudio){air68(dusk);backdrop(dusk)}fxScene(cars,dusk);weatherVolume(dusk);
 finishFrame(menu?0:speed,p.boost&&!menu);
 if(state==='photo')capturePhoto65();
 if(cfg.cam===3&&(!rearPhase||abs(rearYaw)<1.74)&&(state==='play'||state==='pause'||state==='finish'||pausedView))driverInterior(dusk);drawUI(menu,dusk);
 if(!ready){let load=document.getElementById("loading");if(load&&window.streetLoad)window.streetLoad.finish(load);else if(load&&cine66.active){load.style.pointerEvents="none";load.style.transition="opacity .28s";load.style.opacity="0";setTimeout(()=>load.remove(),320)}else load?.remove();ready=true}
}
let due93=0,rate93=-1,window93=0,frames93=0,slow93=0;
function dueFrame93(ms,rate){
 if(rate!==rate93){due93=ms;rate93=rate;frames93=0;window93=ms;slow93=0}
 if(!rate)return true;
 let step=1000/rate;
 if(ms<due93-.65)return false;
 due93+=step*(1+max(0,floor((ms-due93+.65)/step)));
 return true
}
// Recovery uses active wall time, independent of FPS caps and crash slow motion.
let rollClock73=0,rollPlaying73=false;
document.addEventListener('visibilitychange',()=>{
 rollPlaying73=false;last=accum=due93=0;rate93=-1;perfManager.reset();clearInput()
});
function loop(ms){
 if(document.hidden){requestAnimationFrame(loop);return}
 if(!last)last=ms;
 if(!cine66.started)start66();
 let rate=perfManager.tick(ms);
 if(state==='pause'||state==='finish')rate=20;
 else if(state==='home'&&!perfManager.compact)rate=cfg.eco?30:min(60,limits[cfg.fpsCap]||60);
 else if(rate>60&&state!=='play'&&state!=='replay')rate=60;
 if(!dueFrame93(ms,rate)){requestAnimationFrame(loop);return}
 let elapsed=(ms-last)*.001;last=ms;let dt=min(.12,max(0,elapsed));
 if(ms-window93>1800){if(frames93)perfManager.observe(1000*frames93/(ms-window93));frames93=0;window93=ms;slow93=0}
 if(ms>window93){frames93++;if(elapsed>.0125)slow93++}
 if(ms-window93>=990){
 fps=1000*frames93/(ms-window93);
 perfManager.observe(fps);
 window93=ms;frames93=slow93=0
 }
 readInput(dt);netUpdate(dt);
 if(state==='replay')replayStep(dt);
 if(state!=='replay'&&state!=='map'&&state!=='pause'&&state!=='finish'&&state!=='photo')clock+=dt;
 if(state==='play'){
 if(rollPlaying73)rollClock73+=max(0,elapsed);
 rollPlaying73=true;
 accum+=dt*(slow60>0?.36:1);slow60=max(0,slow60-dt);while(accum>=1/120&&state==='play'){drive(1/120);accum-=1/120}
 }else{accum=0;rollPlaying73=false}
 perfManager.frame++;rendering(dt);sound();requestAnimationFrame(loop)
}
home();requestAnimationFrame(loop);
