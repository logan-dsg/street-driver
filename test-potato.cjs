const fs=require('fs'),vm=require('vm');
const src=fs.readFileSync('test-release.cjs','utf8').split('vm.runInContext(`')[0].replace('drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++','drawElements:(m,n)=>{stats.draw++;stats.tri+=n/3},drawElementsInstanced:(m,n,t,o,k)=>{stats.draw++;stats.tri+=n*k/3},drawArrays:(m,o,n)=>{stats.draw++;stats.tri+=n/3}');
for(const path of process.argv.slice(2).concat('.')){
 const base=process.cwd();process.chdir(path);
 new Function('require',src+';vm.runInContext('+JSON.stringify(`
 innerWidth=800;innerHeight=360;devicePixelRatio=3;cfg.quality=1;cfg.auto60=true;cfg.adaptiveRes53=true;cfg.resolution=0;
 home();skip66();cfg.cash=2000000;${process.env.VAZ?'':'buy20(revId);'}cfg.flow=1;
 for(let id of [-1,4,9,2]){
 home();if(id>=0){start(id);count=0;input.gas=1;for(let i=0;i<180;i++)drive(1/120)}
 for(let level of [0,8]){
 perfManager.level=level;
 for(let i=0;i<8;i++){if(i===4)stats.draw=stats.tri=0;perfManager.frame++;rendering(1/30)}
 if(typeof compactRev!=="undefined"&&level===8){assert(view.width<=706&&view.height<=360&&hud.height===960);assert(stats.tri>0&&stats.tri/4<110000)}
 console.log(id,level,stats.draw/4,Math.round(stats.tri/4),view.width,view.height)
 }}
 `)+',env)')(require);process.chdir(base)
}
