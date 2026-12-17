'use strict';
const limits=[0,30,60,90,120];
class PerformanceManager {
 constructor(){
  this.samples=new Float32Array(90);
  this.reset();
 }
 reset(){
  this.last=null;this.n=0;this.level=0;this.good=this.bad=0;
  this.target=60;this.ceiling=60;this.frame=0;this.mode='';this.lock=0;
 }
 tick(now){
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
  const mode=(cfg.fpsCap||0)+(cfg.eco?8:0)+(cfg.auto60?16:0)+(state==='play'?32:0);
  if(mode!==this.mode){
   this.mode=mode;this.level=this.bad=this.good=0;
   this.target=Math.min(60,this.ceiling);
  }
  return cfg.eco?30:limits[cfg.fpsCap]||this.target;
 }
 observe(rate){
  if(state!=='play')return;
  if(this.lock>0)this.lock--;
  const goal=Math.min(this.ceiling,cfg.eco?30:limits[cfg.fpsCap]||this.target);
  this.bad=rate<goal*.87?this.bad+1:0;
  this.good=rate>=goal*.965?this.good+1:0;
  if(this.bad>=2){
   this.bad=0;
   if(cfg.auto60&&this.level<8)this.level++;
   else if(!cfg.fpsCap&&!cfg.eco){this.target=Math.max(30,this.target-30);this.lock=30}
  }
  if(this.good>=8){
   this.good=0;
   if(this.level)this.level--;
   else if(!this.lock&&!cfg.fpsCap&&!cfg.eco&&this.target<this.ceiling)
    this.target=this.ceiling===120&&this.target===60?120:Math.min(this.ceiling,this.target+30);
  }
 }
 get scale(){return this.level<6?1:[.92,.83,.75][this.level-6]}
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
