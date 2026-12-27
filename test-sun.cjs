const fs=require('fs');
const harness=fs.readFileSync('test-wheel-motion.cjs','utf8').split('vm.runInContext(`')[0];
new Function('require',harness+`env.gpu=gl;vm.runInContext(\`
home();skip66();Object.assign(cfg,{tour60:false,land:0,span:2,day:1,highWeather:2,lanes63:4,beams:true,quality:2});
start(4);count=0;player.s=3220;resetCam();let updates=0;
gpu.clearDepth=value=>{assert.equal(value,1);updates++};
let attachments=0,depthAlloc=0;
gpu.framebufferTexture2D=(target,attachment)=>{if(attachment===gpu.DEPTH_ATTACHMENT)attachments++};
gpu.texImage2D=(target,level,fmt,w,h)=>{if(fmt===gpu.DEPTH_COMPONENT24){assert([448,768].includes(w));assert.equal(w,h);depthAlloc++}};
rendering(.016);
assert(solarCache.power>.95);assert.equal(updates,1);assert.equal(solarCache.n,448);assert.equal(attachments,1);assert.equal(depthAlloc,1);assert(solarCache.valid);
const axis=solarCache.axes;
for(const j of [0,3,6])assert(abs(hypot(...axis.slice(j,j+3))-1)<1e-6);
const texelX=dot(solarCache.anchor,axis.slice(0,3))/(110/448);
const texelY=dot(solarCache.anchor,axis.slice(3,6))/(68/448);
assert(abs(texelX-Math.round(texelX))<1e-6);
assert(abs(texelY-Math.round(texelY))<1e-6);
rendering(.016);assert.equal(updates,1);
player.s+=15;rendering(.016);assert.equal(updates,2);
cfg.quality=3;rendering(.016);assert.equal(solarCache.n,768);assert.equal(updates,3);assert.equal(attachments,2);assert.equal(depthAlloc,2);
for(const opts of [{quality:1},{quality:0},{quality:3,beams:false},{beams:true,day:3}]){
 Object.assign(cfg,opts);rendering(.016);assert.equal(solarCache.power,0)
}
cfg.day=1;player.s=2700;rendering(.016);assert.equal(solarCache.power,0);
assert.equal(updates,3);
home();rendering(.016);assert.equal(solarCache.power,0);
console.log('PASS 24-bit shadow FBO, grid-stabilized refresh, motion, quality tiers, off, night, gallery and showroom')
\`,env)`)(require)
