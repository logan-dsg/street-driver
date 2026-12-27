const fs=require('fs');
const head=fs.readFileSync('test-wheel-motion.cjs','utf8').split('vm.runInContext(`')[0];
new Function('require',head+`;env.glTest=gl;env.makeCanvas=createCanvas;
vm.runInContext(\`
home();skip66();start(4,null,true);count=0;
let calls=0;
glTest.drawElementsInstanced=(_,indices,type,offset,count)=>{calls++;assert(count>0&&count<=64)};
cfg.quality=3;perfManager.level=0;
eye=[0,2,0];cam=I;routeStuds();assert.equal(calls,1);
assert(studs.every(Number.isFinite));
cfg.quality=0;routeStuds();assert.equal(calls,1);
const normal=unit([.1,1,-.15]),ray=[4,2,1],ref=mirrorBasis(ray,normal);
assert(abs(dot(normal,ray)+dot(normal,ref))<1e-6);
assert(hypot(...sub(ray,mirrorBasis(ref,normal)))<1e-6);
const g=makeCanvas(8,8).getContext('2d');noise(g,8,true);
const src=g.getImageData(0,0,8,8).data;packRoad(g,8);
const pixels=g.getImageData(0,0,8,8).data;
for(let i=0;i<256;i+=4)assert.equal(src[i],pixels[i]);
assert(new Set(pixels.filter((x,i)=>i%4===1)).size>12);
assert(new Set(pixels.filter((x,i)=>i%4===2)).size>12);
for(const grade of [5,6]){
 Object.assign(cfg,{grade62:grade,quality:3,beams:true,reflect:true,halo:2});
 rendering(1/60)
}
console.log('PASS instances, low preset, mirror math, asphalt channels, filter render paths')
\`,env)`)(require)
