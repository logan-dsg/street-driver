'use strict';
let indoor=0,driverPos=zero,blur=0;
const air=`
uniform float detail30;uniform vec3 solar60;uniform float tokyo31;uniform vec4 tintTour58;
#define sun normalize(vec3(.51+solar60.x,.136-.247*dusk,.973))
uniform sampler2D grain;uniform vec4 climate,storm;
uniform sampler2D sunMap;
uniform mat3 sunAxes;uniform vec3 sunAnchor;uniform float solarPower;
float blocked(vec3 p){
 vec2 q=p.xy/vec2(110.,68.);
 float depth=textureLod(sunMap,q+.5,0.).r;
 float bias=depth-(.5+p.z/310.);
 return smoothstep(.003,.012,bias)*(1.-smoothstep(.39,.5,max(abs(q.x),abs(q.y))));
}
// Integrate from camera to the visible surface. Parallel rays to the sun
// share a first-hit depth lookup. Stratify steps to hide sampling bands.
vec3 rays(vec3 rd,float distanceToHit){
 float mu=dot(rd,sun);
 if(solarPower<=0.||mu<.62||distanceToHit<3.)return vec3(0.);
 vec3 start=(eye-sunAnchor)*sunAxes,delta=rd*sunAxes;
 float reach=min(distanceToHit,76.);
 float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 int steps=detail30>2.5?12:6;
 float spacing=reach/float(steps),sum=0.;
 for(int i=0;i<12;i++){
  if(i>=steps)break;
  float t=(float(i)+jitter)*spacing;
  float visibility=1.-blocked(start+t*delta);
  float altitude=max(0.,eye.y-sunAnchor.y+t*rd.y);
  sum+=visibility*exp(-.047*altitude-.012*t);
 }
 float phase=.18*smoothstep(.62,.97,mu)+.82*pow(clamp(mu,0.,1.),11.);
 return vec3(1.,.708,.398)*solarPower*phase*(1.-exp(-sum*spacing*(.0085+.009*storm.w)));
}
vec3 horizon(vec3 rd){
 float warmth=pow(max(0.,dot(rd,sun)),5.);
 vec3 skyLine=mix(mix(vec3(.94,.65,.58),vec3(1.,.819,.58),warmth),mix(vec3(.38,.35,.54),vec3(.90,.44,.40),warmth),dusk);
 vec3 local=climate.x*vec3(.69,.84,.98)+climate.y*vec3(1.,.704,.392)+climate.z*vec3(.63,.82,.752)+climate.w*vec3(.56,.847,.994);
 vec3 vanilla=mix(skyLine,local/max(dot(climate,vec4(1.)),.0001),dot(climate,vec4(1.))*.82*(1.-.86*dusk));
 return mix(vanilla,tintTour58.rgb*(1.-.62*dusk),tintTour58.w*.72);
}
vec3 zenith(vec3 rd){
 return mix(horizon(rd),mix(vec3(.14,.31,.54),vec3(.035,.066,.19),dusk),smoothstep(-.04,.52,rd.y));
}
`;
const sky=program(cameraGL+`
out vec2 uv;
void main(){uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;gl_Position=vec4(uv,1.,1.);}`,cameraGL+air+`
in vec2 uv;out vec4 result;uniform float skyTime;
void main(){
 vec3 r=normalize(cam*vec3(uv/lens,1.));float h=r.y;vec3 col=zenith(r);
 float a=atan(r.x,r.z)/6.2831853;
 vec2 q=vec2(a*2.,h*2.8)+vec2(skyTime*.004,skyTime*.001);
 float cloud=texture(grain,q*.61).r*.5+texture(grain,q*1.61).r*.25+texture(grain,q*4.).r*.15+texture(grain,q*8.4).r*.10;
 col=mix(col,mix(vec3(1.,.75,.63),vec3(.49,.34,.51),dusk),smoothstep(.50,.75,cloud)*smoothstep(.01,.18,h)*.76);
 float rim=smoothstep(.474,.556,cloud)*(1.-smoothstep(.556,.69,cloud));
 col+=vec3(.28,.127,.052)*rim*smoothstep(.04,.24,h)*(1.-.77*dusk);
 float s=distance(r,sun);
 // Sample cloud banks from the illuminated and shaded sides. The edge
 // gets a warm fringe when the sun is behind a thin cloud.
 if(detail30>1.5&&h>.015&&dusk<.72){
  vec2 flow=q*1.61;
  float litEdge=textureLod(grain,flow+.014*normalize(vec2(.001)+sun.xy-r.xy),.5).r;
  float vapor=smoothstep(.48,.72,cloud)*smoothstep(.02,.24,h);
  vec3 base=mix(vec3(.48,.53,.62),vec3(1.,.94,.84),smoothstep(.22,.89,litEdge));
  col=mix(col,base*(1.-.55*dusk),.67*vapor);
  col+=vec3(.37,.21,.078)*rim*exp(-s*3.5)*(1.-dusk);
 }
 col+=vec3(1.,.61,.24)*(.12*exp(-s*7.)+.28*exp(-s*23.))*(1.-.69*dusk)+vec3(1.,.9,.7)*(1.-smoothstep(.015,.019,s));
 for(int i=0;i<3;i++){
 float j=float(i);float m=.024+.034*(2.-j)+.064*sin(37.*a+j)+.031*sin(87.*a+j*23.)+.014*sin(340.*a)+.007*sin(902.*a);
 m*=.72;
 if(h<m)col=mix(horizon(r),vec3(.12,.145,.26),.22+j*.16);
 }
 if(tintTour58.w<.5&&(climate.x>.001||climate.z>.001||climate.y>.001)){
  float f=a*6.283185;
  for(int i=0;i<3;i++){
   float j=float(i),x=f+j*4.;
   float ridge=.55+.20*sin(9.*x)+.14*sin(27.*x)+.063*sin(69.*x)+.03*sin(214.*x)+.008*sin(600.*x);
   float high=(.055+.249*ridge)*climate.x+(.06+.31*ridge)*climate.z+(.012+.135*ridge)*climate.y;
   high*=(1.-j*.23)*(1.-.48*exp(-s*s*31.));
   float scree=texture(grain,vec2(x*2.3+h*.61,h*2.33)).r;
   float crag=.44*abs(sin(x*19.+h*17.))+.21*abs(sin(x*57.-h*37.))+.35*scree;
   vec3 rock=mix(vec3(.19,.283,.395),vec3(.56,.63,.71),crag);
   
   float snow=smoothstep(.068,.124,h+.092*(scree-.5)+.058*(crag-.56)+.022*sin(x*61.+h*48.));
   vec3 alpine=mix(rock,vec3(.82,.913,1.)*(.74+.31*crag),snow);
   vec3 hill=mix(alpine,vec3(.072,.28,.23),climate.z);
   hill=mix(hill,vec3(.874,.485,.238),climate.y);
   col=mix(col,mix(horizon(r),hill*(1.-.47*dusk),.41+.19*j),(1.-smoothstep(high-.006,high+.004,h))*smoothstep(0.,.19,climate.x+climate.y+climate.z));
  }
 }
 if(tokyo31>.0){
  float band32=exp(-abs(h-.085)*5.7);
  vec3 night32=mix(vec3(.125,.163,.34),vec3(1.1,.43,.76),band32*(.46+.64*cloud));
  vec3 west33=vec3(1.,.55,.28)*pow(max(0.,dot(r,normalize(vec3(-.18,.11,1.)))),9.);
  vec3 litCloud33=vec3(.76,.49,.62)*smoothstep(.43,.73,cloud)*smoothstep(.0,.24,h);
  col=mix(col,night32,tokyo31*(.21+.68*dusk));
  col+=tokyo31*(litCloud33*.29+west33*(.09+.39*(1.-dusk))*band32+vec3(.27,.15,.23)*band32*dusk);
 }
 if(tokyo31>.0 && r.z>.64){
  float x=a*6.283185-.026;
  float ridge=.172-.51*max(abs(x)-.012,0.)/(1.+abs(x)*1.33)+.0014*sin(411.*x);
  float flutes=texture(grain,vec2(x/(.218-min(h,.19))*.56,h*1.6)).r;
  float snow=smoothstep(.116,.126,h+.043*(flutes-.5)+.007*sin(183.*x));
  vec3 fuji=mix(vec3(.14,.24,.40),vec3(.95,.82,.84),snow)*(.74+.48*flutes);
  fuji=mix(vec3(.39,.41,.55),fuji,smoothstep(.015,.13,h));
  col=mix(col,fuji*(1.-.52*dusk)+vec3(.11,.085,.19)*dusk,(1.-smoothstep(ridge-.001,ridge+.001,h))*(1.-smoothstep(.35,.54,abs(x)))*tokyo31*smoothstep(.64,.76,r.z));
 }
 vec3 clouds=mix(vec3(.55,.614,.688),vec3(.152,.185,.27),dusk);
 clouds*=.66+.55*cloud;
 col=mix(col,clouds,min(.88,storm.x*.8+storm.w*.32+storm.y*.24));
 col=mix(col,vec3(.895,.586,.293)*(.85+.26*cloud)*(1.-.54*dusk),storm.z*.7);
 if(detail30>.5){
  float nearSun=pow(max(dot(r,sun),0.),15.);
  float bank=smoothstep(.38,.64,cloud);
  col+=vec3(1.,.66,.36)*nearSun*(.16+.35*rim)*(1.-bank)*(.9-.8*dusk);
  col=mix(col,vec3(.075,.13,.27),.24*dusk*smoothstep(.02,.48,h));
  if(dusk>.65&&detail30>1.5&&h>.03){
   vec2 skyCell=vec2(a*960.,h*165.);
   float pointLight=step(.987,fract(sin(dot(floor(skyCell),vec2(44.1,87.3)))*15265.));
   col+=vec3(.67,.81,1.)*pointLight*(1.-smoothstep(.02,.18,length(fract(skyCell)-.5)))*smoothstep(.65,1.,dusk)*(1.-bank)*smoothstep(.02,.19,h);
  }
 }
 col+=rays(r,76.)*(1.-.76*col);
 col=max(col,vec3(0.));
 col-=.92*max(col-.80,0.)*smoothstep(.018,.074,s);
 if(solar60.z>.001)col+=solar60.z*vec3(.09,.74,.58)*exp(-abs(h-.38-.079*sin(a*40.+skyTime*.25))*10.)*(.65+.32*cos(a*280.))*dusk;
 if(solar60.y>.0){float dx=abs(r.x-.16-.021*sin(h*41.)-.012*sin(h*97.));col+=solar60.y*vec3(.65,.77,1.)*(.62+2.*exp(-dx*410.));}
 result=vec4(col*(1.-.46*dusk*dusk),1.);
}`);
const main=program(cameraGL+`
layout(location=4) in vec4 treeData;layout(location=0) in vec3 pos;layout(location=1) in vec3 norm;layout(location=2) in vec4 col;layout(location=3) in vec3 st;
uniform float tm;uniform vec3 off,driver;uniform float casting;uniform vec2 lightSlope;uniform mat3 basis;uniform mat4 instance35[7];
uniform vec4 gate68,dim68;uniform vec4 dents;out vec3 P,N,T,modelPos;out vec4 C;
void main(){modelPos=pos;vec3 panel=pos;
 if(dot(dents,vec4(1.))>.0){
  float end=smoothstep(1.45,2.32,abs(pos.z))*(pos.z>0.?dents.x:dents.y);
  float flank=smoothstep(.62,1.,abs(pos.x))*(pos.x<0.?dents.z:dents.w)*(1.-smoothstep(.66,1.25,abs(pos.z)));
  float falloff=1.-smoothstep(.76,1.28,pos.y);
  panel.z-=sign(pos.z)*end*(.31+.055*sin(14.*pos.x))*falloff;
  panel.x-=sign(pos.x)*flank*.153*falloff;
  panel.y+=end*.068*sin(pos.z*12.+pos.x*5.)*falloff;
 }
 vec3 vn=norm;
 if(col.a>1.5){
 bool rearDoor=col.a>5.5;float a=rearDoor?(col.a<6.5?-gate68.x:gate68.y):col.a<2.5?-gate68.x:col.a<3.5?gate68.y:col.a<4.5?-gate68.z:gate68.w;
 bool classic=abs(dim68.w-1.421)<.0001;
 if(classic&&col.a>3.5&&col.a<4.5)a=-a;
 a*=classic?(rearDoor?.99:col.a<3.5?1.07:col.a<4.5?1.17:1.28):1.08;mat2 turn=mat2(cos(a),sin(a),-sin(a),cos(a));
 if(col.a<3.5||rearDoor){
 vec2 pivot=vec2(sign(pos.x)*(classic?.794:dim68.x*.94),rearDoor?-.033:abs(dim68.w-1.421)<.0001?.827:.87);
 panel.xz=pivot+turn*(panel.xz-pivot);vn.xz=turn*vn.xz;
 }else{
 vec2 pivot=vec2(classic?(col.a<4.5?.836:.898):dim68.w*.59,classic&&col.a<4.5?1.91:(col.a<4.5?dim68.y:dim68.z));
 panel.yz=pivot+turn*(panel.yz-pivot);vn.yz=turn*vn.yz;
 }
 }
 if(st.z==16.||st.z==31.){
  P=treeData.xyz+pos*treeData.w;N=basis*vn;
 }else if(gl_InstanceID>0){
  mat4 wheel=instance35[gl_InstanceID-1];
  P=mat3(wheel)*panel+wheel[3].xyz;N=mat3(wheel)*vn;
 }else{P=basis*panel+off;N=basis*vn;}
 if(st.z==29.)P.x+=.22*sin(tm*1.7+P.z*.24)*smoothstep(3.,12.,P.y);
 // Surface materials 23 (water) and 30 (terrain) must never move their vertices.
 // Water moves in the fragment shader; only the coastal birds get flight motion.
 if(st.z==34.){P.x+=5.*sin(tm*.35+off.z);P.y+=.35*sin(tm*1.25+P.z);}
 T=st;C=vec4(col.rgb,min(1.,col.a));
if(casting>.5){gl_Position=vec4((P.xz-driver.xz+lightSlope*(P.y-driver.y))/20.,0.,1.);return;}vec3 v=(P-eye)*cam;gl_Position=vec4(v.xy*lens,v.z*1.0002-.24002,v.z);}`,cameraGL+air+`
in vec3 P,N,T,modelPos;in vec4 C;out vec4 result;
uniform vec4 wheelFinish;uniform vec4 style68,dim68;uniform vec3 planeNormal;uniform float rockOrigin;uniform float flash68,rim68;uniform vec4 broken60;uniform vec4 dents;uniform float rotorHeat;uniform sampler2D localMap;uniform float useLocal;uniform sampler2D shadeMap;uniform float casting,shadePower,freeway;uniform vec2 lightSlope;uniform sampler2D probe;uniform float studio;uniform float vinyl,damage,mirror,dampRoad,mist,coat,tint;uniform vec2 viewport;uniform sampler2D reflections;
uniform vec3 paint,driver;uniform float brake,boost,tm,tunnelLight,speed;uniform sampler2D tags62;uniform float slot62;uniform vec3 pave63;uniform sampler2D signs,windows,asphalt,leaves,granite;
void main(){
 if(casting>.5){result=vec4(1.);return;}
 if(broken60.x*modelPos.z>2.12&&modelPos.y<.45)discard;
 if(broken60.y*modelPos.x>1.03&&modelPos.y>.75&&abs(modelPos.z)<1.38)discard;
 vec3 n=normalize(N+vec3(.000001)),view=eye-P;float dist=length(view);view/=dist;
 vec3 r=reflect(-view,n);float f=clamp(1.-abs(dot(n,view)),0.,1.);float ndl=max(0.,dot(n,sun));
 float light=1.-tunnelLight*.83;
 vec3 lit=mix(vec3(.70,.77,.96),vec3(.36,.455,.72),dusk)*(.71+.28*n.y)+vec3(1.,.68,.40)*ndl*(.85-.67*dusk)*light;
 vec3 col=C.rgb*lit;float alpha=C.a;
 int k=int(T.z+.5);if(mirror>0.5&&(k==5||k==13||dot(P-driver,planeNormal)<-.06))discard;vec2 uv=T.xy;
 if(k==1||k==2||k==3||k==12){
  vec3 base=k==1?paint:C.rgb;
  if(k==1){
 vec3 stripe=style68.z<.5?vec3(.024,.03,.044):style68.z<1.5?vec3(.98):style68.z<2.5?vec3(1.,.16,.04):vec3(.04,.68,1.);
 if(style68.x>.5&&modelPos.y>dim68.w-.104)base=style68.x<1.5?vec3(.018,.023,.031):stripe;
 if(style68.w>.5&&abs(modelPos.x)>dim68.x+.022&&modelPos.y>.7)base=stripe;
 if(style68.y>.5&&abs(modelPos.x)>.79&&abs(modelPos.z)<1.25){
 float band=abs(modelPos.y-.375-.042*modelPos.z);
 if(band<.054||(style68.y>1.5&&abs(band-.086)<.012))base=stripe;
 }
 }
 // Keep stripes aligned across all painted panels, including low noses.
 if(k==1&&vinyl>.5){
  float edge=abs(abs(modelPos.x)-.226)-.099;
  float aa=clamp(.5*fwidth(modelPos.x),.0003,.008);
  vec3 ink=vinyl<1.5?vec3(.019,.023,.036):vinyl<2.5?vec3(.99):vec3(.97,.03,.05);
  base=mix(base,ink,1.-smoothstep(-aa,aa,edge));
 }
 if(k==1&&storm.x>.08&&studio<.5&&dist<10.){
   vec2 st=vec2(modelPos.x+modelPos.z*.44,modelPos.y+modelPos.z*.84)*41.;
   st.y+=tm*(.65+1.3*texture(grain,vec2(floor(st.x)*.041,.34)).r);float h=texture(grain,floor(st)*.057).r;
   vec2 bead=fract(st)-vec2(.18+h*.62,.65-.31*h);
   float drop=storm.x*(1.-smoothstep(.056,.155,length(bead)))*smoothstep(.42,.84,h);
   r=normalize(r+vec3(bead,0.)*drop*3.6);
   base+=.14*drop;
  }
  if(k==1&&dampRoad>.25){
    vec2 bead=vec2(modelPos.x+modelPos.y*.71,modelPos.z+modelPos.y*.43)*78.;
    float spot=(1.-smoothstep(.03,.21,length(fract(bead)-.5)));
    base+=vec3(.13,.17,.2)*spot*step(.78,texture(grain,floor(bead)*.013).r)*dampRoad;
  }
  if(k==1&&damage>.0){
  float dirt=texture(grain,modelPos.zy*vec2(.4,1.2)).r;
  base=mix(base,vec3(.19,.135,.1),clamp((dirt+.48-modelPos.y)*damage,0.,.7));
  }
  if(k==1&&dot(dents,vec4(1.))>.0){
   vec3 pt=modelPos;
   float damageZone=smoothstep(1.47,2.21,abs(pt.z))*(pt.z>0.?dents.x:dents.y);
   damageZone+=smoothstep(.66,1.,abs(pt.x))*(pt.x<0.?dents.z:dents.w)*(1.-smoothstep(.66,1.23,abs(pt.z)));
   vec2 scrape=vec2(pt.x+pt.z,pt.y+.044*pt.z+.017*sin(pt.x*7.));
   float fleck=smoothstep(.44,.69,texture(asphalt,scrape*vec2(.11,1.74)).r);
   base=mix(base,vec3(.22,.223,.24)+fleck*.43,clamp(damageZone,0.,1.)*(.45+.5*fleck)*(1.-smoothstep(.71,1.16,pt.y)));
  }
  vec3 vr=normalize(r+vec3(.0001));
  vec2 sphere=vec2(.5+atan(vr.z,vr.x)*.159155,clamp(.25-asin(vr.y)*.159155,.018,.482)+.5*(1.-studio));
  float blur=k==2?.55:k==3?1.4:coat==1.?3.6:1.12;
  bool revCoat=abs(dim68.w-1.182)<.0001&&(k==1||k==2);
  if(revCoat)blur+=studio*.86;
  vec3 env=textureLod(probe,sphere,blur).rgb;
  env=16.*env*env*env*env;
  env*=mix(.46+.54*light,1.,studio)*(1.-dusk*.47);
  vec3 soft=env/(.75+env);
  float strip=smoothstep(.95,.999,cos(11.*vr.y+1.9*vr.z));
  vec3 shine=vec3(.78,.86,1.)*(.21*strip+.26*exp(-abs(vr.y-.47)*25.));
  vec3 reflected=sqrt(soft)+shine;
  // Four side views around the player, projected onto the clear coat.
  if(useLocal>.5 && dist<16. && mirror<.5){
   vec3 ray=normalize(vr+(P-driver-vec3(0.,1.1,0.))*.045);
   float face=0.;vec2 plane;float den;
   if(abs(ray.x)>abs(ray.z)){
    den=abs(ray.x);face=ray.x>0.?1.:3.;plane=vec2(-sign(ray.x)*ray.z,ray.y);
   }else{
    den=abs(ray.z);face=ray.z>0.?0.:2.;plane=vec2(sign(ray.z)*ray.x,ray.y);
   }
   plane/=max(.001,den);
   vec2 st=clamp(plane*.5+.5,.012,.988);
   vec3 live=textureLod(localMap,vec2((st.x+face)*.25,st.y),k==2?.3:1.15).rgb;
   float mask=(1.-smoothstep(.74,1.08,abs(plane.y)))*(1.-smoothstep(10.,16.,dist));
   reflected=mix(reflected,live*1.22+.12*shine,mask*(k==2?.85:.68));
  }
  if(studio<.5&&dist<18.){
   // Inexpensive highlights from regularly spaced highway lights.
   vec3 l=vec3(sign(P.x+.001)*6.97,9.54,24.*floor(P.z/24.+.5))-P;
   float streak=pow(max(0.,dot(normalize(l),vr)),44.);
   reflected+=vec3(1.,.78,.47)*streak*(.32+dusk)*freeway;
  }
  if(detail30>.5&&dist<22.){
   float fall=1.-smoothstep(7.,22.,dist);
   float fres=.055+.58*pow(f,4.);
   float line30=abs(vr.y-.39+.085*vr.x);
   float strip=1.-smoothstep(.013,k==1?.092:.056,line30);
   float rim30=pow(max(0.,dot(r,normalize(vec3(-.64,.58,.51)))),42.);
   reflected+=fall*(studio*strip*(k==1?.69:1.)*vec3(.62,.74,.92)+vec3(1.,.78,.54)*rim30*.42)*(fres+.32);
   if(k==2)reflected=mix(reflected,vec3(.11,.23,.31)+reflected*.87,.32*fall);
  }
  if(studio<.5&&detail30>.5&&dist<24.&&coat!=1.){
   float sweep33=abs(vr.y-.18-.12*vr.x+.065*sin(P.z*.45+vr.x*3.));
   vec3 edge33=mix(vec3(.35,.69,1.),vec3(1.,.48,.31),smoothstep(-.6,.6,vr.x));
   reflected+=edge33*(.24+.35*tokyo31)*exp(-sweep33*21.)*(.52+.48*f);
   reflected+=vec3(1.,.88,.77)*pow(max(0.,dot(vr,sun)),112.)*(1.-dusk);
  }
  if(revCoat)reflected*=1.-studio*(k==1?.31:.19);
  float grazing=.085+.63*pow(f,3.);
  float ambient=.84+.16*smoothstep(.16,.58,modelPos.y);
  if(k==2)col=vec3(.035,.061,.094)+reflected*(.33+.38*f*f)+studio*.116*smoothstep(-.21,.36,vr.y);
  else if(k==3)col=reflected*.82+base*.17;
  else {
   vec3 key=mix(.52*lit+vec3(.27+.31*n.y+.21*ndl),vec3(.62,.66,.75)+.39*n.y+.28*ndl,studio);
   float pearl=texture(asphalt,modelPos.xy*1.4+modelPos.z*vec2(.71,.95)).r-.5;
   col=base*key*ambient*(.92+.08*ndl+.072*pearl)+reflected*(grazing+.071)+shine*.32;
   if(detail30>1.5&&dist<10.&&coat==0.){
    float flake=texture(asphalt,(modelPos.xy+modelPos.z*vec2(.31,.63))*3.7).r;
    float sparkle=smoothstep(.52,.78,flake)*pow(max(dot(r,sun),0.),26.);
    col+=(.034*base*pearl+vec3(.22,.19,.14)*sparkle)*(1.-smoothstep(4.,10.,dist));
   }
   col+=base*vec3(.95,.92,1.)*.095*pow(max(0.,dot(vr,sun)),9.);
   col*=mix(.77,1.,smoothstep(.12,.61,modelPos.y));
   col+=vec3(1.,.97,.92)*smoothstep(1.38,9.,env.r)*(revCoat?.16:.38);
   col+=vec3(1.,.85,.64)*pow(max(dot(r,sun),0.),116.)*light*.87*(1.-studio);
  }
  col*=.54+.46*smoothstep(-.92,.18,n.y);
  if(k==1){
 float pearl=pow(max(dot(r,normalize(vec3(.44,.84,-.26))),0.),16.);
 col+=vec3(.13,.17,.25)*pearl*(.6+.4*f);
 col+=.047*vec3(1.,.91,.72)*smoothstep(.94,1.,n.y)*f;
 }
 if(k==1&&studio<.5&&detail30>1.5){
  float stripPhase=abs(fract((P.z+P.x*.22)/24.)-.5);
  col+=vec3(1.,.82,.62)*(.05+.17*dusk)*(1.-smoothstep(.0,.09,stripPhase))*max(0.,abs(r.y));
 }
 if(k==1&&coat==3.)col=.22*reflected+vec3(.045+.025*sin(315.*modelPos.x)*sin(261.*modelPos.z));
 if(k==1&&coat==4.)col=mix(col,vec3(.42+.38*cos(6.*f),.18+.23*sin(8.*f),.68)*lit,.74);
 if(k==1&&coat==1.)col=mix(col,paint*lit,.68);if(k==1&&coat==2.)col=mix(col,reflected,.73);if(k==2)col*=1.12-.18*tint;
  if(k==2)col+=vec3(.053,.074,.119)*smoothstep(.21,.58,r.y);
  if(k==1||k==2){vec3 hot=max(col-.78,vec3(0.));col-=hot*hot/(hot+.23);}
 }else if(k==4){
  vec4 w=texture(windows,uv);w.r*=.65+.35*smoothstep(-.8,.45,sin(tm*.37+dot(floor(uv*vec2(24.,16.)),vec2(12.1,37.3))));float sunset=pow(max(dot(r,sun),0.),8.);
  vec3 glass=mix(vec3(.17,.235,.335),vec3(.96,.52,.37),sunset*.87)*(1.-.45*dusk)+r.y*.14;
  col=mix(C.rgb*lit,glass*w.b,.67)*(.36+.64*w.g)+vec3(1.,.74,.398)*w.r*(.63+dusk);
  vec2 panel=fract(uv*vec2(24.,16.));
  float cool=step(.66,fract(C.g*23.+floor(uv.y*16.)*.318));
  float slat=.78+.22*smoothstep(.15,.23,fract(panel.y*4.));
  col-=vec3(.49,.1,-.28)*w.r*cool*(.66+dusk);
  col*=mix(1.,slat,w.r);
  if(detail30>.5){
   float pane33=fract(uv.y*16.);
   float light33=smoothstep(.76,.80,pane33)*(1.-smoothstep(.83,.87,pane33));
   col+=vec3(1.,.81,.58)*w.r*light33*(.75+.72*dusk);
   col+=vec3(.78,.46,.29)*pow(max(0.,dot(r,sun)),32.)*w.b*(1.-dusk);
  }
  if(tokyo31>.0){
   vec3 tint32=mix(vec3(.25,.58,.95),vec3(.94,.22,.49),.5+.5*sin(P.z*.083+P.x*.041));
   float storefront=1.-smoothstep(4.,19.,P.y);
   col=mix(col,col*vec3(.75,.90,1.17)+tint32*(.065+.32*w.r+.13*storefront),tokyo31*(.6+.4*dusk));
  }
  if(detail30>.5&&dist<120.){
   vec2 border=min(panel,1.-panel);
   float frame=1.-smoothstep(.009,.04,min(border.x,border.y));
   float floorBand=1.-smoothstep(.025,.115,border.y);
   float lit30=smoothstep(.73,.96,fract(sin(dot(floor(uv*vec2(24.,16.)),vec2(59.3,22.1)))*671.));
   float fade30=1.-smoothstep(40.,120.,dist);
   col*=1.-fade30*(frame*.34+floorBand*.22);
   col+=vec3(.46,.26,.095)*lit30*dusk*(1.-frame)*fade30*w.g;
  }
  col+=vec3(.125,.19,.29)*smoothstep(.24,.69,r.y)*w.g*(1.-dusk);
  col*=.66+.34*smoothstep(-3.,32.,P.y);
  col*=.72+.28*smoothstep(0.,6.,P.y);
 }else if(k==5){
  vec3 aggregate=texture(asphalt,uv).rgb;float noise=aggregate.r;
  if(detail30<0.){
   // One asphalt sample, with a cheap grazing-angle sheen in rain.
   col=mix(vec3(.19,.19,.225),vec3(.087,.095,.155),dusk)*(.68+.69*noise);
   if(freeway>.5){
    float edge=smoothstep(pave63.y-2.26,pave63.y-.34,abs(uv.x*4.));
    if(pave63.x>1.5)col=vec3(.51,.339,.207)*(.62+noise*.49)*(1.-.64*dusk);
    col=mix(col,vec3(.8,.875,.94)*(.72+.37*noise)*(1.-dusk*.61),climate.x*edge);
    col+=vec3(.34,.151,.054)*climate.y*edge;
   }
   col+=vec3(.12,.155,.21)*f*f*(.35+.65*dampRoad);
   col*=1.-.34*tunnelLight;
  }else{
  float stain=texture(grain,uv*.18).r;
  float lane=abs(fract(uv.x*1.5+.5)-.5);float occ=smoothstep(0.,.13,1.-abs(uv.x*.4));
  float tyre=smoothstep(.095,.18,abs(lane-.225));
  col=mix(vec3(.176,.173,.216),vec3(.085,.095,.16),dusk)*(noise*1.02+stain*.39+.18+.17*tyre);
  float puddle=smoothstep(.54,.63,texture(grain,P.xz*.019).r*.73+texture(grain,P.xz*.072).r*.27)*dampRoad;
 col=mix(col,zenith(r)*(.58-.29*dusk),puddle*(.14+.36*f*f));
 col*=.97+.07*texture(asphalt,uv*5.).r;
 // Dielectric microfacet BRDF. Road roughness follows aggregate and water film.
 if(detail30>1.5&&dist<70.&&pave63.x<1.5){
  float film=clamp(.58*dampRoad+.42*puddle,0.,1.);
  float rough=mix(.65+.23*noise,.29+.09*noise,film);
  vec2 tilt=(aggregate.gb-vec2(128./255.))*(.42-.33*film);
  vec3 micro=normalize(vec3(tilt.x,1.,tilt.y)+vec3(n.x,0.,n.z)*sign(n.y));
  vec3 halfway=normalize(view+sun+vec3(.00001));
  float nv=max(.01,dot(micro,view)),nl=max(0.,dot(micro,sun));
  float nh=max(0.,dot(micro,halfway)),a2=rough*rough*rough*rough;
  float den=nh*nh*(a2-1.)+1.;
  float D=a2/(3.14159*den*den);
  float g=(rough+1.)*(rough+1.)*.125;
  float F=.04+.96*pow(1.-clamp(dot(view,halfway),0.,1.),5.);
  float spec=D*F*nl/(4.*mix(nv,1.,g)*mix(nl,1.,g));
  col+=vec3(1.,.74,.42)*min(.34,spec*1.35)*light*(1.-dusk)*(1.-storm.x*.8)*(1.-smoothstep(38.,70.,dist));
 }
 float wear=pave63.x<0.?1.-C.r:min(1.,pave63.x);
 if(freeway>.5&&wear>.001){
  float crack=abs(texture(grain,uv*.59).r-.51);
  col*=mix(1.,.83+.26*noise-.23*(1.-smoothstep(.0,.025,crack)),wear);
  if(pave63.x>1.5)col=mix(col,vec3(.51,.339,.207)*(.62+noise*.49)*(1.-.64*dusk),.78);
  }
  float sheen=pow(max(dot(r,sun),0.),19.)*light*(1.-.6*dusk);
  col+=vec3(1.,.60,.35)*sheen*(.055+stain*.15+noise*.13);
  col+=vec3(.08,.101,.154)*f*f;
  col*=.60+.40*occ;
  float side=abs(uv.x)*.4;
  if(freeway>.5){
   float edge=smoothstep(pave63.y-2.26,pave63.y-.34,abs(uv.x*4.)+.62*stain);
   col=mix(col,vec3(.8,.875,.94)*(.72+.37*noise)*(1.-dusk*.61),climate.x*edge);
   col+=vec3(.34,.151,.054)*climate.y*edge;
   col*=1.-climate.z*.19*smoothstep(.35,.75,stain);
   float wheelPath=abs(abs(mod(uv.x*4.,pave63.z)-.5*pave63.z)-.88);
   float scuff=(1.-smoothstep(.08,.51,wheelPath))*(.11+.1*stain);
   float cut=abs(mod(P.z+.015*noise,30.)-15.);
   float seam=1.-smoothstep(.016,.034+fwidth(P.z),cut);
   col*=1.-scuff-.29*seam*(1.-smoothstep(8.,47.,dist));
   float poolLight=pow(.5+.5*cos(P.z*.2617994),3.)*exp(-.084*pow(abs(abs(uv.x*4.)-pave63.y+3.03),2.));
   col+=vec3(.22,.131,.058)*poolLight*(.24+dusk)*(.63+.5*noise);
   col*=1.-.37*(1.-dot(climate,vec4(1.)))*(1.-smoothstep(5.7,9.3,abs(mod(P.z+120.,360.)-316.)))*(1.-.72*dusk);
  }
  float trees=smoothstep(.48,.82,texture(grain,uv*.16).r);
  col*=1.-.25*trees*smoothstep(.28,.87,side)-.15*smoothstep(.2,.96,side)*(.5+.5*sin(uv.y*1.83));
  if(tokyo31>.0){
   float band=sin(P.z*.47+sign(uv.x)*1.8);
   vec3 neon=mix(vec3(.03,.29,.59),vec3(.65,.025,.31),.5+.5*band);
   col+=tokyo31*neon*smoothstep(.17,.94,side)*(.36+.64*dusk)*(.32+.64*dampRoad)*(.28+.72*noise)*abs(band);
  }
  if(detail30>.5){
   float grit33=texture(asphalt,uv*vec2(4.,1.75)).r;
   col*=1.+(grit33-.5)*.29*(1.-smoothstep(8.,39.,dist));
   float joint33=abs(fract(uv.x*4./max(2.6,pave63.z))-.5);
   col+=vec3(.12,.13,.15)*smoothstep(.47,.493,joint33)*pow(.5+.5*cos(P.z*1.04719755),32.)*(1.-smoothstep(9.,48.,dist));
  }
  float shadowFactor=smoothstep(.17,.84,sin(uv.y*.72+uv.x*.63)*.46+.5);
  col*=.84+.16*shadowFactor;
  col+=vec3(.21,.12,.05)*pow(max(0.,1.-abs(abs(uv.x)-1.96)*2.4),2.)*pow(.5+.5*cos(uv.y*2.10),6.)*(.42+dusk);
  col*=1.-.34*tunnelLight;
  if(freeway>.5&&climate.x>.04){
   float canopy=1.-smoothstep(40.,46.,abs(mod(P.z,600.)-300.));
   col*=1.-climate.x*canopy*.39;
   col+=vec3(.17,.123,.07)*canopy*climate.x*pow(.5+.5*cos(P.z*.785398),3.)*side;
  }
  col+=vec3(.21,.21,.18)*max(0.,1.-length(P-driver)/9.)*(.2+.8*dusk);
  col+=speed*vec3(.075,.06,.055)*smoothstep(.48,.95,abs(view.x*cam[0].x+view.z*cam[0].z))*texture(asphalt,uv*vec2(5.,.01)).r;
  }
 }else if(k==27){
  col=C.rgb*(1.08+.44*dusk+.12*sin(tm*1.6+P.y*.22));
 }else if(k==31){
  col=C.rgb*(.78+.48*dusk);
 }else if(k==6||k==7||k==8){
  col=C.rgb*(k==7?.94+brake*1.4:k==8?.65+boost*1.5:1.16);
  if(k==6&&abs(modelPos.x)<.69&&modelPos.z>1.84&&modelPos.z<2.03&&dist<24.){
   float ribs=.5+.5*cos(modelPos.x*286.);
   col*=.76+.24*ribs+.25*smoothstep(.67,.77,modelPos.y);
  }
  if(k==7)col+=vec3(.23,.043,.013)*smoothstep(.25,.9,fract(abs(modelPos.x)*43.));
  if(k==7)col.gb+=vec2(.25,.09)*brake;
 }else if(k==26){
 vec2 start=vec2(mod(slot62,4.)*256.+4.,floor(slot62/4.)*100.+23.);
 col=texture(tags62,(start+vec2(248.,53.)*vec2(uv.x,1.-uv.y))/1024.).rgb*(.95+.16*dusk);
 }else if(k==9){
  col=texture(signs,uv).rgb*C.rgb*(1.+step(.5,uv.x)*.27*dusk);
 }else if(k==10){
  float m=length((uv-.5)*2.);alpha*=1.-smoothstep(.52,1.,m);col=C.rgb;
 }else if(k==11){
  float m=length((uv-.5)*2.);alpha*=pow(max(0.,1.-m),2.6);col=C.rgb;
 }else if(k==17){
 vec2 p=uv*2.-1.;
 float tex=texture(grain,uv*.43+P.xz*.058+vec2(tm*.042,tm*.017)).r;
 alpha*=smoothstep(0.,.73,1.-dot(p,p))*(.37+.98*tex);
 col=C.rgb*(.79+.26*uv.y+.23*tex);
 }else if(k==18){
 float x=abs(uv.x*2.-1.);
 alpha*=(1.-smoothstep(.1,1.,x))*pow(1.-uv.y,1.9);
 col=C.rgb;
 }else if(k==13){
  col=C.rgb*(.79+.36*texture(asphalt,uv*2.).r);
 }else if(k==14){
  col=C.rgb*(.65+.29*max(n.y,0.))*(.95-.45*dusk); 
 }else if(k==15){col=mix(paint*.44,paint,.6)+.19;}
 if(k==0&&detail30>1.5&&dist<9.&&length(modelPos.yz)>.349&&length(modelPos.yz)<.365&&abs(modelPos.x)<.145&&max(C.r,max(C.g,C.b))<.16){
  float tread=fract(atan(modelPos.z,modelPos.y)*8.91+abs(modelPos.x)*5.);
  col*=.62+.38*smoothstep(.08,.19,tread);
 }
 if(k==24)col+=vec3(1.,.206,.027)*smoothstep(.15,.82,rotorHeat)*1.75;
 if((k>=20&&k<=22)||k==30){
  float rockBlend=k==20?1.:k==30?uv.x:0.;
  float sandBlend=k==21?1.:k==30?uv.y:0.;
  vec3 normal=gl_FrontFacing?n:-n;
  float l=.53+.37*abs(normal.y)+.18*dot(normal,normalize(vec3(.81,.34,.5)));
  vec2 stableXZ=vec2(P.x,P.z+rockOrigin);
  float pat=texture(grain,stableXZ*.013+P.y*.015).r;
  l+=.23*(pat-.5)+.095*(texture(grain,stableXZ*.08).r-.5);
  col=C.rgb*l;
  if(rockBlend>.001){
   float stone=1.-smoothstep(.49,.83,abs(normal.y)+.16*(pat-.5));
   if(k==30&&C.g>C.r&&detail30>.5){
    float moss=texture(grain,stableXZ*.029).r;
    col*=vec3(.86,.81,.71)*(.69+.46*moss);
    stone=max(stone,.82*smoothstep(.53,.75,pat+.21*(moss-.5)));
   }
   vec3 bedrock=mix(vec3(.35,.334,.31),vec3(.59,.44,.32),smoothstep(.03,.16,C.r-C.b));
   if(detail30>.5&&dist<155.&&stone>.01){
    // World scale and rebase correction keep the strata fixed to the cutting.
    vec2 wall=vec2(stableXZ.y+.34*P.x,-P.y)+.46*vec2(pat-.5,.5-pat);
    vec3 ore=textureLod(granite,wall*.126,max(0.,log2(max(dist,1.)*.112))).rgb;
    float grit=textureLod(granite,wall*.041+vec2(.32,.11),max(0.,log2(max(dist,1.)*.039))).r;
    vec2 tilt=ore.gb-.502;
    vec3 face=normalize(normal+vec3(.34*tilt.x,-tilt.y,tilt.x)*1.65);
    float rough=clamp(.96-.30*ore.r-.28*dampRoad,.42,1.);
    float glint=pow(max(0.,dot(face,normalize(view+sun))),mix(56.,9.,rough));
    vec3 stoneLight=vec3(.63,.69,.79)+vec3(.88,.68,.43)*max(0.,dot(face,sun));
    vec3 mineral=bedrock*(.25+1.17*ore.r+.46*grit)*stoneLight+glint*(1.-rough)*.34;
    bedrock=mix(mineral,bedrock,smoothstep(92.,155.,dist));
   }
   col=mix(col,bedrock*(.54+.67*pat),stone*.98*rockBlend);
   col+=rockBlend*vec3(.08,.073,.042)*pow(max(0.,dot(view,sun)),6.);
  }
  if(sandBlend>.001)col*=mix(1.,.95+.05*sin(P.y*5.+pat*3.)+.04*sin(P.y*13.),sandBlend);
  col*=mix(vec3(1.07,1.,.97),vec3(.32,.39,.60),dusk);
 }
 if(k==23){
  float wave=texture(grain,vec2(P.x*.02+tm*.012,P.z*.15)).r;
  float ripple=texture(grain,vec2(P.x*.042,P.z*.29-tm*.027)).r;
  col=mix(vec3(.045,.333,.356),vec3(.073,.27,.511),smoothstep(21.,108.,abs(P.x)));
  col+=vec3(.12,.16,.21)*(wave+ripple-.72)+vec3(1.,.81,.48)*smoothstep(1.26,1.66,wave+ripple)*(.38+pow(max(0.,dot(r,sun)),5.));
  col+=.17*smoothstep(1.23,1.64,wave+ripple);
  col*=1.-.68*dusk;
 }
 if(k==16||k==19||k==28||k==35){
 vec4 leaf=texture(leaves,vec2((uv.x*(k==35?1.:2.)+(k==35?2.:0.))/3.,uv.y));if(leaf.a<.47)discard;
 vec3 foliage=leaf.rgb;
 if(k==35){
  float daylight=(1.-dusk)*(1.-.88*storm.x);
  foliage=mix(leaf.g*vec3(.62,.8,.55),leaf.rgb,daylight);
  foliage*=vec3(.93,1.06,.91)+vec3(.34,.27,.11)*pow(max(0.,dot(-view,sun)),6.)*daylight;
 }
 if(k==28)foliage=mix(leaf.rgb,vec3(1.52,.62,.81)*leaf.g+vec3(.29,.055,.072),smoothstep(.15,.34,leaf.g));
 col=foliage*C.rgb*mix(vec3(1.08,1.0,.95),vec3(.40,.53,.72)+tokyo31*vec3(.44,.33,.36),dusk);
 }
 if(k==5&&detail30>=0.&&dampRoad>.01){
 vec2 at=gl_FragCoord.xy/viewport;
 float grit=texture(asphalt,uv*2.4).r-.5;
 if(storm.x>.04)grit+=storm.x*(texture(grain,P.xz*.16+tm*.17).r-.5)*.36;
 vec2 puddleUV=uv*.095;
 float pool=smoothstep(.32,.71,texture(grain,puddleUV).r+.09*grit);
 vec2 deform=vec2(grit*.009,grit*.044)*(1.-.55*pool);
 float rim=0.;
 if(storm.x>.04&&dist<37.){
  for(int j=0;j<2;j++){
   vec2 tile=P.xz*(j==0?2.:3.)+float(j)*.31;
   float seed=texture(grain,floor(tile)*.051).r;
   float t=fract(tm*(1.4+.8*seed)+seed*19.);
   vec2 v=fract(tile)-vec2(.24+seed*.49,.71-seed*.43);
   float dr=length(v)-t*.31;
   float ring=(1.-smoothstep(.009,.049,abs(dr)))*(1.-t)*pool*(1.-smoothstep(8.,37.,dist))*storm.x;
   rim+=ring;deform+=normalize(v+.0001)*ring*vec2(.009,.018);
  }
 }
 vec3 reflected=mirror<-.5?texture(reflections,at+deform).rgb:zenith(r)*.53;
 if(detail30>1.5&&mirror<-.5&&dist<42.){
   vec2 stretch=vec2(.0003,.003+.019*(1.-pool))*(.4+f);
   vec3 blur30=.5*(texture(reflections,at+deform+stretch).rgb+texture(reflections,at+deform-stretch).rgb);
   reflected=mix(reflected,blur30,(1.-smoothstep(18.,42.,dist))*.55);
   col*=1.-.095*pool*dampRoad;
 }
 float slick=clamp(dampRoad*(.105+.31*f+.31*pool),0.,.88);
 if(mirror<-.5){
  vec3 bright33=max(vec3(0.),reflected-.42);
  reflected+=bright33*(.46+.37*pool);
  reflected=mix(vec3(dot(reflected,vec3(.21,.72,.07))),reflected,1.12);
 }else if(tokyo31>.0){
  float streak33=pow(.5+.5*sin(P.z*.31+grit*.36+uv.x*1.5),4.);
  reflected+=tokyo31*mix(vec3(.14,.54,.89),vec3(1.,.33,.12),step(0.,uv.x))*streak33*smoothstep(.33,1.95,abs(uv.x))*.48;
 }
 col=mix(col*(1.-.31*dampRoad),reflected,slick)+rim*vec3(.22,.245,.27);
 col+=vec3(1.,.63,.29)*pow(max(dot(r,sun),0.),73.)*dampRoad*.49*(1.-storm.x*.85);
 }
 if(shadePower>.0&&(k==5||k==13)&&mirror<.5){
 vec2 pos=(P.xz-driver.xz+lightSlope*(P.y-driver.y))/40.+.5;
 float fade=1.-smoothstep(.34,.49,max(abs(pos.x-.5),abs(pos.y-.5)));
 vec2 d=vec2(.0018,.0018);
 float occ=texture(shadeMap,pos).r*.36+
 .16*(texture(shadeMap,pos+d).r+texture(shadeMap,pos-d).r+
 texture(shadeMap,pos+vec2(d.x,-d.y)).r+texture(shadeMap,pos+vec2(-d.x,d.y)).r);
 if(detail30>2.5&&fade>.0){
  vec2 spread=d*1.85;
  occ=.68*occ+.08*(texture(shadeMap,pos+vec2(spread.x,0.)).r+texture(shadeMap,pos-vec2(spread.x,0.)).r+texture(shadeMap,pos+vec2(0.,spread.y)).r+texture(shadeMap,pos-vec2(0.,spread.y)).r);
 }
 col*=1.-occ*fade*shadePower;
 }
 float low=exp(-max(0.,P.y-driver.y)*.092);
 float haze=(.00135+.0014*climate.z+.00054*climate.y+.007*mist)*low*smoothstep(18.,122.,dist);
 float fog=1.-exp(-(.00174+.008*mist+haze)*dist-.000002*dist*dist);
 col+=vec3(1.,.54,.26)*pow(max(0.,dot(-view,sun)),16.)*fog*.14*(1.-.74*dusk);
 vec3 airTone=mix(horizon(-view),vec3(.53,.59,.67)*(1.-.53*dusk),mist*.82);
 airTone=mix(airTone,vec3(.794,.874,.964)*(1.-.55*dusk),storm.y*.84);
 airTone=mix(airTone,vec3(.89,.578,.305)*(1.-.57*dusk),storm.z);
 fog=1.-(1.-fog)*exp(-dist*(storm.z*.009+storm.y*.0045));
 if(k!=6&&k!=7&&k!=11&&k!=18&&studio<.5)col*=1.-storm.x*vec3(.215,.151,.094);
 if(tokyo31>.0)airTone=mix(airTone,vec3(.39,.205,.44),tokyo31*(.32+.53*dusk)*(1.-storm.w));
 col=mix(col,airTone,k==27?fog*.68:fog);
 if(solarPower>0.&&mirror<.5){
  if(dist<105.&&k!=6&&k!=7&&k!=11&&k!=18){
   float shade=blocked((P-sunAnchor)*sunAxes)*(1.-smoothstep(76.,105.,dist));
   col*=1.-solarPower*shade*vec3(.37,.31,.21);
  }
  col+=rays(-view,dist)*max(vec3(0.),1.-.94*col)*(k==5?.67:1.);
 }
 if(k==1)col=mix(col,vec3(.86,.91,.97)*lit,broken60.z*smoothstep(.31,.89,n.y));
 if(k==2&&dents.x>.52){vec2 v=modelPos.xy-vec2(.24,.93);float crack=abs(sin(atan(v.y,v.x)*7.+length(v)*9.));col+=vec3(.4)*step(crack,.036);}
 if(k==6&&modelPos.z>1.5&&broken60.w*modelPos.x>.18)col*=.06;
 if(studio<.5&&k!=6&&k!=7&&k!=11&&k!=18)col*=1.-.19*(1.-dusk)*(1.-tunnelLight)*smoothstep(.39,.62,texture(grain,P.xz*.00082+vec2(tm*.004,tm*.001)).r);
 // Wheel-local polar coordinates rotate with the mesh, including reverse.
 // Approximate angular exposure analytically, without sampling the road or body.
 if(wheelFinish.x>0. && modelPos.x>.012){
   vec2 q=modelPos.yz;
   float radius=length(q),r=radius/wheelFinish.x;
   float blur=smoothstep(0.,1.,wheelFinish.z);
   float a=atan(q.y,q.x+.000001);
   float classic=1.-step(.5,wheelFinish.w);
   if(r<1.04){
     float annulus=smoothstep(.18,.34,r)*(1.-smoothstep(.91,1.02,r));
     float arc=.5+.5*cos(a*max(4.,wheelFinish.w)-r*.66);
     float silver=.5+.5*cos(a+1.18);
     vec3 alloy=vec3(.89,.93,1.)*(.25+.21*classic+.07*r)*(.98-.52*dusk-.35*tunnelLight);
     // Preserve the hub and polished rim, smooth the rapidly repeating spokes.
     col=mix(col,alloy*(.82+.24*silver+.15*arc*(1.-blur)),annulus*blur*.76);
     col*=1.+annulus*(1.-blur)*(.34*(silver-.5)+classic*.33*(arc-.5));
     float reach=.045+blur*.58;
     float valve=(1.-smoothstep(.036,.071,abs(r-.865)))*(1.-smoothstep(reach*.45,reach,abs(a)));
     col*=1.-valve*.91*.045/reach;
     float glint=(1.-smoothstep(.04,.10,abs(r-.75)))*(1.-smoothstep(.055,.18+blur*.5,abs(a+.28)));
     col+=vec3(.43,.46,.49)*glint*(1.-.86*blur)*(1.-.66*dusk);
   }else{
     float sidewall=radius/wheelFinish.y;
     float bead=smoothstep(.83,.86,sidewall)*(1.-smoothstep(.89,.92,sidewall));
     float stamp=1.-smoothstep(.09,.22+blur*.57,abs(a-1.8));
     col+=vec3(.19,.185,.17)*bead*stamp*(1.-.85*blur)*(1.-.6*dusk);
   }
 }
 if(rim68>.5&&abs(modelPos.x)>.12&&length(modelPos.yz)<.277)col=mix(col,(rim68<1.5?vec3(.055,.06,.08):rim68<2.5?vec3(.94,.57,.19):rim68<3.5?vec3(.85,.89,.99):vec3(.84,.054,.03))*(.35+col.r),.84);
 if(abs(flash68)>.5&&(flash68>1.5||flash68*modelPos.x>0.)&&abs(modelPos.x)>.595&&abs(modelPos.z)>1.55&&(k==6||k==7||(k==0&&C.r>.87&&C.b<.23)))col=vec3(1.55,.436,.015);
 col+=vec3(.32,.39,.52)*solar60.y;
 result=vec4(col*(k==6||k==7||k==11?1.:1.-.21*dusk*dusk),alpha);
}`);
function texture(slot,name,size,paint,repeat=true,width=size){
 const c=document.createElement('canvas');c.width=width;c.height=size;const g=c.getContext('2d');paint(g,size);
 const handle=gl.createTexture();gl.activeTexture(gl.TEXTURE0+slot);gl.bindTexture(gl.TEXTURE_2D,handle);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 if(!repeat)for(let a of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,a,gl.CLAMP_TO_EDGE);
 gl.generateMipmap(gl.TEXTURE_2D);
 for(let p of [main,sky])if(p.u[name]){gl.useProgram(p.p);gl.uniform1i(p.u[name],slot)}
 return {handle,c}
}
function noise(g,s,fine){
 let im=g.createImageData(s,s);let d=im.data;
 for(let i=0;i<s*s;i++){d[i*4]=fine?rnd()*135+rnd()*87+16:rnd()*255;d[i*4+3]=255}
 g.putImageData(im,0,0)
}
texture(0,'grain',64,(g,s)=>noise(g,s,false));
// R retains the original aggregate. GB encode periodic slopes for mip filtering.
function packRoad(g,size){
 const image=g.getImageData(0,0,size,size),d=image.data;
 const height=(x,y)=>d[4*((y& (size-1))*size+(x& (size-1)))];
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const j=4*(y*size+x);
  d[j+1]=128+.48*(height(x-1,y)-height(x+1,y));
  d[j+2]=128+.48*(height(x,y-1)-height(x,y+1))
 }
 g.putImageData(image,0,0)
}
texture(1,'asphalt',512,(g,s)=>{noise(g,s,true);for(let i=0;i<1600;i++){g.fillStyle='rgba(40,0,0,.14)';g.fillRect(rnd()*s,rnd()*s,1,rnd()*42)}packRoad(g,s)});
texture(2,'windows',512,(g,s)=>{
 g.fillStyle='#002214';g.fillRect(0,0,s,s);
 for(let y=0;y<16;y++)for(let x=0;x<24;x++){
 let on=rnd()<.16?rnd()*.9+.1:0;
 g.fillStyle='rgb('+floor(on*230)+',244,'+floor(155+rnd()*99)+')';
 g.fillRect(x*s/24+1,y*32+2,s/24-2,26);
 g.fillStyle='rgba(0,10,30,.5)';g.fillRect(x*s/24,y*32+2,21,4);
 g.fillRect(x*s/24+10,y*32+2,1,26)
 }});
const labels=['STREET   /   DRIVER','ДУШАНБЕ     ↑     МАРКАЗ','V  /  01        RUSH','SOMON     //     CITY','› › › › › › › ›','‹ ‹ ‹ ‹ ‹ ‹ ‹ ‹','P A M I R    07','T J     •     01','ШОҲРОҲИ ДӮСТӢ','FINISH    //    ФИНИШ','N O V A','T J    0 0 1'];
labels.push('ИСТИҚЛОЛ','КОХИ НАВРӮЗ','ПАРЧАМ','АЗС','МОЙКА','DRIFT ARENA','82 МКР','91 МКР','92 МКР','ХУҶАНД  ↑','ЧОЙХОНА','ВАРЗОБ  ↑');
texture(3,'signs',2048,(g,s)=>{
 paintTokyo31(g);shops33(g);
 for(let i=0;i<labels.length;i++){
 let x=i%2*512,y=floor(i/2)*160;
 g.fillStyle=['#191d29','#126450','#ed5024','#1d283d','#191e2b','#191e2b','#a32b56','#101625','#105d77','#ef5120','#4046a8','#e8e5da'][i]||'#126450';
 g.fillRect(x,y,512,160);g.fillStyle=i===11?'#141924':i===4||i===5?'#ff8a30':'white';g.font='italic 900 '+(i===4||i===5?'132':'80')+'px sans-serif';g.textBaseline='middle';g.textAlign='center';g.fillText(labels[i],x+256,y+82,473)
 }},false);
function panel(m,a,b,c,d,id){
 let x=id%2*.25,y=floor(id/2)*160/2048;
 m.q(a,b,c,d,0xffffff,9,[x+.002,y+.0755,x+.248,y+.002])
}

// Generate a leaf atlas once. The trunk and branch silhouettes are part of each crossed card.
const treeAtlas=texture(4,'leaves',512,(g,s)=>{
 g.strokeStyle='#2a2630';g.lineCap='round';
 function branch(x,y,r,h,w){g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(r,h);g.stroke()}
 branch(256,511,253,264,17);
 let groups=[];
 for(let j=0;j<48;j++){
 let a=j*2.39996,d=sqrt((j+.1)/48),x=256+cos(a)*d*179,y=198+sin(a)*d*128;
 branch(256,360-rnd()*50,x,y,3+rnd()*3);
 groups.push({x,y,l:rnd()*.38+(316-y)*.0025})
 }
 groups.sort((a,b)=>a.l-b.l);
 for(let p of groups){
 for(let j=0;j<310;j++){
 let a=rnd()*TAU,r=sqrt(rnd())*57,x=p.x+cos(a)*r,y=p.y+sin(a)*r;
 let t=clamp(p.l+(p.y-y)/175+rnd()*.21,0,1);
 g.fillStyle='rgb('+floor(15+98*t*t)+','+floor(33+102*t)+','+floor(37+39*t)+')';
 g.beginPath();g.ellipse(x,y,2+rnd()*7,1+rnd()*4,rnd()*PI,0,TAU);g.fill()
 }}
 if(g.canvas)g.drawImage(g.canvas,0,0,512,512,512,0,256,512);
},false,768);
function uploadPoplar(img){
 const g=treeAtlas.c.getContext('2d');
 g.clearRect(512,0,256,512);g.drawImage(img,512,0,256,512);
 gl.activeTexture(gl.TEXTURE0+4);gl.bindTexture(gl.TEXTURE_2D,treeAtlas.handle);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,treeAtlas.c);
 gl.generateMipmap(gl.TEXTURE_2D);gl.activeTexture(gl.TEXTURE0)
}
if(typeof Image!=='undefined'){
 const poplar=new Image();
 poplar.onload=()=>uploadPoplar(poplar);
 poplar.src='poplar.png?v=63'
}
// HDR studio and street probes are packed as fourth-root encoded RGB.
{
 const samples=Uint8Array.from(atob(probeBytes),c=>c.charCodeAt(0));
 gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,512,512,0,gl.RGB,gl.UNSIGNED_BYTE,samples);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 gl.generateMipmap(gl.TEXTURE_2D);gl.useProgram(main.p);gl.uniform1i(main.u.probe,7)
}

// Complete neutral fallback on slow connections. Reuse the same texture object.
const graniteMap=gl.createTexture();
function uploadGranite(img){
 gl.activeTexture(gl.TEXTURE0+15);gl.bindTexture(gl.TEXTURE_2D,graniteMap);
 if(img)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
 else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([128,128,128,255]));
 gl.generateMipmap(gl.TEXTURE_2D);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 gl.activeTexture(gl.TEXTURE0)
}
uploadGranite(null);
gl.useProgram(main.p);gl.uniform1i(main.u.granite,15);
if(typeof Image!=='undefined'){
 const stoneImage=new Image();
 stoneImage.onload=()=>uploadGranite(stoneImage);
 stoneImage.src='granite.png?v=63'
}
