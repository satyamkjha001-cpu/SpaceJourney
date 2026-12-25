// toy stars raining down
float mine(float f){return step(abs(f-uC.x),.5);}
vec4 at(int i){float f=float(i),k=uT*(.10+.03*f)+f*.37+uA.x*.5,n=floor(k),u=k-n;vec3 h=fract(vec3(n*.618+f*.37,n*.414+f*.71+.2,n*.732+f*.23+.4));return vec4(mix(vec3(5.2+h.x*3.,3.9,-1.5-f*.9),vec3(-6.4+h.x*3.,-1.9+h.y,-1.5-f*.9),u),(.26+.22*h.z)*(1.+uC.y*mine(f)));}
float turn(float f){return uT*.9+f+uC.z*mine(f);}
void setup(){for(int i=0;i<6;i++)M4[i]=at(i);}
vec2 map(vec3 p){vec2 r=vec2(9,0);for(int i=0;i<6;i++){vec4 s=M4[i];vec3 q=p-s.xyz;float b=length(q)-s.w*1.5;if(b>.4){r=U(r,vec2(b,1));continue;}q=ry(rz(q,turn(float(i))),sin(uT*.8+float(i))*.7);r=U(r,vec2(star(q,s.w),1.+float(i)));}return r;}
void paint(float id,vec3 p,vec3 n,vec3 rd,inout vec3 al,inout vec3 em,inout float gl){float i=id-1.;vec4 s=at(int(i+.5));vec3 q=ry(rz(p-s.xyz,turn(i)),sin(uT*.8+i)*.7)/s.w;al=mix(vec3(1.,.60,.10),vec3(1.,.42,.34),step(.6,fract(i*.41)));if(q.z>0.)face(al,q.xy*1.7+vec2(0,.05),1.-mine(i)*step(.01,uC.w),vec3(.10,.03,.02));em=al*.42;gl=.7;}
vec3 back(vec3 rd,vec2 uv){return night(rd,vec3(.10,.04,.14))+meteors(uv,uT,9,31.)*1.5;}
vec3 over(vec3 ro,vec3 rd,float t,vec2 uv){vec3 c=vec3(0),V=normalize(vec3(.80,.55,0.));for(int i=0;i<6;i++){vec4 s=at(i);vec3 a=s.xyz-ro;for(float k=0.;k<3.;k++){vec3 o=a+vec3(-V.y,V.x,0)*(k-1.)*s.w*.55;vec3 m=cross(rd,V);float dn=dot(m,m),z=dot(cross(o,V),m)/dn,x=dot(cross(o,rd),m)/dn;if(z<0.||z>t)continue;float d=abs(dot(o,m))/sqrt(dn),w=s.w*.16;c+=mix(vec3(1.4,.72,.20),vec3(.9,.25,.5),k*.5)*smoothstep(w,w*.4,d)*step(s.w*.8,x)*smoothstep(4.5,.2,x)*.55;}}
 if(uC.w>.01){vec4 s=at(int(uC.x+.5));vec3 h=ro+rd*((s.z-ro.z)/rd.z);vec2 q=h.xy-s.xy;float n=11.,a=atan(q.y,q.x)+.3,k=6.28318/n,id=floor(a/k+.5);a-=id*k;float R=(.5+1.35*uC.w)*(.80+.35*fract(id*.618)),l=length(length(q)*vec2(cos(a),sin(a))-vec2(R,0));c+=mix(vec3(2.4,1.6,.5),vec3(2.3,.75,1.2),step(.5,fract(id*.37)))*smoothstep(.10*(1.-uC.w)+.01,.0,l-.045*(1.-uC.w))*(1.-uC.w*uC.w);}return c;}
