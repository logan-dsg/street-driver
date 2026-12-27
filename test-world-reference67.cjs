const fs=require('fs');
const harness=fs.readFileSync('test-wheel-motion.cjs','utf8').split('vm.runInContext(`')[0];
new Function('require',harness+`vm.runInContext(\`
home();skip66();start(4,null,true);count=0;traffic.length=0;
function finite(mesh){assert(mesh.used>0&&mesh.data.every(Number.isFinite))}
function triangles(mesh){return mesh.used/26}
function clearRoad(mesh,where,edge=9.64){
 for(let i=0;i<mesh.used;i+=13)
  if(mesh.data[i+1]>.1&&mesh.data[i+1]<7)assert(abs(mesh.data[i])>=edge,where+' low geometry in lane '+mesh.data[i]);
}
let addedMax=0;
for(const k of [21,24,26,27,32,38,39,40,58,66]){
 const mesh=new Mesh(),old=seed,bridge=mountainBridge82(k*120+60);
 worldPass67(mesh,k,bridge);
 assert.equal(seed,old);finite(mesh);clearRoad(mesh,'pass '+k,10.4);
 for(let i=0;i<mesh.used;i+=13)assert(mesh.data[i+2]>-.01&&mesh.data[i+2]<120.01,'tile-local placement');
 const duplicate=new Mesh();distanceBase+=1200;worldPass67(duplicate,k,bridge);distanceBase-=1200;
 assert.deepEqual(mesh.data,duplicate.data,'stable rebase');
 addedMax=max(addedMax,triangles(mesh));
}
assert(addedMax<4000,'pass triangle budget '+addedMax);
for(const k of [27,39]){
 const mesh=new Mesh();passBridge82(mesh,k,mountainBridge82(k*120+60));finite(mesh);
 // Deck underside and ground supports intentionally cross below pavement.
 clearRoad(mesh,'bridge '+k,9.64);
 assert(mesh.data.some((v,i)=>i%13===1&&v>21),'tall bridge pylons');
 assert(mesh.data.some((v,i)=>i%13===1&&v<-8),'grounded support piers');
}
for(const s of [-1,1]){
 const mesh=new Mesh();scenicRail67(mesh,s,false);finite(mesh);clearRoad(mesh,'rail '+s,9.7);
 assert(triangles(mesh)<1400,'rail replaces heavier solid boxed barriers');
 assert(mesh.data.some((v,i)=>i%13===12&&v===36),'steel uses mapped material');
}
assert(cafeTile67(26));assert(cafeTile67(38));assert(!cafeTile67(27));
const cafe=new Mesh();mountainCafe67(cafe,26);finite(cafe);clearRoad(cafe,'café',12.1);
assert(cafe.data.some((v,i)=>i%13===12&&v===37),'stone uses weathered material');
assert(terrainHeight56(20,-1,26*120+54,visualWeights31(26*120+54),riverBanks82(26*120+54))<1,'café is on a cut terrace');
const portal=new Mesh();nativePortal67(portal,56,0xddbc8e,0x348d84);finite(portal);clearRoad(portal,'arch',10.3);
home();start(4);count=0;cfg.tour60=true;cfg.city60=5;cfg.span=3;
const field=new Mesh();autobahnFields67(field,0);finite(field);clearRoad(field,'autobahn fields',20);
console.log('PASS stable 3D reference dressing, off-road meshes, grounded café / tall portal / steel guardrails and bridge; peak '+addedMax+' new triangles per scenic pass tile');
\`,env)`)(require)
