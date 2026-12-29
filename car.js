'use strict';
const black=0x11131c,carbon=0x222531,chrome=0xb2bdc7,red=0xff0920;
const axle=[-1.446,1.424];
function tyreMesh(simple=false,rim=0){
 let m=new Mesh(),seg=simple?12:56;
 function ring(a,b,c,d,col,k=0,segments=seg){
 function point(x,r,i){return [x,r*cos(i*TAU/segments),r*sin(i*TAU/segments)]}
 for(let i=0;i<segments;i++)m.q(point(a,b,i),point(a,b,i+1),point(c,d,i+1),point(c,d,i),col,k)
 }
 ring(-.154,.325,-.129,.36,0x16151a);ring(-.129,.36,.113,.36,0x17161b);
 ring(.113,.36,.144,.337,0x1c1c23);ring(.144,.337,.151,.275,0x212129);
 ring(.15,.276,.152,.253,chrome,3);ring(.152,.253,.079,.252,carbon);
 ring(.074,.25,.074,0,black);ring(.157,.057,.157,0,0x656576,3);
 if(!simple){
 for(let j=0;j<5;j++)ring(-.109+j*.05,.361,-.099+j*.05,.361,0x08090a);
 ring(.152,.309,.152,.305,0x373841);ring(.152,.318,.152,.315,0x121319);
 ring(.092,.213,.092,.059,0x55565b,24);ring(.094,.209,.094,.202,0x888891,3);
 for(let j=0;j<28;j++){
 let a=j*TAU/28;m.box(.095,.181*cos(a),.181*sin(a),.008,.012,.011,0x262731)
 }
 }
 let n=[5,7,10,6,12][rim];
 for(let j=0;j<n;j++){
 let a=j*TAU/n,pt=(r,t,x)=>[x,r*cos(a+t),r*sin(a+t)];
 for(let k of (rim||simple?[0]:[-1,1])){
 let t=k*.13+[.12,.19,.28,-.065,.014][rim],f=[.049,.166,.067,.123,.042][rim];
 m.q(pt(.043,-.24,.159),pt(.25,t-f,.149),pt(.263,t+f,.149),pt(.043,.24,.159),[0xa9b5bf,0x383846,0xbc844b,0x878893,0xb2c2cb][rim],rim===1||rim===2?0:3);
 m.q(pt(.043,.24,.159),pt(.263,t+f,.149),pt(.263,t+f,.128),pt(.043,.24,.126),0x282832)
 }
 m.box(...pt(.036,0,.161),.012,.012,.012,chrome,3)
 }
 if(!simple){
 for(let j=0;j<48;j++){
 let a=TAU*j/48;
 for(let d of [-1,1])beam(m,[.016*d,.36*cos(a),.36*sin(a)],[d*.118,.356*cos(a+.068),.356*sin(a+.068)],.008,.008,0x08090c)
 }
 ring(.164,.236,.156,.228,0x424853,3);
 ring(.162,.077,.156,.067,0x343c47);
 ring(.166,.045,.166,.041,0xc1c6d2,3);
 for(let j=0;j<18;j++){
  const a=(j+.5)*TAU/18;
  m.q([.096,.132*cos(a),.132*sin(a)],[.096,.191*cos(a+.085),.191*sin(a+.085)],[.096,.191*cos(a+.105),.191*sin(a+.105)],[.096,.132*cos(a+.023),.132*sin(a+.023)],0x34353b);
 }
 m.box(.156,.249,0,.018,.022,.01,0x1d2228);
 ring(.161,.248,.161,.244,0xbfc2cc,3);ring(.165,.058,.165,.052,0x95959b,3);
 }
 ring(.167,.024,.167,0,black);return m.bake()
}
// Each design has its own body section dimensions. z runs tail to nose.
// Height, waist, tail, nose, rear glass foot, roof ends, cowl,
// roof half-width, front/rear axle, width, wheel radius, fender crown,
// style of front, rear, intake, exhaust, dashboard, number of doors.
const blueprints=[
[1.19,.882,.852,.565,-1.62,-.59,.02,1.15,.654,1.38,-1.37,1.03,.353,.081,'fork','fork','blade','high',1,2],
[1.45,.997,.99,.857,-1.45,-.75,.13,.93,.745,1.39,-1.37,1.03,.36,.051,'quad','split','scoop','rect',0,2],
[1.47,1.02,1.01,.816,-1.635,-.93,.14,1.04,.736,1.41,-1.44,1.015,.364,.046,'c','loop','scoop','twin',0,4],
[1.83,1.148,1.22,1.078,-2.35,-1.98,.32,1.19,.814,1.43,-1.41,1.02,.401,.023,'bar','thin','rail','none',3,4],
[1.329,.902,.856,.535,-1.927,-.45,.037,.943,.641,1.45,-1.095,.998,.355,.112,'oval','line','slats','quad',0,2],
[1.386,.955,.967,.689,-1.54,-.72,.077,1.032,.685,1.42,-1.295,1.028,.37,.087,'bolt','gtr','gill','quad',2,2],
[1.39,.951,.937,.792,-1.66,-.71,.092,.99,.683,1.46,-1.335,1.013,.357,.061,'tall','saber','gill','quad',2,2],
[1.298,.882,.848,.59,-1.68,-.64,.124,1.152,.663,1.403,-1.321,.974,.344,.079,'slash','arrows','blade','mid',1,2],
[1.401,.918,.937,.696,-1.804,-.824,-.038,.856,.698,1.51,-1.296,1.01,.359,.085,'twin','rings','gill','twin',0,2],
[1.472,1.018,1.004,.852,-1.653,-.968,.182,1.046,.752,1.462,-1.35,1.016,.364,.055,'kidney','elbow','gill','quad',2,4],
[1.416,.973,.954,.733,-1.994,-.885,.117,.988,.692,1.445,-1.346,1.023,.373,.069,'vertical','drop','gill','rect',2,4],
[1.422,1.009,.984,.812,-1.946,-.95,.222,1.088,.729,1.398,-1.368,1.034,.372,.061,'hex','matrix','fin','oval',2,4],
[1.271,.877,.85,.583,-1.83,-.766,-.075,.874,.655,1.349,-1.266,.987,.337,.092,'triple','supra','vent','single',0,2],
[1.353,.933,.941,.72,-1.483,-.718,.027,.915,.718,1.421,-1.324,.978,.343,.057,'slot','sky','fin','single',0,2],
[1.23,.841,.819,.528,-1.831,-.617,-.116,.728,.643,1.385,-1.239,.987,.334,.106,'pop','rotor','vent','twin',0,2],
[1.157,.867,.835,.586,-1.714,-.573,.013,1.249,.627,1.417,-1.327,1.058,.358,.094,'y','tri','wedge','mid',1,2],
[1.126,.816,.838,.52,-1.973,-.599,.097,.962,.658,1.346,-1.221,1.05,.342,.089,'pop','f40','slats','triple',0,2],
[1.21,.912,.865,.638,-1.575,-.745,.168,1.19,.667,1.348,-1.35,1.068,.372,.106,'horseshoe','thin','arc','mid',2,2],
[1.156,.847,.852,.559,-1.68,-.6,.036,1.135,.635,1.367,-1.32,1.054,.357,.109,'pixel','crescent','tunnel','mid',1,2],
[1.194,.861,.821,.571,-1.817,-.707,.025,1.126,.621,1.432,-1.342,1.045,.358,.122,'curve','curve','tunnel','central',1,2],
[1.69,1.124,1.161,.99,-2.224,-.735,.248,1.052,.757,1.484,-1.383,1.043,.401,.066,'kidney','elbow','rail','quad',2,4],
[1.978,1.215,1.243,1.128,-2.38,-2.239,.641,.974,.847,1.493,-1.37,1.026,.413,.018,'round','box','square','side',0,4],
[1.633,1.112,1.138,.94,-2.22,-.91,.293,1.177,.742,1.442,-1.366,1.051,.398,.069,'y','fork','wedge','quad',1,4],
[1.443,.976,.927,.707,-2.014,-.898,.173,1.197,.69,1.468,-1.345,1.012,.369,.073,'diamond','halo','fin','none',3,4]
];
for(let [i,c] of fleet.entries()){
 if(c.revuelto){Object.assign(c,{height:1.182,cluster:1,belt:.76,back:.91,nose:.67,roof:-.68,screen:1.1,width:1.016,axles:[-1.392*1.081/c.size,1.178*1.081/c.size],radius:.37,tail:.81,head:.58,doors:2,suv:false});continue}
 if(i===grantaId){
  Object.assign(c,{height:1.421,belt:.92,back:.896,nose:.918,rear:-1.324,roof:-1.344/c.size,end:.61,screen:1.067/c.size,cw:.66,axles:[-.9765/c.size,1.4127/c.size],width:.765,radius:.296,crown:.031,face:'granta',lights:'granta',vent:'plain',pipe:'single',cluster:0,doors:4,suv:false,tail:.642,head:.687});
  continue
 }
 let [height,belt,back,nose,rear,roof,end,screen,cw,front,backAxle,width,radius,crown,face,lights,vent,pipe,cluster,doors]=blueprints[c.donor??i];
 if(c.shape62){
 const v=c.shape62;height*=v.h;belt*=1+(v.h-1)*.56;face=v.face;lights=v.lights;doors=v.doors;
 width+=.014*sin(i*2);roof+=.085*sin(i);rear-=.046*cos(i);nose+=.032*cos(i*.6);
 if(i===36||i===29){rear=-2.024;roof=-1.4;end=.27}
 if(i===37){width=1.053;vent='slats'}
 }
 let suv=height>1.57;
 Object.assign(c,{height,belt,back,nose,rear,roof,end,screen,cw,axles:[backAxle,front],width,radius,crown,face,lights,vent,pipe,cluster,doors,suv,tail:lights==='box'?.54:back-(suv?.176:.145),head:nose-(suv?.15:.116)})
}
const sat=t=>clamp(t,0,1),ease=t=>sat(t)**2*(3-2*sat(t));
const inkBlack=0x080b13,graphite=0x242b39,whiteLED=0xe7faff;
function hull(m,c,lod){
 const {height:H,belt:B,nose:F,back:R,rear:A,roof:L,end:E,screen:S,cw:C,axles:ax,width:W,radius:T,crown:K,suv,doors,id}=c;
 let square=id===21,long=id===1||id===13||square,sports=H<1.3;
 let n=[108,50,20][lod],arch=T+.036,sill=id===grantaId?.175:suv?.223:.133;
 let arc=x=>Math.exp(-x*x);
 const sections=[];
 function section(z,side){
 let wheel=min(...ax.map(a=>abs(a-z))),d=wheel/arch;
 let w=id===grantaId?W*(1-.054*ease((abs(z)-1.89)/.45)):W*(1-(square?.006:.064)*(1-arc(wheel/.664))-(long?.028:.078)*ease((abs(z)-1.86)/.48));
 let cut=d<1?T+sqrt(max(0,arch*arch-wheel*wheel)):sill;
 let deck=mix(mix(B+.014,R,ease((-z-1.32)/1.02)),F,pow(sat((z-S)/(2.34-S)),1.37));
 let crown=K*arc(wheel/.515),shoulder=max(deck+crown-.018,cut+.046);
 let h0=sat((z-A)/(L-A)),h1=sat((S-z)/(S-E));
 let cover=min(h0,h1),blend=mix(cover,ease(cover),square?.03:.36);
 let peak=mix(deck,H-(id===grantaId?.046:.021)*pow(clamp((z-(L+E)*.5)/((E-L)*.5),-1,1),2),blend);
 let cab=mix(w*.645,C,ease(cover*2.4));
 let line=(x,y)=>[side*x,y,z];
 let y=peak-.046*blend;
 let base=deck-.028,waist=w*(square?.96:.887);
 return [line(0,peak),line(cab*.54,peak-.006*blend),line(cab*.82,peak-.016*blend+crown*.11),line(cab*.946,peak-.029*blend+crown*.22),line(cab,y+crown*.28),
 line(mix(cab,waist,.16),mix(y,base,.12)+crown*.42),line(mix(cab,waist,.86),mix(y,base,.86)+crown*.59),line(waist,base+crown*.64),
 line(w*.919,shoulder-.009),line(w*.963,shoulder),line(w*.989,shoulder-.021),line(w,shoulder-.072),
 line(w*.999,max(cut+.023,shoulder-.101)),line(w*.991,max(cut+.019,shoulder-.132)),
 line(w*(.965+.034*arc(wheel/.63)),max(cut+.015,shoulder*.62)),line(w*(.95+.05*arc(wheel/.68)),max(cut+.007,.317)),
 line(w*.991,max(cut+.004,.238)),line(w,cut),line(w*.776,cut-.005)]
 }
 let zs=new Set([-2.34,2.34,A,L,E,S]);
 for(let k=1;k<n;k++)zs.add((k/n-.5)*4.68);
 for(let a of ax)for(let s of [-1,1])for(let t of [0,.0015,.021,.068,.149])zs.add(a+s*(arch-t));
 let coords=[...zs].filter(z=>abs(z)<=2.34).sort((a,b)=>a-b);
 for(let s of [-1,1]){
 let rows=coords.map(z=>section(z,s)),pillar=doors===4?-.122:-.59;
 let norms=rows.map((r,i)=>r.map((v,j)=>{
 let along=sub(rows[min(i+1,rows.length-1)][j],rows[max(i-1,0)][j]);
 let side=sub(r[min(j+1,18)],r[max(j-1,0)]);
 return unit(mul(cross(along,side),s))
 }));
 let bar=(a,b,t,col=black,k=0)=>beam(m,a,b,t,t,col,k);
 let trim=(a,j)=>add(a[j],[s*.004,.004,0]);
 for(let i=0;i<rows.length-1;i++){
 let a=rows[i],b=rows[i+1],z=(coords[i]+coords[i+1])/2;
 let windshield=z>E+.055&&z<S-.056,backlight=z>A+.033&&z<L-.067;
 let rearWindow=id===grantaId?-1.32:square?-2.026:c.id===3?-1.978:mix(A,L,.347);
 let doorGlass=z>rearWindow&&z<S-.108;
 for(let j=0;j<18;j++){
 let glass=j<4&&(windshield||backlight)||j>=4&&j<=6&&doorGlass;
 let rubber=glass&&j>=4&&(abs(z-pillar)<.048||id===grantaId&&abs(z+1.03)<.036||(square||id===3)&&abs(z+1.082)<.057);
 let k=j===17||rubber?0:glass?2:1;
 if(j<4&&[0,15,18,19,23].includes(id)&&z>L&&z<E)k=2;
 let ns=norms[i],nt=norms[i+1];
 m.q(a[j],b[j],b[j+1],a[j+1],k?0xffffff:inkBlack,k,undefined,[ns[j],nt[j],nt[j+1],ns[j+1]])
 }
 if(lod===2)continue;
 if(id===grantaId&&z>-.91&&z<.963){
  const strip=(r,h)=>[r[14][0]+s*.009,h,r[14][2]];
  m.q(strip(a,.492),strip(b,.492),strip(b,.552),strip(a,.552),0x252528);
  for(const h of [.492,.552]){
   const u=strip(a,h),v=strip(b,h);
   m.q(u,v,add(v,[-s*.025,0,0]),add(u,[-s*.025,0,0]),graphite)
  }
 }
 if(doorGlass){
 for(let j of [4,7])bar(trim(a,j),trim(b,j),.017,inkBlack);
 if(!lod&&!sports)bar(add(trim(a,7),[s*.01,0,0]),add(trim(b,7),[s*.01,0,0]),.011,chrome,3)
 }
 if((windshield||backlight)&&!lod)bar(trim(a,4),trim(b,4),.026,0xffffff,1);
 if(!lod&&z>S+.03&&z<2.209){
 let point=r=>add(mul(add(r[2],r[3]),.5),[0,.003,0]);bar(point(a),point(b),.006,graphite)
 }
 if(!lod&&a[17][1]>.26&&b[17][1]>.26)bar(trim(a,17),trim(b,17),suv?.028:.016,suv?black:0xffffff,suv?0:1);
 }
 for(let [i,dir] of [[0,-1],[rows.length-1,1]]){
 let r=rows[i],z=dir*2.34;
 for(let j=0;j<17;j++){
 let a=r[j],b=r[j+1];
 const endNormals=Array(4).fill([0,0,dir]);
 const cuts=c.flushTrim?[dir>0?.80:.94,.35,.29,.235,sill]:[sill];
 let left=a,right=b;
 for(const h of cuts){
  const l=[a[0],min(h,left[1]),z],r2=[b[0],min(h,right[1]),z];
  if(left[1]>l[1]||right[1]>r2[1])m.q(left,right,r2,l,0xffffff,1,undefined,endNormals);
  left=l;right=r2;
 }
 }}
 if(lod===2)continue;
 if(!lod&&doors===4){
 for(let pos of square||id===3?[pillar,-1.082]:[pillar]){
 let pts=section(pos,s);
 for(let j=4;j<7;j++)bar(trim(pts,j),trim(pts,j+1),.051,0x1e2530)
 }}
 if(!lod&&suv){
 let x0=s*(C-.096),from=section(L+.075,s)[3],to=section(E-.09,s)[3];
 let x1=[x0,H+.036,L+.151],x2=[x0,H+.036,E-.165];
 bar(from,x1,.049);bar(x1,x2,.038,chrome,3);bar(x2,to,.049)
 }
 if(!lod&&square){
 for(let z of [-.161,.73])for(let y of [.512,.947])m.box(s*W,y,z,.041,.075,.103,graphite);
 for(let t of [-1,1])m.box(s*1.087,.172,-.628+.102*t,.17,.082,.088,chrome,3)
 }
 for(let z of id===grantaId?[-1.139,pillar,.969]:doors===4?[-1.071,pillar,.804]:[-.877,.813]){
 let r=section(z,s);
 for(let j=7;j<17;j++)bar(trim(r,j),trim(r,j+1),.008,0x252630)
 }
 for(let z of doors===4?[-.834,.047]:[-.614]){
 let p=section(z,s)[12];m.box(p[0]+s*.006,p[1]-.032,z,.034,.026,.184,graphite);
 if(!lod)m.box(p[0]+s*.025,p[1]-.025,z,.008,.008,.156,chrome,3)
 }
 let y=B+.036,x=s*(W+.111),z=S-.295;
 bar(section(z,s)[7],[x,y,z],.063);
 m.box(x,y+.023,z,.197,.083,.149,black);
 m.box(x,y+.067,z,.192,.044,.136,0xffffff,1);
 m.box(x,y+.024,z-.077,.161,.051,.008,chrome,3);
 m.box(x+s*.024,y+.036,z+.077,.136,.01,.011,whiteLED,6);
 m.box(s*(W-.079),sill+.007,0,.174,.081,1.99,carbon);
 bar([s*(W-.005),sill+.04,-.93],[s*(W-.005),sill+.049,.917],.024,0xffffff,1);
 for(let z of ax){
 m.box(s*(W-.29),T,z,.16,2*T,.74,inkBlack);
 m.box(s*(W-(id===grantaId?.095:.055)),T,z-(id===grantaId?.112:.158),.054,id===grantaId?.116:.201,.062,id===grantaId?0x464951:id%3?0xfc3718:0xffb011)
 }
 if(lod)continue;
 const at=(d,h)=>[section(d,s)[14][0]+s*.019,h,d];
 if(['blade','wedge','tunnel','arc','vent'].includes(c.vent)){
 let a=at(-.884,B-.163),b=at(-.286,B-.258),d=at(-.918,.304),e=at(-.443,.348);
 m.q(a,b,e,d,inkBlack);bar(a,b,.029,carbon);
 bar(d,e,.032,0xffffff,1);
 bar(e,b,.022,graphite);bar(a,d,.015,carbon);
 for(let l=1;l<6;l++){
 let f=l/6,edge=(x,y)=>x.map((n,k)=>mix(n,y[k],f)+(k?0:s*.009));
 bar(edge(a,d),edge(b,e),.009,0x424958)
 }
 let p=at(-.746,.423);
 if(c.vent==='arc'){
 let last=section(-.437,s)[4];
 for(let j=1;j<=30;j++){let t=PI*j/30,q=at(-.405-.565*sin(t),.758+.437*cos(t));bar(last,q,.044,chrome,3);last=q}
 }else if(c.vent==='wedge'||c.vent==='tunnel')bar(p,b,.04,0xffffff,1)
 }else if(c.vent==='square'||c.vent==='rail'){
 m.box(s*W,sill-.041,0,.214,.055,1.984,graphite);
 for(let i=0;i<4;i++)m.box(s*(W+.032),sill-.011,i*.37-.601,.111,.012,.285,chrome,3);
 if(square)m.box(s*W,.973,0,.058,.068,4.327,black)
 }else if(c.vent==='gill'||c.vent==='fin'){
 for(let j=0;j<3;j++)bar(at(.854-j*.054,.552),at(.9-j*.054,.744),.034)
 }
 if([0,15,16,18,19,4].includes(id)){
 for(let j=0;j<8;j++){
 let r=section(mix(A,L,.082+j*.113),s);
 let d=add(r[0],[0,.017,0]),e=add(r[3],[0,.017,0]);
 beam(m,d,e,id===4?.037:.078,.022,carbon)
 }}
 if(c.vent==='scoop'||c.vent==='gill'){
 for(let j=0;j<6;j++){let r=section(1.38+j*.043,s);beam(m,add(r[1],[0,.021,0]),add(r[2],[0,.019,0]),.028,.019,black)}
 }
 }
 m.box(0,sill+.012,0,W*1.61,.062,4.555,black)
}
function fascia(m,spoiler,c,lod){
 const {id,lights,face,back:R,nose:F,tail:Y,head:H,pipe,suv}=c;
 const y0=suv?.214:.119,front=2.366,rear=-2.366;
 let seg=lod?12:32;
 function tube(x,y,z,w,h,depth,color,k=0,thick=.014){
 let point=(a,b,d)=>[x+(w-b)*cos(a*TAU/seg),y+(h-b)*sin(a*TAU/seg),z+d];
 for(let i=0;i<seg;i++){
 m.q(point(i,0,0),point(i+1,0,0),point(i+1,thick,0),point(i,thick,0),color,k);
 m.q(point(i,thick,0),point(i+1,thick,0),point(i+1,thick,depth),point(i,thick,depth),black);
 m.q(point(i,thick,depth),point(i+1,thick,depth),[x,y,z+depth],[x,y,z+depth],inkBlack)
 }}
 function stripe(points,z,h,col,k){
 for(let j=1;j<points.length;j++){
 let [x,y]=points[j-1],[X,Y]=points[j],n=Math.ceil(abs(X-x)/.128)||1;
 let at=t=>[mix(x,X,t),mix(y,Y,t),z];
 for(let i=0;i<n;i++)beam(m,at(i/n),at((i+1)/n),.016,h,col,k)
 }}
 function layer(x1,x2,lo,hi,z,col,k=0){
 let n=Math.ceil(abs(x2-x1)/.12);
 for(let j=0;j<n;j++){
 let a=mix(x1,x2,j/n),b=mix(x1,x2,(j+1)/n);
 m.q([a,lo,z],[b,lo,z],[b,hi,z],[a,hi,z],col,k,undefined,Array(4).fill([0,0,Math.sign(z)]))
 }}
 if(id===grantaId)return grantaTrim(m,spoiler,lod,layer,tube);
 if(!lod){
  for(let side of [-1,1]){
   for(let j=0;j<3;j++){
    const x=side*(.52+.112*j);
    m.box(x,y0+.022,rear-.018,.016,.083,.132,carbon);
   }
   if(!suv){
    for(let j=0;j<3;j++){
     let x=side*(.19+.114*j);
     beam(m,[x,y0-.028,-2.44],[x,y0+.078,-2.33],.016,.032,carbon);
     m.box(x,y0-.021,-2.286,.018,.044,.34,graphite)
    }
    beam(m,[side*.45,y0+.072,-2.39],[side*.824,y0+.091,-2.39],.014,.012,chrome,3)
   }
   m.box(side*.695,y0+.088,rear-.025,.152,.018,.018,0xb9232c);
   m.box(side*.73,y0+.031,front+.012,.195,.012,.026,0x656d78,3);
  }
  if(c.motor!=='Электро')for(let j=0;j<4;j++)
   m.box(0,y0+.068+j*.033,front+.007,.76,.009,.014,0x303844);
 }
 let wide=['quad','c','hex','slot','bar'].includes(face);
 let dark=['gtr','sky','supra','rotor','f40','loop','split','arrows','tri','fork'].includes(lights);
 let round=['round','oval','quad'].includes(face);
 layer(-.842,.842,y0-.03,y0+.05,front,inkBlack);
 layer(-.858,.858,y0-.02,y0+.122,rear,graphite);
 if(dark)layer(-.84,.84,Y-.105,Y+.106,rear,inkBlack);
 if(wide)layer(-.848,.848,H-.098,H+.088,front,inkBlack);
 if(!suv||id!==3)layer(-.43,.43,y0+.046,min(H-.12,y0+.218),front,inkBlack);
 if(face==='horseshoe')tube(0,.377,2.407,.211,.243,-.05,chrome,3,.027);
 if(face==='hex'||face==='vertical'||face==='round'){
 let t=H+.063,b=suv?.36:.246;
 layer(-.544,.544,b,t,2.38,black);
 if(!lod)for(let j=-12;j<=12;j++)m.box(j*.042,(b+t)*.5,2.395,.009,t-b,.008,face==='hex'?0x333c46:0x8e989e,3);
 if(face!=='hex')tube(0,(b+t)/2,2.426,.119,.119,-.021,chrome,3,.014);
 }
 if(id===21){
 layer(-.817,.817,1.268,1.837,-2.37,inkBlack);
 layer(-.79,.79,1.298,1.816,-2.39,0xffffff,2);
 layer(-.226,.226,1.865,1.89,-2.401,red,7);
 layer(-.889,.889,.28,.484,-2.398,graphite);
 for(let x of [-.841,-.306,.306,.841])m.box(x,.41,-2.419,.102,.094,.111,black);
 tube(0,1.029,-2.765,.409,.409,.39,graphite,0,.084);
 tube(0,1.029,-2.78,.339,.339,.018,chrome,3,.021);
 tube(0,1.029,-2.798,.148,.148,.015,chrome,3,.011)
 }
 if(lod<2){
 let ph=id===21?.395:suv?.665:max(.427,Y-.201);
 if(id===21)ph=.583;
 layer(-.313,.313,ph-.079,ph+.079,-2.408,inkBlack);
 m.q([-.301,ph-.065,-2.423],[.301,ph-.065,-2.423],[.301,ph+.065,-2.423],[-.301,ph+.065,-2.423],0xffffff,26);
 let fy=suv?.427:.355;
 layer(-.302,.302,fy-.072,fy+.072,2.426,black);
 m.q([.29,fy-.062,2.447],[-.29,fy-.062,2.447],[-.29,fy+.062,2.447],[.29,fy+.062,2.447],0xffffff,26);
 for(let j=-3;j<=3;j++)m.box(j*.122,y0+.015,-2.379,.018,.099,.208,inkBlack);
 if(!suv)for(let j=0;j<4;j++)layer(-.39,.39,y0+.071+j*.032,y0+.077+j*.032,2.38,0x374050)
 }
 if(!lod){
 // Segmented splitter follows the curve of the bumper.
 for(let j=-8;j<8;j++){
 let x=j*.11,z=2.38-.021*cos(x*7.2);
 m.box(x+.055,y0+.005,z,.113,.041,.092,carbon);
 m.box(x+.055,y0+.021,z+.043,.112,.009,.018,0x555968)
 }
 if(['fork','tri','curve','crescent','f40'].includes(lights)&&!suv){
 let y=Y-.136;
 layer(-.76,.76,y-.097,y+.028,-2.372,inkBlack);
 for(let j=0;j<4;j++)layer(-.723,.723,y-.082+.028*j,y-.075+.028*j,-2.383,graphite);
 layer(-.863,.863,y0+.05,y0+.195,-2.361,carbon);
 for(let j=-5;j<=5;j++)m.box(.143*j,y0+.11,-2.385,.017,.147,.145,inkBlack)
 }
 if(id!==21){
 let b=dark?Y:R-.091;
 stripe([[-.059,b+.013],[0,b-.021],[.059,b+.013]],-2.416,.015,chrome,3);
 stripe([[-.038,b+.026],[.038,b+.026]],-2.416,.009,chrome,3)
 }
 }
 for(let s of [-1,1]){
 const map=(pts,off)=>pts.map(([x,y])=>[x*s,y+off]);
 function led(pts,back=false,h=.027){
 let t=map(pts,back?Y:H);
 stripe(t,back?-2.38:2.385,h+.041,inkBlack,0);
 stripe(t,back?-2.397:2.402,h,back?red:whiteLED,back?7:6)
 }
 function tail(pts,h){led(pts,true,h)}
 if(lod===2){
 led([[.48,0],[.79,.033]]);tail([[.375,0],[.821,.02]],.047);continue
 }
 let top=min(H-.103,suv?.566:.427);
 let grille=(a,b,d,e,z=2.364)=>m.q(...[a,b,d,e].map(([x,y])=>[x*s,y,z]),inkBlack);
 grille([.516,y0+.056],[.853,y0+.056],[.838,top],[.631,top-.019]);
 for(let j=1;j<=4;j++){
 let y=mix(y0+.05,top,j/5);
 layer(s*.623,s*.824,y,y+.009,2.378,0x343c49)
 }
 if(!lod)for(let j=0;j<7;j++)m.box(s*(.61+j*.032),y0+.108,2.381,.007,.084,.011,carbon);
 if(!lod&&!round&&!wide&&!['pop','twin','triple','vertical'].includes(face)){
 let a=['fork','y','curve'].includes(face)?.365:.412;
 grille([a,H+.073],[.85,H+.087],[.803,H-.067],[a+.111,H-.059],2.375);
 stripe(map([[a+.108,-.069],[.8,-.075],[.853,.086]],H),2.387,.009,0x6d717a,3);
 for(let j=0;j<3;j++)m.box(s*(.565+.088*j),H+.012,2.386,.055,.034,.021,0x8897aa,3)
 }
 if(round){
 for(let x of face==='quad'?[.493,.727]:[.688]){
 let w=face==='quad'?.095:.133,y=H+(face==='oval'?.202:0),v=face==='oval'?.151:w;
 let z=face==='oval'?2.365:2.397;
 if(face==='oval')tube(s*x,y,z-.022,w+.021,v+.014,-.257,black,0,.031);
 tube(x*s,y,z,w,v,-.022,whiteLED,6,.016);tube(x*s,y,z+.002,w*.56,v*.56,-.023,graphite);
 for(let a of [-1,1])for(let b of [-1,1])m.box(s*x+a*w*.334,y+b*w*.33,z+.014,.025,.016,.012,whiteLED,6)
 }
 }else if(face==='bar'){
 led([[0,.024],[.863,.024]],false,.021);
 layer(s*.64,s*.841,.52,.74,front,black);
 for(let j=0;j<3;j++)m.box(.744*s,.57+j*.057,2.39,.141,.023,.019,whiteLED,6)
 }else if(face==='kidney'||face==='tall'){
 let b=face==='tall'?.236:H-.141,t=H+.069;
 layer(.019*s,.356*s,b,t,2.381,black);
 stripe(map([[.02,b],[.019,t],[.353,t],[.349,b+.042],[.02,b]],0),2.396,.016,chrome,3);
 for(let k=1;k<=9;k++)m.box(s*k*.035,(b+t)*.5,2.399,.008,t-b-.036,.015,0x505666);
 for(let x of [.396,.63])led([[x,.046],[x+.048,-.038],[x+.151,-.029],[x+.186,.035]])
 }else if(['fork','y','curve'].includes(face)){
 led([[.385,.046],[.638,-.037],[.841,.058]]);
 led([[.638,-.037],[.755,-.083]],false,.018);
 if(face==='y')led([[.651,.041],[.773,-.023]]);
 if(face==='curve')led([[.426,.067],[.661,.029],[.81,.079]])
 }else if(face==='pop'){
 for(let j of [-1,1])m.box(s*(.638+.078*j),H,2.378,.125,.054,.024,whiteLED,6);
 m.box(.571*s,F+.165,1.937,.365,.104,.259,0xffffff,1);
 layer(.411*s,.739*s,F+.132,F+.207,2.078,inkBlack);
 m.box(.571*s,F+.176,2.094,.279,.034,.016,whiteLED,6)
 }else if(face==='triple'||face==='twin'){
 for(let j=0;j<(face==='triple'?3:2);j++)tube(s*(.473+j*.144),H+j*.017,2.398,.063,.059,-.04,whiteLED,6,.012);
 led([[.395,-.068],[.813,-.046]],false,.014)
 }else if(face==='horseshoe'||face==='pixel'||face==='hex'){
 for(let j=0;j<4;j++)led([[.532+j*.085,.005+j*.009],[.586+j*.085,.005+j*.009]],false,.046);
 if(face==='hex')led([[.548,-.05],[.747,-.05],[.84,-.018]],false,.017)
 }else{
 let a=face==='bolt'||face==='diamond';
 led([[.424,a?-.034:.036],[.781,.054],[.849,.013],[.767,-.041],[.516,-.048]],false,.023);
 if(a)led([[.627,.027],[.76,-.073]])
 }
 if(['gtr','sky','f40','rings'].includes(lights)){
 for(let j=0;j<2;j++){
 let r=lights==='f40'?.088:lights==='sky'?.097:j?.111:.081,x=(j?.717:.471)*s;
 tube(x,Y,-2.379,r+.017,r+.017,.027,black);
 tube(x,Y,-2.403,r,r,.024,red,7,.027);
 tube(x,Y,-2.409,r*.53,r*.53,.021,0x6a1a27,0,.018)
 }
 }else if(lights==='loop'||lights==='split'){
 let x=lights==='split'?.142:0;
 tail([[x,.062],[.779,.062],[.846,.009],[.795,-.057],[x,-.057]],.032);
 if(x)tail([[x,-.057],[x,.062]])
 }else if(lights==='fork'||lights==='tri'){
 let n=lights==='tri'?3:id===22?1:2;
 for(let j=0;j<n;j++){
 let x=.829-.185*j;
 tail([[x,.059],[x-.077,.003],[x,-.054]]);
 tail([[x-.077,.003],[j===n-1&&id===22?0:x-.174,.003]])
 }
 }else if(lights==='supra'||lights==='rotor'){
 for(let i=0;i<4;i++)tube(s*(.331+i*.149),Y+.009*i,-2.404,.064,.053,.021,red,7,.024)
 }else if(lights==='saber'||lights==='elbow'||lights==='drop'){
 tail([[.294,.026],[.731,.06],[.838,.012],[.773,-.023],[.539,-.024]],.036);
 if(lights==='elbow')tail([[.455,-.011],[.533,-.064],[.804,-.064]],.018)
 }else if(lights==='crescent'||lights==='curve'){
 tail([[.183,-.063],[.389,.011],[.638,.073],[.812,.057],[.852,-.004],[.759,-.068]],.022)
 }else if(lights==='box'){
 tail([[.568,.034],[.813,.034],[.813,-.037],[.568,-.037],[.568,.034]],.024)
 }else{
 tail([[0,0],[.44,0],[.83,.034]],lights==='thin'?.02:.032);
 if(lights==='matrix'||lights==='arrows')for(let j=0;j<6;j++)tail([[.467+j*.064,.061],[.495+j*.064,.028]],.019);
 else if(lights!=='thin')tail([[.518,-.046],[.747,-.052],[.847,.028]],.019)
 }
 if(!lod){
 beam(m,[s*.818,Y+.015,-2.363],[s*(c.width-.071),Y+.041,-2.182],.025,.034,red,7);
 beam(m,[s*.846,H+.034,2.358],[s*(c.width-.072),H+.111,2.165],.034,.032,whiteLED,6);
 layer(s*.685,s*.827,y0+.152,y0+.169,-2.369,0xbe1922);
 if(c.vent!=='square')layer(s*.499,s*.794,R-.018,R+.004,-2.344,carbon)
 }
 let lip=[12,13,16,18].includes(id),sh=R+(lip?.263:.202);
 if(id!==21){
 let wing=lip?m:spoiler;
 if(!chassis70(c).aero)wing.box(s*(id===16?.843:.658),sh-.123,-2.128,id===16?.086:.042,.271,.159,lip?0xffffff:graphite,lip?1:0);
 wing.box(s*.461,sh,-2.136,.932,.059,.235,lip&&id!==18?0xffffff:carbon,lip&&id!==18?1:0);
 wing.box(s*.926,sh+.011,-2.122,.029,.097,.247,black)
 }else spoiler.box(s*.427,1.962,-2.267,.856,.055,.324,carbon)
 }
 if(lod<2)for(let [x,y,w,h] of c.tips){
 layer(x-w-.016,x+w+.016,y-h-.015,y+h+.015,-2.38,inkBlack);
 tube(x,y,-2.437,w,h,.039,chrome,3,.014);
 if(!lod&&min(w,h)>.03)tube(x,y,-2.429,w-.015,h-.015,.024,0x414955,3,.005)
 }
}
for(let c of fleet){
 if(c.revuelto)continue
 let h=c.suv?.349:.269;
 c.tips=({none:[],side:[],single:[[-.66,h,.104,.097]],central:[[0,.589,.143,.083]],triple:[-.146,0,.146].map(x=>[x,h,.064,.066]),mid:[-.097,.097].map(x=>[x,h,.09,.064]),high:[-.527,.527].map(x=>[x,.514,.101,.101]),quad:[-.749,-.576,.576,.749].map(x=>[x,h,.076,.076]),rect:[-.67,.67].map(x=>[x,h,.143,.058]),oval:[-.67,.67].map(x=>[x,h,.146,.081])})[c.pipe]||[-.673,.673].map(x=>[x,h,.092,.088])
}
function endBend(c,x,z){
 let f=abs(z),factor=c.id===21?.063:z<0?.169:.242;
 return Math.sign(z)*factor*(x/.93)**4*ease((f-1.88)/.46)
}
// Close trim perimeter edges into the shell before the common bumper warp.
// New vehicle profiles opt in with flushTrim and use the same end stations.
function mountTrim(m,start){
 const d=m.data,edges=new Map();
 const key=p=>p.map(v=>Math.round(v*1e5)).join(',');
 for(let i=start;i<d.length;i+=52){
  const pts=[];
  for(let j=i;j<i+52;j+=13){
   const z=d[j+2];
   if(abs(z)>2.34)d[j+2]=Math.sign(z)*(2.34+(abs(z)-2.34)*.37);
   pts.push([d[j],d[j+1],d[j+2]]);
  }
  if(abs(pts[0][2])<1.9)continue;
  for(let j=0;j<4;j++){
   const a=pts[j],b=pts[(j+1)%4],u=key(a),v=key(b);
   if(u===v)continue;
   const id=u<v?u+'|'+v:v+'|'+u;
   if(edges.has(id))edges.delete(id);
   else edges.set(id,[a,b,d[i+12]===7?0x690f19:0x20212a]);
  }
 }
 const root=([x,y,z])=>[x*.91,clamp(y,.27,z>0?.81:.94),z*.939];
 for(const [a,b,col] of edges.values())m.q(a,b,root(b),root(a),col);
}
function carModel(id,lod=0){
 const c=fleet[id],m=new Mesh(),wing=new Mesh();
 hull(m,c,lod);if(!lod)tag68(m,c);
 const trimStart=m.used;
 fascia(m,wing,c,lod);
 if(c.flushTrim)mountTrim(m,trimStart);
 if(lod===0&&id!==grantaId){
 for(let d of [-1,1]){
 for(const z of c.axles){
  const x=d*(c.width-.035),y=c.radius;
  m.box(x,y,z-.158,.028,.167,.077,0xc32918);
  m.box(x+d*.015,y,z-.158,.005,.078,.039,0x272b34);
 }
 for(let j=0;j<6;j++)m.box(d*(.41+j*.065),c.tail-.046,-2.404,.031,.008,.01,0xff2934,7);
 if(c.donor!==undefined){
 m.box(d*(c.width-.018),.179,0,.105,.067,2.12,0x222736);
 for(let j=0;j<3;j++)m.box(d*(.51+.098*j),.186,-2.313,.024,.14,.224,0x191923);
 if([25,26,31,37,38,39,40].includes(c.id))for(let j=0;j<5;j++)m.box(.706*d,c.belt-.038,1.23+.072*j,.216,.028,.04,0x1b1c22)
 }
 }
 }
 for(let mesh of [m,wing])for(let i=0;i<mesh.data.length;i+=13){
 let d=mesh.data,x=d[i],z=d[i+2];
 d[i+2]=(z-endBend(c,x,z))*c.size;
 if(c.face==='oval'&&z>2.07&&abs(x)>.475&&d[i+1]>.477)d[i+2]-=max(0,d[i+1]-.478)*.69;
 if(id===grantaId){
  const y=d[i+1];
  d[i+2]-=Math.sign(z)*ease((abs(z)-2.06)/.28)*(.083*ease((.35-y)/.178)+.042*ease((y-(z>0?.8:.94))/.09));
 }
 if(abs(z)>2.16){
 let t=ease((abs(z)-2.16)/.18);
 d[i+2]-=Math.sign(z)*t*(.04*ease((.31-d[i+1])/.17)+.048*ease((d[i+1]-(z>0?c.nose:c.back)+.09)/.107))
 }
 let nx=d[i+3]+d[i+5]*(endBend(c,x+.002,z)-endBend(c,x-.002,z))*250;
 let u=unit([nx,d[i+4],d[i+5]/c.size]);
 d[i+3]=u[0];d[i+4]=u[1];d[i+5]=u[2]
 }
 return [m.bake(),wing.bake()]
}
// First-generation sedan. Each strip follows the bumper curvature during baking.
function grantaTrim(m,wing,lod,layer,tube){
 function band(a,b,c,d,y,h,z,col,k=0){
  const n=lod?3:10,normal=Array(4).fill([0,0,Math.sign(z)]);
  for(let i=0;i<n;i++){
   let p=i/n,q=(i+1)/n;
   m.q([mix(a,b,p),y,z],[mix(a,b,q),y,z],[mix(c,d,q),h,z],[mix(c,d,p),h,z],col,k,undefined,normal)
  }
 }
 band(-.385,.385,-.454,.454,.643,.841,2.352,inkBlack);
 band(-.388,.388,-.462,.462,.267,.411,2.354,black);
 for(let y of [.69,.737,.79,.297,.34,.383])layer(-.38,.38,y,y+.009,2.36,0x373943);
 band(-.373,.373,-.414,.414,.729,.758,2.368,chrome,3);
 layer(-.43,.43,.327,.341,2.37,chrome,3);
 for(let s of [-1,1]){
  const strip=(a,b,c,d,y,h,z,col,k)=>band(s*a,s*b,s*c,s*d,y,h,z,col,k);
  strip(.39,.776,.465,.74,.653,.857,2.355,black);
  strip(.407,.761,.473,.731,.669,.839,2.362,0xb8c4cf,3);
  strip(.671,.75,.677,.728,.69,.808,2.372,0xf89b28);
  for(const [x,r] of [[.55,.077],[.463,.035],[.631,.025]]){
   tube(x*s,.744,2.382,r,r*.92,-.013,0x576372,3,.011);
   layer(x*s-.018,x*s+.018,.73,.758,2.387,whiteLED,6)
  }
  m.box(s*.646,.371,2.312,.121,.121,.108,black);
  tube(s*.646,.371,2.372,.074,.073,-.013,chrome,3,.012);
  tube(s*.646,.371,2.38,.048,.048,-.008,0xdee7ee,6,.016);
  // Wrap-around tail lamps, clear reverse and amber indicator sections.
  strip(.473,.754,.518,.727,.681,.973,-2.353,0x530f13);
  strip(.485,.741,.528,.716,.697,.959,-2.361,0xbc141d,7);
  for(let y of [.749,.856]){
   strip(.517,.734,.525,.73,y,y+.049,-2.371,0xe7ebee,3);
   for(let j=0;j<7;j++)layer(s*(.54+j*.024),s*(.546+j*.024),y,y+.043,-2.377,0x959495);
  }
  layer(s*.642,s*.708,.86,.899,-2.38,0xff8a16);
  strip(.463,.471,.521,.529,.57,.995,-2.352,graphite);
  layer(.002*s,.466*s,.565,.575,-2.352,graphite);
  const corner=(x,y,z)=>[s*x,y,z];
  for(let [v,w,col,k] of [[0,.23,0xbb1122,7],[.23,.39,chrome,3],[.39,.64,0xbd1120,7],[.64,.8,chrome,3],[.8,1,0xb20915,7]]){
   const edge=t=>corner(.725,.692+.258*t,-2.373);
   const mid=t=>corner(.818,.714+.234*t,-2.371);
   const tip=t=>corner(.854,.885+.064*t,-1.978);
   m.q(edge(v),mid(v),mid(w),edge(w),col,k);
   m.q(mid(v),tip(v),tip(w),mid(w),col,k)
  }
  m.box(s*.842,.785,1.116,.018,.032,.086,0xffa109);
  if(!lod){
   m.box(s*.196,.33,2.32,.012,.127,.108,chrome,3);
   wing.box(s*.42,1.029,-2.142,.06,.09,.09,black);
   wing.box(s*.328,1.067,-2.142,.66,.039,.14,0xffffff,1)
  }
 }
 m.box(.467,.228,-2.25,.069,.065,.224,black);
 tube(.467,.215,-2.388,.046,.042,.025,chrome,3,.009);
 tube(0,.873,-2.366,.026,.026,.013,black,0,.009);
 if(lod===2)return;
 for(let s of [-1,1]){
  const y=s>0?.49:.396,z=s*2.373,x=s*.269;
  layer(-.284,.284,y-.069,y+.069,z,black);
  m.q([x,y-.057,z*1.004],[-x,y-.057,z*1.004],[-x,y+.057,z*1.004],[x,y+.057,z*1.004],0xffffff,26)
 }
 beam(m,[0,1.49,-.18],[0,1.739,-.257],.009,.009,black)
}

fleet[grantaId].tips=[[-.435,.24,.032,.032]];
const models=new Map();
function meshFor(id,lod){
 if(id===revId)return [revBody,null];
 if(id===grantaId)return vazModel();
 let key=id*3+lod;
 let model=models.get(key);
 if(model)models.delete(key);
 else model=carModel(id,lod);
 models.set(key,model);
 if(models.size>19){
 let oldest=models.keys().next().value;
 for(let part of models.get(oldest))part.dispose();models.delete(oldest)
 }
 return model
}
function bodyOrigin(p,offset=0){
 const base=road(p.s,p.x,offset);
 if(!p.tumbling)return base;
 const half=vehicle(p).height*.5;
 return sub(add(base,[0,half+p.lift,0]),trans(frameFor(p,true),[0,half,0]))
}
function frameFor(p,rigid=false){if(p.tumbling)return rot(angle(p.s)+p.yaw+p.slip+p.twist,slope(p.s)*cos(p.yaw)+p.nod,p.bank);return rot(angle(p.s)+p.yaw+p.slip+(p.twist||0),slope(p.s)*cos(p.yaw)+(rigid?0:p.tilt),rigid?0:p.roll)}
const wheels=[tyreMesh(),tyreMesh(false,1),tyreMesh(true),tyreMesh(false,2),tyreMesh(false,3),tyreMesh(false,4)];
let struts70,taxiSign90;
const axleCache93=new Map(),extraWheels35=new Float32Array(7*16);
function grouped93(c){
 if(axleCache93.has(c.axles))return axleCache93.get(c.axles);
 const m=new Mesh();
 for(let side of [-1,1])for(let z of c.axles){
 const pt=(x,r,i)=>[side*((c.track?c.track[+(z>0)]/2:c.width-.144)+x),c.radius*(1+r*cos(i*TAU/10)),z*c.size+side*c.radius*r*sin(i*TAU/10)];
 for(let i=0;i<10;i++)for(let [a,b,r,t,col] of [[-.14,.14,1,1,0x15151b],[.14,.15,1,.69,0x22232b],[.15,.15,.69,0,0x777886]])
 m.q(pt(a,r,i),pt(a,r,i+1),pt(b,t,i+1),pt(b,t,i),col,0)
 }
 let draw=m.bake();axleCache93.set(c.axles,draw);return draw
}
let frontBrake;
function brakeHardware(){
 if(frontBrake)return frontBrake;
 const m=new Mesh();
 for(let i=0;i<32;i++){
  const point=(n,r)=>[.021,r*cos(n*TAU/32),r*sin(n*TAU/32)];
  m.q(point(i,.128),point(i+1,.128),point(i+1,.043),point(i,.043),0x696c76,24)
 }
 // Hat and machined outer lip in the existing brake mesh.
 for(let i=0;i<32;i++){
  const edge=(n,r)=>[.0225,r*cos(n*TAU/32),r*sin(n*TAU/32)];
  for(const r of [.054,.126])m.q(edge(i,r),edge(i+1,r),edge(i+1,r-.004),edge(i,r-.004),0xb6b7b8,24);
 }
 m.box(.022,.013,-.113,.046,.123,.046,0x953931);
 m.box(.047,.013,-.112,.008,.08,.026,0xb74b36);
 return frontBrake=m.bake()
}
// Separate rolling distance from extra driven-axle slip. Local +X faces out.
function wheelPhase(p,c,front,isPlayer){
 const radius=c.revuelto?(front?.355:.382):c.radius;
 const powered=c.drive==='AWD'||(c.drive==='FWD')===front;
 return p.spin*.357/radius+(isPlayer&&powered?(p.driveSpin||0):0)
}
function wheelFinish(p,c,stock,front){
 const radius=stock&&c.revuelto?(front?.355:.382):.36;
 const lip=stock&&c.importedVaz?.195:stock&&c.revuelto?(front?.267:.286):.256;
 const speed=abs(p.v+(p.wheelSlip||0)*34*c.radius);
 const spokes=stock?(c.importedVaz?0:5):[5,7,10,6,12][cfg.rims]||5;
 gl.uniform4f(main.u.wheelFinish,lip,radius,clamp((speed*3.6-30)/70,0,1),spokes)
}
function drawCar(p,isPlayer,flip=false){
 let c=vehicle(p),pos=bodyOrigin(p,(p.tumbling?0:p.bounce)-(isPlayer?cfg.lower*.021+[0,.034,-.047][cfg.airRide62]:0)),r=frameFor(p),rr=frameFor(p,true);
 let dist=hypot(pos[0]-eye[0],pos[1]-eye[1],pos[2]-eye[2]),lod=isPlayer?0:typeof perfManager!=="undefined"&&perfManager.compact&&dist>14?2:dist>((typeof perfManager!=="undefined"&&perfManager.level>=4)?28:42)||reflectPass?2:1;
 let u=main.u;gl.uniform1f(u.slot62,tagSlot62(p));gl.uniform1f(u.vinyl,isPlayer?cfg.vinyl:0);gl.uniform1f(u.damage,isPlayer&&visual67()?wear:0);
 gl.uniform1f(u.coat,isPlayer?cfg.coat:0);gl.uniform1f(u.tint,isPlayer?cfg.tint:1);const paintRGB=palette[isPlayer?cfg.paint:p.paint];
 if(isPlayer&&cfg.custom)gl.uniform3f(u.paint,cfg.rgb[0]/255,cfg.rgb[1]/255,cfg.rgb[2]/255);
 else if(typeof paintRGB==='number')gl.uniform3f(u.paint,(paintRGB>>16&255)/255,(paintRGB>>8&255)/255,(paintRGB&255)/255);
 else gl.uniform3fv(u.paint,color(paintRGB).slice(0,3));
 gl.uniform1f(u.brake,p.brake?1:0);gl.uniform1f(u.boost,p.boost?1:0);
 let [body,wing]=p.utility63?[commercial63(p.utility63),null]:meshFor(c.id,lod);
 gl.uniform4f(u.dents,p.dentF,p.dentB,p.dentL,p.dentR);
 gl.uniform1f(u.rotorHeat,p.heat);
 gl.uniform4f(u.broken60,p.bumper60||0,p.mirror60||0,p.snow60||0,lamp60(p,1)?1:lamp60(p,-1)?-1:0);
 let inspect=isPlayer&&state==='garage';
 if(inspect&&!c.revuelto&&!c.importedVaz&&hinges68.some(Boolean))inset68(c,pos,r);
 if(inspect&&!c.revuelto&&!c.importedVaz&&hinges68[2])bay68(c,pos,r);
 if(inspect)gl.uniform4fv(u.gate68,hinges68.map(ease));else gl.uniform4f(u.gate68,0,0,0,0);
 gl.uniform4f(u.dim68,c.width,c.screen*c.size,min(-.78,c.roof)*c.size,c.height);
 gl.uniform4f(u.style68,isPlayer?cfg.roof68:0,isPlayer?cfg.side68:0,isPlayer?cfg.accent68:0,isPlayer?cfg.mirror68:0);
 gl.uniform1f(u.flash68,sin(clock*10)>0?(p.hazard>0?2:p.signal62||p.blink||0):0);
 if(p.taxi90){
   if(!taxiSign90){let m=new Mesh();m.box(0,0,0,.58,.17,.24,0xffae16,6);for(let i=-2;i<3;i++)m.box(i*.098,0,0,.051,.084,.26,0x121621);taxiSign90=m.bake()}
   taxiSign90(add(pos,trans(r,[0,c.height+.077,0])),r)
 }
 if(c.revuelto)revBody(pos,r,inspect,lod);else body(pos,r);
 if(inspect&&c.importedVaz&&hinges68.some(Boolean))vazInterior()(pos,r);
 gl.uniform4f(u.gate68,0,0,0,0);gl.uniform4f(u.style68,0,0,0,0);gl.uniform1f(u.flash68,0);
 if(!c.revuelto&&isPlayer&&(cfg.kit60||cfg.body80))kit60(c,pos,r);
 gl.uniform4f(u.broken60,0,0,0,0);
 gl.uniform4f(u.dents,0,0,0,0);
 if(!lod&&!c.revuelto){
  let lift=p.wing70||0,flap=p.flap70||0;
  if(chassis70(c).aero&&(isPlayer||cfg.wing||c.id===37)){
   if(!struts70){
    let m=new Mesh();
    for(let d of [-1,1])m.box(d*.658,-.213,0,.046,.426,.094,0x252a30);
    struts70=m.bake()
   }
   let pivot=[0,c.back+.202,-2.136*c.size],hinge=rot(0,-.51*flap);
   let move=sub(pivot,trans(hinge,pivot));
   move[1]+=.135*lift-(cfg.wing||c.id===37?0:.19*(1-lift));
   struts70(add(pos,trans(r,[0,pivot[1]+move[1],pivot[2]+.027])),r);
   wing(add(pos,trans(r,move)),compose(r,hinge))
  }else if(c.id===37||cfg.wing)wing(pos,r)
 }
 gl.uniform1f(u.vinyl,0);gl.uniform1f(u.damage,0);gl.uniform1f(u.coat,0);gl.uniform1f(u.tint,1);
 gl.uniform1f(u.rim68,isPlayer?cfg.rim68:0);
 if(!c.revuelto&&!c.importedVaz&&(typeof perfManager!=="undefined"&&perfManager.level>=4)&&lod===2&&!p.flat)grouped93(c)(pos,rr);else {
 const wheel=c.importedVaz&&(!isPlayer||!cfg.rims)?vazMesh(1):wheels[lod?2:cfg.rims===0?c.id===grantaId?5:[0,3,4,5][c.id%4]:[0,1,3,4,5][cfg.rims]],hub=bodyOrigin(p);
 let firstCenter,firstBasis,n=0;
 const finishWheel=isPlayer&&!reflectPass&&!castingMask&&dist<18;
 for(let side of [-1,1])for(let z of c.axles){
 let center=add(hub,trans(rr,[side*((c.track?c.track[+(z>0)]/2:c.width-.144)+(isPlayer?cfg.track68*.022:0)),(c.revuelto?(z>0?.333:.358)*1.067:c.radius)+(isPlayer&&p.springs?.length?clamp(-p.springs[(z>0?2:0)+(side>0?1:0)]*.46,-.019,.033):0),z*c.size]));
 let yaw=(side<0?PI:0)+(z>0?clamp(p.steer*(.34+.21*ease((29-abs(p.v))/23))-p.slip*.73,-.56,.56):0);
 if(isPlayer&&c.importedVaz&&z>0&&!reflectPass&&cfg.quality>=2&&perfManager.level<3&&dist<11){
  brakeHardware()(center,compose(rr,rot(yaw,0,cfg.camber*.035)))
 }
 let tr=compose(rr,compose(rot(yaw,0,isPlayer?cfg.camber*.035:0),rot(0,-side*wheelPhase(p,c,z>0,isPlayer))));
 if((!isPlayer||visual67())&&p.flat===side&&Math.sign(z)===p.axle60){center[1]-=.071;tr[4]*=.79;tr[7]*=.79}if(c.revuelto&&(!isPlayer||!cfg.rims)){
   if(finishWheel)wheelFinish(p,c,true,z>0);
   revMesh(z>0?6:5)(center,tr);continue
 }for(let j=3;j<9;j++)tr[j]*=c.radius/.36;
 if(c.track&&!c.revuelto)for(let j=0;j<3;j++)tr[j]*=.61;
 if(!n){firstCenter=center;firstBasis=tr}
 else{
  const a=(n-1)*16;
  for(let j=0;j<3;j++){
   extraWheels35[a+j]=tr[j];extraWheels35[a+4+j]=tr[j+3];
   extraWheels35[a+8+j]=tr[j+6];extraWheels35[a+12+j]=center[j]
  }
  extraWheels35[a+15]=1
 }
 n++
 }
 if(n){
  if(finishWheel)wheelFinish(p,c,!cfg.rims,false);
  wheel.instances35(firstCenter,firstBasis,extraWheels35,n)
 }
 if(finishWheel)gl.uniform4f(u.wheelFinish,0,0,0,0);
 }gl.uniform1f(u.rim68,0);gl.uniform1f(u.rotorHeat,0);
}

