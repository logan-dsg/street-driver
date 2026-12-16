'use strict';
// Control points in metres. Re-sample by arc length for collision and timing.
let layout=0;
const knots=[[0,2,0],[0,2,155],[26,3,251],[121,6,328],[275,11,338],[382,14,403],[510,14,391],[565,11,280],[508,7,206],[409,3,173],[383,2,89],[451,2,7],[605,3,-54],[679,5,-161],[632,6,-268],[521,5,-287],[438,4,-227],[318,3,-222],[194,2,-312],[72,2,-290],[2,2,-177]];
const raw=[[...knots[0],0]];
for(let i=0;i<knots.length;i++){
 let [a,b,c,d]=[-1,0,1,2].map(j=>knots[(i+j+knots.length)%knots.length]);
 for(let j=1;j<=80;j++){
 let t=j/80,p=b.map((x,h)=>x+.5*t*(c[h]-a[h]+t*(2*a[h]-5*x+4*c[h]-d[h]+t*(3*x-3*c[h]+d[h]-a[h])))),last=raw[raw.length-1];
 raw.push([...p,last[3]+hypot(...sub(p,last))])
 }}
const lengthM=raw[raw.length-1][3],N=Math.round(lengthM),ds=lengthM/N,points=[],wrap=(s,l=lengthM)=>(s%l+l)%l;
for(let i=0,j=1;i<N;i++){
 let s=i*ds;while(raw[j][3]<s)j++;let a=raw[j-1],b=raw[j];points.push(add(a,mul(sub(b,a),(s-a[3])/(b[3]-a[3]))))
}
function xyz(s){if(layout)return landscape()?path63(s):[0,0,s];
 let u=wrap(s)/ds,i=floor(u)%N;return add(points[i],mul(sub(points[(i+1)%N],points[i]),u-floor(u)))
}
function angle(s){if(layout)return landscape()?yaw63(s+distanceBase):0;let v=sub(xyz(s+2),xyz(s-2));return atan2(v[0],v[2])}
const delta=a=>atan2(sin(a),cos(a)),curve=s=>delta(angle(s+5)-angle(s-5))*.1;
function road(s,x=0,h=0){
 let p=xyz(s),a=angle(s);return [p[0]+x*cos(a),p[1]+h,p[2]-x*sin(a)]
}
function slope(s){return (xyz(s+3)[1]-xyz(s-3)[1])/6}
const tunnel=s=>!layout&&wrap(s)>930&&wrap(s)<1110, bridge=s=>wrap(s)>420&&wrap(s)<780;
