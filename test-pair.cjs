const fs=require('fs'),assert=require('assert/strict');
const init=fs.readFileSync('test-living.cjs','utf8').split('vm.runInContext(`')[0];
function client(host,journey=host){
 const run=new Function('require',init+';return (s)=>vm.runInContext(s,env)')(require);
 run(`globalThis.clearInterval=()=>{};W=1280;H=720;home();lobby61();let wire='',session=duo;
 Object.assign(duo,{id:${host?123456:654321},code:'321',host:${host},ready:true,created:now61(),journey:${journey},dc:{readyState:'open',send:s=>wire=s}})`);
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

function withoutRevision(wire){
 const frame=wire.split(',');
 if(frame.length===27&&+frame[7]===0)frame[14]=Number(frame[14])&~512;
 return frame.join(',');
}
function sendLegacy(a,b){
 const wire=withoutRevision(a('pump61(duo);wire'));
 b('recv61(duo,'+JSON.stringify(wire)+')')
}
const hostNew=client(true),guestOld=client(false);
guestOld('duo.peer=123456');sendLegacy(guestOld,hostNew);
assert(hostNew('!duo.live&&duo.msg.includes("обновите игру")'));
const hostOld=client(true),guestNew=client(false);
hostOld('duo.peer=654321');sendLegacy(hostOld,guestNew);
assert(guestNew('!duo.live&&duo.msg.includes("обновите игру")'));
const highwayNew=client(true,false),highwayOld=client(false,false);
highwayOld('duo.peer=123456');sendLegacy(highwayOld,highwayNew);
assert(highwayNew('duo.live&&!isJourney()'));
console.log('PASS mixed versions blocked for Journey, regular highway remains compatible');

const tourHost=client(true,false),tourGuest=client(false,false);
tourHost('Object.assign(cfg,{tour60:true,city60:13,span:3})');
for(let i=0;i<5;i++){deliver(tourHost,tourGuest);deliver(tourGuest,tourHost)}
for(const c of [tourHost,tourGuest])assert(c('duo.live&&!isJourney()&&city60(0)===13&&covered58(300)'));
function beforeWorld(wire){
 const a=wire.split(',');
 if(a.length===27&&+a[7]===0)a[14]=Number(a[14])&~1024;
 return a.join(',');
}
const worldHost=client(true,false),legacyGuest=client(false,false);
worldHost('Object.assign(cfg,{tour60:true,city60:9})');legacyGuest('duo.peer=123456');
worldHost('recv61(duo,'+JSON.stringify(beforeWorld(legacyGuest('pump61(duo);wire')))+')');
assert(worldHost('!duo.live&&duo.msg.includes("Для новых локаций")'));
console.log('PASS new world co-op matches terrain and protects old clients');
