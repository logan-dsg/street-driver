'use strict';
let indoor=0,driverPos=zero,blur=0;
// Legacy atlas columns 0–2 are intact; additional alpha-tested tree species
// use columns 3–6. The exact UV mapping is shared by the sun-depth pass.
const leafUv67=`
bool foliageMat67(int k){return k==16||k==19||k==28||k==35||k==39||k==40||k==41||k==42||(k>=56&&k<=58);}
vec2 leafCoord67(vec2 uv,int k){
 if(k>=56&&k<=58)return vec2((7.+mix(.004,.996,uv.x))/8.,(float(k-56)*170.+mix(1.,169.,uv.y))/512.);
 float part=k==35?2.:k==39?3.:k==40?4.:k==41?5.:k==42?6.:0.;
 float size=(k==16||k==19||k==28)?2.:1.;
 return vec2((part+mix(.003,size-.003,uv.x))/8.,uv.y);
}
`;
const air=leafUv67+`
uniform float detail30;uniform vec3 solar60;uniform float tokyo31;uniform vec4 tintTour58;
uniform vec3 sunDir67;
#define sun sunDir67
uniform sampler2D grain;uniform vec4 climate,storm;
uniform sampler2D sunMap;
uniform mat3 sunAxes;uniform vec3 sunAnchor;uniform float solarPower;
// Standard 24-bit light-space depth, near plane faces the sun. Visibility
// is evaluated against the nearest opaque triangle (foliage is alpha tested).
float shadowCompare(vec2 uv,float depth,float bias){
 return smoothstep(bias,bias+.0012,depth-textureLod(sunMap,uv,0.).r);
}
// Project both the road and scattering volume along the same light ray.
// A single lookup per shaft, outside the integration loop.
uniform vec2 windPhase;
float cloudCover(vec3 point){
 vec2 projected=point.xz-sun.xz*(point.y/max(.22,sun.y));
 return smoothstep(.28,.73,textureLod(grain,projected*.00082+windPhase,0.).r);
}
float blocked(vec3 p){
 vec2 q=p.xy/vec2(110.,68.);

 return shadowCompare(q+.5,.5-p.z/310.,.00135);
}
float surfaceShadow(vec3 p,vec3 n){
 vec2 q=p.xy/vec2(110.,68.);float depth=.5-p.z/310.;
 float bias=.00045+.0014*(1.-abs(dot(n,sun)));
 vec2 px=1./vec2(textureSize(sunMap,0));
 vec2 uv=q+.5;
 float a=shadowCompare(uv+px*vec2(-.65,-.65),depth,bias)
  +shadowCompare(uv+px*vec2(.65,.65),depth,bias);
 if(detail30>2.5)a=.5*(a+shadowCompare(uv+px*vec2(.65,-.65),depth,bias)
  +shadowCompare(uv+px*vec2(-.65,.65),depth,bias));
 return .5*a*(1.-smoothstep(.40,.50,max(abs(q.x),abs(q.y))));
}
// Integrate from camera to the visible surface. Parallel rays to the sun
// share a first-hit depth lookup. Stratify steps to hide sampling bands.
vec3 rays(vec3 rd,float distanceToHit){
 float mu=dot(rd,sun);
 if(solarPower<=0.||mu<.50||distanceToHit<3.)return vec3(0.);
 vec3 start=(eye-sunAnchor)*sunAxes,delta=rd*sunAxes;
 // Stop at the cached frustum edge instead of sampling clamped depth.
 vec2 extent=(vec2(54.8,33.8)-abs(start.xy))/max(abs(delta.xy),vec2(.0001));
 float reach=min(min(distanceToHit,88.),min(extent.x,extent.y));
 if(reach<=0.)return vec3(0.);
 // Bounded, stable sub-step jitter; cloud/terrain shadow boundaries
 // separate narrow illuminated volumes instead of drawing camera sprites.
 float jitter=.18+.64*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 int budget=detail30>2.5?12:6;
 int steps=reach<24.?budget/2:budget;
 float spacing=reach/float(steps),sum=0.,mass=0.;
 for(int i=0;i<12;i++){
  if(i>=steps)break;
  float t=(float(i)+jitter)*spacing;
  vec3 lp=start+t*delta;
  float edge=1.-smoothstep(.36,.5,max(abs(lp.x/110.),abs(lp.y/68.)));
  float visibility=1.-blocked(lp);
  float altitude=max(0.,eye.y-sunAnchor.y+t*rd.y);
  float weight=edge*exp(-.073*altitude-.010*t);
  mass+=weight;
  sum+=visibility*weight;
 }
 // Forward-scattering phase, concentrated toward the sun, plus a low
 // broad lobe. Transmission is exponential and bounded at any step count.
 float phase=.18*smoothstep(.50,.93,mu)+.82*pow(clamp(mu,0.,1.),9.);
 // Reduce the uniform veil in open sky. The lit gaps retain their
 // warmth while dense canopy and cloud banks absorb scattered light.
 float visible=sum/max(.001,mass);
 float transmission=1.-.53*cloudCover(eye+rd*(reach*.39));
 float shafts=mix(.45,1.12,smoothstep(.52,.97,mu))*(.58+.42*visible);
 return vec3(1.,.775,.49)*transmission*shafts*solarPower*phase*(1.-.55*climate.y)*(1.+.42*climate.z)*(1.-exp(-sum*spacing*(.019+.014*storm.w+.023*climate.z)));
}
vec3 horizon(vec3 rd){
 float warmth=pow(max(0.,dot(rd,sun)),5.);
 vec3 skyLine=mix(mix(vec3(.76,.80,.85),vec3(1.,.81,.59),warmth),mix(vec3(.32,.36,.52),vec3(.90,.43,.31),warmth),dusk);
 vec3 local=climate.x*vec3(.69,.84,.98)+climate.y*vec3(1.,.704,.392)+climate.z*vec3(.63,.82,.752)+climate.w*vec3(.56,.847,.994);
 vec3 vanilla=mix(skyLine,local/max(dot(climate,vec4(1.)),.0001),dot(climate,vec4(1.))*.82*(1.-.86*dusk));
 return mix(vanilla,tintTour58.rgb*(1.-.62*dusk),tintTour58.w*.72);
}
vec3 zenith(vec3 rd){
 return mix(horizon(rd),mix(vec3(.20,.40,.66),vec3(.035,.066,.19),dusk),smoothstep(-.025,.55,rd.y));
}
`;
const sky=program(cameraGL+`
out vec2 uv;
void main(){uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;gl_Position=vec4(uv,1.,1.);}`,cameraGL+air+`
in vec2 uv;out vec4 result;uniform float skyTime;uniform sampler2D cloudPanorama67;uniform float cloudReady67;
void main(){
 vec3 r=normalize(cam*vec3(uv/lens,1.));float h=r.y;vec3 col=zenith(r);
 float a=atan(r.x,r.z)/6.2831853;
 // Perspective projection onto a distant cloud layer. A warped, continuous
 // low-frequency field builds billowing banks instead of screen stripes.
 vec2 q=r.xz/(max(h,.02)+.19)*.205+vec2(skyTime*.0009,skyTime*.00027);
 vec2 warps=vec2(texture(grain,q*.43+.17).r,texture(grain,q*.43+.61).r)-.5;
 vec2 w=q+warps*.073;
 float cloud=.50*texture(grain,w*.38).r+.29*texture(grain,w*.89+.27).r+
  .15*texture(grain,w*2.04-.09).r+.06*texture(grain,w*5.04).r;
 float vapor=smoothstep(.455,.65,cloud)*smoothstep(.015,.12,h);
 float rim=smoothstep(.440,.50,cloud)*(1.-smoothstep(.52,.65,cloud));
 float s=distance(r,sun);
 float silver=0.;
 if(detail30>1.5&&h>.02&&dusk<.74){
  vec2 towards=normalize(sun.xz-r.xz*.25+vec2(.001));
  float lightSample=.61*texture(grain,(w+towards*.024)*.38).r+
   .39*texture(grain,(w+towards*.024)*.89+.27).r;
  silver=clamp((cloud-lightSample)*4.3+.2,0.,1.);
 }else silver=1.-smoothstep(.44,.67,cloud);
 vec3 shadowCloud=mix(vec3(.40,.47,.58),vec3(.145,.168,.24),dusk);
 vec3 litCloud=mix(vec3(.94,.92,.86),vec3(.46,.31,.42),dusk);
 vec3 cloudColor=mix(shadowCloud,litCloud,clamp(.22+.66*silver+.14*rim,0.,1.));
 cloudColor+=vec3(.31,.147,.045)*exp(-s*3.3)*rim*(1.-dusk);
 col=mix(col,cloudColor,vapor*.96);
 // A photographic sky-only panorama on the dome, with a narrow wrap blend.
 // Separate dynamic sun, fog, weather and sky brightness remain in the shader.
 if(cloudReady67>.5&&detail30>=0.&&h>-.025){
  float u=fract(a+.615+skyTime*.00016),v=clamp(.915-asin(clamp(h,0.,1.))*.82,.025,.97);
  vec3 px=texture(cloudPanorama67,vec2(u,v)).rgb;
  float seam=1.-smoothstep(.0,.045,min(u,1.-u));
  if(seam>.001)px=mix(px,.5*(texture(cloudPanorama67,vec2(.025,v)).rgb+texture(cloudPanorama67,vec2(.975,v)).rgb),seam);
  float density=clamp((max(px.r,px.g)-px.b+.18)*3.1,0.,1.);
  float sunset=smoothstep(.13,.43,dusk)*(1.-smoothstep(.50,.82,dusk));
  vec3 natural=mix(px,px*vec3(1.16,.92,.72)+vec3(.06,.024,-.012),sunset*.75);
  natural=mix(natural,natural*vec3(.16,.22,.37),smoothstep(.48,.92,dusk));
  natural=mix(natural,horizon(r),1.-smoothstep(.005,.105,h));
  float useSky=smoothstep(-.022,.045,h)*(.93-.22*storm.w);
  col=mix(col,natural,useSky);
  vapor=mix(vapor,density,useSky);cloud=mix(cloud,density,useSky);
 }

 float sunVisible=1.-.93*vapor;
 col+=vec3(1.,.63,.29)*(.13*exp(-s*6.5)+.27*exp(-s*21.))*(1.-.72*dusk)*(1.-.46*vapor)
  +vec3(1.,.92,.73)*sunVisible*(1.-smoothstep(.013,.018,s));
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
   
   float snow=smoothstep(.128,.232,h+.092*(scree-.5)+.058*(crag-.56)+.022*sin(x*61.+h*48.));
   vec3 alpine=mix(rock,vec3(.82,.913,1.)*(.74+.31*crag),snow*(1.-.72*climate.x*(1.-storm.y)));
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
 col+=rays(r,88.)*(1.-.76*col);
 col=max(col,vec3(0.));
 col-=.36*max(col-.91,0.)*smoothstep(.018,.074,s);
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
uniform mat3 basis;uniform vec4 wheelFinish;uniform vec4 style68,dim68;uniform vec3 planeNormal;uniform float rockOrigin;uniform float flash68,rim68;uniform vec4 broken60;uniform vec4 dents;uniform float rotorHeat;uniform sampler2D localMap;uniform float useLocal;uniform sampler2D shadeMap;uniform float casting,shadePower,freeway;uniform vec2 lightSlope;uniform sampler2D probe;uniform float studio;uniform float vinyl,damage,mirror,dampRoad,mist,coat,tint;uniform vec2 viewport;uniform sampler2D reflections;
uniform mat3 beamFrame;uniform vec3 beamPower;uniform vec3 paint,driver;uniform float brake,boost,tm,tunnelLight,speed;uniform sampler2D tags62;uniform float slot62;uniform vec3 pave63;uniform sampler2D signs,windows,asphalt,leaves,granite;
// A padded 4x4 atlas shares the existing granite texture unit (WebGL2 minimum 16).
// Distance-based LOD avoids sampling a neighbouring padded cell at long range.
vec3 worldMaterial69(float tile,vec2 coords,float dist69){
 vec2 cell=vec2(mod(tile,4.),floor(tile*.25));
 vec2 st=(cell*256.+8.+fract(coords)*240.)/1024.;
 float lod=clamp(log2(max(1.,dist69*.10)),0.,5.);
 return textureLod(granite,st,lod).rgb;
}
void main(){
 if(casting>.5){result=vec4(1.);return;}
 if(broken60.x*modelPos.z>2.12&&modelPos.y<.45)discard;
 if(broken60.y*modelPos.x>1.03&&modelPos.y>.75&&abs(modelPos.z)<1.38)discard;
 vec3 n=normalize(N+vec3(.000001)),view=eye-P;float dist=length(view);view/=dist;
 vec3 r=reflect(-view,n);float f=clamp(1.-abs(dot(n,view)),0.,1.);float ndl=max(0.,dot(n,sun));
 float light=1.-tunnelLight*.83;
 int k=int(T.z+.5);
 float sunShade=0.;
 if(solarPower>0.&&mirror<.5&&dist<113.&&k!=6&&k!=7&&k!=8&&k!=10&&k!=11&&k!=17&&k!=18&&k!=27&&k!=38&&k!=43&&k!=44&&k!=45)
  sunShade=surfaceShadow((P-sunAnchor)*sunAxes,n)*(1.-smoothstep(82.,113.,dist))*solarPower;
 vec3 lit=mix(vec3(.64,.72,.84),vec3(.36,.455,.72),dusk)*(.70+.30*n.y)
  +vec3(1.,.78,.52)*ndl*(.88-.67*dusk)*light*(1.-sunShade*.82);
 vec3 col=C.rgb*lit;float alpha=C.a;
 if(mirror>0.5&&(k==5||k==13||dot(P-driver,planeNormal)<-.06))discard;vec2 uv=T.xy;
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
  if(k==2&&abs(dim68.w-1.421)<.0001&&modelPos.z<-.80&&modelPos.y>.86&&dist<16.&&detail30>.5){
   // VAZ rear glass: an inexpensive local-space transmission proxy driven
   // by the actual inspection cabin's rear bench, seats and headrest sizes.
   // It preserves opaque GPU ordering without hiding the entire cabin in
   // an environment-map mirror. Offset changes naturally with orbit angle.
   vec3 insideRay=(-view)*basis;
   if(insideRay.z>.15){
    float t=max(0.,(-.065-modelPos.z)/insideRay.z);
    vec2 point=modelPos.xy+t*insideRay.xy;
    float seatX=abs(abs(point.x)-.358);
    float seatBack=1.-smoothstep(.0,.025,max(seatX-.238,abs(point.y-.719)-.245));
    float cushion=1.-smoothstep(.0,.020,max(seatX-.118,abs(point.y-.997)-.063));
    vec2 ahead=modelPos.xy+max(0.,(.18-modelPos.z)/insideRay.z)*insideRay.xy;
    float head=1.-smoothstep(.87,1.04,length((ahead-vec2(-.358,1.134))/vec2(.093,.125)));
    vec2 farWindow=modelPos.xy+max(0.,(1.02-modelPos.z)/insideRay.z)*insideRay.xy;
    float outside=(1.-smoothstep(.56,.65,abs(farWindow.x)))*smoothstep(.87,.98,farWindow.y)*(1.-smoothstep(1.25,1.34,farWindow.y));
    float openCabin=.16+.60*outside+.18*smoothstep(.91,1.28,modelPos.y);
    vec3 cabin=mix(vec3(.112,.124,.123),vec3(.29,.32,.32)+zenith(normalize(-view+vec3(0.,.20,0.)))*.20,openCabin);
    cabin*=.86+.14*smoothstep(.89,1.33,modelPos.y);
    vec3 cloth=vec3(.052,.059,.061)*(.76+.42*texture(grain,point*1.1).r);
    cabin=mix(cabin,cloth,max(seatBack,cushion));
    cabin=mix(cabin,vec3(.047,.038,.031),head);
    float lowerShelf=1.-smoothstep(.91,.99,modelPos.y);
    cabin=mix(cabin,vec3(.026,.031,.037),lowerShelf*.88);
    float reflectance=.17+.63*pow(f,4.);
    vec3 glazing=mix(cabin*(1.-.54*dusk)*clamp(1.12-.16*tint,.35,1.),reflected*.62+vec3(.022,.035,.047),reflectance);
    float heater=(1.-smoothstep(.026,.075,abs(fract(modelPos.y*29.)-.5)))*(1.-smoothstep(6.,13.,dist));
    glazing=mix(glazing,glazing*vec3(.75,.63,.49),heater*.38);
    float viewBlend=smoothstep(.15,.48,insideRay.z)*(1.-smoothstep(12.,16.,dist));
    col=mix(col,glazing,viewBlend);
   }
  }
  // Compress bright paint as a single colour before bloom. Independent
  // channel clipping otherwise shifts orange paint towards yellow.
  if(k==1&&studio<.5){
   float peak=max(col.r,max(col.g,col.b));
   float excess=max(peak-.56,0.);
   col*=1.-(1.-dusk)*excess*excess/((excess+.40)*max(.001,peak));
  }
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
  // A metre-scale aggregate layer stays locked to road coordinates;
  // lane position/width UVs below are not changed.
  vec2 grainUV=uv*vec2(2.6,5.2);
  vec3 aggregate=texture(asphalt,grainUV).rgb;float noise=aggregate.r;
  if(detail30<0.){
   // One asphalt sample, with a cheap grazing-angle sheen in rain.
   col=mix(vec3(.225,.229,.239),vec3(.087,.095,.135),dusk)*(.62+.84*noise);
   if(freeway>.5){
    float edge=smoothstep(pave63.y-2.26,pave63.y-.34,abs(uv.x*4.));
    if(pave63.x>1.5)col=vec3(.51,.339,.207)*(.62+noise*.49)*(1.-.64*dusk);
    col=mix(col,vec3(.8,.875,.94)*(.72+.37*noise)*(1.-dusk*.61),climate.x*edge);
    col+=vec3(.34,.151,.054)*climate.y*edge;
   }
   col*=1.-dampRoad*.14;
   col+=vec3(.09,.119,.16)*f*f*(.30+.70*dampRoad);
   col*=1.-.34*tunnelLight;
  }else{
  vec2 stableRoad=vec2(P.x,P.z+rockOrigin);
  float stain=texture(grain,stableRoad*.013).r;
  float lane=abs(fract(uv.x*1.5+.5)-.5);float occ=smoothstep(0.,.13,1.-abs(uv.x*.4));
  float tyre=smoothstep(.095,.18,abs(lane-.225));
  // Diffuse mineral aggregate is retained even when a wet film forms.
  col=mix(vec3(.213,.218,.225),vec3(.080,.095,.136),dusk)*(noise*.91+stain*.29+.29+.11*tyre);
  if(detail30>.5){
   vec3 scan69=worldMaterial69(0.,stableRoad*.39,dist);
   float contrast69=dot(scan69,vec3(.299,.587,.114));
   col*=mix(1.,.53+1.20*contrast69,1.-smoothstep(23.,84.,dist));
  }
  float puddle=smoothstep(.53,.73,texture(grain,stableRoad*.019).r*.72+texture(grain,stableRoad*.066).r*.28)*dampRoad;
  col=mix(col,zenith(r)*(.43-.19*dusk),puddle*(.06+.12*f*f));
  col*=.91+.14*texture(asphalt,grainUV*2.7).r;
 // Dielectric microfacet BRDF. Road roughness follows aggregate and water film.
 if(detail30>1.5&&dist<70.&&pave63.x<1.5){
  float film=clamp(.52*dampRoad+.48*puddle,0.,1.);
  float rough=mix(.64+.21*noise,.26+.21*noise,film);
  // Stagger repairs in world space. Worn tar is smoother than loose grit.
  vec2 segment=stableRoad*vec2(.29,.18);
  float pick=textureLod(grain,(floor(segment)+.5)/64.,0.).r;
  vec2 cut=abs(fract(segment)-.5)+.042*(noise-.5);
  float repairMask=(1.-smoothstep(.30,.34,max(cut.x,cut.y)))*smoothstep(.84,.94,pick);
  float falloff=1.-smoothstep(20.,54.,dist);
  float fissure=abs(fract(stableRoad.y*.107+.06*stableRoad.x+.085*stain+.016*noise)-.5);
  float split=(1.-smoothstep(.0008,.008+fwidth(fissure),fissure))*smoothstep(.35,.64,stain);
  col*=1.-falloff*(repairMask*.17+split*.40);
  rough=max(.21,rough-.105*repairMask*falloff);
  vec2 tilt=(aggregate.gb-vec2(128./255.))*(.78-.38*film);
  vec3 micro=normalize(vec3(tilt.x,1.,tilt.y)+vec3(n.x,0.,n.z)*sign(n.y));
  vec3 halfway=normalize(view+sun+vec3(.00001));
  float nv=max(.01,dot(micro,view)),nl=max(0.,dot(micro,sun));
  float nh=max(0.,dot(micro,halfway)),a2=rough*rough*rough*rough;
  float den=nh*nh*(a2-1.)+1.;
  float D=a2/(3.14159*den*den);
  float g=(rough+1.)*(rough+1.)*.125;
  float F=.04+.96*pow(1.-clamp(dot(view,halfway),0.,1.),5.);
  float spec=D*F*nl/(4.*mix(nv,1.,g)*mix(nl,1.,g));
  float specDetail=texture(grain,stableRoad*vec2(.046,.023)+.127).r;
  float wetSpec=.24+.76*smoothstep(.36,.67,.60*specDetail+.24*stain+.16*noise);
  col+=vec3(1.,.77,.47)*(.39*spec/(spec+.28))*wetSpec*light*(1.-dusk)*(1.-storm.x*.8)
    *(1.-sunShade*.92)*(1.-smoothstep(44.,70.,dist));
 }
 float wear=pave63.x<0.?1.-C.r:min(1.,pave63.x);
 if(freeway>.5&&wear>.001){
  float crack=abs(texture(grain,uv*.59).r-.51);
  col*=mix(1.,.83+.26*noise-.23*(1.-smoothstep(.0,.025,crack)),wear);
  if(pave63.x>1.5)col=mix(col,vec3(.51,.339,.207)*(.62+noise*.49)*(1.-.64*dusk),.78);
  }
  float sheen=pow(max(dot(r,sun),0.),19.)*light*(1.-.6*dusk);
  col+=vec3(1.,.68,.38)*sheen*(.022+stain*.065+noise*.12)*(1.-sunShade*.92);
  col+=vec3(.08,.101,.154)*f*f;
  col*=.60+.40*occ;
  float side=abs(uv.x)*.4;
  if(freeway>.5){
   float edge=smoothstep(pave63.y-2.26,pave63.y-.34,abs(uv.x*4.)+.62*stain);
   col=mix(col,vec3(.8,.875,.94)*(.72+.37*noise)*(1.-dusk*.61),climate.x*edge);
   col+=vec3(.34,.151,.054)*climate.y*edge;
   if(climate.x*storm.y>.02){
    float wheel=fract((uv.x*4.+pave63.y)/max(2.6,pave63.z));
    float tracks=smoothstep(.055,.17,min(abs(wheel-.26),abs(wheel-.74)));
    float powder=climate.x*storm.y*tracks*(.18+.28*stain);
    col+=vec3(.83,.92,1.)*powder*smoothstep(.73,.91,noise)*light*(1.-sunShade)*(1.-dusk)*.44;
    col=mix(col,vec3(.54,.63,.73)*(.73+.36*noise)*(1.-.53*dusk),powder);
   }
   col*=1.-climate.z*.19*smoothstep(.35,.75,stain);
   float wheelPath=abs(abs(mod(uv.x*4.,pave63.z)-.5*pave63.z)-.88);
   float scuff=(1.-smoothstep(.08,.51,wheelPath))*(.11+.1*stain);
   float cut=abs(mod(stableRoad.y+.015*noise,30.)-15.);
   float seam=1.-smoothstep(.016,.034+fwidth(P.z),cut);
   col*=1.-scuff-.29*seam*(1.-smoothstep(8.,47.,dist));
   float poolLight=pow(.5+.5*cos(stableRoad.y*.2617994),3.)*exp(-.084*pow(abs(abs(uv.x*4.)-pave63.y+3.03),2.));
   col+=vec3(.22,.131,.058)*poolLight*(.24+dusk)*(.63+.5*noise);
   col*=1.-.37*(1.-dot(climate,vec4(1.)))*(1.-smoothstep(5.7,9.3,abs(mod(P.z+120.,360.)-316.)))*(1.-.72*dusk);
  }
  float trees=smoothstep(.48,.82,texture(grain,uv*.16).r);
  col*=1.-.25*trees*smoothstep(.28,.87,side)-.15*smoothstep(.2,.96,side)*(.5+.5*sin(uv.y*1.83));
  if(tokyo31>.0){
   float band=sin(stableRoad.y*.47+sign(uv.x)*1.8);
   vec3 neon=mix(vec3(.03,.29,.59),vec3(.65,.025,.31),.5+.5*band);
   col+=tokyo31*neon*smoothstep(.17,.94,side)*(.36+.64*dusk)*(.32+.64*dampRoad)*(.28+.72*noise)*abs(band);
  }
  if(detail30>.5){
   float grit33=texture(asphalt,grainUV*1.63).r;
   float relief=dot(aggregate.gb-vec2(128./255.),normalize(sun.xz+vec2(.0001)));
   col*=1.+((grit33-.5)*.60+.36*relief+.19*(noise-.5))*(1.-smoothstep(8.,42.,dist));
   float joint33=abs(fract(uv.x*4./max(2.6,pave63.z))-.5);
   col+=vec3(.12,.13,.15)*smoothstep(.47,.493,joint33)*pow(.5+.5*cos(P.z*1.04719755),32.)*(1.-smoothstep(9.,48.,dist));
  }
  // No artificial alternating road shadows when the sun map is active.
  float shadowFactor=smoothstep(.17,.84,texture(grain,stableRoad*.028).r);
  col*=mix(.90+.10*shadowFactor,1.,solarPower);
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
  if(k==6&&dist<12.&&detail30>1.5&&abs(modelPos.x)>.43&&modelPos.z>1.6){
   float prism=modelPos.x*305.+modelPos.y*18.;
   float facets=cos(prism)*(1.-smoothstep(.65,3.,fwidth(prism)));
   col*=.95+.05*facets;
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
 }else if(k==38){
  float across=pow(max(0.,1.-abs(uv.x*2.-1.)),1.65);
  float breakup=.40+.60*texture(grain,vec2(P.x*7.,(P.z+rockOrigin)*1.2)).r;
  alpha*=across*breakup;col=C.rgb;
 }else if(k==47){
 float across=1.-smoothstep(.06,1.,abs(uv.x*2.-1.));
 float along=sin(3.14159*uv.y);
 float bubbles=.45+.55*texture(grain,uv*vec2(.6,3.8)+vec2((P.z+rockOrigin)*.013,tm*.018)).r;
 alpha*=across*along*bubbles;col=C.rgb*(1.-.43*dusk);
 }else if(k==46){
 // Retroreflective road furniture: readability at dusk and night, no
 // independent light source, and no change to collision geometry.
 float retro=pow(max(0.,abs(dot(n,view))),5.)*exp(-dist*.026);
 col=C.rgb*(.77+.23*(1.-dusk)+dusk*.42*retro);
 }else if(k==43||k==44){
  vec2 q=uv*2.-1.;
  float taper=k==43?.94-.72*abs(q.y):.88-.40*abs(q.y);
  float outline=k==43?abs(q.x)/max(.14,taper):length(vec2(q.x/(taper+.015),q.y));
  float mask=(1.-smoothstep(.86,1.,outline))*(1.-smoothstep(.88,1.,abs(q.y)));
  alpha*=mask;
  float vein=k==43?1.-smoothstep(.018,.095,abs(q.x)):0.;
  col=C.rgb*(.79+.21*(1.-q.y)*.5+.18*vein);
 }else if(k==45){
  // A transparent soft-coverage plume with world-stable turbulence.
  vec2 q=uv*2.-1.;
  float radial=1.-smoothstep(.12,1.,length(q));
  float turbulence=texture(grain,uv*.81+vec2((P.z+rockOrigin)*.014+tm*.012,P.x*.033)).r;
  alpha*=radial*radial*(.40+.60*turbulence);
  col=C.rgb*(.83+.27*turbulence);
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
 }else if(k==36){
  // Galvanised road furniture: micro-pitted zinc, directional brushed
  // highlights and a restrained cool sky reflection, never chrome paint.
  vec2 railUV=vec2(P.z+rockOrigin,P.y+P.x*.23);
  float zinc=texture(asphalt,railUV*2.1).r;
  float mottled=texture(grain,railUV*.062).r;
  vec3 base=C.rgb*(.72+.34*zinc+.13*mottled);
  float halfSpec=pow(max(0.,dot(n,normalize(view+sun+vec3(.0001)))),19.+zinc*17.);
  float edgeShine=.12+.20*pow(f,3.);
  col=base*lit*(.83+.12*mottled)+zenith(r)*edgeShine*(1.-dusk*.51);
  col+=vec3(1.,.82,.55)*halfSpec*(.67+.26*dampRoad)*light*(1.-sunShade*.9)*(1.-dusk);
 }else if(k>=48&&k<=55){
  float tile=k==48?8.:k==49?9.:k==50?10.:k==51?11.:k==52?12.:k==53?13.:k==55?14.:15.;
  // Explicit face UV for architectural textures, world scale for stone/bark.
  vec2 masonry69=vec2(P.z+rockOrigin+.35*P.x,-P.y);
  vec2 tex69=k<=51?vec2(uv.x,-uv.y):k==55?vec2(P.x,P.z+rockOrigin)*.16:masonry69*(k==53?.48:.21);
  vec3 albedo69=worldMaterial69(tile,tex69,dist);
  col=albedo69*(k==55?mix(vec3(1.),C.rgb,.30):C.rgb)*(lit*.88+vec3(.17,.155,.135)*(1.-dusk*.68));
  if(k==50){
   float warm69=max(0.,albedo69.r-albedo69.b);
   col+=albedo69*smoothstep(.15,.52,warm69)*(.40+.94*dusk);
   col+=zenith(r)*.17*pow(f,3.);
  }
  if(k==49)col+=albedo69*.13*ndl;
 }else if(k==37){
  // Pylons/cafe stone and retaining-wall concrete: water runoff and pore
  // texture remain world-anchored after coordinates are periodically rebased.
  vec2 masonry=vec2(P.z+rockOrigin+.67*P.x,P.y);
  float wear37=texture(grain,masonry*.083).r;
  float pores=texture(asphalt,masonry*.71).r;
  float runoff=texture(grain,masonry*vec2(.34,.016)).r;
  col=C.rgb*lit*(.69+.47*pores+.19*wear37);
  col*=1.-.18*smoothstep(.32,.82,runoff)*(.38+.62*dampRoad);
  col+=vec3(.055,.053,.043)*ndl*(1.-dusk)*(1.-sunShade);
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
    vec3 ore=worldMaterial69(1.,wall*.126,dist);
    float grit=worldMaterial69(1.,wall*.041+vec2(.32,.11),dist).r;
    vec2 tilt=ore.gb-.502;
    vec3 face=normalize(normal+vec3(.34*tilt.x,-tilt.y,tilt.x)*1.65);
    float rough=clamp(.96-.30*ore.r-.28*dampRoad,.42,1.);
    float glint=pow(max(0.,dot(face,normalize(view+sun))),mix(56.,9.,rough));
    vec3 stoneLight=vec3(.55,.63,.73)+vec3(1.,.75,.49)*max(0.,dot(face,sun))*(1.-sunShade*.85);
    vec3 mineral=bedrock*(.29+1.04*ore.r+.36*grit)*stoneLight+glint*(1.-rough)*.26*(1.-sunShade);
    float vein=abs(fract(wall.y*.53+wall.x*.18+pat*.17+grit*.08)-.5);
    float joint=(1.-smoothstep(.003,.032+fwidth(vein),vein))*smoothstep(.2,.65,pat);
    float moss=smoothstep(.45,.71,grit*.6+pat*.4)*(1.-climate.y)*(1.-storm.y)*(.19+.35*dampRoad);
    mineral=mix(mineral,mineral*vec3(.53,.85,.38),moss);
    mineral*=1.-.39*joint*(1.-smoothstep(35.,95.,dist));
    bedrock=mix(mineral,bedrock,smoothstep(92.,155.,dist));
   }
   col=mix(col,bedrock*(.54+.67*pat),stone*.98*rockBlend);
   col+=rockBlend*vec3(.08,.073,.042)*pow(max(0.,dot(view,sun)),6.);
  }
  if(sandBlend>.001){
   float grain67=texture(grain,stableXZ*.081+vec2(P.y*.047,0.)).r;
   float band67=.94+.08*sin(P.y*2.1+pat*3.)+.04*sin(P.y*13.);
   col*=mix(1.,band67*(.86+.28*grain67),sandBlend);
   float earth=dot(col,vec3(.33,.50,.17));
   col=mix(col,vec3(earth*1.22,earth*.97,earth*.74),.19*sandBlend);
   if(detail30>1.5&&dist<140.){
    float grit67=worldMaterial69(2.,vec2(stableXZ.y+.42*P.x,-P.y)*.09,dist).r;
    col*=mix(1.,.76+.47*grit67,sandBlend*(1.-smoothstep(85.,140.,dist)));
   }
  }
  if(detail30>.5&&dist<240.){
   vec2 ground69=stableXZ*.19;
   vec2 wall69=vec2(stableXZ.y+.34*P.x,-P.y)*.15;
   float slope69=1.-smoothstep(.40,.86,abs(normal.y));
   float texture69=1.-smoothstep(140.,240.,dist);
   if(k==21||(k==30&&C.r>C.g*1.17&&C.b<C.r*.80&&climate.w<.4)){
    vec3 sandy69=worldMaterial69(3.,ground69*.62,dist);
    vec3 strata69=worldMaterial69(2.,wall69,dist);
    vec3 mineral69=mix(sandy69,strata69,max(slope69,k==21?.84:0.));
    col=mix(col,mineral69*(.56+.64*lit)*(1.-sunShade*.72),texture69*.83);
   }else if(k==30){
    float green69=smoothstep(.012,.13,C.g-C.r);
    float snow69=smoothstep(.62,.85,C.b)*smoothstep(-.02,.16,C.b-C.r+.04);
    float tile69=green69>.25?(climate.z>.25?5.:7.):3.;
    tile69=snow69>.30?6.:tile69;
    vec3 env69=worldMaterial69(tile69,ground69*.77,dist);
    if(rockBlend*slope69>.05)env69=mix(env69,worldMaterial69(1.,wall69,dist),rockBlend*slope69);
    float strength69=clamp(max(green69,max(snow69,rockBlend)),0.,1.);
    col=mix(col,env69*(.65+.57*lit)*(1.-sunShade*.69),texture69*(.22+.68*strength69));
   }else if(k==20)col=mix(col,worldMaterial69(1.,wall69,dist)*(.63+.67*lit),texture69*.70);
  }
  col*=mix(vec3(1.07,1.,.97),vec3(.32,.39,.60),dusk);
  if(k==30&&climate.x>.01){
   float powder=climate.x*(.32+.68*storm.y);
   float settled=(.45+.55*smoothstep(.18,.89,abs(normal.y)))*(.72+.28*pat);
   vec3 snowCover=vec3(.76,.83,.89)*(.77+.25*max(0.,dot(normal,sun)))*(1.-.52*dusk);
   col=mix(col,snowCover,powder*settled*.52);
  }
 }
 if(k==23){
  vec2 waterUV=vec2(P.x,P.z+rockOrigin);
  vec2 q1=waterUV*vec2(.034,.116)+vec2(tm*.011,-tm*.025);
  vec2 q2=waterUV*vec2(.086,.236)+vec2(-tm*.019,-tm*.044);
  float wave=texture(grain,q1).r,ripple=texture(grain,q2).r;
  float crest=.66*wave+.34*ripple;
  vec3 deep=mix(vec3(.035,.20,.225),vec3(.052,.27,.315),crest);
  vec3 wr=normalize(r+vec3((ripple-.5)*.21,.11*(crest-.5),(wave-.5)*.18));
  float fres=.04+.59*pow(f,3.);
  col=mix(deep,zenith(wr)*(.67-.25*dusk),fres);
  float foamy=smoothstep(.65,.84,crest)*(.23+.72*(1.-climate.w));
  col=mix(col,vec3(.72,.85,.88)*(1.-.48*dusk),foamy*.66);
  col+=vec3(1.,.79,.45)*pow(max(0.,dot(wr,sun)),34.)*light*(1.-dusk)*(1.-sunShade);
  col*=1.-.62*dusk;
 }
 if(foliageMat67(k)){
 vec4 leaf=texture(leaves,leafCoord67(uv,k));if(leaf.a<.47)discard;
 vec3 foliage=leaf.rgb;
 if(k==35){
  float daylight=(1.-dusk)*(1.-.88*storm.x);
  foliage=mix(leaf.g*vec3(.62,.8,.55),leaf.rgb,daylight);
  float transmission=pow(max(0.,dot(-view,sun)),3.)*daylight;
  foliage*=vec3(.89,1.03,.86)+vec3(.52,.34,.13)*transmission;
  foliage+=leaf.rgb*vec3(.21,.16,.032)*transmission*(1.-sunShade*.7);
 }
 if(k==28)foliage=mix(leaf.rgb,vec3(1.52,.62,.81)*leaf.g+vec3(.29,.055,.072),smoothstep(.15,.34,leaf.g));
 float backlight=pow(max(0.,dot(-view,sun)),4.)*(1.-dusk)*(1.-.64*storm.x);
 col=foliage*C.rgb*mix(vec3(1.04,1.03,.86),vec3(.37,.51,.72)+tokyo31*vec3(.44,.33,.36),dusk);
 col+=foliage*C.rgb*vec3(.38,.27,.07)*backlight*(1.-sunShade*.67);
 col*=.86+.14*abs(n.y)+.15*ndl;
 if(k==39)col*=vec3(1.10,1.12,1.15);
 else if(climate.x*storm.y>.01)col=mix(col,vec3(.66,.74,.81)*(1.-.50*dusk),climate.x*storm.y*smoothstep(.10,.80,1.-uv.y)*.38);
 }
 if(k==5&&detail30>=0.&&dampRoad>.01){
 vec2 at=gl_FragCoord.xy/viewport;
 vec2 roadPos=vec2(P.x,P.z+rockOrigin);
 vec3 textureRoad=texture(asphalt,uv*vec2(2.6,5.2)).rgb;
 float grit=textureRoad.r-.5;
 if(storm.x>.04)grit+=storm.x*(texture(grain,roadPos*.16+tm*.17).r-.5)*.36;
 float wetPatch=.66*texture(grain,roadPos*.017).r+.34*texture(grain,roadPos*.057).r;
 float pool=smoothstep(.43,.70,wetPatch+.06*grit);
 vec2 deform=(textureRoad.gb-vec2(128./255.))*vec2(.010,.029)*(1.-.78*pool);
 float rim=0.;
 if(storm.x>.04&&dist<37.){
  for(int j=0;j<2;j++){
   vec2 tile=roadPos*(j==0?2.:3.)+float(j)*.31;
   float seed=texture(grain,floor(tile)*.051).r;
   float t=fract(tm*(1.4+.8*seed)+seed*19.);
   vec2 v=fract(tile)-vec2(.24+seed*.49,.71-seed*.43);
   float dr=length(v)-t*.31;
   float ring=(1.-smoothstep(.009,.049,abs(dr)))*(1.-t)*pool*(1.-smoothstep(8.,37.,dist))*storm.x;
   rim+=ring;deform+=normalize(v+.0001)*ring*vec2(.009,.018);
  }
 }
 vec3 reflected=mirror<-.5?texture(reflections,clamp(at+deform,vec2(.002),vec2(.998))).rgb:zenith(r)*.53;
 if(detail30>1.5&&mirror<-.5&&dist<68.){
   // Rough-surface blur is intentionally anisotropic: the elongated sun
   // glint survives, while whole trees or bridge cables no longer appear
   // as sharp mirror images across normal (non-puddle) asphalt.
   vec2 stretch=vec2(.002+.006*(1.-pool),.017+.045*(1.-pool))*(.52+f);
   vec3 broad=texture(reflections,at+deform+stretch).rgb+texture(reflections,at+deform-stretch).rgb;
   vec3 blur30=(broad+texture(reflections,at+deform+vec2(-stretch.x,stretch.y)).rgb
     +texture(reflections,at+deform+vec2(stretch.x,-stretch.y)).rgb)*.25;
   reflected=mix(reflected,blur30,(1.-smoothstep(38.,68.,dist))*(.88-.30*pool));
   col*=1.-.07*pool*dampRoad;
 }
 float slick=clamp(dampRoad*(.08+.24*pow(f,1.25)+.39*pool),0.,.64);
 if(mirror<-.5){
  vec3 bright33=max(vec3(0.),reflected-.30);
  reflected+=bright33*(.26+.28*pool+.30*tokyo31*dusk);
  reflected=mix(vec3(dot(reflected,vec3(.21,.72,.07))),reflected,.99+.14*pool);
 }else if(tokyo31>.0){
  float streak33=pow(.5+.5*sin(P.z*.31+grit*.36+uv.x*1.5),4.);
  reflected+=tokyo31*mix(vec3(.14,.54,.89),vec3(1.,.33,.12),step(0.,uv.x))*streak33*smoothstep(.33,1.95,abs(uv.x))*.48;
 }
 col=mix(col*(1.-.25*dampRoad),reflected,slick)+rim*vec3(.15,.17,.20);
 // Narrow bright sparkles are modulated by aggregate and lit visibility.
 float sparkle=pow(max(dot(r,sun),0.),36.+textureRoad.r*26.);
 float shinePatch=.26+.74*smoothstep(.35,.67,.66*wetPatch+.34*textureRoad.r);
 col+=vec3(1.,.72,.39)*sparkle*dampRoad*(.14+.42*textureRoad.r)*shinePatch*(1.-storm.x*.85)*(1.-sunShade);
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
 // Evaluate the twin headlamp footprint on the visible geometry.
 if(mirror<.5&&beamPower.x+beamPower.y>0.&&dist<72.&&(k==5||k==13||k==36||k==37||k==9||k==26||k==0||k==20)){
  vec3 localLight=(P-driver)*beamFrame;
  float z=localLight.z-1.95;
  if(z>.0&&z<beamPower.z){
   float width=.32+.19*z;
   vec2 dx=(localLight.x+vec2(.78,-.78))/width;
   vec2 lamps=clamp(1.-dx*dx,0.,1.);
   float dy=(localLight.y-.64+.035*z)/(.22+.09*z);
   float cutoff=1.-smoothstep(.31,.65,dy);
   float amount=dot(lamps*lamps,beamPower.xy)*cutoff*max(0.,1.-dy*dy)*(1.-smoothstep(4.,beamPower.z,z));
   col+=vec3(.75,.85,1.)*amount*(1.-clamp(col,0.,1.))*(k==9||k==26||k==36?.53:.20);
  }
 }
 float low=exp(-max(0.,P.y-driver.y)*.092);
 float haze=(.00135+.0038*climate.z+.00054*climate.y+.007*mist)*low*smoothstep(18.,122.,dist);
 float fog=1.-exp(-(.00174+.008*mist+haze)*dist-.000002*dist*dist);
 col+=vec3(1.,.54,.26)*pow(max(0.,dot(-view,sun)),16.)*fog*.14*(1.-.74*dusk);
 vec3 airTone=mix(horizon(-view),vec3(.53,.59,.67)*(1.-.53*dusk),mist*.82);
 airTone=mix(airTone,vec3(.794,.874,.964)*(1.-.55*dusk),storm.y*.84);
 airTone=mix(airTone,vec3(.89,.578,.305)*(1.-.57*dusk),storm.z);
 if(studio<.5&&detail30>.5&&dist>15.){
  float twilight=smoothstep(.09,.29,dusk)*(1.-smoothstep(.46,.71,dusk));
  float valley=clamp(climate.x+climate.z+mist,0.,1.)*(1.-tunnelLight);
  float groundMist=valley*twilight*smoothstep(15.,120.,dist)*exp(-abs(P.y-driver.y)*.092);
  float backlit=pow(max(0.,dot(-view,sun)),6.);
  airTone=mix(airTone,vec3(1.,.702,.412),twilight*backlit*.57);
  fog+=groundMist*.32*(1.-fog);
 }
 fog=1.-(1.-fog)*exp(-dist*(storm.z*.009+storm.y*.0045));
 if(k!=6&&k!=7&&k!=11&&k!=18&&studio<.5)col*=1.-storm.x*vec3(.215,.151,.094);
 if(tokyo31>.0)airTone=mix(airTone,vec3(.39,.205,.44),tokyo31*(.32+.53*dusk)*(1.-storm.w));
 col=mix(col,airTone,k==27?fog*.68:fog);
 if(solarPower>0.&&mirror<.5){
  if(k!=6&&k!=7&&k!=11&&k!=18&&k!=38&&k!=43&&k!=44&&k!=45)col*=1.-sunShade*vec3(.20,.16,.12);
  col+=rays(-view,dist)*max(vec3(0.),1.-.92*col)*(k==5?.66:1.);
 }
 if(k==1)col=mix(col,vec3(.86,.91,.97)*lit,broken60.z*smoothstep(.31,.89,n.y));
 if(k==2&&dents.x>.52){vec2 v=modelPos.xy-vec2(.24,.93);float crack=abs(sin(atan(v.y,v.x)*7.+length(v)*9.));col+=vec3(.4)*step(crack,.036);}
 if(k==6&&modelPos.z>1.5&&broken60.w*modelPos.x>.18)col*=.06;
 if(studio<.5&&k!=6&&k!=7&&k!=11&&k!=18&&k!=38){
  float cover=solarPower>0.?cloudCover(P):smoothstep(.39,.62,texture(grain,P.xz*.00082+windPhase).r);
  col-=col*mix(vec3(.19),vec3(.26,.20,.12),solarPower)*(1.-dusk)*(1.-tunnelLight)*cover;
 }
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
     float ridge=(1.-smoothstep(.004,.012+fwidth(sidewall),abs(sidewall-.936)));
     col+=vec3(.029,.030,.033)*ridge*(1.-.5*dusk);
     float stamp=1.-smoothstep(.09,.22+blur*.57,abs(a-1.8));
     col+=vec3(.19,.185,.17)*bead*stamp*(1.-.85*blur)*(1.-.6*dusk);
   }
 }
 if(rim68>.5&&abs(modelPos.x)>.12&&length(modelPos.yz)<.277)col=mix(col,(rim68<1.5?vec3(.055,.06,.08):rim68<2.5?vec3(.94,.57,.19):rim68<3.5?vec3(.85,.89,.99):vec3(.84,.054,.03))*(.35+col.r),.84);
 if(abs(flash68)>.5&&(flash68>1.5||flash68*modelPos.x>0.)&&abs(modelPos.x)>.595&&abs(modelPos.z)>1.55&&(k==6||k==7||(k==0&&C.r>.87&&C.b<.23)))col=vec3(1.55,.436,.015);
 col+=vec3(.32,.39,.52)*solar60.y;
 result=vec4(col*(k==6||k==7||k==11||k==38?1.:1.-.21*dusk*dusk),alpha);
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
function packRoad(g,size,image=g.getImageData(0,0,size,size)){
 const d=image.data;
 const height=(x,y)=>d[4*((y& (size-1))*size+(x& (size-1)))];
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const j=4*(y*size+x);
  d[j+1]=128+.48*(height(x-1,y)-height(x+1,y));
  d[j+2]=128+.48*(height(x,y-1)-height(x,y+1))
 }
 g.putImageData(image,0,0)
}
function mineralRoad(g,size){
 // Procedural material scan: periodic jittered aggregate, tar-filled gaps
 // and sub-grain variation. No expanded texture count or runtime sampling.
 const cells=64, pitch=size/cells, sites=new Float32Array(cells*cells*3);
 let state=0x763b19d;
 const random=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296};
 for(let i=0;i<sites.length;i+=3){
  sites[i]=.18+.64*random();sites[i+1]=.18+.64*random();
  sites[i+2]=.09+.82*random();
 }
 const image=g.getImageData(0,0,size,size),d=image.data;
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const cx=x/pitch,cy=y/pitch,ix=floor(cx),iy=floor(cy);
  let best=9,next=9,stone=.5;
  for(let yy=iy-1;yy<=iy+1;yy++)for(let xx=ix-1;xx<=ix+1;xx++){
   const i=((yy&(cells-1))*cells+(xx&(cells-1)))*3;
   const dx=cx-xx-sites[i],dy=cy-yy-sites[i+1],dist=dx*dx+dy*dy;
   if(dist<best){next=best;best=dist;stone=sites[i+2]}else if(dist<next)next=dist;
  }
  const edge=clamp((sqrt(next)-sqrt(best))*5.1,0,1),j=(y*size+x)*4,micro=d[j]/255.;
  const rock=.22+.48*stone+.19*micro;
  const asphalt=.17+.17*micro;
  d[j]=255*(mix(asphalt,rock,edge*.84+.16)*(.88+.22*micro));
 }
 packRoad(g,size,image);
}
texture(1,'asphalt',512,(g,s)=>{noise(g,s,true);for(let i=0;i<1600;i++){g.fillStyle='rgba(40,0,0,.14)';g.fillRect(rnd()*s,rnd()*s,1,rnd()*42)}mineralRoad(g,s)});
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
 paintTokyo31(g);
 for(let i=0;i<labels.length;i++){
 let x=i%2*512,y=floor(i/2)*160;
 g.fillStyle=['#191d29','#126450','#ed5024','#1d283d','#191e2b','#191e2b','#a32b56','#101625','#105d77','#ef5120','#4046a8','#e8e5da'][i]||'#126450';
 g.fillRect(x,y,512,160);g.fillStyle=i===11?'#141924':i===4||i===5?'#ff8a30':'white';g.font='italic 900 '+(i===4||i===5?'132':'80')+'px sans-serif';g.textBaseline='middle';g.textAlign='center';g.fillText(labels[i],x+256,y+82,473)
 }
 shops33(g)
},false);
function panel(m,a,b,c,d,id){
 let x=id%2*.25,y=floor(id/2)*160/2048;
 m.q(a,b,c,d,0xffffff,9,[x+.002,y+.0755,x+.248,y+.002])
}

// Generate a leaf atlas once. The trunk and branch silhouettes are part of each crossed card.
let forestReady67=false,plantsReady69=false;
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
 if(g.canvas){
  g.drawImage(g.canvas,0,0,512,512,512,0,256,512);
  // Safe per-species fallback while alpha assets load.
  for(let i=0;i<3;i++)g.drawImage(g.canvas,0,0,512,512,1792,i*170,256,170);
  g.drawImage(g.canvas,0,0,512,512,1024,0,256,512);
  g.drawImage(g.canvas,0,0,512,512,1280,0,256,512);
  g.drawImage(g.canvas,0,0,512,512,1536,0,256,512);
  const x=896;
  g.fillStyle='#51483c';g.fillRect(x-9,395,18,110);
  for(let j=0;j<6;j++){
   const y=70+j*66,w=30+j*17;
   g.fillStyle=j%2?'#5c776b':'#335245';
   g.beginPath();g.moveTo(x,y-52);g.lineTo(x-w,y+88);g.lineTo(x+w,y+88);g.closePath();g.fill();
   g.fillStyle='#d9e8ed';g.beginPath();g.moveTo(x,y-52);g.lineTo(x-w*.85,y+63);g.lineTo(x+w*.85,y+63);g.closePath();g.fill();
  }
 }
},false,2048);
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
 poplar.src='poplar.png?v=63';
 const forest=new Image();
 forest.onload=()=>{
  const g=treeAtlas.c.getContext('2d');g.clearRect(768,0,1024,512);g.drawImage(forest,768,0,1024,512);
  gl.activeTexture(gl.TEXTURE0+4);gl.bindTexture(gl.TEXTURE_2D,treeAtlas.handle);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,treeAtlas.c);
  gl.generateMipmap(gl.TEXTURE_2D);gl.activeTexture(gl.TEXTURE0);forestReady67=true;
  if(typeof solarCache!=='undefined')solarCache.owner=null
 };
 forest.src='foliage67.webp?v=67';
 const plants=new Image();
 plants.onload=()=>{
  const g=treeAtlas.c.getContext('2d');g.clearRect(1792,0,256,512);g.drawImage(plants,1792,0,256,512);
  gl.activeTexture(gl.TEXTURE0+4);gl.bindTexture(gl.TEXTURE_2D,treeAtlas.handle);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,treeAtlas.c);
  gl.generateMipmap(gl.TEXTURE_2D);gl.activeTexture(gl.TEXTURE0);plantsReady69=true;
  if(typeof solarCache!=='undefined')solarCache.owner=null
 };
 plants.src='plants69.webp?v=69'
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
let worldTexturesReady69=false;
if(typeof Image!=='undefined'){
 const stoneImage=new Image();
 stoneImage.onload=()=>{uploadGranite(stoneImage);worldTexturesReady69=true};
 stoneImage.src='world-materials69.webp?v=69'
}


// Source asset: generated sky-only photograph, used as sky texture, never a
// pre-rendered street. Neutral fallback is complete even before image load.
const skyPanorama67=gl.createTexture();
let skyReady67=false;
function uploadSky67(img){
 gl.activeTexture(gl.TEXTURE0+15);gl.bindTexture(gl.TEXTURE_2D,skyPanorama67);
 if(img)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
 else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([102,151,196,255]));
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 gl.generateMipmap(gl.TEXTURE_2D);
 gl.bindTexture(gl.TEXTURE_2D,graniteMap);gl.activeTexture(gl.TEXTURE0);
 skyReady67=!!img
}
uploadSky67(null);gl.useProgram(sky.p);gl.uniform1i(sky.u.cloudPanorama67,15);
if(typeof Image!=='undefined'){
 const img=new Image();img.onload=()=>uploadSky67(img);img.src='sky-panorama67.webp?v=67'
}
