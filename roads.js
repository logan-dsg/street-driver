'use strict';
const routePieces=[],districts=[],streetLights=[],landmarks=[];
function stretch(m,x1,x2,z1,z2,h,c,k=13){
 m.q([x1,h,z1],[x2,h,z1],[x2,h,z2],[x1,h,z2],c,k,[x1/4,z1/8,x2/4,z2/8])
}
function lightPole(m,x,z,side){
 m.box(x,.46,z,.26,.92,.26,0x444a56);
 for(const h of [1.1,1.42])m.box(x,h,z,.164,.14,.164,0xffbf59,6);
 m.box(x,4.6,z,.15,9.2,.15,0x34374b);
 beam(m,[x,8.7,z],[x-side*3.6,9.7,z],.135,.158,0x485063);
 m.box(x-side*3.55,9.64,z,1.55,.09,.31,0xffdfaf,6)
}
// Sidewalk vertices share the same 3m stations as the asphalt before
// highwayMesh63 applies lane width, grade and horizontal curvature.
function path91(m,side){
 let a=side>0?10.9:-19.5,b=side>0?19.5:-10.9,c=0x454655;
 for(let z=0;z<120;z+=3){
  let t=z+3;
  m.q([a,.28,t],[b,.28,t],[b,.28,z],[a,.28,z],c);
  for(let x of [a,b])m.q([x,-.32,z],[x,-.32,t],[x,.28,t],[x,.28,z],c);
 }
 for(let z of [0,120])m.q([a,-.32,z],[b,-.32,z],[b,.28,z],[a,.28,z],c)
}
// Galvanised W-beam rails follow the asphalt's exact 3m stations.
// Open their lower half on scenic roads so the river / verge remains visible.
function scenicRail67(m,side,bridge){
 const steel=0x82898a,face=0xb2b5b2,edge=0x5e6667;
 const profile=[[10.09,.67],[9.99,.76],[10.13,.88],[9.99,1.01],[10.1,1.13]];
 for(let z=0;z<120;z+=3){
  for(let i=0;i<profile.length-1;i++){
   const p=profile[i],q=profile[i+1],v=(a,Z)=>[side*a[0],a[1],Z];
   m.q(v(p,z),v(p,z+3),v(q,z+3),v(q,z),i%2?face:steel,36)
  }
  for(const [x,y] of [profile[0],profile[4]])
   m.q([side*x,y,z],[side*(x+.075),y,z],[side*(x+.075),y,z+3],[side*x,y,z+3],edge,36);
  if(bridge)m.box(side*10.16,.24,z+1.5,.38,.48,3,0x928f86)
 }
 for(let z=3;z<120;z+=6){
  m.box(side*10.23,.57,z,.17,1.16,.19,0x767e7e,36);
  m.box(side*10.23,.06,z,.31,.14,.31,edge);
  const bx=side*9.97;
  m.q([bx,.81,z-.085],[bx,.81,z+.085],[bx,.93,z+.085],[bx,.93,z-.085],0x454d4b);
 }
 for(let z=5;z<120;z+=12){
  m.box(side*9.88,.87,z,.17,.21,.45,0x353d40);
  // Amber near the front-facing edge, red on the reverse side.
  const x=side*9.792;
  m.q([x,.8075,z-.145],[x,.8075,z+.145],[x,.9525,z+.145],[x,.9525,z-.145],0xffb13e,6);
  m.q([side*9.83,.8075,z+.229],[side*9.99,.8075,z+.229],[side*9.99,.9525,z+.229],[side*9.83,.9525,z+.229],0xb83124);
 }
}
function highwayTile(j,k=null,type=0){
 let m=new Mesh();
 const touring=k!==null&&cfg.tour60&&!varzob82(k*120+60),tokyo=touring&&city60(k*120+60)===0;
 const miami=touring&&city60(k*120+60)===4;
 const expanded=touring&&extraTour58(),place=expanded?city60(k*120+60):-1;
 const rural=k!==null&&touring&&city60(k*120+60)===5,heritage=k!==null&&touring&&city60(k*120+60)===3;
 const openRail=k!==null&&(type!==0||rural);
 const railBridge=openRail&&!!mountainBridge82(k*120+60);
 const authored=k!==null&&!expanded&&(['city','dushanbe','khujand','autobahn'].includes(vergeProfiles53[vergeRegion53(k*120+60)][0]));
 if(tokyo){
  const strength=visualWeights31(k*120+60)[5];
  tokyoTile31(m,k,strength)
 }else if(touring&&!miami&&!expanded)travel60(m,k);
 if(k===null)stretch(m,-10,10,0,120,0,0xffffff,5);
 if(k===null)stretch(m,-380,380,0,120,-.28,0x4a5057,14);
 for(let side of [-1,1]){
 for(let i=0;i<10;i++){
 let z=i*12;
 if(k===null)stretch(m,side*4.92,side*5.08,z,z+5,.022,0xe5e1d7);
 if(k===null&&side===1)stretch(m,-.083,.083,z,z+5,.024,0xffce77);
 // Cast drain frames attached to the outer shoulder, between the
 // painted edge and the rail. Included in the existing static tile.
 if(i%3===1){
  const X=side*9.69,Z=z+4.5;
  m.box(X,.012,Z,.36,.023,1.32,0x282e33,36);
  for(let bar=-3;bar<=3;bar++){
   const t=Z+bar*.18;
   m.q([X-.17,.026,t],[X-.17,.026,t+.051],[X+.17,.026,t+.051],[X+.17,.026,t],0x747d81,36)
  }
 }
 if(heritage){
  for(let l=0;l<4;l++){
   m.box(side*10.16,.17,z+l*3+1.5,.43,.34,3,0xe0cdb7,37);
   m.box(side*10.16,.71,z+l*3+1.5,.11,.09,3,0x4d5149,36);
   m.box(side*10.16,.51,z+l*3+.2,.12,.68,.12,0x4d5149,36);
  }
 }else if(!openRail){
  if(k!==null)for(let j=0;j<4;j++)m.box(side*10.16,.44,z+j*3+1.5,.39,.88,3,0x6b7283);
  else m.box(side*10.16,.44,z+6,.39,.88,12,0x6b7283);
  for(let j=0;j<4;j++)m.box(side*9.95,.631,z+j*3+1.5,.043,.086,3,0x303649);
  m.box(side*9.926,.631,z+1,.045,.097,1.7,i%2?0xff7733:0xd5deed,6);
  m.box(side*10.12,1,z+3,.091,.49,.124,0x343749);
 }
 if(!rural&&!heritage&&!(k!==null&&mountainBridge82(k*120+60))&&i%2===0&&(i===0||!type&&(k===null||visualProp31(k,z,side,visualWeights31(k*120+z)[0]))))lightPole(m,side*10.52,z,side)
 }
 if(openRail)scenicRail67(m,side,railBridge);
 else if(!heritage)for(let zz=1.5;zz<120;zz+=3)m.box(side*10.12,1.18,zz,.15,.105,3,type?0x909395:0x515662);
 if(k===null)stretch(m,side*9.23,side*9.42,0,120,.023,0xffcc75);
 if(k!==null)scenery56(m,side,k,type);
 if(type)continue;
 // Raised pedestrian paths, planted verges and pools of light.
 if(!rural)path91(m,side);if(tokyo||authored||expanded)continue;
 for(let i=0;i<10;i++){
  let z=5+i*12;
  if(j%3===1&&abs(z-76)<9||k!==null&&!visualProp31(k,z,side,visualWeights31(k*120+z)[0]))continue;
  let x=side*(13.75+1.4*sin(i*31+j));
  let h=(j>=4&&j<=6?8:6)+sin(i*47+side*j)*1.31;
  m.box(x,.42,z,2.3,.46,2.3,0x585d67);
  m.box(x,1.38,z,.22,1.98,.22,0x493c38);
  for(let k=0;k<3;k++){
   let t=k*PI/3,dx=cos(t)*h*.435,dz=sin(t)*h*.435;
   m.q([x-dx,.51,z-dz],[x+dx,.51,z+dz],[x+dx,h+.51,z+dz],[x-dx,h+.51,z-dz],i%4?0xecffec:0xffc289,19,[0,1,1,0])
  }
  if(i%2===0){
   m.box(side*11.7,1.16,z+4,.14,1.8,.14,0x323949);
   m.box(side*11.7,1.94,z+4,.17,.38,.17,0xffd998,6)
  }
 }
 if(j!==4&&j!==5&&j!==6)for(let n=0;n<3;n++){
 let skyline=k===null?1:ease((visualWeights31(k*120+n*40+20)[0]-.38)/.62);
 tower(m,side*(36+rnd()*13),n*40+20,22,25,8+skyline*(11+rnd()**2*85),-1);
 tower(m,side*(89+rnd()*65),n*40,38,39,12+skyline*(37+rnd()*120),-1,true);m.at()
 }else{
 for(let n=0;n<15;n++){
 let x=side*(48+rnd()*70),z=n*8,h=14+rnd()*45;
 for(let k=0;k<9;k++){
 let dot=i=>[x+27*cos(i*TAU/9),-1,z+27*sin(i*TAU/9)];
 m.q(dot(k),dot(k+1),[x,h,z],[x,h,z],0x615d65)
 }}
 }
 }
 if(!expanded&&type===1&&wrap(k,5)===2&&!mountainBridge82(k*120+60))gallery58(m,isJourney()&&(k===62||k===72));
 if(!expanded&&!tokyo&&!type&&!heritage&&!rural&&j%3===1){
 m.box(0,8.9,76,168,1.47,14,0x464957);
 for(let i=-5;i<=5;i++){
  m.box(i*2,8.095,76,.38,.34,14,0x252e42);
  if(i%2===0)m.box(i*2,7.902,76,.22,.08,8,0xffe1ae,6)
 }
 for(let i=-8;i<=8;i++)m.box(i*2,10.54,68.98,.072,1.65,.1,0x3e4b5c);
 m.box(0,11.34,68.98,32,.082,.107,0x515569);
 for(let side of [-1,1]){
 m.box(side*14.5,4.1,76,2.24,8.3,10,0x676775);
 m.box(0,10,76+side*6.8,166,.76,.34,0x868d95);
 m.box(0,9.68,76+side*7.12,164,.076,.063,0xffac68,6)
 }}
 if(!expanded&&!tokyo&&!type&&!heritage&&!rural&&j%2===0){
 for(let side of [-1,1])m.box(side*10.52,3.9,28,.29,7.8,.3,0x414452);
 m.box(0,7.69,28,21.42,.39,.49,0x4a4e63);
 banner(m,-4.4,7.03,27.67,8.53,2.04,[1,3,8,6,2][j/2]);banner(m,4.4,7.03,27.67,7.67,2.04,0)
 }
 if(j===1&&!type&&!tokyo&&!authored){
  m.box(0,15,45,125,1.2,11,0x646a79);
  for(let d of [-1,1]){
   m.box(15*d,7.2,45,1.8,14.4,3,0x616675);
   m.box(0,16,45+d*5.4,125,.91,.26,0x818797);
   m.box(0,15.87,45+d*5.57,125,.08,.06,0xffb866,6)
  }
 }
 if(k!==null){
  const bridge=mountainBridge82(k*120+60);
  if(bridge)passBridge82(m,k,bridge);
  if(riverBanks82(k*120)||riverBanks82(k*120+60)||riverBanks82((k+1)*120))water82(m,k);
  passUtilities82(m,k);
  if(!expanded&&weight82(k*120+60)>.28)worldPass67(m,k,bridge);
  if(expanded)composeTour58(m,k,place);
  else{roadside(m,k,type,tokyo);if(!tokyo&&!miami)vergeDetails53(m,k);composeScenery56(m,k)}
  roadsideReference68(m,k,type);
  referenceScene69(m,k,type);
  highwayMesh63(m,k)
 }else vergeDetails53(m,j,0);
 return m.bake()
}
function districtTile(j){
 let m=new Mesh();
 stretch(m,0,120,0,120,0,0xffffff,5);
 stretch(m,11,109,11,109,.044,j===8?0x45434d:0x787680,14);
 for(let k=0;k<10;k++){
 let z=k*12;
 if(k>0&&k<9){stretch(m,0,.13,z,z+5,.026,0xffc670);stretch(m,z,z+5,0,.13,.026,0xffc670)}
 if(k%2===1){lightPole(m,11.7,z,1);lightPole(m,108.3,z,-1)}
 if(k<8){
 stretch(m,1+k*1.22,1.61+k*1.22,11,14,.033,0xddd9cd);
 stretch(m,11,14,1+k*1.22,1.61+k*1.22,.033,0xddd9cd)
 }}
 // Small square on the outer pavement, clear of the driveable 10m edges.
 for(const [x,z] of [[23,20],[97,100]]){
  const c=j===8?0xc59556:0x677c77;
  m.box(x,.39,z,5.1,.72,3.0,c);
  m.box(x,.76,z,4.89,.13,2.77,0x4f684b);
  for(const d of [-1,1]){
   m.box(x+d*1.4,.86,z,.64,.19,.57,j%2?0xedb973:0xcd795d);
   m.box(x+d*3.1,.56,z,.60,.12,2.65,0xb08664);
   m.box(x+d*3.1,.27,z,.19,.49,.42,0x505860);
  }
 }
 if(j===8)return m.bake();
 streetLife(m,j);
 for(let x of [34,83])for(let z of [35,84]){
 if(j===7&&z===35)continue;
 tower(m,x,z,31,31,13+rnd()**2*(j<4?73:32),0);m.at()
 }
 if(j===7){
 m.box(58,5,29,74,.67,24,0x222431);m.box(58,5.35,29,74,.14,24,0xff621a,6);
 for(let x of [33,58,83]){m.box(x,2.5,29,.61,5,.59,0xbcbfbf);m.box(x,1,29,2,2,1,0xda4020)}
 }
 m.box(12,2.5,12,.16,5,.16,0x292b34);m.box(12,4.7,12,.55,1.4,.5,0x181920);
 
 return m.bake()
}
function buildRoutes(){
 let saved=seed;seed=802;
 for(let i=0;i<10;i++)routePieces.push(highwayTile(i));
 for(let i=0;i<9;i++)districts.push(districtTile(i));
 let m=new Mesh();
 for(let [i,[name,x,z]] of sites.entries()){
 m.at([x,0,z]);
 for(let a of [-1,1])m.box(a*10.8,3.8,0,.24,7.6,.25,0x393a50);
 m.box(0,7.51,0,21.6,.32,.32,0x292836);banner(m,0,7,-.3,11,2,12+i);
 if(i===0){
 for(let h=0;h<19;h++)m.box(39,2+h*4,39,21-h*.87,4,21-h*.87,0xcaa768);
 for(let a of [-1,1])beam(m,[39+a*11,0,27],[39+a*3,76,36],.77,1,0xffdf90,6);
 m.box(39,78,39,9,5,9,0xffc971,6)
 }
 if(i===1)for(let k=0;k<13;k++){
 m.box(54,10+k*.82,54,73-3*k,.99,42-2*k,0x58aeb2);
 m.box(22+k*5.2,4.9,33,1.21,9.8,1.1,0xf6dcc0)
 }
 if(i===2){
 m.box(30,55,30,.72,110,.72,0xeeeeee);
 [0xd83239,0xffffff,0x2d9355].forEach((c,j)=>m.box(45,106-j*5,30,30,5,.18,c));
 for(let j=0;j<5;j++)m.box(45+j*.65-1.3,101+sin(j*.8),29.8,.42,.55,.13,0xffc539,6)
 }
 }
 landmarks.push(m.bake());
 for(let d of [402,804,1000]){
 let f=new Mesh();
 for(let i=-20;i<20;i++)for(let j=0;j<2;j++)f.box(i*.5+.25,.029,d+j*.5,.5,.013,.5,(i+j)%2?0xffffff:0x171727,13);
 banner(f,0,6.88,d,14,2,9);
 for(let x of [-9.84,9.84])f.box(x,3.6,d,.26,7.2,.3,0x2f323b);
 f.box(0,7.31,d+.18,20,.33,.36,0x323341);landmarks.push(f.bake())
 }
 seed=saved
}
const cityGroups35=Array.from({length:10},()=>[]),cityOffsets35=new Float32Array(7*16);
for(let j=0;j<7;j++)for(let i=0;i<16;i+=5)cityOffsets35[j*16+i]=1;
function cityBatch35(draw,points){
 for(let start=0;start<points.length;start+=8){
  let n=min(8,points.length-start);
  if(n===1){draw(points[start]);continue}
  for(let j=1;j<n;j++){
   const p=points[start+j],a=(j-1)*16;
   cityOffsets35[a+12]=p[0];cityOffsets35[a+14]=p[2]
  }
  draw.instances35(points[start],I,cityOffsets35,n)
 }
}
// Raised marker lights at a fixed spacing in route coordinates.
const studs=new Float32Array(64*4);
let drawStuds;
function routeStuds(){
 if(reflectPass||perfManager.compact||cfg.quality<2||perfManager.level>=4)return;
 if(!drawStuds){
  const m=new Mesh();
  m.box(0,0,0,.16,.10,.23,0xffb755,31);
  drawStuds=m.bake(studs.length/4)
 }
 const at=player.s+distanceBase,center=floor(at/12)*12;
 let n=0;
 for(let d=-168;d<=168;d+=12){
  const s=center+d-distanceBase,edge=half63(s)+.12;
  const p=xyz(s),a=angle(s),dx=cos(a)*edge,dz=sin(a)*edge;
  for(let side=-1;side<=1;side+=2){
   const x=p[0]+side*dx,z=p[2]-side*dz;
   const depth=(x-eye[0])*cam[6]+(z-eye[2])*cam[8];
   if(depth<0||depth>156)continue;
   studs[n++]=x;studs[n++]=p[1]+1.255;studs[n++]=z;studs[n++]=1
  }
 }
 if(n)drawStuds(studs,n/4)
}
function drawRoutes(){
 if(!landscape()&&!routePieces.length)buildRoutes();
 streetLights.length=0;
 let reach=(255+cfg.quality*75)*[1,.68,1.24][cfg.dist60];
 if((typeof perfManager!=="undefined"&&perfManager.level>=4))reach=min(reach,perfManager.compact?162:255);
 if(layout===1){
 transport60();let n=floor(player.s/120);
 for(let k=n-5;k<=n+5;k++){
 let z=k*120;
 if(!visible(xyz(z+60),100,reach))continue;
 let tile=landscape()?scenicPiece(k+Math.round(distanceBase/120)):routePieces[wrap(k,10)];
 tile([0,0,landscape()?z70(z+distanceBase)-z70(distanceBase):z]);
 if(!reflectPass)for(let s of [-1,1])for(let i=0;i<5;i++){
  const by=z+24*i,absolute=by+distanceBase,city=!landscape()||zoneAt(z+distanceBase+60)===0;
  const at=z+distanceBase+60;
  if(landscape()&&(mountainBridge82(at)||(cfg.tour60&&!varzob82(at)&&[3,5].includes(city60(at)))))continue;
  if(i===0||city&&(!landscape()||visualProp31(k+Math.round(distanceBase/120),24*i,s,visualWeights31(absolute)[0])))
   streetLights.push(road(by,(half63(by)-3.03)*s,9.54))
 }
 }
 if(landscape())routeStuds();
 if(mode===5||mode===6||mode===7||mode===10)landmarks[mode===5?1:mode===7?3:2]()
 }else{
 for(const group of cityGroups35)group.length=0;
 for(let i=-5;i<=4;i++)for(let j=-5;j<=4;j++){
 if(!visible([i*120+60,0,j*120+60],84,reach))continue;
 let id=wrap(i*3+j*5,7);
 if(i===-5&&j===-3||i===0&&j===4||i===-4&&j===2||i===2&&j===2)id=8;
 if(i===4&&j===-2||i===-2&&j===-4)id=7;
 const offset=[i*120,0,j*120];cityGroups35[id].push(offset);cityGroups35[9].push(offset)
 }
 for(let i=0;i<9;i++)cityBatch35(districts[i],cityGroups35[i]);
 cityBatch35(signals35(),cityGroups35[9]);cityBatch35(plaza35,cityGroups35[8]);
 landmarks[0]()
 }
}

// Sidewalk props share the district mesh and stay outside the driving lanes.
function streetLife(m,j){
 const b=(...v)=>m.box(...v),steel=0x293443,glass=0x284456,warm=0xffcd83;
 for(let n=0;n<3;n++){
  const x=53+n*5,z=18+(j%2)*74,c=[0xc4c8c9,0x38485a,0x7d3033,0xd2ac57][(j+n)%4];
  b(x,.71,z,1.86,.77,4.35,c);b(x,1.28,z,1.66,.54,2.45,glass);b(x,1.57,z,1.7,.09,2.5,c);
  for(let d of [-1,1]){
   for(let s of [-1,1])b(x+d*.84,.37,z+s*1.38,.26,.65,.68,0x17191f);
   b(x+d*.65,.81,z-2.19,.44,.18,.06,0xca251d);
   b(x+d*2.4,.06,z,.09,.018,5.65,0xece7d6)
  }
 }
 if(j===7){
  b(16,3,28,.38,6,.4,steel);b(16,5,28,1.9,3,.51,steel);
  for(let i=0;i<3;i++)b(16,4.3+i*.73,27.72,1.52,.34,.06,i?warm:0x47edae,6);
  for(let x of [33,58,83])b(x,4.59,27,12,.1,.42,0xffebcb,6)
 }else{
  const c=j%2?0xc74832:0x177563;
  b(18.44,1.75,32,.26,3.36,15,glass);b(17,3.6,32,3.4,.28,15,c);
  for(let i=-3;i<=3;i++){
   b(15.36,3.38,32+i*2,.12,.4,1.96,i%2?c:0xf4ddbb);
   b(18.24,1.75,32+i*2,.16,3.35,.08,warm,6)
  }
  for(let z of [28,33,37]){
   b(16,.5,z,.14,1,.14,steel);b(16,1,z,1.1,.1,1.1,0xb58154);
   for(let d of [-1,1])b(16,.35,z+d*.91,.55,.62,.52,steel)
  }
 }
 for(let z of [53,62])b(105,1.6,z,.13,3.2,.12,steel);
 b(105,3.23,57.5,4,.18,10,steel);b(106,.48,57.5,.72,.83,7,0xa88460);
 banner(m,105,2,53,3,1.6,j);
 for(let i=0;i<6;i++){
  const x=i<3?13.6:104,z=i<3?43+i*1.8+j:54+1.3*(i-3);
  for(let d of [-1,1])b(x+d*.115,.43,z+d*.07,.16,.79,.21,steel);
  b(x,1.14,z,.51,.71,.32,[0x356e98,0xb44536,0x767a83][(j+i)%3]);
  b(x,1.65,z,.28,.32,.28,0xcc9672);b(x,1.81,z,.3,.11,.3,steel)
 }
 if(j%3===1)for(let z=68;z<84;z+=4){
  b(11.49,.4,z,.36,.73,.36,0xff640d);b(11.49,.55,z,.38,.16,.38,0xfff4da,6)
 }
}
