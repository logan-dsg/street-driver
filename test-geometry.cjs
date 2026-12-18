const fs=require('node:fs'),assert=require('node:assert/strict'),read=f=>fs.readFileSync(f+'.js','utf8'),engine=read('engine'),alive=read('alive');
const script=engine.slice(engine.indexOf('const {sin'),engine.indexOf('function program'))+engine.slice(engine.indexOf('function color'),engine.indexOf(' bake('))+`
 bake(){assert(this.data.every(Number.isFinite));assert(this.ids.every(i=>i>=0&&i<this.data.length/13));return this.ids.length/3}
}
`+read('dynamics').split('function air70')[0]+read('fleet')+read('world').split('const planting')[0]+alive.slice(alive.indexOf('function tag68'),alive.indexOf('function bay68'))+read('car').split('const models=')[0]+`
for(let i=0;i<5;i++)assert(tyreMesh(false,i)>0);
for(const c of fleet.filter(c=>!c.revuelto))for(const lod of [0,1])assert(carModel(c.id,lod)[0]>0);
console.log((fleet.length-1)+' cars x 2 + 5 rims passed');
`;
eval(script)
