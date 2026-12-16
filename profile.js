'use strict';
const letters62='ABCDEFGHIJKLMNOPQRSTUVWXYZ',digits62='0123456789',ru62='ЙЦУКЕНГШЩЗХЪФЫВАПРОЛДЖЭЯЧСМИТЬБЮЁҒӢҚӮҲҶ';
const legal62=s=>typeof s==='string'&&/^[A-Za-zА-Яа-яЁёҒғӢӣҚқӮӯҲҳҶҷ0-9_-]{1,14}$/u.test(s);
const mark62=v=>String(v.plate).padStart(4,'0')+v.series62+v.region62;
const valid62=s=>/^\d{4}[A-Z]{2}\d{2}$/.test(s)&&!s.startsWith('0000')&&!s.endsWith('00');
if(!legal62(cfg.nick62))cfg.nick62='Driver'+String(Math.floor(100+Math.random()*900));
if(!valid62(mark62(cfg)))Object.assign(cfg,{plate:clamp(+cfg.plate||1,1,9999),series62:'SV',region62:'01'});
let card62=null,atlasKey62='',preview62=null;
const fields62=['Никнейм','Номер','Серия','Регион'],limits62=[14,4,2,2];
function edit62(i=0){
 let m=mark62(cfg);
 card62={returnTo:state,parts:[cfg.nick62,m.slice(0,4),m.slice(4,6),m.slice(6)],i,replace:true,abc:0,lower:false,error:''};
 change('profile62')
}
function key62(k){
 let e=card62,i=e.i;
 e.error='';
 if(k==='ok'){
 let [n,a,b,c]=e.parts;
 if(!legal62(n)){e.error='Укажи никнейм от 1 до 14 символов';return}
 if(!valid62(a+b+c)){e.error='Введи четыре цифры, две буквы и регион. Нулевые коды недоступны';return}
 Object.assign(cfg,{nick62:n,plate:+a,series62:b,region62:c});save();change(e.returnTo);card62=null;return
 }
 if(k==='←'){e.parts[i]=e.parts[i].slice(0,-1);e.replace=false;return}
 if(k==='CLEAR'){e.parts[i]='';e.replace=false;return}
 if(i===2)k=k.toUpperCase();
 if(k.length!==1||!(i===0?legal62(k):i===2?letters62.includes(k):digits62.includes(k)))return;
 if(e.replace)e.parts[i]='';
 e.replace=false;
 if(e.parts[i].length<limits62[i])e.parts[i]+=k;
 if(i>0&&i<3&&e.parts[i].length===limits62[i]){e.i++;e.replace=true}
}
function plate62(g,x,y,w,num){
 g.save();g.translate(x,y);g.scale(w/520,w/520);
 function rect(x,y,w,h,r,c){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
 rect(0,0,520,112,10,'#10141b');
 let l=g.createLinearGradient(0,0,0,112);l.addColorStop(0,'#d4dce0');l.addColorStop(.34,'#fffef7');l.addColorStop(1,'#e2e5df');rect(4,4,512,104,7,l);
 rect(15,14,63,11,1,'#c71a2d');rect(15,25,63,15,0,'#fff');rect(15,40,63,11,1,'#15823e');
 g.fillStyle='#c99600';g.font='bold 13px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('♛',46,33);
 g.fillStyle='#10141b';g.font='bold 41px sans-serif';g.fillText('TJ',46,81,52);
 for(let i=0;i<8;i++){
 let a=i<4?112+i*53:i<6?325+(i-4)*49:425+(i-6)*54;
 g.save();g.translate(a,56);g.scale(i===4||i===5?.65:.79,i===4||i===5?.87:1);
 g.font='600 104px sans-serif';g.fillText(num[i]||'–',0,5,60);g.restore()
 }
 g.restore()
}
function profileUI62(x){
 let e=card62,v=e.parts,r=W-x,ww=W-x*2,w=ww*.445,xx=x+w+34;
 box(0,0,W,720,'#070e1bf4');backTitle('Профиль водителя',x);
 text('STREET VELOCITY     /     TJ',r,78,19,'#82dff5','right');
 plate62(ui,x,145,w,[1,2,3].map(i=>v[i].padEnd(limits62[i],'–')).join(''));
 text('ТАДЖИКИСТАН     /     НОМЕР АВТО',x,166+w*112/520,15,muted);
 let width=r-xx;
 for(let i=0;i<4;i++){
 let ax=xx+(i?((i-1)*width/3):0),ay=i?217:126,bw=i?width/3-8:width-8,on=e.i===i;
 box(ax,ay,bw,81,on?'#193142':'#101e30',13,on?'#77e3ff':'#354153');
 text(fields62[i],ax+18,ay+22,15,on?'#7ee1fd':muted);
 text(v[i]||'—',ax+18,ay+55,25,on&&e.replace?orange:white,'left',false,bw-34);
 tap(ax,ay,bw,81,()=>{e.i=i;e.replace=true;e.error=''})
 }
 const key=(x,y,w,h,k,fn,active=false)=>{
 box(x,y,w,h,active?orange:'#1a283c',11,active?'#ffab75':'#364457');
 text(k,x+w/2,y+h/2,21,white,'center',false,w-15);tap(x,y,w,h,fn)
 };
 let rows=e.i===1||e.i===3?['12345','67890']:e.i===2?['QWERTYUIOP','ASDFGHJKL','ZXCVBNM']:e.abc?['1234567890_-','ЙЦУКЕНГШЩЗХЪ','ФЫВАПРОЛДЖЭЁ','ЯЧСМИТЬБЮҒӢҚӮҲҶ']:['1234567890_-','QWERTYUIOP','ASDFGHJKL','ZXCVBNM'];
 let h=250/rows.length;
 rows.forEach((row,j)=>{
 let kw=min(ww/row.length,rows.length===2?169:100);
 [...row].forEach((k,i)=>{let s=e.i===0&&e.lower?k.toLowerCase():k;key(W/2+(i-row.length/2)*kw+3,331+j*h,kw-6,h-7,s,()=>key62(s))})
 });
 let y=597;
 if(!e.i){key(x,y,110,61,e.abc?'ABC':'РУС / ТҶ',()=>e.abc=1-e.abc);key(x+121,y,84,61,'Aa',()=>e.lower=!e.lower,e.lower)}
 key(x+220,y,137,61,'Очистить',()=>key62('CLEAR'));key(x+369,y,105,61,'←',()=>key62('←'));
 key(r-239,y,239,61,'Сохранить',()=>key62('ok'),true);
 text(e.error||'Коснись поля, чтобы заменить значение. Ник виден второму игроку.',x,689,16,e.error?'#ff926a':muted)
}
const trafficPlates62=Array.from({length:38},(_,i)=>String(1001+(i*1733)%8989)+letters62[(i*3)%26]+letters62[(i+7)%26]+'0'+(1+i%4));
function plateTexture(){
 const own=mark62(cfg),other=duo?.peerCar?.mark62||'0002SV01',key=own+other;
 if(atlasKey62===key)return;atlasKey62=key;
 let c=document.createElement('canvas');c.width=1024;c.height=1024;let g=c.getContext('2d');
 g.fillStyle='#171d21';g.fillRect(0,0,1024,1024);
 [own,other,...trafficPlates62].forEach((n,i)=>plate62(g,4+256*(i%4),23+floor(i/4)*100,248,n));
 gl.activeTexture(gl.TEXTURE13);
 if(!preview62)preview62=gl.createTexture();
 gl.bindTexture(gl.TEXTURE_2D,preview62);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.generateMipmap(gl.TEXTURE_2D);
 gl.useProgram(main.p);gl.uniform1i(main.u.tags62,13)
}
function tagSlot62(p){return p===player?0:p===duo?.peerCar?1:2+wrap(p.serial62??(p.paint*7+(p.model||0)),38)}
function peerName62(p){
 if(!p?.nick62||!duo?.live||state!=='play'||now61()-duo.last>1700)return;
 let v=sub(local(p,0,vehicle(p).height+.59,0),eye),z=dot(v,cam.slice(6,9));
 if(z<2||z>175)return;
 let x=W*.5*(1+lens[0]*dot(v,cam.slice(0,3))/z),y=H*.5*(1-lens[1]*dot(v,cam.slice(3,6))/z);
 if(y<18||y>690||x<94||x>W-94)return;
 let w=clamp(46+p.nick62.length*13,108,240);
 box(x-w/2,y-39,w,34,'#061627df',9,'#64dcfaaa');text(p.nick62,x,y-22,17,'#a6edff','center',false,w-18);
 ui.fillStyle='#67e3fa';ui.beginPath();ui.moveTo(x-7,y);ui.lineTo(x+7,y);ui.lineTo(x,y+7);ui.fill()
}
// A compact independent frame fits the legacy 120-byte numeric Wi-Fi bridge.
function profileFrame62(d){
 let p=mark62(cfg),n=cfg.nick62;
 return [d.id,62,+d.code,d.peer,+p.slice(0,4),p.charCodeAt(4),p.charCodeAt(5),+p.slice(6),...[...n].map(c=>c.charCodeAt(0))].join(',')
}
function readProfile62(d,a){
 if(!d.live||a[0]!==d.peer||a[2]!==+d.code||a[3]!==d.id||a.length<9||a.length>22||!a.every(n=>Number.isInteger(n)&&n>=0&&n<=999999))return;
 let n=String.fromCharCode(...a.slice(8)),m=String(a[4]).padStart(4,'0')+String.fromCharCode(a[5],a[6])+String(a[7]).padStart(2,'0');
 if(legal62(n)&&valid62(m))Object.assign(d.peerCar,{nick62:n,mark62:m})
}
function badge62(x,y){
 box(x,y,353,69,'#0c1527ed',14,'#849fc255');
 circ(x+35,y+34,23,'#fe622e');text(cfg.nick62[0].toUpperCase(),x+35,y+34,25,white,'center',true);
 text(cfg.nick62,x+71,y+23,20,white,'left',false,235);
 let m=mark62(cfg);
 text('TJ    '+m.slice(0,4)+' '+m.slice(4,6)+' '+m.slice(6),x+71,y+47,15,'#86e5ff');
 chevron(x+324,y+35,9,15);tap(x,y,353,69,()=>edit62())
}
let open62=false,photoKeys62=[],panAt62=0;
const day62=()=>new Date().toDateString();
function refresh62(){
 if(cfg.trip62?.date!==day62())cfg.trip62={date:day62(),metres:0,done:false};
}
refresh62();
function operate62(p,dt,u){
 cfg.trip62.metres+=dt*u;
 if(!cfg.trip62.done&&cfg.trip62.metres>=10000){cfg.cash+=1200;cfg.trip62.done=true;say('10 КМ   +1200 CR',2);save()}
 if(p.signal62&&Math.floor(time*3)!==p.click62){
 p.click62=floor(time*3);tone(p.click62%2?735:580,.044,.085,'triangle',440)
 }
 if(!cfg.real62)return;
 if(p.off62){p.load=0;p.boost=false;p.jet=0}
 cfg.energy62=max(0,cfg.energy62-dt*(p.off62?0:(.000013+u*(.000012+.000023*p.load+.000023*p.jet))));
 p.engine62=clamp((p.engine62||.19)+dt*(.014*p.load+.023*p.jet-.01*((p.engine62||.19)-.16)-.000127*u-(p.off62?.023:0)),.16,1);
 p.pad62=clamp((p.pad62||0)+dt*p.pedal*u*.00009,0,1);
 if(p.engine62>.9)p.load*=.69;
 if(cfg.energy62<=0)p.load=p.jet=0
}
function dashboard62(x,p){
 let cx=W/2,ev=spec().motor==='Электро';
 let a=x+173,y=303;
 circ(a+34,y+24,30,open62?orange:'#0913258c','#ffffff66',1.8);
 for(let i=0;i<3;i++)line(a+18,y+15+9*i,a+51,y+15+9*i,white,2.5);
 tap(a,y,69,48,()=>open62=!open62);
 if(p.signal62&&sin(clock*10)>0)for(let d of [-1,1])if(p.signal62===d||p.signal62===2)chevron(cx+d*178,74,17,24,d,'#53ffac',6);
 if(cfg.real62){
 let fill=cfg.energy62;
 box(cx-144,608,288,64,panelBg,12);
 text((p.off62?'ВЫКЛ':ev?'ЗАРЯД':'БАК')+'   '+Math.ceil(fill*100)+'%    /    '+Math.round((p.engine62||.19)*118)+' °C',cx,628,17,white,'center');
 box(cx-120,648,240,5,'#647583',2);box(cx-120,648,240*fill,5,fill<.15?orange:'#6fd9fc',2)
 }
 if(!open62){p.phone80=false;return}
 box(cx-95,292,190,47,p.phone80?orange:panelBg,10);
 text(p.phone80?'Управление':'Телефон',cx,315,18,white,'center');
 tap(cx-95,292,190,47,()=>p.phone80=!p.phone80);
 if(p.phone80){phone80(p);return}
 let left=cx-214;
 let list=[['◀',()=>p.signal62=p.signal62===-1?0:-1],['Аварийка',()=>p.signal62=p.signal62===2?0:2],['▶',()=>p.signal62=p.signal62===1?0:1],
 ['Гудок',()=>{tone(390,.48,.27,'sawtooth',390);tone(490,.45,.2,'square',490)}],
 [p.long62?'Дальний':'Ближний',()=>p.long62=!p.long62],
 ['Клиренс '+['0','−','+'][cfg.airRide62],()=>cfg.airRide62=(cfg.airRide62+1)%3]];
 if(cfg.real62)list.push([p.off62?'Запуск':'Заглушить',()=>{if(abs(p.v)>1)return say('Остановись');p.off62=!p.off62;if(!p.off62)tone(52,.5,.29,'sawtooth',169)}],[ev?'Зарядить':'Заправить',()=>{if(abs(p.v)>1)return say('Остановись');cfg.energy62=1;save();say('100%')}],['Сервис',()=>{if(abs(p.v)>1)return say('Остановись');p.flat=p.bent=p.tread=p.pad62=p.dentF=p.dentB=p.dentL=p.dentR=p.bumper60=p.mirror60=p.snow60=wear=0;say('Машина исправна')}]);
 for(let [i,[label,fn]] of list.entries()){
 let xx=left+i%3*145,yy=365+floor(i/3)*67;
 box(xx,yy,138,59,i<3&&p.signal62===[-1,2,1][i]?orange:'#0c192bf5',10,'#89c6e777');text(label,xx+69,yy+29,18,white,'center',false,122);tap(xx,yy,138,59,fn)
 }
}
function photoSlide62(){
 if(!panAt62||photoKeys62.length<2)return;
 let u=clamp((performance.now()-panAt62)/6000,0,1),a=photoKeys62[0],b=photoKeys62[1],t=ease(u);
 orbit=a[0]+delta(b[0]-a[0])*t;photoHeight=mix(a[1],b[1],t);photoZoom=mix(a[2],b[2],t);
 if(u===1)panAt62=0
}
let focus80=false;function photoBar62(){
 let mid=W/2;
 box(mid-83,98,166,44,focus80?orange:panelBg,10);text('Фокус',mid,120,18,white,'center');tap(mid-83,98,166,44,()=>focus80=!focus80);
 for(let i=0;i<3;i++){
 let x=mid-240+i*163;
 box(x,35,155,57,panelBg,12,'#88c4de66');
 text(['Кадр A','Кадр B','Пролёт'][i],x+77,64,18,photoKeys62[i]?'#66e9fa':white,'center');
 tap(x,35,155,57,()=>{if(i<2)photoKeys62[i]=[orbit,photoHeight,photoZoom];else if(photoKeys62[0]&&photoKeys62[1]){cfg.clean=true;panAt62=performance.now()}})
 }
}
