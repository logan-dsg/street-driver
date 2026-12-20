'use strict';
const limits=[0,30,60,90,120];
class PerformanceManager {
 constructor(){
  this.samples=new Float32Array(90);
  this.reset();
 }
 reset(){
  this.failedRecovery=false;this.trial=0;this.stalls=0;this.lowHold=0;this.savedLevel=0;this.resumeTarget=60;this.slowWindows=0;this.last=null;this.n=0;this.level=0;this.good=this.bad=0;
  this.target=60;this.ceiling=60;this.frame=0;this.mode='';this.lock=0;
 }
 tick(now){
  // A manually selected quality must never inherit a temporary LOD.
  if(!cfg.auto60 && cfg.quality!==0){
   this.level=this.savedLevel=this.lowHold=this.stalls=this.trial=0;
   this.failedRecovery=false;
  }
  const dt=now-this.last;
  if(this.last!==null&&dt>4&&dt<100){
   this.samples[this.n++]=dt;
   if(this.n===this.samples.length){
    const hz=1000/this.samples.sort()[12];
    this.ceiling=hz>=115?120:hz>=86?90:hz>=56?60:30;
    this.target=Math.min(this.target,this.ceiling);
    this.n=0;
   }
  }
  this.last=now;
  const mode=(cfg.quality||0)*1024+(cfg.resolution||0)*64+(cfg.fpsCap||0)+(cfg.eco?8:0)+(cfg.auto60?16:0)+((state==='play'||state==='pause'||state==='finish'||state==='replay')?32:0);
  if(mode!==this.mode){
   if(this.mode!=='' && (this.mode&~32)!==(mode&~32)){
    this.savedLevel=0;this.resumeTarget=60;this.lock=this.lowHold=this.stalls=this.trial=0;this.failedRecovery=false;
   }else if(this.mode&32){
    this.savedLevel=this.level;this.resumeTarget=this.target;
   }
   this.mode=mode;this.bad=this.good=this.slowWindows=0;
   this.level=cfg.auto60&&(limitedGPU||this.lowHold||this.failedRecovery)?8:cfg.auto60&&(state==='play'||state==='pause'||state==='finish'||state==='replay')?this.savedLevel:0;
   this.target=Math.min(mode&32?this.resumeTarget:60,this.ceiling);
  }
  // Three very slow callbacks are enough. These samples are deliberately
  // excluded from refresh-rate detection, but matter for overload control.
  if(cfg.auto60&&state!=='pause'&&state!=='finish'){
   this.stalls=dt>=100?this.stalls+1:0;
   if(this.stalls>=3){
    this.overloaded();this.good=0;
    if(!cfg.fpsCap)this.target=30;
   }
  }
  if(cfg.quality===0)this.level=8;
  if(cfg.eco)return 30;
  const manual=limits[cfg.fpsCap];
  if(manual)return manual;
  if(this.compact)return 30;
  return this.target;
 }
 overloaded(){
  if(this.trial>0)this.failedRecovery=true;
  this.level=8;this.lowHold=25;this.trial=0;
 }
 recover(){
  if(this.level===8)this.trial=8;
  this.level--;
 }
 // A stalled frame is not a reliable measurement of display refresh.
 observe(rate){
  if(state==='pause'||state==='finish'||cfg.quality===0)return;
  if(cfg.auto60&&rate<13){this.overloaded();this.good=0;if(!cfg.fpsCap)this.target=30;return}
  if(this.trial>0){
   if(rate<24){this.overloaded();return}
   this.trial--;
  }
  if(this.compact&&(limitedGPU||this.failedRecovery))return;
  if(this.lowHold>0){this.lowHold--;return}
  if(state!=='play'){
   if(!cfg.auto60)return;
   if(rate<21){this.level=Math.min(8,this.level+2);this.good=0}
   else if(rate>=29&&this.level&&++this.good>=12){this.recover();this.good=0}
   return
  }
  if(this.lock>0)this.lock--;
  const goal=this.compact?30:Math.min(this.ceiling,cfg.eco?30:limits[cfg.fpsCap]||this.target);
  const severe=cfg.auto60&&rate<goal*.55;
  if(severe){
   this.level=Math.min(8,Math.max(4,this.level+2));
   this.bad=this.good=0;
   if(++this.slowWindows>=2&&!cfg.fpsCap&&!cfg.eco&&goal>30){
    this.target=goal>60?60:30;this.lock=30;this.slowWindows=0;
   }
   return;
  }
  this.slowWindows=0;
  this.bad=rate<goal*.87?this.bad+1:0;
  this.good=rate>=goal*.965?this.good+1:0;
  if(this.bad>=2){
   this.bad=0;
   if(cfg.auto60&&this.level<8){
    this.level++;
    if(rate<goal*.66)this.level=Math.max(4,this.level);
   }
   else if(!cfg.fpsCap&&!cfg.eco){this.target=Math.max(30,this.target-30);this.lock=30}
  }
  if(this.good>=8){
   this.good=0;
   if(this.level&&(!this.lock||this.target>30))this.recover();
   else if(!this.lock&&!cfg.fpsCap&&!cfg.eco&&this.target<this.ceiling)
    this.target=this.ceiling===120&&this.target===60?120:Math.min(this.ceiling,this.target+30);
  }
 }
 get compact(){return cfg.quality===0||this.level>=8}
 // Fixed resolution percentages win over every automatic quality decision.
 // The "Auto" option uses a preset baseline when adaptation is off.
 get adaptiveResolution(){return !!cfg.auto60&&cfg.adaptiveRes53!==false&&!cfg.resolution}
 get scale(){return !this.adaptiveResolution||this.level<6?1:this.level===6?.92:this.level===7?.83:.75}
 get renderScale(){return [0,.6,.75,.9,1][cfg.resolution]||[.61,.82,1,1][cfg.quality]*this.scale}
 pixelHeightLimit(aspect){
  return !this.adaptiveResolution?1080:this.compact?Math.min(360,704/aspect):this.level>=6?Math.min(540,1080/aspect):1080
 }
}
const perfManager=new PerformanceManager();
const visibleCars=[];
function collectCars(range){
 visibleCars.length=0;
 appendVisible(bots,range);appendVisible(traffic,range);appendVisible(netCars(),range);
 return visibleCars;
}
function appendVisible(list,range){
 for(const car of list)if(visible(road(car.s,car.x),4,range))visibleCars.push(car);
}
