const fs=require('fs'),assert=require('assert/strict');
const init=fs.readFileSync('test-living.cjs','utf8').split('vm.runInContext(`')[0];
function client(){
 const run=new Function('require',init+';return s=>vm.runInContext(s,env)')(require);
 run(`window.clearInterval=()=>{};window.setInterval=()=>1;home();skip66();W=1280;H=720;change('modes');`);
 return run
}
(async()=>{
 const host=client(),guest=client();
 host(`
  let requests=[],packets=[],closed=0;
  namedDirectory58={createRoom:async data=>{
   requests.push(data);
   return {...data,id:'0123456789abcdef0123456789abcdef',close:async()=>{closed++},onSignal:()=>()=>{}}
  }};
  Object.assign(cfg,{tour60:true,city60:0,span:2,highWeather:0,day:1,lanes63:0,density:12,cam:1,storm60:true,wind60:false});
  save();
  const openSetup=()=>beginNamedRoute58({name:'Ночь в порту',kind:'public',journey:false});
  openSetup();
  assert(state==='route'&&requests.length===0);
  assert.deepEqual(rows64().map(r=>r[0]),['Заезд','Дорога','Трафик','Погода','Время','Помощники']);
  rows64()[0][1].set(1);assert(namedSetup58.journey&&!rows64()[0].some(x=>x.s==='Локация старта'));
  rows64()[0][1].set(0);
  openWorldPicker58();assert(desk64.modal.world58);worldSelect58(13,false);assert(cfg.city60===13&&state==='route'&&requests.length===0);
  rows64()[1][1].set(4);
  rows64()[2][1].set(8);
  rows64()[3][1].set(2);
  rows64()[4][1].set(3);
  cfg.wind60=true;cfg.storm60=false;cfg.cam=2;save();
  let stored=JSON.parse(localStorage.getItem('sv1'));
  assert(stored.city60===0&&stored.density===12&&stored.cam===1&&stored.wind60===false);
  buttons=[];dashboard64(60);
  assert(!namedBusy58&&requests.length===0);buttons.at(-1).fn()
 `);
 await new Promise(r=>setImmediate(r));
 assert(host(`state==='play'&&requests.length===1&&requests[0].routeLabel===places60[13]&&cfg.city60===13&&cfg.lanes63===4&&cfg.density===32&&cfg.highWeather===2&&cfg.day===3&&cfg.cam===2&&cfg.wind60&&!cfg.storm60`));
 host(`duo.dc={readyState:'open',bufferedAmount:0,send:m=>packets.push(m)};duo.id=123456;duo.peer=654321;duo.clock=80`);
 const code=host('duo.code');
 guest(`let roomCode=${JSON.stringify(code)};lobby61(false);Object.assign(cfg,{cam:4,wind60:false,storm60:true,density:16});Object.assign(duo,{named:true,host:false,code:roomCode,id:654321,ready:true,created:now61(),room:{close:async()=>{}},dc:{readyState:'open',bufferedAmount:0,send(){} }})`);
 for(const msg of host('pump61(duo);packets'))guest('recv61(duo,'+JSON.stringify(msg)+')');
 assert(guest(`duo.live&&cfg.city60===13&&cfg.lanes63===4&&cfg.density===32&&cfg.highWeather===2&&cfg.day===3&&cfg.wind60&&!cfg.storm60&&cfg.cam===4`));
 guest('home();assert(cfg.density===16&&!cfg.wind60&&cfg.storm60&&cfg.cam===4)');
 host(`home();assert(cfg.city60===0&&cfg.density===12&&cfg.cam===1&&!cfg.wind60&&requests.length===1);
  openSetup();cfg.city60=5;window.setTimeout=()=>0;backGame();
  assert(cfg.city60===0&&state==='modes'&&!namedSetup58&&requests.length===1)
 `);
 console.log('PASS setup before publishing, world picker, all six tabs, matched host/guest route, unchanged solo saves and cancel');
})().catch(e=>{console.error(e);process.exitCode=1})
