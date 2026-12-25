// The void: hungry, then sorry, then glad. uA: bending, eyes, pull, mood (-1 sad, 1 glad). uB: face turn, where it looks, how much it has swallowed.
// uC: squash, mouth, ring turn, ring puff
vec3 dk(vec3 p){return rx(rz(p,.24),-.42);}
int cnt=0;
void setup(){for(int i=0;i<14;i++){float f=float(i),k=fract(uT*.045+f*.0714+uB.w),z=mix(5.6,1.5,k*k),b=f*2.4+uT*.30+k*8.;vec3 c=vec3(cos(b)*z,(-.42*sin(b)+.12*sin(f*3.))*z,sin(b)*z);float g=smoothstep(.62,.97,k)*uA.z;c=mix(c,vec3(0.,-.32,1.0),g);float s=(.24-.10*k)*smoothstep(0.,.08,k)*(1.-.75*g);if(length(cross(c-uRo,gR))<s*1.6+.03){M4[cnt]=vec4(c,s);D[cnt]=vec3(f);cnt++;}}}
vec2 map(vec3 p){vec3 b=squash(p,uC.x);float l=length(b);vec2 r=vec2((l-1.-(l<1.4?.030*sin(b.y*7.+uT*9.)*sin(b.x*6.-uT*7.)*uA.z:0.))*.86,1);vec3 q=dk(p);float R=length(q.xz),bb=length(vec2(max(abs(R-1.98)-.42,0.),q.y))-.32-.09*uC.w;
 if(bb>.3)r=U(r,vec2(bb,2));else{float a=atan(q.z,q.x)+uT*.55+uC.z*.6+R*1.7,w=.13+.09*uC.w+(.05+.05*uA.z)*sin(a*5.)+.03*nz(vec3(cos(a),R,sin(a))*4.);r=U(r,vec2((length(vec2(max(abs(R-1.98)-.42,0.),q.y-.07*uA.z*sin(a*2.+uT*5.)))-w)*.62,2));r=U(r,vec2(length(vec2(R-1.33,q.y))-.028,2.7));}
 for(int i=0;i<cnt;i++){vec4 m=M4[i];vec3 c=p-m.xyz;float F=D[i].x,d=length(c)-m.w*1.5,id=3.+.1*F;if(d>.25){r=U(r,vec2(d,id));continue;}float s=uT*1.3+F;c=ry(rz(c,s),s*.7);int k=int(F+.5)%3;r=U(r,vec2(k==0?length(c)-m.w:k==1?box(c,vec3(m.w*.80),m.w*.3):star(c,m.w*1.35),id));}return r;}
void paint(float id,vec3 p,vec3 n,vec3 rd,inout vec3 al,inout vec3 em,inout float gl){
 if(id<1.5){al=vec3(.018,.012,.040);gl=.75;vec3 q=ry(squash(p,uC.x),uB.x);if(p.z<=0.)return;float sad=max(-uA.w,0.),joy=max(uA.w,0.),pu=uA.z,sx=q.x>0.?.30:-.30;vec2 e=vec2(abs(q.x)-.30,q.y-.17);vec2 sz=vec2(.13,.17*uA.y)*(1.+.14*pu+.10*sad);
  float eye=smoothstep(1.05,.95,length(e/sz))*smoothstep(-.012,.012,mix(1.,.095-.75*e.x-e.y,sad));vec2 pc=q.xy-vec2(sx+uB.y*.06,.16+uB.z*.06);float ps=mix(1.,.62,pu)*(1.+.35*sad+.25*joy);em=vec3(1.5,1.35,1.2)*eye;em*=1.-.985*smoothstep(1.1,.9,length(pc/(vec2(.065,.085)*ps)));em+=vec3(1.6)*eye*smoothstep(.026,.018,length(pc-vec2(-.022,.034)))*step(.5,uA.y);
  if(uA.y<.06)em=vec3(1.1,1.,.95)*smoothstep(.022,.010,abs(length(e+vec2(0.,-.06))-.11))*step(e.y,.03);
  float br=smoothstep(.026,.014,abs(q.y-.42+.30*(abs(q.x)-.30)*(sad>.1?1.:-1.8)))*step(abs(abs(q.x)-.30),.12);em=mix(em,vec3(.55,.40,.75),br*max(sad,pu));
  float g=max(uC.y,pu),m=length(vec2(q.x,(q.y+.20+.17*g)*mix(1.25,1.,g))),mr=.18+.13*g+.07*joy;float mo=smoothstep(mr+.01,mr-.01,m)*step(q.y,-.20+.6*g);vec3 mc=mix(vec3(1.0,.34,.45),vec3(.42,.04,.13),g);if(g>.4){float w=fract(uT*.9-m/mr*.8);mc=mix(vec3(.10,.01,.06),mc*(1.+.6*smoothstep(.7,1.,w)),smoothstep(.12,.9,m/mr));}
  em=mix(em,mc,mo*(1.-smoothstep(.2,.5,sad)));em=mix(em,vec3(1.,.40,.50),smoothstep(.024,.012,abs(length(q.xy-vec2(0.,-.42))-.13))*step(-.38,q.y)*smoothstep(.2,.5,sad));
  em+=vec3(1.1,.22,.40)*smoothstep(.13,.03,length(vec2(abs(q.x)-.54,(q.y+.06)*1.3)))*joy*.8;
  if(sad>.3){float k=fract(uT*.45);vec2 t=q.xy-vec2(.36,.02-.42*k*k);em=mix(em,vec3(.45,.85,1.5),smoothstep(.036,.026,length(t*vec2(1.15,1.-.35*step(0.,t.y))))*(1.-k*k)*sad);}
  em+=mix(vec3(.30,.12,.55),vec3(1.,.42,.55),joy)*pow(1.-max(dot(n,-rd),0.),3.)*(.35+.5*joy+.4*pu);}
 else if(id<2.6){vec3 q=dk(p);float R=length(q.xz),a=atan(q.z,q.x)+uT*.55+uC.z*.6+R*1.7;float k=.5+.5*sin(a*5.);al=mix(vec3(1.,.42,.30),mix(vec3(1.,.74,.36),vec3(.78,.38,.86),smoothstep(1.85,2.35,R)),smoothstep(.25,.75,k));al=mix(al,al*vec3(.62,.42,.85),max(-uA.w,0.)*.7);float hot=smoothstep(1.95,1.45,R);em=al*(.40+.25*max(uA.w,0.))+vec3(1.8,.75,.25)*hot*(.25+.75*uA.z)*(.6+.4*k);gl=.4;}
 else if(id<2.9){al=vec3(0);gl=0.;em=mix(vec3(1.9,1.15,.55),vec3(2.2,.70,.30),uA.z);}
 else{float f=floor((id-3.)*10.+.5);al=f-3.*floor(f/3.)>1.5?vec3(1.,.70,.20):mix(vec3(.50,.76,.92),vec3(.95,.55,.66),step(.5,fract(f*.37)));em=al*.25;}}
vec3 back(vec3 rd,vec2 uv){float r=length(uv),a=exp(-r*2.4)*(2.6*uA.x+4.5*uA.z);vec3 d=rz(rd,a),c=night(d,mix(vec3(.12,.03,.17),vec3(.20,.07,.15),max(uA.w,0.)));c*=1.-.45*uA.z;return c+mix(vec3(.85,.34,.40),vec3(1.2,.55,.45),max(uA.w,0.))*.05/(r*r+.16);}
vec3 over(vec3 ro,vec3 rd,float t,vec2 uv){vec3 c=vec3(0);if(uA.z<.01)return c;vec3 f=normalize(uTa-ro),s=normalize(cross(f,vec3(0,1,0))),v=-ro;vec2 q=uv-vec2(dot(v,s),dot(v,cross(s,f)))/dot(v,f)*uZoom;float r=length(q),A=atan(q.y,q.x)+.9*exp(-r*1.5);
 for(int L=0;L<2;L++){float l=float(L),n=38.+26.*l,x=(A/6.28318+.5)*n,id=floor(x);vec3 h=h33(vec3(id,l,12.));float k=fract(r*(1.1+.5*h.z)+uT*(1.0+h.x*.7)+h.y);c+=mix(vec3(.75,.55,1.5),vec3(1.6,.85,.55),h.z)*smoothstep(.72,1.,k)*smoothstep(.0045,.001,abs(x-id-.5)/n*6.28318*r*(1.5-r))*smoothstep(.36,.62,r)*step(.35,h.x)*.55;}return c*uA.z;}
