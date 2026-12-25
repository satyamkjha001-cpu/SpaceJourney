// the way home: a tunnel of soft clouds with lamps along it. uA.x how far
vec2 path(float z){return vec2(sin(z*.16)*1.5,cos(z*.13)*.8);}
vec2 map(vec3 p){vec2 r=vec2(9,0);float k=floor(p.z/1.5+.5);for(float j=-1.;j<=1.;j++){float i=k+j,z=i*1.5;vec3 q=p-vec3(path(z),z);float a=atan(q.y,q.x)+i*.35,n=6.28318/9.;float id=floor(a/n+.5);a-=id*n;float R=length(q.xy);vec3 c=vec3(R*cos(a),R*sin(a),q.z);float s=.86+.26*sin(id*2.3+i*1.7);r=U(r,vec2(length(c-vec3(2.95,0,0))-s,1.+.5*fract(i*.25)));}
 float i=floor(p.z/3.+.5),z=i*3.;vec3 q=p-vec3(path(z)+vec2(0,-1.05),z);r=U(r,vec2(length(q)-.15,3));vec2 g=p.xy-path(p.z)-vec2(0,-1.05+.0);r=U(r,vec2((length(g)-.028)*.8,3));return r;}
void paint(float id,vec3 p,vec3 n,vec3 rd,inout vec3 al,inout vec3 em,inout float gl){if(id>2.5){al=vec3(0);em=vec3(2.,1.35,.50);return;}float f=.5+.5*sin(p.z*.35);al=mix(vec3(.72,.60,.98),vec3(1.,.66,.74),f);gl=.05;vec3 q=p-vec3(path(p.z)+vec2(0,-1.05),p.z);em=al*vec3(1.2,.75,.30)*.30/(dot(q,q)+.35);float z=uRo.z-p.z;vec3 fog=mix(vec3(.30,.20,.62),vec3(1.3,.95,.62),uA.y);float k=1.-exp(-z*z*.0045);al*=1.-k;em=mix(em,fog,k);}
vec3 back(vec3 rd,vec2 uv){return mix(vec3(.30,.20,.62),vec3(1.3,.95,.62),uA.y);}
