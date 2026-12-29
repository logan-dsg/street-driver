'use strict';
// Cabin coordinates in metres, relative to the driver's eye. Render in a separate
// depth range to retain small bevels and wheel stitching even far from the origin.
const cockpitShader=program(`
layout(location=0)in vec3 pos;layout(location=1)in vec3 normal;
layout(location=2)in vec4 color;layout(location=3)in vec3 st;
uniform mat3 basis,head;uniform vec2 lens;uniform vec3 off,seat;
out vec3 n,p,t,c;
void main(){
 p=basis*pos+off-seat;n=basis*normal;t=st;c=color.rgb;
 vec3 q=p*head;gl_Position=vec4(q.xy*lens,1.012*q.z-.056,q.z);
}`,`
in vec3 n,p,t,c;out vec4 frag;
uniform sampler2D dials,glass,grain,behind;uniform vec2 seatOffset,pixels;uniform float wipe,amount,refraction;
uniform float night,lamps,rainTime;uniform vec3 carColor;
uniform vec3 key;
void main(){
 int k=int(t.z+.5);
 if(k==6){
 // Analytic time since either edge of the wiper crossed this drop.
 vec2 span=vec2(p.x+seatOffset.x,p.y+seatOffset.y);
 float pivot=span.x>.139?.876:.139;
 vec2 rel=vec2(pivot-span.x,(span.y+.186)*1.45);
 float phi=atan(rel.y,rel.x);
 float swept=step(.135,length(rel))*step(length(rel),.635)*step(.092,phi)*step(phi,1.407);
 float pass=acos(clamp(1.-(phi-.09)/.66,-1.,1.));
 float age=min(mod(wipe-pass,6.283185),mod(wipe+pass,6.283185));
 float moisture=amount*mix(1.,.035+.81*smoothstep(.02,3.3,age),swept);
 vec2 surface=t.xy;
 vec2 ray=gl_FragCoord.xy/pixels;
 vec3 col=vec3(0.);
 float alpha=0.;
 for(int layer=0;layer<2;layer++){
  vec2 cells=layer==0?vec2(54.,23.):vec2(157.,66.);
  vec2 uv=surface*cells;
  float lane=fract(sin(floor(uv.x)*23.8+1.45)*813.7);
  float slide=layer==0?(.22+.55*lane)*rainTime:0.;
  uv.y-=slide+.065*sin(slide*6.);
  vec2 cell=floor(uv);
  float id=fract(sin(dot(cell,vec2(47.27,19.11)))*135.72);
  float fade=fract(id*53.+rainTime*(.157+.127*id));
  float fresh=smoothstep(.0,.19,fade)*(1.-smoothstep(.86,1.,fade));
  vec2 a=fract(uv)-vec2(.24+.49*id,.35+.28*lane);
  a.y*=layer==0?.8:1.;
  float r=(.067+.115*lane)*(.61+.46*fade);
  vec2 b=a/r;
  float d=length(b);
  float show=smoothstep(1.-moisture*.8,1.06-moisture*.8,id)*fresh;
  float drop=(1.-smoothstep(.82,1.09,d))*show;
  if(drop>.004){
   vec2 dv=vec2(-b.x,b.y)*(.85+.15*d);
   vec3 sampleCol=texture(behind,ray+dv*vec2(.005,.012)).rgb;
   vec3 base=mix(vec3(.245,.331,.41),sampleCol,refraction);
   float sparkle=1.-smoothstep(.055,.425,length(b-vec2(-.27,.47)));
   float edge=smoothstep(.52,.97,d);
   vec3 bead=base*(1.-.49*edge)+vec3(.83,.915,1.)*(sparkle+.46*edge*max(0.,-b.y));
   col=mix(col,bead,step(alpha,drop));alpha=max(alpha,drop);
  }
 }
 if(alpha<.01)discard;
 frag=vec4(col,alpha*.91);
 return;
 }
 if(k==7){
 float ridge=exp(-abs(abs(p.x-.37)-.67)*24.);
 vec3 hood=carColor*(.56-.35*night)+vec3(.12,.155,.22)*smoothstep(1.,2.,p.z);
 hood+=vec3(.89,.72,.59)*(lamps*.23+.13)*ridge;
 frag=vec4(hood,1.);return;
 }
 if(k==2){
 vec3 screen=texture(dials,t.xy).rgb;
 screen+=vec3(.15,.22,.29)*pow(1.-fract(t.y*2.),4.)*(.52+.28*lamps);
 frag=vec4(screen,1.);return;
 }
 if(k==3){frag=vec4(texture(glass,vec2(t.x,1.-t.y)).rgb*vec3(.86,.93,1.),1.);return;}
 if(k==4){frag=vec4(c*(.9+.13*night),1.);return;}
 vec3 v=normalize(-p),N=normalize(n+vec3(.00001));if(dot(N,v)<0.)N=-N;
 vec3 r=reflect(-v,N);
 float fres=pow(1.-max(0.,dot(v,N)),3.);
 float light=.36+.32*N.y+.27*max(dot(N,key),0.)+.19*max(0.,N.z*-1.);
 float gr=texture(grain,(p.xy+p.z*vec2(.36,.7))*8.).r-.5;
 float sky=smoothstep(-.32,.83,r.y);
 vec3 col=c*(light+.18+gr*.21)*(1.-night*.48);
 col+=vec3(.57,.73,.95)*(.04+.12*fres)*sky;
 col+=vec3(1.,.71,.42)*(.05+.11*max(0.,N.y))*lamps;
 if(k==1)col+=vec3(.7,.8,.98)*(.065+.29*sky+.19*pow(abs(r.y),9.))*(1.-night*.48);
 if(k==5){
  // Fade fine brushing when the projected period drops below two pixels.
  float grainPhase=1130.*(p.x+p.y);
  float brushed=.028*sin(grainPhase)*(1.-smoothstep(1.,3.14,fwidth(grainPhase)));
  col=mix(col,vec3(.58,.73,.92),.1+.14*sky)+brushed;
 }
 if(k==0){
  vec2 leatherUV=(p.xy+p.z*vec2(.87,-.23))*58.;
  float pore=texture(grain,leatherUV).r;
  float seam=abs(p.y+.286+.013*abs(p.x));
  float groove=(1.-smoothstep(.001,.004+fwidth(p.y),seam))*smoothstep(.54,.57,p.x);
  col*=(.82+.32*pore)*(1.-.36*groove);
  col+=vec3(.17,.21,.29)*pow(fres,1.35)*(.6+.4*pore);
  float bounce=exp(-abs(p.y+.323)*37.)*smoothstep(.12,.39,abs(p.x));
  col+=vec3(.023,.099,.162)*bounce*(.56+night);
 }
 if(k==1)col+=vec3(1.,.86,.67)*pow(max(0.,dot(r,normalize(vec3(.52,.65,-.76)))),21.)*(.36+.4*lamps);
 if(k==8){
  vec2 weave=vec2(p.x+p.y,p.x-p.y)*225.;
  float weaveLight=.5+.5*sin(weave.x)*sin(weave.y);
  col=vec3(.038,.05,.072)+vec3(.109,.129,.153)*(.32+weaveLight)*(.6+sky*.58);
 }
 col*=.44+.56*smoothstep(-.85,-.17,p.y);
 frag=vec4(col,1.);
}`);
function cabinMap(unit){
 let m=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,m);
 for(let a of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,a,gl.LINEAR);
 for(let a of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,a,gl.CLAMP_TO_EDGE);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,null);return m
}
const dialMap=cabinMap(10),glassMap=cabinMap(11),panelCanvas=document.createElement('canvas');
panelCanvas.width=1024;panelCanvas.height=512;
let interiorCache=null,mirrorW=0,mirrorH=0,lastDisplay='';
const trimColors=[0xff6238,0xffba27,0x5caeff,0x36e6cd];
function makeInterior(c){
 let sleeve=new Mesh(),m=new Mesh(),wheel=new Mesh(),blade=new Mesh(),rain=new Mesh(),sport=c.cluster===1,ev=c.cluster===3,suv=c.suv;
 let leather=0x2c303a,coal=0x14171e,edge=0x494d59,metal=0x77808e,shade=0x090b0f,accent=(trimColors[c.cluster]??trimColors[0]);
 let left=-.49,right=.49+c.width*.79,top=suv?.342:sport?.233:.279;
 const box=(...a)=>m.box(...a),rod=(a,b,w,h,color,k=0)=>beam(m,a,b,w,h,color,k);
 function face(x,y,z,w,h,mat,uv,slant=0){
 m.q([x-w/2,y+h/2,z+slant],[x+w/2,y+h/2,z+slant],[x+w/2,y-h/2,z-slant],[x-w/2,y-h/2,z-slant],0xffffff,mat,uv)
 }
 function circle(g,x,y,z,r,depth,col,k=0,steps=36){
 for(let i=0;i<steps;i++){
 let pt=(j,d)=>[x+r*cos(TAU*j/steps),y+r*sin(TAU*j/steps),z+d];
 g.q(pt(i,0),pt(i+1,0),pt(i+1,depth),pt(i,depth),col,k);
 g.q([x,y,z],pt(i,0),pt(i+1,0),[x,y,z],col,k)
 }}
 // Roof lining, windshield frame, seals, side glass openings and door cards.
 box(.39,top+.043,-.531,1.93,.075,2.19,coal);
 box(.38,-.946,-.44,1.94,.1,3.12,coal);
 box(.39,-.548,-1.43,1.89,.878,.13,leather);
 box(.39,-.198,-1.39,1.88,.081,.354,coal);
 for(let x of [0,.82]){
 box(x,-.37,-1.16,.59,.42,.18,leather);box(x,-.109,-1.17,.261,.175,.144,edge);
 box(x,-.62,-.954,.58,.118,.48,leather)
 }
 box(.39,top-.014,.432,1.739,.082,.157,coal);
 for(let i=0;i<2;i++)box(.03+i*.72,top-.041,.37,.477,.067,.136,leather);
 for(let side of [-1,1]){
 let x=side<0?left:right,dx=side*.072;
 let base=[x,-.262,suv?.665:.765],roof=[x-dx,top,.376];
 rod(base,roof,.065,.069,leather);rod(add(base,[-dx*.41,0,0]),add(roof,[-dx*.41,0,0]),.019,.073,shade);
 rod([x-dx,top,.39],[x-dx,top,-1.54],.15,.105,leather);
 box(x,-.59,-.289,.101,.76,2.28,leather);
 box(x-dx*.62,-.23,-.285,.058,.055,2.28,coal);
 box(x-dx*.8,-.287,-.25,.032,.006,2.18,accent,4);
 box(x-dx,-.472,-.04,.13,.079,.98,coal);
 box(x-dx,-.35,.22,.06,.039,.23,metal,1);
 for(let z of [-.34,-1.28])rod([x,-.27,z],[x-dx,top,z-.07],.115,.135,coal);
 for(let j=0;j<13;j++)box(x-dx,-.55,.362+j*.019,.027,.14,.009,shade);
 // Door mirror housing.
 box(x+side*.128,-.123,.585,.225,.126,.08,coal);
 if(cfg.rearMirror)face(x+side*.128,-.121,.542,.201,.097,3,side<0?[0,.22,.32,.91]:[.68,.22,1,.91]);
 else box(x+side*.128,-.121,.542,.201,.097,.006,0x465465,1);
 rod([x,-.19,.62],[x+side*.143,-.139,.62],.04,.031,coal)
 }
 for(let x of [0,.792]){
 let z=x?-.065:-.264;
 box(x,-.407,z-.158,.461,.643,.153,leather);
 box(x,-.117,z-.185,.263,.22,.125,coal);
 box(x,-.63,z+.037,.45,.147,.551,leather);
 for(let side of [-1,1]){
 rod([x+side*.19,-.54,z],[x+side*.153,-.174,z-.095],.122,.116,edge);
 rod([x+side*.155,-.51,z+.035],[x+side*.132,-.183,z-.036],.006,.009,accent)
 }
 if(x)rod([x+.181,-.125,z-.07],[x-.18,-.566,z+.07],.012,.053,shade)
 }
 // Sculpted dashboard, rolled top, inlaid trim and glovebox.
 const curveX=x=>.073*(x-.3)**2;
 let contour=[[1.15,-.205],[.995,-.159],[.836,-.161],[.774,-.18],[.747,-.214],[.74,-.313],[.73,-.34],[.753,-.373],[.804,-.598],[.95,-.893]];
 for(let i=0;i<44;i++){
 let at=(j,k)=>{let x=mix(left-.05,right+.05,j/44),[z,y]=contour[k];
 return [x,y+.011*cos(x*5)-.016*abs(x),z-curveX(x)]};
 for(let k=0;k<contour.length-1;k++)m.q(at(i,k),at(i+1,k),at(i+1,k+1),at(i,k+1),[edge,leather,edge,coal,leather,metal,coal,leather,shade][k],k===5?1:0);
 for(let j of [2,6]){
 let d=[0,.003,-.005];rod(add(at(i,j),d),add(at(i+1,j),d),.004,.004,j===2?0x949795:accent,j===2?0:4)
 }}
 // Inlaid trim, piped leather with separate thread and recessed footwell.
 for(let i=0;i<62;i++){
  let x=.547+i*.0117;
  let z=.728-curveX(x),y=-.285-.013*abs(x);
  rod([x,y,z],[x+.0117,y,z-.001],.032,.008,coal,8);
  rod([x,y-.016,z-.006],[x+.0117,y-.016,z-.007],.0028,.003,accent,4);
  rod([x,y+.037,z-.004],[x+.0067,y+.037,z-.005],.0014,.0011,0xa6a1a1)
 }
 for(let x of [-.416,1.212]){
  box(x,-.341,.239,.008,.046,.193,shade);
  box(x,-.334,.242,.013,.011,.127,metal,1);
  for(let i=0;i<16;i++)box(x,-.436,i*.012+.23,.008,.052,.004,edge);
 }
 box(.844,-.46,.674,.393,.205,.09,coal);
 box(.837,-.385,.623,.183,.014,.02,metal,1);
 for(let x of [-.322,.294,.505,.991]){
 let z=.72-curveX(x);
 box(x,-.244,z,.162,.089,.041,metal,1);
 box(x,-.244,z-.015,.155,.079,.04,shade);
 for(let i=-2;i<=2;i++)box(x,-.244+i*.014,z-.037,.146,.004,.014,edge);
 box(x,-.244,z-.045,.044,.012,.018,metal,1)
 }
 // Instrument housing and glass. UVs correspond to the live instrument atlas.
 box(0,-.249,.694,.474,.211,.064,coal);
 if(!ev){
 box(0,-.141,.695,.467,.027,.145,leather);
 for(let s of [-1,1])rod([.224*s,-.145,.671],[.263*s,-.245,.654],.024,.082,leather)
 }
 face(0,-.25,.643,.433,.177,2,[0,0,1,.5],.013);
 let sx=.381,sy=ev?-.268:-.325,sw=ev?.312:.276,sh=ev?.197:.157;
 box(sx,sy,.625,sw+.023,sh+.022,.052,shade);
 face(sx,sy,.586,sw,sh,2,[0,.5,.625,1]);
 box(.398,-.628,.207,.289,.335,.932,coal);
 box(.398,-.448,.507,.315,.076,.28,leather);
 for(let i=-1;i<=1;i++){
 let x=.4+i*.095,y=ev?-.416:-.48;
 circle(m,x,y,.541,.037,.078,metal,1);circle(m,x,y,.537,.031,.012,shade);
 box(x,y+.023,.534,.003,.009,.006,accent,4)
 }
 for(let i=0;i<6;i++)box(.288+i*.044,-.437,.48,.033,.014,.037,edge);
 box(.394,-.431,.265,.185,.041,.204,edge,1);
 box(.394,-.405,.265,.157,.023,.18,shade);
 box(.394,-.364,.284,.043,.102,.044,metal,1);
 box(.394,-.314,.284,.079,.053,.093,coal);
 // Bonnet shoulders and wipers in windshield space.
 let front=c.suv?1.89:2.14;
 for(let s of [-1,1]){
 let x=.37+s*c.width*.93;
 m.q([.37,-.21,.91],[x,-.21,.91],[x,-.245,front-.16],[.37,-.293,front],leather,7);
 rod([.37+s*.53,-.198,.976],[.37+s*.69,-.242,front-.15],.021,.023,edge,7);
 }
 rain.q([left,top,.383],[right,top,.383],[right,-.197,.937],[left,-.197,.937],0xffffff,6);
 blade.box(-.137,0,0,.28,.011,.009,coal);
 blade.box(-.397,0,0,.49,.017,.009,shade);
 // Mirror and bracket
 if(cfg.rearMirror){rod([.302,top+.026,.436],[.302,.17,.61],.028,.028,coal);
 box(.302,.163,.608,.295,.097,.036,coal);
 face(.302,.163,.588,.282,.079,3);}
 // Steering column, stalks, paddles
 box(0,-.406,.624,.138,.1,.172,coal);
 for(let s of [-1,1]){
 rod([0,-.332,.571],[.216*s,-.299,.56],.021,.025,coal);
 box(.199*s,-.299,.56,.056,.029,.034,leather);
 box(.145*s,-.291,.54,.032,.11,.016,metal,1)
 }
 // Hand-stitched torus with flat bottom and contrasting twelve o'clock marker.
 let pt=(i,j,rad=.017)=>{
 let a=i*TAU/112,b=j*TAU/14,r=.174+rad*cos(b);
 return [r*sin(a),max(sport?-.138:ev?-.145:-.174,.174*cos(a))+cos(a)*rad*cos(b),rad*sin(b)]
 };
 for(let i=0;i<112;i++){
 for(let j=0;j<14;j++)wheel.q(pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1),i===0||i===111?accent:0x32333b);
 beam(wheel,pt(i,9,.018),pt(i+.54,9,.018),.0016,.0016,accent)
 }
 for(let s of [-1,1]){
 beam(wheel,[0,-.017,0],[s*.17,.015,0],.043,.025,metal,1);
 beam(wheel,[0,-.013,-.011],[s*.164,.018,-.011],.037,.023,coal);
 if(!ev)beam(wheel,[s*.02,-.021,0],[s*.049,-.145,0],.024,.017,metal,1);
 for(let i=0;i<3;i++){
 let x=s*(.085+i*.023),y=.003+i*.004;
 wheel.box(x,y,-.027,.018,.021,.012,edge);
 wheel.box(x,y,-.034,.008,.002,.002,0xdde9ff,4)
 }}
 circle(wheel,0,-.018,-.039,.078,.065,coal);
 circle(wheel,0,-.018,-.042,.05,.008,edge,1);
 circle(wheel,0,-.018,-.045,.047,.007,shade);
 for(let i=-1;i<=1;i++)beam(wheel,[i*.014-.006,-.031,-.047],[i*.014+.006,-.005,-.047],.008,.004,i===1?accent:0xf2f2ff,4);
 // Driver gloves grip the moving rim. Arm length follows the wrist.
 function oval62(mesh,x,y,z,rx,ry,rz,col){
  const point=(i,j)=>{let a=i*TAU/14,b=PI*(j/9-.5);return [x+rx*cos(a)*cos(b),y+ry*sin(b),z+rz*sin(a)*cos(b)]};
  for(let i=0;i<14;i++)for(let j=0;j<9;j++)mesh.q(point(i,j),point(i,j+1),point(i+1,j+1),point(i+1,j),col)
 }
 for(let d of [-1,1]){
 oval62(wheel,d*.188,.008,-.026,.044,.058,.042,0x171e2b);
 oval62(wheel,d*.183,.007,-.059,.029,.039,.012,0x32394a);
 oval62(wheel,d*.151,.032,-.027,.018,.037,.017,0x242938);
 for(let j=0;j<4;j++)oval62(wheel,d*(.192-.001*j),-.022+j*.021,.006,.029,.012,.026,0x252a35);
 for(let j=0;j<3;j++)beam(wheel,[d*(.168+j*.008),-.012,-.071],[d*(.18+j*.008),.012,-.071],.003,.003,accent,4)
 }
 for(let i=0;i<18;i++){
 function v(a,r,z){return [cos(a*TAU/18)*r,sin(a*TAU/18)*r,z]}
 for(let [a,b,r,t,col] of [[0,.08,.041,.044,coal],[.08,.112,.044,.046,accent],[.112,1,.046,.079,0x1a2232]])
 sleeve.q(v(i,r,a),v(i+1,r,a),v(i+1,t,b),v(i,t,b),col)
 }
 return {sleeve:sleeve.bake(),id:c.id,mirror:cfg.rearMirror,body:m.bake(),wheel:wheel.bake(),blade:blade.bake(),rain:rain.bake()}
}
function refreshDials(p,c){
 let speed=Math.round(abs(p.v)*3.6),rpm=clamp(p.rpm/c.redline,0,1),gear=p.v<-.1?'R':c.cluster===3?'D':p.gear||1;
 let key=[c.id,speed,gear,Math.round(rpm*100),p.boost,p.brake,p.skid,Math.round(p.nos*100),floor(time*8),cfg.profile].join('/');
 if(lastDisplay===key)return;
 lastDisplay=key;
 const g=panelCanvas.getContext('2d'),accent='#'+(trimColors[c.cluster]??trimColors[0]).toString(16).padStart(6,'0');
 function rect(x,y,w,h,col){g.fillStyle=col;g.fillRect(x,y,w,h)}
 function label(s,x,y,size,color='#f5fbff',maxWidth=620){
 g.font='bold '+size+'px Inter, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle=color;g.fillText(s,x,y,maxWidth)
 }
 rect(0,0,1024,512,'#070e19');
 let shade=g.createLinearGradient(0,0,0,256);shade.addColorStop(0,'#243348');shade.addColorStop(1,'#040811');rect(0,0,1024,256,shade);
 if(c.cluster===0||c.cluster===2){
 for(let j of [-1,1]){
 let x=512+j*234,v=j<0?rpm:speed/400;
 for(let i=0;i<=44;i++){
 g.save();g.translate(x,138);g.rotate(-2.22+i*.101);rect(-3,-106,6,i%4?11:21,i<=v*44?i>38?'#ff4419':accent:'#59637b');g.restore()
 }
 g.save();g.translate(x,138);g.rotate(-2.22+v*4.44);rect(-3,-84,6,88,accent);g.restore();
 label(j<0?Math.round(p.rpm):speed,x,172,33);label(j<0?'RPM':'KM/H',x,211,18,accent)
 }
 }else{
 for(let i=0;i<42;i++)rect(111+19*i,52+Math.max(0,abs(i-21)-12)*4,14,19,i/42<(c.cluster===3?p.load:rpm)?i>36?'#ff412a':accent:'#384557');
 label(c.cluster===3?'POWER':Math.round(p.rpm)+' RPM',310,159,30,accent)
 }
 label(speed,512,152,102);label('KM/H',510,222,23,accent);
 label(gear,c.cluster%2?709:635,157,54,accent);
 label(['COMFORT','SPORT','TRACK'][cfg.profile],512,20,22,accent);
 rect(0,256,640,256,'#080f19');rect(0,256,640,7,accent);
 label(c.name.toUpperCase(),309,292,35,'white',590);
 // A heading-up traffic display, computed from the running simulation.
 g.save();g.beginPath();g.rect(10,320,296,185);g.clip();
 rect(10,320,296,185,'#112034');
 g.translate(158,443);
 let hd=angle(p.s)+p.yaw,origin=road(p.s,p.x);
 function project(s,x){
  let q=sub(road(s,x),origin);
  return [(q[0]*cos(hd)-q[2]*sin(hd))*5.6,-(q[2]*cos(hd)+q[0]*sin(hd))*2.46]
 }
 if(layout===2){
  g.save();g.rotate(-hd);g.scale(2.3,2.3);
  for(let i=-5;i<6;i++){
   rect(i*120-p.x-10,-660,20,1320,'#304860');
   rect(-660,p.s-i*120-10,1320,20,'#304860')
  }
  g.restore()
 }else if(landscape()){
  for(let j=-4;j<=4;j++){
   let edge=abs(j)===4;
   g.strokeStyle=edge?'#85b4cc':'#547388';g.lineWidth=edge?4:2;
   g.setLineDash(edge?[]:[10,7]);g.beginPath();
   for(let i=-40;i<85;i+=3){
    let s=p.s+i,w=half63(s);
    let x=edge?Math.sign(j)*w:variable80()?section80(s+distanceBase).mid+j*4:(j+(laneCount63()%2)*.5)*pitch63();
    if(edge||abs(x)<w-.45)g.lineTo(...project(s,x))
   }
   g.stroke()
  }
 }else for(let x of [-10,-5,0,5,10]){
  g.strokeStyle=abs(x)===10?'#85b4cc':'#547388';g.lineWidth=abs(x)===10?4:2;
  g.setLineDash(abs(x)===10?[]:[10,7]);g.beginPath();
  for(let i=-40;i<85;i+=3)g.lineTo(...project(p.s+i,x));
  g.stroke()
 }
 for(const group of [traffic,bots,netCars()])for(let a of group){
  let [x,y]=project(a.s,a.x);
  if(layout===2){let d=sub(road(a.s,a.x),origin);x=2.3*(d[0]*cos(hd)-d[2]*sin(hd));y=-2.3*(d[2]*cos(hd)+d[0]*sin(hd))}
  rect(x-5,y-7,10,14,a.sign<0?'#ffab52':'#d3eeff')
 }
 g.fillStyle=accent;g.beginPath();g.moveTo(0,-16);g.lineTo(12,12);g.lineTo(0,7);g.lineTo(-12,12);g.closePath();g.fill();g.restore();
 if(p.signal62&&sin(clock*10)>0)for(let d of [-1,1])if(p.signal62===d||p.signal62===2)label(d<0?'◀':'▶',512+d*104,30,31,'#5fff88');
 if(p.long62||high60(p))label('HIGH',878,55,23,'#5acaff');
 label(c.motor+' / '+c.drive,460,343,30,'#a8c5df',279);
 if(c.cluster!==3){
 label(p.skid?'SLIP':'TCS',132,112,24,p.skid?'#ffd439':cfg.tcs?'#77cca0':'#586579');
 label('ABS',889,112,24,p.brake?'#ff9245':cfg.absOn?'#77cca0':'#586579')
 }
 label(p.boost?'BOOST':p.brake?'BRAKE':'N₂O',460,388,25,accent);
 for(let i=0;i<25;i++)rect(330+i*10.5,411,8,17,i/25<p.nos?'#62dcff':'#232f44');
 label((max(0,layout===1?distanceBase+p.s:layout===2?journey:p.s)/1000).toFixed(2)+' km',463,466,30);
 gl.activeTexture(gl.TEXTURE10);gl.bindTexture(gl.TEXTURE_2D,dialMap);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,panelCanvas)
}
function wheelAngle(p){return -clamp(p.steer,-1,1)*1.69}
function driverInterior(dusk){
 let p=player,c=spec(),s=cockpitShader,u=s.u;
 if(interiorCache?.id!==c.id||interiorCache?.mirror!==cfg.rearMirror){
 const nextInterior=makeInterior(c);
 if(interiorCache){for(let key of ['sleeve','body','wheel','blade','rain'])interiorCache[key].dispose()}
 interiorCache=nextInterior
 }
 refreshDials(p,c);
 gl.enable(gl.DEPTH_TEST);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(s.p);
 let frame=viewMount(p).frame,head=[];
 for(let i=0;i<9;i+=3)for(let j=0;j<9;j+=3)head.push(dot(cam.slice(i,i+3),frame.slice(j,j+3)));
 gl.uniformMatrix3fv(u.head,false,head);gl.uniform2fv(u.lens,lens);
 gl.uniform3fv(u.seat,[0,cfg.seatY*.018,cfg.seatZ*.025]);
 gl.uniform3fv(u.key,[.51,.77,.36]);gl.uniform1f(u.night,max(dusk,indoor*.91));
 gl.uniform1f(u.wipe,p.wipe||0);gl.uniform1f(u.amount,wx.rain+.43*wx.snow);
 gl.uniform2f(u.seatOffset,0,cfg.seatY*.018);gl.uniform2f(u.pixels,view.width,view.height);
 gl.uniform1i(u.behind,5);gl.uniform1f(u.refraction,cfg.quality&&!disablePost&&(cfg.quality>1||cfg.halo)?1:0);
 gl.uniform1f(u.rainTime,clock);gl.uniform1f(u.lamps,(.5+.5*cos(p.s*TAU/24))**6*dusk);
 gl.uniform1i(u.dials,10);gl.uniform1i(u.glass,11);gl.uniform1i(u.grain,0);
 gl.uniform3fv(u.carColor,cfg.custom?cfg.rgb.map(v=>v/255):color(palette[cfg.paint]).slice(0,3));
 interiorCache.body(zero,I,u);
 if(wx.rain+.43*wx.snow>.025){
 let t=.09+.66*(1-cos(p.wipe||0));
 for(let x of [.139,.876])interiorCache.blade([x,-.186,.966],compose(rot(0,.81),rot(0,0,-t)),u);
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
 interiorCache.rain(zero,I,u);gl.disable(gl.BLEND)
 }
 let hub=[0,-.306,.523],steer=compose(rot(0,-.23),rot(0,0,wheelAngle(p)));
 interiorCache.wheel(hub,steer,u);
 for(let d of [-1,1]){
 let wrist=add(hub,trans(steer,[d*.198,-.018,-.041])),dir=sub([d*.295,-.527,.119],wrist);
 let side=unit(cross(up,dir));
 interiorCache.sleeve(wrist,[...side,...unit(cross(dir,side)),...dir],u)
 }
 gl.useProgram(main.p)
}
