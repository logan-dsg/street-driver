const fs=require('fs');
(async()=>{
 const R=await import('./rapier.mjs');
 await R.init();console.log('Rapier',R.version());
 for(const name of ['turn','slide','impact','vaz','view','release']){
 const file=fs.readFileSync('test-'+name+'.cjs','utf8').replace('vm.runInContext(`','env.R=R;vm.runInContext("vehiclePhysics=new VehiclePhysics(R)",env);vm.runInContext(`');
 const count=new Function('require','R',file+";return vm.runInContext('vehiclePhysics.impacts||0',env)")(require,R);
 if(name==='impact')require('assert/strict')(count>0,'Rapier impulse not applied');
 console.log('PASS Rapier',name)
 }
})().catch(e=>{console.error(e.message,e.stack.slice(-420));process.exitCode=1})
