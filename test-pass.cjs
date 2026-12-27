const fs=require('fs');
const harness=fs.readFileSync('test-wheel-motion.cjs','utf8').split('vm.runInContext(`')[0];
new Function('require',harness+`vm.runInContext(\`
home();skip66();start(4,null,true);count=0;
for(const k of [27,39]){
 const s=k*120+60;
 assert(mountainBridge82(s));
 assert(!covered58(s));assert.equal(shelter67(s),0);
 const m=new Mesh();passBridge82(m,k,mountainBridge82(s));
 assert(m.data.length>0&&m.data.every(Number.isFinite));
 player.s=s;resetCam();rendering(.016)
}
assert(covered58(22*120+60));assert(shelter67(22*120+60)>.95);
console.log('PASS exposed bridges, finite meshes and adjacent covered gallery');
\`,env)`)(require)
