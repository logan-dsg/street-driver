const fs=require('fs');
(async()=>{
 const R=await import('./rapier.mjs');
 await R.init();console.log('Rapier',R.version());
 for(const name of ['turn','slide','impact','vaz','view','release']){
 const file=fs.readFileSync('test-'+name+'.cjs','utf8').replace('vm.runInContext(`','env.R=R;vm.runInContext("vehiclePhysics=new VehiclePhysics(R)",env);vm.runInContext(`');
 const direct=name==='impact' ? `;vm.runInContext(\`
 home();start(4);count=0;
 const front=player;Object.assign(front,{v:15,yaw:0,slip:0,twist:0,spinRate:0,sway:0});
 const parked=entity(3.95,0,0);Object.assign(parked,{yaw:0,slip:0,twist:0,spinRate:0,kx:0,kz:0});
 assert(vehiclePhysics.solve({a:front,w:.95,l:2.2,im:1/1500},{a:parked,w:.95,l:2.2,im:1/1500},0,3.95,0,15,0,0)>0);
 assert(front.v<15&&parked.kz>0&&vehiclePhysics.impacts>0);
 \`,env);` : '';
 new Function('require','R',file+direct)(require,R);
 // test-impact directly verifies Rapier flight; the road solver is analytic.
 console.log('PASS Rapier',name)
 }
})().catch(e=>{console.error(e.message,e.stack.slice(-420));process.exitCode=1})
