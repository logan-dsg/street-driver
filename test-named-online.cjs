const fs=require('fs'),assert=require('assert/strict');
const init=fs.readFileSync('test-living.cjs','utf8').split('vm.runInContext(`')[0];
function client(host){
 const run=new Function('require',init+';return s=>vm.runInContext(s,env)')(require);
 run(`window.clearInterval=()=>{};W=1280;H=720;home();lobby61();let wire='',closed=0;
 Object.assign(duo,{id:${host?123456:654321},code:'321',host:${host},named:true,ready:true,created:now61(),journey:false,
 room:{id:'0123456789abcdef0123456789abcdef',name:'Ночной Токио',close:async()=>{closed++}},
 dc:{readyState:'open',bufferedAmount:0,send:s=>wire=s}})`);
 return run
}
function deliver(a,b){const msg=a('pump61(duo);wire');b('recv61(duo,'+JSON.stringify(msg)+')')}
const host=client(true),guest=client(false);
host(`Object.assign(cfg,{tour60:true,city60:7,span:0,lanes63:4,density:18});startNamedHost58(duo);distanceBase=4800;player.s=315;player.x=2;player.v=23;duo.clock=96;passes=8;onlineHUD61(duo);assert(!netCars().length)`);
deliver(guest,host);deliver(host,guest);deliver(guest,host);
assert(guest('duo.live&&count===0&&cfg.city60===7&&distanceBase+player.s>4960&&distanceBase+player.s<5115&&player.v===23'));
assert(guest('traffic.every(a=>Number.isFinite(a.s+a.x))&&duo.peerCar.s+distanceBase===5115'));
assert(host('duo.live&&player.s===315&&distanceBase===4800&&passes===8&&duo.peerCar'));
host('recv61(duo,"bye");assert(duo.live&&!duo.peerCar&&player.s===315);update61(1/60);onlineHUD61(duo)');
host("duo.dc={readyState:'open',bufferedAmount:0,send:s=>wire=s}");const guest2=client(false);guest2('duo.id=915328');deliver(guest2,host);deliver(host,guest2);
assert(guest2('duo.live&&count===0&&cfg.city60===7'));
host('home();assert(duo===null&&closed===1)');
console.log('PASS host drives alone, guest joins after rebase with host map/clock, departure and rejoin do not reset host');
