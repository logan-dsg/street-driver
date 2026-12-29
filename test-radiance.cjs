const fs=require('fs');
const harness=fs.readFileSync('test-wheel-motion.cjs','utf8').split('vm.runInContext(`')[0];
new Function('require',harness+`env.gpu=gl;vm.runInContext(\`
home();skip66();start(4);count=0;inStudio=false;
Object.assign(cfg,{tour60:true,city60:8,cam:0,quality:3,particles:3});
player.s=415;player.v=34;clock=5;wet=.9;wx.cover=0;wx.snow=0;
resetCam();rendering(.016);wet=.9;perfManager.level=0;
let sizes=[];gpu.drawArrays=(mode,first,n)=>sizes.push(n);
const originalSeed=seed,v0=player.v;
drawWheelSpray(.2);assert.equal(sizes.length,1);assert(sizes[0]<=864);
cfg.quality=0;drawWheelSpray(.2);assert.equal(sizes.length,1);
cfg.quality=3;wx.cover=1;drawWheelSpray(.2);assert.equal(sizes.length,1);
wx.cover=0;wet=0;player.x=0;drawWheelSpray(.2);assert.equal(sizes.length,1);
assert.equal(locationLight.length,ambienceProfiles67.length);
for(let i=0;i<14;i++){
 cfg.city60=i;let tint;
 gpu.uniform3f=(u,...v)=>tint=v;setLocationLight(null);
 assert(tint.length===3&&tint.every(q=>q>.9&&q<1.1))
}
cfg.city60=8;fx.n=0;passingFlock(415,.8,3);
assert(fx.n>0&&fx.n/52<120&&fx.v.subarray(0,fx.n).every(Number.isFinite));
assert.equal(originalSeed,seed);assert.equal(player.v,v0);
const shapes=new Set();
for(let i=0;i<6;i++){
 const m=new Mesh();stone67(m,0,0,0,1,1,1,i);
 assert(m.data.every(Number.isFinite));shapes.add(JSON.stringify(m.data.slice(0,52)))
}
assert.equal(shapes.size,6);
console.log('PASS six rock meshes, route grading, spray budget, dry and tunnel gates, flight batch, random state');
\`,env)`)(require);
