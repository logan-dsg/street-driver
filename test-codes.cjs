const fs=require('fs');
const init=fs.readFileSync('test-living.cjs','utf8').split('vm.runInContext(`')[0];
function client(store){
 const run=new Function('require','store',init.replace('const data={}', 'const data=store')+';return s=>vm.runInContext(s,env)')(require,store);
 run(`W=1280;H=720;home();skip66();buttons=[];streetHome(60);
 const field={focus(){},select(){}},status={},apply={},closeButton={focus(){}};
 const form={elements:{code:field},querySelector:s=>s==='output'?status:s==='[type=submit]'?apply:closeButton};
 status.style={};
 const modal={querySelector:()=>form,showModal(){this.open=true},close(){this.open=false}};
 const original=document.getElementById;
 document.getElementById=id=>id==='driverCode'?modal:original(id);
 const openCode=buttons.find(b=>b.fn===openCheatDialog).fn;
 const submit=()=>form.onsubmit({preventDefault(){}});
 `);
 return run
}
const store={},a=client(store);
a(`const before=cfg.cash;openCode();assert(modal.open);assert.equal(field.value,'');
 submit();assert.equal(cfg.cash,before);
 field.value='unknown';submit();assert.equal(cfg.cash,before);
 field.value='million';submit();submit();assert.equal(cfg.cash,before+1000000);
 assert.equal(JSON.parse(data.sv1).cash,cfg.cash);closeButton.onclick();
 openCode();assert.equal(field.value,'');field.value=' Million ';submit();
 assert.equal(cfg.cash,before+2000000);closeButton.onclick()`);
const b=client(store);
if(b('cfg.cash')!==a('before+2000000'))throw Error('Reload failed');
b(`const before=cfg.cash;openCode();localStorage.setItem=()=>{throw Error('full')};
 field.value='million';submit();assert.equal(cfg.cash,before);assert(!apply.hidden);
 assert.equal(JSON.parse(data.sv1).cash,before)`);
console.log('PASS menu, empty, invalid, million, double submit, re-entry, reload, failed write')
