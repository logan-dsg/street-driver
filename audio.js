'use strict';
let ac,master,exhaustNoise,bank,limiter,skid,wind,turbo,intake,whine,bodyTone,highTone,filter,throat,roadWash,subVoice;
let rainfall59,gust59,overtake58,induction56,rumble56;
let lastSwap60='',lastMotor='',wasBoost=false,wasShift=false,wasLoad=false;
let engineBus54,ambientBus54;
const musicFile59='sd-night-coast58.mp3?v=1';
let musicTag59,musicStarting59=false,musicUnlocked59=false,musicVolume59=-1;
function updateMusic59(activate=false){
 const level=cfg.sound&&!document.hidden?clamp((cfg.volume??10)/10,0,1)*clamp((cfg.musicVol54??10)/10,0,1)*(state==='play'?.72:.92):0;
 if(!level){
  if(musicTag59&&!musicTag59.paused)musicTag59.pause();
  return
 }
 if(!musicTag59){
  if(!activate)return;
  const tag=document.getElementById('soundtrack59');
  if(typeof tag?.play!=='function')return;
  musicTag59=tag;tag.src=musicFile59
 }
 if(musicVolume59!==level){musicVolume59=level;musicTag59.volume=level}
 if(!activate||musicStarting59||!musicTag59.paused)return;
 // Calling play here (not after a fetch/decode promise) retains mobile
 // user activation. The soundtrack is independent of the Web Audio motor.
 if(musicTag59.error)musicTag59.load();
 musicStarting59=true;
 Promise.resolve(musicTag59.play()).then(()=>{
  musicUnlocked59=true;
  if(document.hidden||!cfg.sound||(cfg.volume??10)<=0||(cfg.musicVol54??10)<=0)musicTag59.pause()
 }).catch(()=>{}).finally(()=>{musicStarting59=false})
}
function unlockMusic59(e){if(e.isTrusted)updateMusic59(true)}
document.addEventListener('pointerup',unlockMusic59,true);
document.addEventListener('click',unlockMusic59,true);
document.addEventListener('keydown',unlockMusic59,true);
document.addEventListener('visibilitychange',()=>updateMusic59(!document.hidden&&musicUnlocked59));
function volume(g,n,t=.044){g.gain.setTargetAtTime(n,ac.currentTime,t)}
function channel(dest=master){let g=ac.createGain();g.gain.value=0;g.connect(dest);return g}
function hiss(f,q,dest){
 let g=channel(dest),s=ac.createBufferSource(),b=ac.createBiquadFilter();
 s.buffer=exhaustNoise;s.loop=true;b.type='bandpass';b.frequency.value=f;b.Q.value=q;
 s.connect(b);b.connect(g);s.start();g.filter=b;return g
}
function initAudio(){
 if(ac){if(ac.state==='suspended'||ac.state==='interrupted')ac.resume().catch(()=>{});return}
 try{
 ac=new AudioContext();master=ac.createGain();limiter=ac.createDynamicsCompressor();
 limiter.threshold.value=-12;limiter.knee.value=10;limiter.ratio.value=6;limiter.attack.value=.003;limiter.release.value=.14;
 master.connect(limiter);limiter.connect(ac.destination);
 let echo=ac.createDelay(),gain=ac.createGain();echo.delayTime.value=.16;gain.gain.value=.21;
 limiter.connect(echo);echo.connect(gain);gain.connect(limiter);;window.tunnelGain=gain;master.gain.value=cfg.sound?.81:0;
 engineBus54=channel();ambientBus54=channel();
 engineBus54.gain.value=ambientBus54.gain.value=1;
 exhaustNoise=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);
 let d=exhaustNoise.getChannelData(0);
 for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 rainfall59=hiss(2860,.69,ambientBus54);gust59=hiss(262,.83,ambientBus54);
 overtake58=hiss(575,1.67,ambientBus54);induction56=hiss(900,2.1,engineBus54);rumble56=hiss(120,.82,engineBus54);
 roadWash=hiss(2450,.52,ambientBus54);subVoice=channel(engineBus54);skid=hiss(1410,3.3,ambientBus54);wind=hiss(360,.84,ambientBus54);turbo=hiss(3270,.73,engineBus54);intake=hiss(647,1.17,engineBus54);
 filter=ac.createBiquadFilter();filter.type='lowpass';filter.Q.value=.3;filter.connect(engineBus54);
 throat=ac.createBiquadFilter();throat.type='peaking';throat.frequency.value=183;throat.gain.value=5;throat.Q.value=.83;throat.connect(filter);
 bodyTone=channel(throat);highTone=channel(filter);whine=channel(engineBus54);
 bank=[bodyTone,highTone,whine,subVoice].map(g=>{let o=ac.createOscillator();o.connect(g);o.start();return o})
 }catch(e){ac=null;console.warn(e)}
}
// One crank cycle per period (720 degrees). Unequal pulse amplitudes and
// bank offsets give the different engines their own exhaust orders.
function timbre(c){
 let n=parseInt(c.motor.slice(1))||(c.motor==='Rotor'?4:0);
 for(let layer=0;layer<2;layer++){
 let r=new Float32Array(65),im=new Float32Array(65);
 for(let k=1;k<=64;k++){
 if(!n){im[k]=k===4?1:k===8?.39:k===12?.21:0;continue}
 for(let j=0;j<n;j++){
 let off=n===8?[0,.06,-.14,0,.12,0,-.07,.11][j]:c.motor==='B6'?(j%2?.15:-.15):sin(j*7+c.id)*.034;
 let amp=(n===8?[1,.36,.91,.46,.48,.95,.37,.94][j]:.76+.23*cos(j*2.4+c.id));
 let a=TAU*k*(j+off)/n+.27*sin(k*.61+layer);
 let level=amp*(layer?Math.pow(k/n,.7)*exp(-k/22):1/(1+(k/n)**2));
 r[k]+=level*cos(a);im[k]+=level*sin(a)
 }
 if(!layer){im[n/2]+=n*.44;im[2]+=n*.28;im[1]+=n*.12}
 }
 bank[layer].setPeriodicWave(ac.createPeriodicWave(r,im))
 }
 lastMotor=c.name;lastSwap60=c.motor
}
function tone(hz,sec,v,type='sine',end=hz*1.24,dest=master){
 if(!ac||!cfg.sound)return;
 let t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();
 o.type=type;o.frequency.value=hz;o.frequency.exponentialRampToValueAtTime(end,t+sec);
 g.gain.value=.0001;g.gain.linearRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+sec);
 o.connect(g);g.connect(dest);o.start(t);o.stop(t+sec+.01)
}
function burst(hz,v,len,end,dest=master){
 let s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain(),t=ac.currentTime;
 s.buffer=exhaustNoise;s.connect(b);b.type='bandpass';b.Q.value=.74;
 b.frequency.setValueAtTime(hz,t);b.frequency.exponentialRampToValueAtTime(end,t+len);
 b.connect(g);g.connect(dest);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+len);
 s.start(t,Math.random());s.stop(t+len)
}
function soundHit(k=1,rub=0){
 if(!ac||!cfg.sound)return;
 burst(1170-640*k,.14+.78*k,.086+.48*k,136);
 tone(181-73*k,.095+.26*k,.058+.54*k,'triangle',37);
 if(k>.45)burst(3710,.56*k,.11+.25*k,850);
 if(rub>1)burst(1870,min(.47,rub*.027),min(.68,.14+rub*.022),530)
}
let railNoise;
function viaductSound(play,p){
 let level=0;
 if(play&&layout===1&&landscape()&&cfg.tour60){
  const m=distanceBase+p.s,k=floor(m/120);
  for(let j=k-1;j<=k+1;j++)if(railSite60(j)){
   const t=railTravel60(time,j),range=hypot(m-j*120-60,max(0,abs(t)-trainHalf60));
   const rolling=sqrt(max(0,1-(t/railRun60)**2));
   level=max(level,(1-ease(range/95))*rolling*(.105+.035*cos(t*1.72)));
  }
 }
 if(level>.002&&!railNoise)railNoise=hiss(218,.67,ambientBus54);
 if(railNoise)volume(railNoise,level,.14)
}
function sound(){
 updateMusic59();
 if(!ac)return;
 let p=player,t=ac.currentTime,play=state==='play'&&!player.off62&&cfg.sound&&!document.hidden,c=spec(),ev=c.motor==='Электро';
 viaductSound(play,p);
 volume(engineBus54,clamp((cfg.engineVol54??10)/10,0,1),.1);
 volume(ambientBus54,clamp((cfg.ambientVol54??10)/10,0,1),.1);
 volume(master,cfg.sound&&!document.hidden?.1025*(cfg.volume??10)*(cfg.cam===3?.76:1):0);
 if(window.tunnelGain)volume(window.tunnelGain,.012+.235*indoor,.13);
 if(p&&p.off62)p.cranked=false;
 if(!play){
 for(let g of [bodyTone,highTone,whine,skid,wind,turbo,intake,roadWash,subVoice,induction56,rumble56,overtake58,rainfall59,gust59])volume(g,0,.019);
 wasBoost=wasShift=wasLoad=false;return
 }
 if(!ev&&!p.cranked){
  p.cranked=true;burst(760,.21,.41,1460,engineBus54);tone(54,.38,.18,'sawtooth',175,engineBus54);tone(33,.55,.26,'triangle',73,engineBus54)
 }
 if(p.shift>.067&&!wasShift)burst(1090,.12,.072,180,engineBus54);
 if(!ev&&wasLoad&&p.load<.32&&p.rpm>3000&&count<=0)tone(102,.19,.21,'triangle',37,engineBus54);
 passSound58(p,t);if(p.bent&&abs(p.roll)>.032&&time>(p.creak||0)){p.creak=time+1.5;burst(680,.066,.19,221)}
 if(lastMotor!==c.name||lastSwap60!==c.motor)timbre(c);
 let load=count>0?Number(!!input.gas):p.load,u=abs(p.v),r=p.rpm/c.redline;
 let hz=ev?21+p.rpm/73:p.rpm/120*(1+.008*sin(t*35)+.004*sin(t*61));
 if(c.revuelto&&!cfg.swap60)hz=p.rpm/120;else if(!ev)hz*=({V8:.94,V10:1.075,V12:1.13,V6:1.025,B6:.96}[c.motor]||1);
 const voice=c.revuelto&&!cfg.swap60?1.32:ev?.44:c.motor==='V10'?1.19:c.motor==='V8'?.78:c.motor==='V6'?1.04:1;
 let cut=p.shift>.063?.39:1;
 for(let i=0;i<2;i++)bank[i].frequency.setTargetAtTime(hz*(1+i*.004),t,.018);
 filter.frequency.setTargetAtTime(voice*(410+r*1050+load*1920+p.jet*1040)*(cfg.cam===3?.59:1),t,.043);
 volume(bodyTone,ev?.013+load*.084:(.19+.16*load+.056*r)*cut);
 volume(highTone,ev?.012:(.038+.235*load+.124*r)*cut,.022);
 volume(intake,ev?.014:.028+load*(.12+.19*r));
 intake.filter.frequency.setTargetAtTime(281+842*r,t,.042);
 let muted=cfg.cam===3?.53:1;
 bank[3].frequency.setTargetAtTime(clamp(hz*(c.motor==='V8'?2:1.5),33,158),t,.026);
 volume(subVoice,ev?0:(c.motor==='V8'?.167:.091)*(.27+load+.4*p.jet)*cut);
 // Separate intake resonance, tyre thump and closed-throttle exhaust.
 let cylinders=parseInt(c.motor.slice(1))||4;
 let coast=(1-load)*r*min(1,u/14);
 induction56.filter.frequency.setTargetAtTime(265+hz*cylinders*1.34,t,.03);
 volume(induction56,ev?0:(.036+(.136+.016*levels20()[3])*load*load)*r*cut,.027);
 rumble56.filter.frequency.setTargetAtTime(72+r*128,t,.038);
 volume(rumble56,(ev?0:.29*coast+.13*load)+.08*min(1,u/44),.046);
 throat.frequency.setTargetAtTime(116+96*r+(cylinders===8?-22:14),t,.046);
 let cabin=cfg.cam===3;
 rainfall59.filter.frequency.setTargetAtTime(cabin?1560:3180+310*wx.gust,t,.14);
 if(wx.rain>.05&&t>(p.dropAt||0)){
  p.dropAt=t+.036+Math.random()*.14/wx.rain;
  burst(1700+Math.random()*1500,wx.rain*(cabin?.085:.034),.034,670,ambientBus54)
 }
 volume(rainfall59,(cabin?.137:.24)*wx.rain*(.86+.19*wx.gust),.11);
 volume(gust59,(.082+.147*wx.gust)*(wx.dust+.33*wx.snow)*muted,.24);
 volume(roadWash,muted*min(.29,u*.0049)*(.39+.61*wet));
 roadWash.filter.frequency.setTargetAtTime(540+wet*1310+u*8,t,.09);
 volume(wind,muted*min(.42,u*.004+.075*abs(p.wake80||0)+.14*(p.jet||0)+max(0,u-46)*.002)*(1-.58*(p.draft63||0)));
 volume(skid,p.scraping?min(.38,p.scraping*.014):p.tumbling?0:(p.skid?.09+.47*ease(abs(p.slip)/.55)+.07*(p.hand69||0):p.brake&&u>9?.089:0)*(1-.51*wet));
 skid.filter.frequency.setTargetAtTime(p.scraping?440+min(950,p.scraping*19):870+u*11+sin(t*24)*84,t,.025);
 if(p.boost&&!wasBoost){burst(3900,.51,.68,520,engineBus54);tone(137,.56,.52,'sine',39,engineBus54);tone(435,.46,.079,'sine',1370,engineBus54)}
 if(!p.boost&&wasBoost){burst(2100,.55,.53,640,engineBus54);tone(760,.28,.052,"sine",127,engineBus54)}
 if(!ev&&((p.shift>.067&&!wasShift&&p.gear>1)||wasLoad&&load<.45&&r>.55)){
 if(wasLoad&&load<.45&&['I6','V6','V8','W16'].includes(c.motor))burst(4620,.43,.43,1030,engineBus54);
 burst(492,.58,.22,130,engineBus54);tone(161,.136,.31,'triangle',49,engineBus54)
 }
 volume(turbo,p.jet*.57+(cfg.air60===1?.19*r*load:0),.024);turbo.filter.frequency.setTargetAtTime(1430+2040*p.jet+710*r,t,.06);
 bank[2].frequency.setTargetAtTime(335+910*r+530*p.jet,t,.075);volume(whine,(cfg.air60===2?.051*load:0)+p.jet*.057+r*load*(ev?.051:c.revuelto?.037:.018));
 wasLoad=load>=.45;wasBoost=p.boost;wasShift=p.shift>.067
}

// One filtered pass-by channel for the nearest fast-moving car.
function passSound58(p,t){
 let best=0,pitch=550;
 for(let group of [traffic,bots])for(let a of group){
  let dx=a.x-p.x,ds=a.s-p.s;
  if(abs(ds)>42)continue;
  let [ax,az]=impactVelocity(a),[px,pz]=impactVelocity(p);
  let d=hypot(dx,ds,2.4),radial=((px-ax)*dx+(pz-az)*ds)/d;
  let v=clamp((hypot(px-ax,pz-az)-6)/47,0,1)*min(1,4.2/d)*(1-d/45);
  if(v>best){
   best=v;
   pitch=(460+abs(a.v)*11)*343/(343-clamp(radial,-130,130))
  }
 }
 overtake58.filter.frequency.setTargetAtTime(pitch,t,.024);
 volume(overtake58,best*(cfg.cam===3?.155:.294),.036)
}

let activeHorn=null;
function startHorn(){
 if(activeHorn||!ac||!cfg.sound)return;
 const gain=channel(),notes=[],now=ac.currentTime;
 gain.gain.linearRampToValueAtTime(.23,now+.016);
 for(const hz of [392,493]){
  const osc=ac.createOscillator();
  osc.type='triangle';osc.frequency.value=hz;
  osc.connect(gain);osc.start(now);notes.push(osc)
 }
 activeHorn={gain,notes,now}
}
function stopHorn(){
 if(!activeHorn)return;
 const {gain,notes,now}=activeHorn;
 activeHorn=null;
 const end=Math.max(now+.07,ac.currentTime);
 gain.gain.setTargetAtTime(0,end,.012);
 for(const osc of notes)osc.stop(end+.065);
 notes[0].onended=()=>gain.disconnect()
}
