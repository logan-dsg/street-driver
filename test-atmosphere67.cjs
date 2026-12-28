const fs=require('fs'),assert=require('assert/strict');
const harness=fs.readFileSync('test-wheel-motion.cjs','utf8').split('vm.runInContext(`')[0];
new Function('require',harness+`vm.runInContext(\`
home();skip66();start(4);count=0;inStudio=false;
Object.assign(cfg,{tour60:true,city60:0,span:3,day:0,quality:3,reflect:true});
for(const city of [0,1,2,3,4,5,6,7,8,9,10,11,12,13]){
 cfg.city60=city;const a=atmosphereProfile67(100);
 assert(a.length===4&&a.every(Number.isFinite));
 assert(a[0]>=0&&a[0]<=1);
}
cfg.city60=0;const tokyo=visualDusk67(.1,100);assert(tokyo>.7);
cfg.city60=3;const dushanbe=visualDusk67(.1,100);assert(dushanbe<.2);
cfg.day=1;assert.equal(visualDusk67(.02,100),.02);
cfg.day=3;assert.equal(visualDusk67(.98,100),.98);
cfg.day=0;cfg.span=2;cfg.city60=0;
for(let s=2050;s<2750;s+=5){
 const a=atmosphereProfile67(s),b=atmosphereProfile67(s+5);
 assert(abs(a[0]-b[0])<.04,'smooth regional light');
}
assert.equal(visualWet67(0,1),.22);assert.equal(visualWet67(.8,.5),.8);
const sunDay=sunDirection(.02),sunSet=sunDirection(.42);
assert(sunDay[1]>sunSet[1]&&sunSet[1]>0);
assert(abs(hypot(...sunDay)-1)<1e-6);
cfg.span=3;cfg.city60=0;player.s=200;player.x=1;player.yaw=.24;wet=1;player.tumbling=false;eye=road(195,0,3);
glow.n=0;tailReflection67(player,1,vehicle(player),.85);
assert.equal(glow.n,5*52);assert(glow.v.slice(0,glow.n).every(Number.isFinite));
for(let i=0;i<glow.n;i+=13)assert.equal(glow.v[i+12],38);
cfg.reflect=false;tailReflection67(player,1,vehicle(player),.85);assert.equal(glow.n,5*52);
cfg.reflect=true;cfg.quality=0;tailReflection67(player,1,vehicle(player),.85);assert.equal(glow.n,5*52);
console.log('PASS distinct and smoothly blended region art profiles, manual time preserved, bounded surface-following lamp ribbons, reflection/low settings');
\`,env)`)(require);
assert(fs.statSync('sky-panorama67.webp').size<200000);assert(fs.statSync('foliage67.webp').size<380000);
const src=fs.readFileSync('surface.js','utf8'),engine=fs.readFileSync('engine.js','utf8');
assert(src.includes('#define sun sunDir67')&&engine.includes('sunDirection(d)'));
assert(engine.includes('gl.bindTexture(gl.TEXTURE_2D,graniteMap)'));assert(fs.readFileSync('light.js','utf8').includes('leafCoord67(matUV.xy,k)'));
console.log('PASS compact sky texture and consistent light/texture binding');
