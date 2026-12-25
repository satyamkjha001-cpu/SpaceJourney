// a sleeping moon in front of a golden sun. uA.x: how far the sun has come out
void setup(){fan(0,9);}
vec3 bo(vec3 p){p=rz(p,uC.y);return p/vec3(1.-uC.x*.5,1.+uC.x,1.-uC.x*.5);}
vec3 sunAt(){return vec3(mix(.50,1.50,uA.x),mix(.42,1.05,uA.x),-2.6);}
vec2 map(vec3 w){vec3 p=bo(w),q=ry(p,uB.x);float d=length(p)-1.;for(int i=0;i<9;i++){vec3 k=D[i];float r=.13+.13*fract(float(i)*.618);if(k.z>.55&&abs(k.x)<.6)continue;d=smax(d,-(length(q-k*1.06)-r),.07);}
 return U(vec2(d*.88,1),vec2(length(w-sunAt())-1.22-uC.z*.08,2));}
void paint(float id,vec3 p,vec3 n,vec3 rd,inout vec3 al,inout vec3 em,inout float gl){if(id<1.5){vec3 q=ry(bo(p),uB.x);al=mix(vec3(.30,.36,.62),vec3(.42,.47,.74),smoothstep(-.2,.3,fbm(q*2.,3)));if(q.z>0.)face(al,q.xy*1.15,uA.y,vec3(.03,.03,.09));em=vec3(1.5,.85,.30)*pow(1.-max(dot(n,-rd),0.),3.)*max(dot(n,normalize(sunAt())),0.)*1.4;}
 else{al=vec3(0);gl=0.;float f=max(dot(n,-rd),0.);em=mix(vec3(1.7,.62,.10),vec3(2.1,1.35,.42),f);}}
vec3 back(vec3 rd,vec2 uv){vec3 c=night(rd,vec3(.03,.05,.16)),k=normalize(sunAt()-uRo);vec3 f=normalize(uTa-uRo),s=normalize(cross(f,vec3(0,1,0)));vec2 q=vec2(dot(rd,s)/dot(rd,f)-dot(k,s)/dot(k,f),rd.y/dot(rd,f)-k.y/dot(k,f));float r=length(q)*dot(sunAt()-uRo,f),a=atan(q.y,q.x)+uT*.06+uC.w;r-=uC.z*.10;
 float w=abs(fract(a*16./6.28318)-.5)*2.,L=1.62+uC.z*.45+.34*step(.5,fract(floor(a*16./6.28318)*.5+.01));float ray=smoothstep(.06,-.06,r-mix(L+.35,1.45,smoothstep(.0,.8,w)))*step(1.3,r);c=mix(c,mix(vec3(1.6,.70,.12),vec3(1.3,.36,.10),smoothstep(1.4,2.2,r)),ray);return c+vec3(1.2,.55,.18)*.16/(r*r*.35+.25);}
