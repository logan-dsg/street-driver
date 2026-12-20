const fs=require('fs'),vm=require('vm');
const src=fs.readFileSync('test-release.cjs','utf8').split('vm.runInContext(`')[0].replace('drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++','drawElements:(m,n)=>{stats.draw++;stats.tri+=n/3},drawElementsInstanced:(m,n,t,o,k)=>{stats.draw++;stats.tri+=n*k/3},drawArrays:(m,o,n)=>{stats.draw++;stats.tri+=n/3}');
for(const path of process.argv.slice(2).concat('.')){
 const base=process.cwd();process.chdir(path);
 new Function('require',src+';vm.runInContext('+JSON.stringify(`
 innerWidth=800;innerHeight=360;devicePixelRatio=3;cfg.quality=1;cfg.auto60=true;cfg.resolution=0;
 home();skip66();cfg.cash=2000000;${process.env.VAZ?'':'buy20(revId);'}cfg.flow=1;
start(4);count=0;input.gas=1;for(let i=0;i<180;i++)drive(1/120)
const orig=optics;let water=1;optics=(...args)=>{wet=water;orig(...args)};
Object.assign(cfg,{quality:3,resolution:4,reflect:true,sunShadows:true,auto60:false});
for(const hz of [30,60,120]){
 cfg.fpsCap=[0,30,60,90,120].indexOf(hz);perfManager.tick(1);
 player.v=52;
 const dt=1/hz;
 for(let i=0;i<=hz;i++){
  if(i===1)stats.draw=stats.tri=0;
  player.s+=player.v*dt;time+=dt;clock+=dt;
  perfManager.frame++;rendering(dt)
 }
 assert.equal(view.width,2400);assert.equal(view.height,1080);assert(!perfManager.compact);
 assert(stats.tri>0&&stats.draw>0);
 console.log(hz,Math.round(stats.tri/hz),Math.round(stats.draw/hz),view.width,view.height)
}
if(typeof reusePlanar==='function'){
 assert.equal(castingMask,false);
 assert.equal(revBuffers.length>0||vazBuffers.length>0,true);
 cfg.cam=1;perfManager.frame++;rendering(.008);
 assert.equal(planar.stamp,renderSeconds);
 const stamp=planar.stamp;perfManager.frame++;renderSeconds+=.004;
 assert.equal(reusePlanar(planar.y),true);
 assert.equal(planar.stamp,stamp);
 perfManager.frame++;cam=rot(1.5);assert.equal(reusePlanar(planar.y),false);
}
 `)+',env)')(require);process.chdir(base)
}
