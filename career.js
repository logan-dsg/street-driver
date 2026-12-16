'use strict';

const contracts = [
  {name:'Из Душанбе в Варзоб', km:2.4, passes:8, hits:0, seconds:170, reward:700, weather:1},
  {name:'Дождь над Варзобом', km:3.6, passes:10, hits:1, seconds:200, reward:1050, weather:3, tyres:1},
  {name:'Снег на перевале', km:4.8, passes:12, hits:1, seconds:240, reward:1450, weather:5},
  {name:'Ночной поток', km:6, passes:16, hits:2, seconds:260, reward:1950, weather:7}
];
const careerParts = [
  {name:'Шины', detail:'+4% сцепления за уровень', cost:500},
  {name:'Тормоза', detail:'+5% тормозного усилия за уровень', cost:600},
  {name:'Двигатель', detail:'+4% тяги за уровень', cost:750}
];
const careerCars = [{id:0, cost:0, rank:0},{id:1,cost:1100,rank:2},{id:3,cost:1800,rank:3}];
let contractRun = null;
let careerPage = 0;
let careerMessage = '';

function careerProgress() {
  return cfg.career94 ||= {credits:0, rank:0, car:0, owned:[0], parts:{}};
}

function careerLevels() {
  const progress = careerProgress();
  return progress.parts[progress.car] ||= [0,0,0];
}

function prepareContract(index) {
  contractRun = null;
  if (index == null) return;
  const progress = careerProgress();
  const mission = contracts[index];
  if (!mission || index > progress.rank || (mission.tyres && careerLevels()[0] < mission.tyres)) return;
  const settings = {model:progress.car, land:0, tour60:false, span:2, highWeather:mission.weather,
    day:index===3?2:1, density:24+index*3, trafficSpeed:112, cap:0, run60:0, flow:0, rush63:false,
    stage:0, pads:0, compound80:0, ratio:0, real62:false};
  trip80 = Object.fromEntries(Object.keys(settings).map(key=>[key,cfg[key]]));
  Object.assign(cfg,settings);
  contractRun = {index, mission, levels:[...careerLevels()], paid:false};
}

function startContract(index) {
  start(4,index);
}

function restartCareerRace() {
  if (contractRun) startContract(contractRun.index);
  else if (mode===10) joinNet();
  else start();
}

function checkContract(metres) {
  if (!contractRun || state!=='play') return;
  const {mission}=contractRun;
  const failed = hits>mission.hits || time>=mission.seconds;
  const complete = metres>=mission.km*1000 && passes>=mission.passes;
  if (failed || complete) {
    winner = complete && !failed;
    finish();
  }
}

function payContract() {
  const run = contractRun;
  if (!run || run.paid || !winner) return 0;
  run.paid = true;
  const progress = careerProgress();
  const first = run.index===progress.rank;
  const amount = first ? run.mission.reward : Math.floor(run.mission.reward*.55);
  progress.credits += amount;
  if (first) progress.rank++;
  progress.earned=(progress.earned||0)+amount;
  progress.paidRuns=(progress.paidRuns||0)+1;
  return amount;
}

function careerStatus(x) {
  if (!contractRun) return;
  const m = contractRun.mission;
  const d = max(0,player.s+distanceBase)/1000;
  const y = cfg.timer ? 393 : 347;
  box(x,y,270,58,'#0b1424db',9);
  text(`${passes}/${m.passes} ОБГ.   ·   ${d.toFixed(1)}/${m.km} КМ`,x+12,y+18,17,white);
  text(`${hits}/${m.hits} УДАРОВ   ·   ${Math.max(0,Math.ceil(m.seconds-time))} С`,x+12,y+41,15,'#88e4f1');
}

function openCareerGarage() {
  home();
  careerPage=1;
  open64('career');
}

function drawCareer(x) {
  const p = careerProgress();
  const levels = careerLevels();
  const width = W-2*x;
  const gap = 18;
  const left = width*.55;
  const rightX = x+left+gap;
  const right = width-left-gap;
  backTitle('Карьера',x);
  text(`РЕПУТАЦИЯ ${p.rank}/${contracts.length}     ${p.credits} CR`,W-x,80,25,orange,'right',true);
  btn(x,126,210,48,'Контракты',()=>{careerPage=0;careerMessage=''},careerPage===0);
  btn(x+222,126,210,48,'Гараж',()=>{careerPage=1;careerMessage=''},careerPage===1);
  btn(x+444,126,210,48,'Тюнинг',()=>{careerPage=2;careerMessage=''},careerPage===2);
  btn(x+666,126,210,48,'Автосалон',()=>{careerPage=3;careerMessage=''},careerPage===3);
  if (careerPage===0) {
    contracts.forEach((m,i)=>{
      const y=192+i*102;
      const open=i<=p.rank && (!m.tyres || levels[0]>=m.tyres);
      box(x,y,left,91,open?panelBg:'#151925b5',12,open?'#84d8e280':'#ffffff25');
      text(m.name,x+18,y+24,25,open?white:muted,'left',true,left-34);
      text(`${m.km} км · ${m.passes} обгонов · до ${m.hits} столкн.`,x+18,y+51,17,muted);
      text(i>p.rank?'Пройди предыдущий контракт':!open?'Купи шины уровня 1':i<p.rank?'ПОВТОР · +'+Math.floor(m.reward*.55)+' CR':'СТАРТ · +'+m.reward+' CR',x+18,y+73,16,open?orange:muted);
      if(open)tap(x,y,left,91,()=>startContract(i));
    });
    box(rightX,192,right,242,panelBg,12);
    text(fleet[p.car].name,rightX+16,230,30,white,'left',true,right-32);
    text('Текущая машина',rightX+16,269,17,muted);
    text('Шины '+levels[0]+'   /   Тормоза '+levels[1]+'   /   Двигатель '+levels[2],rightX+16,306,17,white,'left',false,right-32);
    btn(rightX+16,353,right-32,57,'Открыть гараж',()=>{careerPage=1},true);
    return;
  }
  if(careerPage===3){
    text('АВТОСАЛОН',x,205,20,muted);
    careerCars.forEach(({id,cost,rank},i)=>{
      const y=233+i*108, owned=p.owned.includes(id), selected=p.target===id;
      box(x,y,left,95,panelBg,11,'#ffffff25');
      text(fleet[id].name,x+16,y+23,28,white,'left',true,left-32);
      text(owned?'В ГАРАЖЕ':cost+' CR · Репутация '+rank,x+16,y+52,16,muted);
      if(!owned)btn(x+left-177,y+50,163,38,selected?'Цель выбрана':'Сделать целью',()=>{p.target=id;save()},selected);
    });
    const target=careerCars.find(car=>car.id===p.target&&!p.owned.includes(car.id));
    box(rightX,233,right,302,panelBg,11,'#ffffff25');
    if(!target){text('Выбери цель в списке',rightX+16,280,22,white,'left',true,right-32);return}
    const leftToEarn=Math.max(0,target.cost-p.credits), fraction=Math.min(p.credits/target.cost,1);
    text(fleet[target.id].name,rightX+16,271,27,white,'left',true,right-32);
    text(Math.min(p.credits,target.cost)+' / '+target.cost+' CR',rightX+16,320,20,orange);
    box(rightX+16,347,right-32,7,'#ffffff20',3);
    if(fraction)box(rightX+16,347,(right-32)*fraction,7,orange,3);
    let runs=p.paidRuns&&leftToEarn?Math.ceil(leftToEarn/(p.earned/p.paidRuns)):0;
    text(leftToEarn?'Осталось '+leftToEarn+' CR'+(runs?' · около '+runs+' заездов':''):'Нужная сумма накоплена',rightX+16,389,17,muted,'left',false,right-32);
    btn(rightX+16,433,right-32,65,'Купить',()=>{
      if(p.owned.includes(target.id))return;
      if(p.rank<target.rank){careerMessage='Нужна репутация '+target.rank;return}
      if(p.credits<target.cost){careerMessage='Не хватает кредитов';return}
      p.credits-=target.cost;p.owned.push(target.id);p.car=target.id;delete p.target;careerMessage='Машина куплена';save();
    },true);
    text(careerMessage,x,600,19,orange);
    return;
  }
  text(careerPage===2?'ТЕКУЩАЯ МАШИНА':'КОЛЛЕКЦИЯ',x,202,20,muted);
  careerCars.forEach(({id,cost,rank},i)=>{
    const y=229+i*104;
    const owned=p.owned.includes(id);
    if(careerPage===2&&p.car!==id)return;
    box(x,y,left,88,panelBg,12,'#ffffff30');
    text(fleet[id].name,x+16,y+24,26,white,'left',true,left-30);
    text(p.car===id?'ВЫБРАНА':owned?'ВЫБРАТЬ':p.rank<rank?`РЕПУТАЦИЯ ${rank}`:`КУПИТЬ · ${cost} CR`,x+16,y+60,18,p.car===id?white:orange);
    if(p.car!==id&&owned)tap(x,y,left,88,()=>{
      if(!owned && p.rank<rank){careerMessage='Сначала пройди контракты';return}
      if(!owned && p.credits<cost){careerMessage='Не хватает кредитов';return}
      if(!owned){p.credits-=cost;p.owned.push(id)}
      p.car=id;careerMessage='Машина выбрана';save();
    });
  });
  text('ДЕТАЛИ',rightX,202,20,muted);
  careerParts.forEach((part,i)=>{
    const y=229+i*104;
    const cost=part.cost*(levels[i]+1);
    box(rightX,y,right,88,panelBg,12,'#ffffff30');
    text(part.name+'  '+levels[i]+'/3',rightX+14,y+19,23,white,'left',true,right-28);
    text(part.detail,rightX+14,y+45,16,muted,'left',false,right-28);
    text(levels[i]===3?'МАКСИМУМ':cost+' CR · УЛУЧШИТЬ',rightX+14,y+70,16,orange);
    if(levels[i]<3)tap(rightX,y,right,88,()=>{
      if(p.credits<cost){careerMessage='Не хватает кредитов';return}
      p.credits-=cost;levels[i]++;careerMessage=part.name+' · уровень '+levels[i];save();
    });
  });
  text(careerMessage||'Улучшения действуют в карьерных заездах',x,590,19,'#88e4f1','left',false,width);
}
