const fs=require('fs'),assert=require('assert/strict');
const init=fs.readFileSync('test-living.cjs','utf8').split('vm.runInContext(`')[0];
function client(host){
 const run=new Function('require',init+';return (s)=>vm.runInContext(s,env)')(require);
 run(`W=1280;H=720;home();lobby61();let wire='',session=duo;
 Object.assign(duo,{id:${host?123456:654321},code:'321',host:${host},ready:true,created:now61(),journey:${host},dc:{readyState:'open',send:s=>wire=s}})`);
 return run
}
const A=client(true),B=client(false);
function deliver(a,b){let data=a('pump61(duo);wire');b('recv61(duo,'+JSON.stringify(data)+')')}
for(let i=0;i<5;i++){deliver(A,B);deliver(B,A)}
for(const c of [A,B])assert(c('duo.live&&isJourney()&&count>0'));
A('input.horn=true;passes=14;ride.bestClean=2280;player.signal62=-1;keyState.KeyF=true');
deliver(A,B);
assert(B('duo.peerPasses===14&&duo.peerClean===2280&&duo.nextHorn>0&&duo.peerCar.remoteLight&&duo.peerCar.signal62===-1'));
A('restartPair(duo)');deliver(A,B);assert(B('duo.round&&count===3&&isJourney()'));
A('count=0;player.s=12001;journeyTick()');deliver(A,B);
assert(B('duo.peerArrived&&!duo.completed&&duo.peerClean===0'));
B('count=0;player.s=12010;journeyTick()');deliver(B,A);deliver(A,B);
for(const c of [A,B])assert(c('duo.completed&&progress.pairTours===1'));
A('restartPair(duo)');deliver(B,A);deliver(A,B);
for(const c of [A,B])assert(c('!duo.arrived&&!duo.peerArrived&&!duo.completed'));
console.log('PASS two simulated peers, route, signals, counters, restart')
