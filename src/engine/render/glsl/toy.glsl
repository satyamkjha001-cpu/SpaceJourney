uniform vec3 uRo,uTa;uniform float uZoom;uniform vec2 uShift;uniform vec4 uA,uB,uC;
const vec3 KEY=vec3(.548,.598,.585);
float cap(vec3 p,vec3 a,vec3 b,float r,float q){vec3 d=b-a;p-=a;float h=clamp(dot(p,d)/dot(d,d),0.,1.);return length(p-d*h)-mix(r,q,h);}
float ell(vec3 p,vec3 r){float k=length(p/r);return k*(k-1.)/length(p/(r*r));}
float box(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float tor(vec3 p,float R,float r){return length(vec2(length(p.xz)-R,p.y))-r;}
vec2 U(vec2 a,vec2 b){return a.x<b.x?a:b;}
vec3 ry(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(c*p.x+s*p.z,p.y,c*p.z-s*p.x);}
vec3 rx(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(p.x,c*p.y-s*p.z,s*p.y+c*p.z);}
vec3 rz(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(c*p.x-s*p.y,s*p.x+c*p.y,p.z);}
vec3 dirn(float i,float n){float y=1.-2.*(i+.5)/n,a=i*2.39996;return vec3(sqrt(1.-y*y)*cos(a),y,sqrt(1.-y*y)*sin(a));}
// the same night everywhere, warmer or cooler as you go
vec3 night(vec3 d,vec3 tint){float a=fbm(d*1.5+3.,4),b=fbm(d*2.6+9.,4);vec3 c=mix(vec3(.007,.016,.062),vec3(.014,.034,.125),smoothstep(-.3,.35,d.y+a))+tint*smoothstep(-.10,.45,a)*.9+vec3(.055,.026,.105)*smoothstep(-.05,.4,b);
 return c+stars(d,120.,.95)*1.2+stars(d.zxy,60.,.978)*2.2;}
vec3 toy(vec3 al,vec3 n,vec3 v,float gl,float sh,float ao){float w=dot(n,KEY),d=smoothstep(-.25,1.,w)*mix(.35,1.,sh);vec3 l=vec3(1.75,1.50,1.22)*d+vec3(.20,.27,.68)*(.55+.45*n.y)*ao+vec3(.34,.16,.36)*max(-n.x,0.)*.5*ao;
 float s=pow(max(dot(n,normalize(KEY-v)),0.),mix(10.,70.,gl))*sh;return al*l+vec3(1.,.95,.9)*s*gl*.8+vec3(.36,.50,1.1)*pow(1.-max(dot(n,-v),0.),3.)*.42*ao;}
vec3 rich(vec3 c){float l=dot(c,vec3(.3,.59,.11));return max(mix(vec3(l),c,1.22),0.)*.50;}
vec3 squash(vec3 p,float k){return p/vec3(1.-k*.5,1.+k,1.-k*.5);}
vec3 sparks(vec2 q,float w,float s){if(w<.01)return vec3(0);q/=s;float a=atan(q.y,q.x)+.3,k=6.28318/13.,id=floor(a/k+.5);a-=id*k;float R=(1.+1.5*w)*(.80+.35*fract(id*.618)),l=length(length(q)*vec2(cos(a),sin(a))-vec2(R,0));return mix(vec3(2.4,1.6,.5),vec3(1.2,1.6,2.4),step(.5,fract(id*.37)))*smoothstep(.10*(1.-w)+.01,.0,l-.05*(1.-w))*(1.-w*w);}
float star(vec3 p,float s){p/=s;float a=atan(p.x,p.y),r=length(p.xy),k=1.25664;a=abs(mod(a+k*.5,k)-k*.5);vec2 q=r*vec2(cos(a),sin(a));vec2 e=vec2(.42,0.)-vec2(1.,0.);vec2 A=vec2(1.,0.),B=.50*vec2(cos(k*.5),sin(k*.5));vec2 g=B-A,h=q-A;float d=length(h-g*clamp(dot(h,g)/dot(g,g),0.,1.))*sign(g.x*h.y-g.y*h.x);d=-d;vec2 w=vec2(d+.10,abs(p.z)-.12);return (min(max(w.x,w.y),0.)+length(max(w,0.))-.12)*s*.8;}
// a small face. q runs -1 to 1 across it; o is how open the eyes are
void face(inout vec3 al,vec2 q,float o,vec3 ink){vec2 e=vec2(abs(q.x)-.30,q.y-.06);
 if(o>.05){float l=length(e/vec2(.075,.115*o));al=mix(al,ink,smoothstep(1.08,.94,l));al=mix(al,vec3(1.6),smoothstep(.034,.026,length(vec2(q.x-(q.x>0.?.30:-.30)+.024,q.y-.105)))*step(.5,o));}
 else al=mix(al,ink,smoothstep(.022,.012,abs(length(e+vec2(0,-.05))-.095))*step(e.y,.03));
 float m=abs(length(q-vec2(0,.02))-.27);al=mix(al,ink,smoothstep(.026,.014,m)*step(q.y,-.155));al=mix(al,vec3(1.0,.26,.26),.55*smoothstep(.11,.03,length(vec2(abs(q.x)-.50,q.y+.10))));}
