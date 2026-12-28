const fs=require('fs');
const harness=fs.readFileSync('test-wheel-motion.cjs','utf8').split('vm.runInContext(`')[0];
new Function('require',harness+`vm.runInContext(\`
home();skip66();start(4);count=0;cfg.tour60=true;cfg.city60=12;cfg.span=3;
const mesh=new Mesh(),old=seed;
amalfiBelvedere66(mesh,60);
assert.equal(seed,old);
assert(mesh.data.every(Number.isFinite));
assert(mesh.used/26<3800,'bounded geometry '+mesh.used/26);
let lowest=999,highest=-999;
for(let i=0;i<mesh.used;i+=13){
 const [x,y,z]=mesh.data.slice(i,i+3);
 assert(x>=11.8,'road intrusion '+x);assert(z>=0&&z<=120,'tile seam '+z);
 lowest=min(lowest,y);highest=max(highest,y);
}
assert(lowest<-11,'retaining foundation does not reach ground');
assert(highest>5,'recognizable vertical structure');
assert(mesh.data.some((v,i)=>i%13===12&&v===37),'masonry material');
const a=new Mesh(),b=new Mesh();
sceneAmalfi58(a,2,240,1);distanceBase=2400;sceneAmalfi58(b,2,240,1);
assert.deepEqual(a.data,b.data,'rebase stable');distanceBase=0;
assert(a.used>mesh.used,'actual location includes overlook');
for(const lanes of [0,1,2,3,4,5]){
 cfg.lanes63=lanes;
 const test=new Mesh();amalfiBelvedere66(test,60);
 highwayMesh63(test,2);
 assert(test.data.every(Number.isFinite),'transformed mesh finite');
}
console.log('PASS Amalfi belvedere: tile bounds, foundation, road clearance, stable rebase, material, triangle budget '+mesh.used/26);
\`,env)`)(require);
