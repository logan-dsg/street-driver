const fs=require('fs');
const harness=fs.readFileSync('test-wheel-motion.cjs','utf8').split('vm.runInContext(`')[0];
new Function('require',harness+`env.gpu=gl;vm.runInContext(\`
home();skip66();Object.assign(cfg,{tour60:false,land:0,span:2,day:1,highWeather:2,lanes63:4,beams:true,quality:2});
start(4);count=0;player.s=3220;resetCam();let updates=0;
gpu.blendEquation=op=>{if(op===gpu.MAX)updates++};
rendering(.016);
assert(solarCache.power>.95);assert.equal(updates,1);assert.equal(solarCache.n,448);
const axis=solarCache.axes;
for(const j of [0,3,6])assert(abs(hypot(...axis.slice(j,j+3))-1)<1e-6);
rendering(.016);assert.equal(updates,1);
player.s+=15;rendering(.016);assert.equal(updates,2);
cfg.quality=3;rendering(.016);assert.equal(solarCache.n,768);assert.equal(updates,3);
for(const opts of [{quality:1},{quality:0},{quality:3,beams:false},{beams:true,day:3}]){
 Object.assign(cfg,opts);rendering(.016);assert.equal(solarCache.power,0)
}
cfg.day=1;player.s=2700;rendering(.016);assert.equal(solarCache.power,0);
assert.equal(updates,3);
home();rendering(.016);assert.equal(solarCache.power,0);
console.log('PASS shadow refresh, motion, quality tiers, off, night, gallery and showroom')
\`,env)`)(require)
