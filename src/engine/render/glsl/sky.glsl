#version 300 es
precision highp float;precision highp int;out vec4 O;
uniform vec2 uRes;uniform float uT;
vec3 h33(vec3 p){uvec3 x=uvec3(ivec3(floor(p))+ivec3(32768));x=((x>>8U)^x.yzx)*1103515245U;x=((x>>8U)^x.yzx)*1103515245U;x=((x>>8U)^x.yzx)*1103515245U;return vec3(x)*(1./float(0xffffffffU));}
float gn(vec3 p){vec3 i=floor(p),f=p-i,u=f*f*(3.-2.*f);
#define G(o) dot(h33(i+o)*2.-1.,f-o)
return mix(mix(mix(G(vec3(0,0,0)),G(vec3(1,0,0)),u.x),mix(G(vec3(0,1,0)),G(vec3(1,1,0)),u.x),u.y),mix(mix(G(vec3(0,0,1)),G(vec3(1,0,1)),u.x),mix(G(vec3(0,1,1)),G(vec3(1,1,1)),u.x),u.y),u.z);}
uniform highp sampler3D uVol;float nz(vec3 p){return texture(uVol,p*(1./24.)).r;}
float fbm(vec3 p,int n){float a=.5,s=0.;for(int i=0;i<n;i++){s+=a*nz(p);p=p.yzx*2.03+1.7;a*=.5;}return s;}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
float grain(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z)-.5;}

const float PI=3.14159265;
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float smax(float a,float b,float k){return -smin(-a,-b,k);}
mat3 rot(vec3 u,float a){float c=cos(a),s=sin(a),o=1.-c;return mat3(c+u.x*u.x*o,u.y*u.x*o+u.z*s,u.z*u.x*o-u.y*s,u.x*u.y*o-u.z*s,c+u.y*u.y*o,u.z*u.y*o+u.x*s,u.x*u.z*o+u.y*s,u.y*u.z*o-u.x*s,c+u.z*u.z*o);}
// shooting stars: n of them on their own clocks, falling to the lower left
vec3 meteors(vec2 p,float t,int n,float s){vec3 c=vec3(0);for(int i=0;i<n;i++){float a=float(i),per=2.4+fract(a*.618)*3.6,u=t/per+a*.37,k=floor(u),f=(u-k)*2.;if(f>1.)continue;
 vec3 r=h33(vec3(k,a,s));vec2 d=normalize(vec2(-1.,-.38-.3*r.z)),h=vec2(-.55+2.*r.x,.06+.62*r.y)+d*f*(.6+.6*r.z),q=p-h;float L=.42*(.35+r.z)*smoothstep(0.,.3,f),x=dot(q,-d),y=dot(q,vec2(-d.y,d.x)),w=.0011+.0021*r.z;
 float e=x<0.?0.:pow(max(0.,1.-x/max(L,.001)),2.);c+=(mix(vec3(.25,.42,1.),vec3(1.),e)*e*exp(-y*y/(w*w*(.25+e)))+vec3(.75,.86,1.)*.000022/(dot(q,q)+.00002))*sin(f*PI)*(.5+r.z);}return c;}
vec3 stars(vec3 d,float n,float cut){vec3 s=d*n,i=floor(s),r=h33(i);if(r.x<cut)return vec3(0);vec3 o=i+.25+.5*h33(i+9.);float l=length(cross(d,normalize(o)))*n;float tw=.75+.25*sin(uT*(1.+3.*r.z)+r.y*40.);return mix(vec3(.62,.75,1.),vec3(1.,.90,.78),r.z*r.z)*(pow(r.y,9.)*3.+.10)*tw*exp(-l*l*24.);}
vec3 finish(vec3 c,float vig){vec2 w=gl_FragCoord.xy/uRes-.5;c*=1.-dot(w,w)*vig;return max(pow(aces(max(c,0.)),vec3(1./2.2))+grain(gl_FragCoord.xy+3.)*.028,0.);}
