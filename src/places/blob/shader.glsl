// a friend with no shape of its own. uA.x which shape, uA.zw turn
void setup(){for(int i=0;i<6;i++){float a=float(i)*1.047+uT*.35;M4[i]=vec4(cos(a)*2.25,-1.25*sin(a),sin(a)*2.1,a);}}
vec3 tn(vec3 p){return rx(ry(p,uA.z),uA.w);}
float shape(vec3 q){float m=uA.x,a=length(q)-1.12,b=box(q,vec3(.92),.34),c=length(vec2(length(q.xy)-.86,q.z))-.44;float d=m<1.?mix(a,b,m):mix(b,c,m-1.);return d+.045*sin(q.x*3.4+uT*1.7)*sin(q.y*3.1+uT*1.3)*sin(q.z*3.7+uT*1.1)-uB.w*.12*sin(length(q-uB.xyz)*9.-uT*11.)*exp(-length(q-uB.xyz)*1.3);}
vec2 map(vec3 p){vec3 q=tn(p);float far=length(q)-1.75;vec2 r=vec2(far>.3?far:shape(q)*.72,1);for(int i=0;i<6;i++){float f=float(i),a=M4[i].w;vec3 c=M4[i].xyz;far=length(p-c)-.3;if(far>.2){r=U(r,vec2(far,2.+f*.1));continue;}r=U(r,vec2(mix(length(p-c)-.17,box(rz(ry(p-c,a),a),vec3(.15),.04),step(.5,fract(f*.5+.1))),2.+f*.1));}return r;}
void paint(float id,vec3 p,vec3 n,vec3 rd,inout vec3 al,inout vec3 em,inout float gl){if(id<1.5){vec3 q=tn(p);float f=.5+.5*sin(q.y*1.7+n.x*1.6+uT*.4);al=mix(vec3(.34,.84,.80),vec3(.66,.48,.96),f);al=mix(al,vec3(1.,.58,.72),smoothstep(.35,1.,n.y)*.5);vec2 g=q.xy-vec2(0,uA.x>1.?mix(0.,.80,uA.x-1.):.05);if(q.z>0.)face(al,g*mix(1.05,1.5,clamp(uA.x-1.,0.,1.)),uA.y,vec3(.06,.03,.12));em=al*pow(1.-max(dot(n,-rd),0.),2.)*.42;gl=1.;}
 else{al=fract(id*5.)<.5?vec3(1.,.74,.34):vec3(1.,.50,.56);}}
vec3 back(vec3 rd,vec2 uv){return night(rd,vec3(.02,.10,.15))+vec3(.25,.45,.70)*.03/(dot(uv,uv)+.2);}
