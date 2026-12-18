'use strict';
// Gameplay values in SI units, not manufacturer specifications.
const fleet=[
 ['Lamborghini Huracán','V10',12.7,86,1.13,.94,8500,.974,.661],
 ['Dodge Challenger','V8',11.5,79,.96,1.19,6700,1.075,.754],
 ['Dodge Charger','V8',11.9,81,.99,1.12,6800,1.07,.787],
 ['Li Auto L9','Электро',9.6,56,.87,.78,9400,1.11,1.04],
 ['Porsche 911','B6',12.2,84,1.16,1,8050,.965,.758],
 ['Nissan GT-R','V6',12.9,83,1.07,.93,7300,1.01,.773],
 ['BMW M4','I6',11.7,80,1.04,1.14,7550,1.022,.76],
 ['Pamir R','V6',11,76,1.08,1,7400,1,.685],
 ['Somon GT','V8',12,80,1,1.07,7600,1,.685]
].map(([name,motor,power,limit,grip,drift,redline,size,tail],id)=>({name,motor,power,limit,grip,drift,redline,size,tail,id}));
const spec=()=>motor60(),vehicle=p=>p===player?spec():p.utility63?van63(p.utility63):fleet[p.model??[5,1,4][p.paint%3]];
const editions=[
 ['BMW M5 F90',6,'V8',12.4,84,1.04,1.07,1.07,1.06,0],
 ['Mercedes-AMG GT 63 S',2,'V8',12.65,87,1.06,1.09,1.065,.945,1],
 ['Audi RS7',2,'V8',12.84,86,1.085,.92,1.05,.92,2],
 ['Toyota Supra A80',4,'I6',11.52,76,1.01,1.21,.978,.99,3],
 ['Nissan Skyline R34',5,'I6',11.95,82,1.04,1.04,.998,1.03,3],
 ['Mazda RX-7',4,'Rotor',11.31,74,1.08,1.26,.933,.915,0],
 ['Lamborghini Aventador',0,'V12',13.32,93,1.11,1.03,1.061,.97,2],
 ['Ferrari F40',0,'V8',12.3,89,1.01,1.17,1.016,.96,3],
 ['Bugatti Chiron',5,'W16',14.24,111,1.045,.9,1.03,.83,1],
 ['Koenigsegg Jesko',0,'V8',14.51,112,1.14,1.11,1.034,.944,0],
 ['McLaren P1',0,'V8',13.91,97,1.145,1,.99,.99,1],
 ['BMW X6 M',3,'V8',11.5,76,.958,.9,1.072,.844,0],
 ['Mercedes-Benz G63',3,'V8',10.72,69,.851,.95,1.041,1.164,3],
 ['Lamborghini Urus',3,'V8',11.91,81,.984,.96,1.087,.825,2],
 ['Xiaomi SU7 Ultra',2,'Электро',14.82,94,1.08,.94,1.058,.92,1]
];
for(let c of fleet)c.base=c.id;
for(let [name,base,motor,power,limit,grip,drift,size,roof,style] of editions){
 fleet.push({...fleet[base],name,base,motor,power,limit,grip,drift,size,roof,style,id:fleet.length,redline:motor==='Rotor'?9000:motor==='V12'?8600:7600})
}
for(let c of fleet){
 c.drive=c.id===7?'FWD':[1,2,4,6,8,12,14,16,18,19].includes(c.id)?'RWD':'AWD';
 c.mass=[1450,1950,2020,2490,1540,1740,1700,1270,1540,1890,2050,2070,1510,1560,1270,1640,1150,1990,1410,1490,2260,2450,2190,2280][c.id]
}
// Original stylised variants. Values are game balance, not factory specifications.
const variants62=[
 ['BMW M5 G90',9,'V8',13.4,88,2380,1.03,1.02,'kidney','matrix',4],
 ['BMW M5 F90 CS',9,'V8',13.1,87,1840,.99,.98,'kidney','saber',4],
 ['BMW M4 CSL',6,'I6',12.9,86,1625,.995,.961,'tall','elbow',2],
 ['BMW M3 G80',9,'I6',12.4,82,1740,.967,.99,'tall','saber',4],
 ['BMW M8 Competition',6,'V8',13.1,86,1940,1.069,.95,'kidney','line',2],
 ['BMW X5 M',20,'V8',11.8,79,2320,1.02,1.06,'kidney','matrix',4],
 ['Mercedes-AMG E63 S',9,'V8',12.8,84,1970,1,1,'vertical','drop',4],
 ['AMG GT Black Series',10,'V8',13.6,91,1610,.965,.91,'vertical','thin',2],
 ['Mercedes-AMG S63',10,'V8',12.6,83,2380,1.07,1.095,'vertical','matrix',4],
 ['G63 Brabus',21,'V8',12.1,76,2510,1.04,1.012,'round','box',4],
 ['Mercedes CLS 63 AMG',10,'V8',12.2,84,1890,1.02,1.01,'vertical','line',4],
 ['Mercedes S-Class W223',9,'V6',10.8,73,2100,1.09,1.045,'bar','drop',4],
 ['Audi RS6',11,'V8',12.9,85,2150,1.015,1.07,'hex','matrix',4],
 ['Porsche 911 GT3 RS',4,'B6',13.1,83,1450,1.01,.98,'oval','line',2],
 ['Ferrari SF90',19,'V8',14.5,95,1610,1.02,.97,'curve','split',2],
 ['Lamborghini Revuelto',15,'V12',14.6,98,1830,1.025,1.016,'y','fork',2],
 ['McLaren 720S',19,'V8',13.7,94,1430,1.01,1.035,'curve','curve',2],
 ['Toyota Camry 3.5',9,'V6',9.25,68,1650,.99,1.015,'bar','thin',4]
];
for(let [name,donor,motor,power,limit,mass,len,h,face,lights,doors] of variants62){
 let c=fleet[donor],id=fleet.length;
 fleet.push({...c,id,donor,name,motor,power,limit,mass,redline:id===37?9100:id===39?9400:c.redline,size:c.size*len,drive:id===41?'FWD':[25,26,28,31,34,37,40].includes(id)?'RWD':'AWD',grip:c.grip*(id===37?1.09:1.01),shape62:{h,face,lights,doors}})
}

// Dry, level road, stock parts. Regenerate with node test-stock.cjs. Seconds, metres.
const factoryRuns=[[2.67,25.7],[2.78,28.2],[2.69,28],[3.29,29.6],[2.63,25.5],[2.66,26.7],[2.84,26.9],[3.36,25.8],[2.63,27],[2.64,27.3],[2.54,27.2],[2.57,27.1],[2.88,26.8],[2.84,26.7],[2.92,25.7],[2.44,26.1],[2.42,26.6],[2.28,27.6],[2.03,25.7],[2.15,25.7],[2.9,28.7],[3.16,30.3],[2.77,28.3],[1.95,27.5],[2.38,27.9],[2.36,27],[2.56,26.7],[2.76,26.8],[2.44,27.2],[2.82,28.6],[2.57,27.2],[2.22,26.6],[2.64,27.7],[2.78,30.4],[2.61,27],[3.23,27.3],[2.56,27],[2.45,24.4],[2.14,25.6],[2.24,26.4],[2.18,25.5],[4.05,26.6]];

// Stable vehicle keys, independent of dealer inventory.
const grantaId=42;
fleet.push({id:grantaId,name:'ВАЗ‑2107',motor:'I4',litres:1.5,kw:52.5,hp:71.4,gears:[3.53,3.67,2.10,1.36,1,.82],finalDrive:3.9,power:1.9705,limit:150/3.6,grip:.91,drift:.85,redline:6100,size:4.088/4.68,mass:1060,drive:'RWD',track:[1.32,1.32],importedVaz:true});
factoryRuns.push([17,28.9]);
const onSale=id=>id===grantaId||id===revId;

// 351 km/h is a simulation target for the manufacturer's >350 figure.
// Shift speeds and running mass are estimates.
const revueltoProfile=Object.freeze({
 name:'Lamborghini Revuelto',motor:'V12',litres:6.4985,hp:1015,kw:747,
 drive:'AWD',mass:1870,dryMass:1772,redline:9500,limit:351/3.6,
 power:11.8,grip:1.23,drift:.94,revuelto:true,
 shiftKph:Object.freeze([0,80,120,162,205,248,292,328,365])
});
const revId=43;
fleet.push({...revueltoProfile,id:revId,base:0,donor:0,size:1.065,track:[1.612,1.652],tips:[[-.17,.76],[.17,.76]]});
factoryRuns.push([2.51,26.3]);
