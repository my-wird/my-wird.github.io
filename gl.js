// Small 3D drawing made for وردي: a rose-gold crescent and a ring of prayer beads, lit in real time. No library.
const G3=(()=>{
const VS='attribute vec3 p,q;uniform mat4 m;uniform vec2 c;varying vec3 n,w,o;void main(){vec4 a=m*vec4(p,1.);w=a.xyz;o=p;n=mat3(m[0].xyz,m[1].xyz,m[2].xyz)*q;gl_Position=vec4(a.xy*c.y,-a.z,c.x-a.z);}',
FS=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec3 n,w,o;uniform float e;uniform vec3 k,t;uniform float g;
float hs(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}
// a window with a cross frame, the way it shows on a polished bead
float win(vec3 R,float s){vec3 L=normalize(vec3(-.42,.62,.66)),u=normalize(cross(vec3(0,1,0),L)),v=cross(L,u);float d=dot(R,L);if(d<.05)return 0.;vec2 p=vec2(dot(R,u),dot(R,v))/d;
return smoothstep(.30+s,.30-s,abs(p.x))*smoothstep(.40+s,.40-s,abs(p.y))*(1.-.75*(1.-smoothstep(.0,.02+s,abs(p.x)))*step(s,.05))*(1.-.75*(1.-smoothstep(.0,.02+s,abs(p.y)))*step(s,.05));}
void main(){
if(g>4.5){float d=length(o.xy);gl_FragColor=vec4(k,1.)*pow(max(0.,1.-d),1.6)*.42;return;}
vec3 N=normalize(n),V=normalize(vec3(0.,0.,e)-w),R=reflect(-V,N),L=normalize(vec3(-.42,.62,.66));
float F=pow(1.-max(dot(N,V),0.),3.),h=R.y*.5+.5,d=dot(N,L)*.5+.5;
if(g>.5&&g<1.5){float a=max(dot(R,normalize(vec3(-.5,.75,.6))),0.),b=max(dot(R,normalize(vec3(.8,.1,.55))),0.);
vec3 c=mix(vec3(.50,.25,.20),vec3(.87,.59,.44),smoothstep(.05,.55,h));c=mix(c,vec3(1.,.85,.67),smoothstep(.56,.98,h));c+=vec3(1.,.93,.82)*(pow(a,34.)*.85+pow(b,16.)*.2)+vec3(.98,.72,.74)*F*.35;gl_FragColor=vec4(c*k,1.);return;}
// beads touching each other darken where they meet
float ao=1.-.55*pow(abs(dot(N,t)),4.),low=mix(.55,1.,smoothstep(-.9,.35,N.y*.6+N.z*.5));vec3 room=mix(vec3(.30,.17,.18),vec3(.95,.86,.83),smoothstep(.2,.9,h)),c;
if(g<.5){vec3 sh=mix(vec3(1.,.90,.86),vec3(.93,.78,.86),smoothstep(.1,.8,F+.35*N.x+.2));c=k*sh*(.56+.50*d)+room*(.04+.30*F)+vec3(1.)*(win(R,.14)*.40+win(R,.03)*.38);low=mix(low,1.,.45);}
else if(g<2.5){float q=ns(o*3.1+k*9.),z=ns(o*9.+4.),th=pow(max(dot(N,-L)*.5+.62,0.),2.),body=max(dot(N,V),0.);
c=mix(vec3(.50,.15,.03),vec3(.96,.49,.09),clamp(th*.95+q*.4-.05,0.,1.));c=mix(c,vec3(1.,.78,.32),pow(min(th,1.),2.)*.85);low=mix(low,1.,.6);c*=.72+.4*body;c+=vec3(.9,.55,.2)*smoothstep(.72,.9,z)*.16;c*=.86+.24*k.x;c+=room*(.05+.45*F)+vec3(1.,.97,.9)*(win(R,.03)*.85+win(R,.16)*.12);}
else if(g<3.5){vec3 p=o*vec3(1.,1.,.55)+k*3.;float r=length(p.xy+vec2(.35,.2)+.10*ns(p*3.));float gr=.5+.5*sin(r*34.+ns(p*5.)*3.),fi=ns(vec3(p.xy*26.,p.z*3.));
c=mix(vec3(.17,.065,.035),vec3(.47,.22,.115),gr*.6+fi*.4);c*=.75+.5*k.x;c*=.34+.92*d*d;c+=vec3(1.,.93,.86)*(win(R,.10)*.26+win(R,.03)*.12)+room*(.03+.22*F);}
else{float fi=ns(o*vec3(60.,14.,60.));c=k*(.38+.72*d*d)*(.78+.4*fi)+k*F*.25;}
gl_FragColor=vec4(c*ao*low,1.);}`;
// ---- shapes: positions and normals
const grid=(U,V,f)=>{const P=[],I=[],e=1e-3;for(let i=0;i<=U;i++)for(let j=0;j<=V;j++){const u=i/U,v=j/V,a=f(u,v),u2=u>.5?-e:e,v2=v>.5?-e:e,b=f(u+u2,v),c=f(u,v+v2),x=b.map((t,k)=>(t-a[k])/u2),y=c.map((t,k)=>(t-a[k])/v2);let N=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];const l=Math.hypot(...N)||1;P.push(...a,...N.map(t=>t/l))}
 for(let i=0;i<U;i++)for(let j=0;j<V;j++){const a=i*(V+1)+j,b=a+V+1;I.push(a,b,a+1,b,b+1,a+1)}return{P,I}};
const T=Math.PI*2,sphere=(()=>{const P=[],I=[],U=20,V=28;for(let i=0;i<=U;i++)for(let j=0;j<=V;j++){const a=i/U*Math.PI,b=j/V*T,x=[Math.sin(a)*Math.cos(b),Math.cos(a),Math.sin(a)*Math.sin(b)];P.push(...x,...x)}for(let i=0;i<U;i++)for(let j=0;j<V;j++){const a=i*(V+1)+j,b=a+V+1;I.push(a,a+1,b,b,a+1,b+1)}return{P,I}})();
const flip=o=>{for(let i=3;i<o.P.length;i+=6)for(let j=0;j<3;j++)o.P[i+j]*=-1;return o};
// the crescent of the logo, made round like a real ornament
const moon=()=>grid(110,22,(u,v)=>{const a=(-5+280*u)*T/360,ox=215*Math.cos(a),oy=215*Math.sin(a),ix=19+195*Math.cos(a),iy=-21+195*Math.sin(a),t=Math.pow(Math.max(0,Math.sin(Math.min(1,Math.max(0,u))*Math.PI)),.42),mx=(ox+ix)/2,my=(oy+iy)/2,hx=(ox-ix)/2*t,hy=(oy-iy)/2*t,r=Math.hypot(hx,hy)*1.15,b=v*T;return[(mx+hx*Math.cos(b))/220,-(my+hy*Math.cos(b))/220,r*Math.sin(b)/220]});
const star=()=>{const P=[],I=[],K=16;for(const z of[1,-1])for(let i=0;i<K;i++){const p=j=>{const a=j/K*T+T/4,r=j%2?.62:1;return[r*Math.cos(a),r*Math.sin(a),0]},t=[p(i),p(i+1),[0,0,.5*z]],e=t[1].map((x,k)=>x-t[0][k]),f=t[2].map((x,k)=>x-t[0][k]);let N=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]];const l=Math.hypot(...N)*(N[2]*z<0?-1:1);N=N.map(x=>x/l);for(const x of t){I.push(P.length/6);P.push(...x,...N)}}return{P,I}};
// a masbaha lying on a table is never a perfect circle
const loop=a=>{const r=.97*(1+.022*Math.sin(2*a+.5)+.014*Math.sin(3*a+1.1));return[r*Math.cos(a),r*Math.sin(a)]};
const cord=()=>grid(150,8,(u,v)=>{const a=u*T,b=v*T,p=loop(a),r=.0125*(1+.18*Math.sin(b*2+a*90));return[p[0]+r*Math.cos(b)*Math.cos(a),p[1]+r*Math.cos(b)*Math.sin(a),r*Math.sin(b)]});
const lathe=(q,U=40,V=26)=>()=>flip(grid(U,V,(u,v)=>{const y=u*(q.length-1),i=Math.min(q.length-2,Math.floor(y)),f=y-i,g=f*f*(3-2*f),b=v*T,x=q[i][0]+(q[i+1][0]-q[i][0])*f,r=q[i][1]+(q[i+1][1]-q[i][1])*g;return[x,r*Math.cos(b),r*Math.sin(b)]}));
const imam=lathe([[-.13,.012],[-.125,.045],[-.10,.052],[-.085,.040],[-.05,.066],[.02,.072],[.09,.058],[.15,.040],[.17,.046],[.185,.030],[.19,.010]]),disc=lathe([[-.012,.01],[-.011,.06],[0,.074],[.011,.06],[.012,.01]],24,24),cap=lathe([[0,.012],[.004,.034],[.03,.046],[.05,.040],[.056,.048],[.066,.048],[.07,.04]],30,22);
// the tassel: single threads, each with its own bend
const threads=()=>{const P=[],I=[],K=58,S=9;for(let i=0;i<K;i++){const a=i*2.39996,q=Math.sqrt((i+.5)/K),h=Math.sin(i*91.7)*43758.5,j=h-Math.floor(h),r0=.034*q,r1=.034*q+.062*q*(.8+.5*j),len=.31*(.93+.1*j),w=.0062;
 for(let s=0;s<=S;s++){const u=s/S,r=r0+(r1-r0)*Math.pow(u,.8),b=a+.25*Math.sin(u*3+j*6),x=.06+u*len,y=r*Math.cos(b)+.006*Math.sin(u*7+j*9),z=r*Math.sin(b)*.62;for(let k=0;k<4;k++){const c=k/4*T+a;P.push(x,y+w*Math.cos(c),z+w*Math.sin(c),0,Math.cos(c)*.6+Math.cos(b)*.5,Math.sin(c)*.6+Math.sin(b)*.5)}}
 for(let s=0;s<S;s++)for(let k=0;k<4;k++){const o=i*(S+1)*4,A=o+s*4+k,B=o+s*4+(k+1)%4;I.push(A,A+4,B,A+4,B+4,B)}}return{P,I}};
const blot=()=>({P:[-1,-1,0,0,0,1,1,-1,0,0,0,1,1,1,0,0,0,1,-1,1,0,0,0,1],I:[0,1,2,0,2,3]});
const MESH={moon,star,cord,imam,disc,cap,threads,blot,sphere:()=>sphere};
// ---- matrices, column by column
const mul=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)for(let k=0;k<4;k++)o[c*4+r]+=a[k*4+r]*b[c*4+k];return o},
 mv=(x,y,z)=>[1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1],sc=(x,y=x,z=x)=>[x,0,0,0,0,y,0,0,0,0,z,0,0,0,0,1],
 rx=a=>{const c=Math.cos(a),s=Math.sin(a);return[1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1]},ry=a=>{const c=Math.cos(a),s=Math.sin(a);return[c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1]},rz=a=>{const c=Math.cos(a),s=Math.sin(a);return[c,s,0,0,-s,c,0,0,0,0,1,0,0,0,0,1]},
 chain=(...m)=>m.reduce(mul);
function Stage(){const cv=document.createElement('canvas');cv.className='gl';cv.setAttribute('aria-hidden','true');let gl,U,buf,cur,raf=0,last=0;
 const init=()=>{gl=cv.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true});if(!gl)return false;const pr=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))return false;gl.attachShader(pr,x)}
  gl.bindAttribLocation(pr,0,'p');gl.bindAttribLocation(pr,1,'q');gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return false;gl.useProgram(pr);U={};for(const k of['m','c','k','g','e','t'])U[k]=gl.getUniformLocation(pr,k);gl.enable(gl.DEPTH_TEST);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.enableVertexAttribArray(0);gl.enableVertexAttribArray(1);buf={};return true};
 const ok=init();cv.addEventListener('webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(raf);raf=0});cv.addEventListener('webglcontextrestored',()=>{init();wake()});
 const put=(name,m,k=[1,1,1],g=1,t=[0,0,0])=>{let b=buf[name];if(!b){const o=MESH[name]();b=buf[name]={v:gl.createBuffer(),i:gl.createBuffer(),n:o.I.length};gl.bindBuffer(gl.ARRAY_BUFFER,b.v);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(o.P),gl.STATIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b.i);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(o.I),gl.STATIC_DRAW)}
  gl.bindBuffer(gl.ARRAY_BUFFER,b.v);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b.i);gl.vertexAttribPointer(0,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(1,3,gl.FLOAT,false,24,12);gl.uniformMatrix4fv(U.m,false,m);gl.uniform3fv(U.k,k);gl.uniform1f(U.g,g);gl.uniform3fv(U.t,t);const so=g==5;if(so){gl.enable(gl.BLEND);gl.disable(gl.DEPTH_TEST)}gl.drawElements(gl.TRIANGLES,b.n,gl.UNSIGNED_SHORT,0);if(so){gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST)}};
 const frame=now=>{raf=0;if(!cur||!cv.isConnected||document.hidden||gl.isContextLost())return;const dt=Math.min(.05,(now-last)/1000);
  if(cur.slow&&cur.slow()&&now-last<30){raf=requestAnimationFrame(frame);return}last=now;
  const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1),w=Math.round(cv.clientWidth*d),h=Math.round(cv.clientHeight*d);
  if(w&&r.bottom>-40&&r.top<innerHeight+40){if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform2f(U.c,cur.D,cur.D/cur.E);gl.uniform1f(U.e,cur.D);if(cur.draw(put,now/1000,dt)===false)return}
  raf=requestAnimationFrame(frame)};
 const wake=()=>{if(!raf&&ok&&cur){last=performance.now()-16;raf=requestAnimationFrame(frame)}};document.addEventListener('visibilitychange',()=>{if(!document.hidden)wake()});
 return{ok,cv,wake,show(host,s){if(!ok)return false;cur=s;host.prepend(cv);wake();return true},end(){cur=null;cv.remove();gl&&gl.getExtension('WEBGL_lose_context')?.loseContext()}}}
const ease=x=>1-Math.pow(1-Math.min(1,Math.max(0,x)),3);
// the crescent: sways by itself, follows the finger, and turns once when touched
function Moon(host,o){let yaw=0,v=0,spin=0,down=null,t0=0;const word=host.querySelector('.w3');
 const s={D:4.2,E:1.24,slow:()=>!down&&Math.abs(spin)<.01&&Math.abs(v)<.05&&!(o.intro&&t0&&performance.now()/1000-t0<2.4),draw(put,t,dt){t0||=t;const q=o.intro?ease((t-t0)/2):1;if(!down){v+=(-yaw*9-v*3.2)*dt;yaw+=v*dt}spin*=Math.pow(.09,dt);if(Math.abs(spin)<.004)spin=0;
   const calm=o.calm(),sway=calm?.22:.34*Math.sin(t*.75),tip=calm?.06:.09*Math.sin(t*.55+1),y=sway+yaw,k=.35+.65*q,base=chain(rx(tip),ry(y+spin-(1-q)*5),sc(k));
   put('moon',base);const sp=chain(rx(tip),ry(y),sc(k),mv(.505,.59,.05+(calm?0:.02*Math.sin(t*1.6))),ry(calm?.4:.85*Math.sin(t*1.1)),sc(.135*(calm?1:ease((t-t0)*(o.intro?1:9)-(o.intro?1:0))||.0001)));put('star',sp,[1.06,1.02,1]);
   if(word)word.style.transform=`perspective(900px) rotateX(${(tip*57).toFixed(2)}deg) rotateY(${(y*40).toFixed(2)}deg)`;return calm&&!spin&&!down&&Math.abs(yaw)<.002&&q>=1?false:true}};
 if(!o.intro){let x0,moved;host.onpointerdown=e=>{down=[e.clientX,yaw];moved=0;host.setPointerCapture?.(e.pointerId);o.stage.wake()};host.onpointermove=e=>{if(!down)return;const d=e.clientX-down[0];moved=Math.max(moved,Math.abs(d));yaw=Math.max(-1.1,Math.min(1.1,down[1]+d*.011));v=0};host.onpointerup=()=>{if(down&&moved<6)spin=-T;down=null};host.onpointercancel=()=>{down=null}}
 return s}
// the beads: every tap pulls the next one across the gap in the string, as the thumb does
const KIND={amber:2,wood:3,pearl:0};
function Beads(o){let at=null,to=0,press=0,vp=0,sw=0,vs=0,pa=null;const N=34,GAP=.42,st=(T-GAP)/N,B=.0815,rnd=i=>{const x=Math.sin(i*127.1+3.3)*43758.55;return x-Math.floor(x)};
 const side=f=>{const x=Math.max(-1,Math.min(1,f*2.4));return x*(1.5-.5*x*x)},wrap=f=>((f+N/2)%N+N)%N-N/2,ang=f=>-T/4+f*st+GAP/2*side(f);
 const s={D:5.2,E:1.5,draw(put,t,dt){if(at===null)at=to;const calm=o.calm(),was=at;at=calm?to:at+(to-at)*Math.min(1,dt*13);if(Math.abs(to-at)<.002)at=to;
   vp+=(-press*210-vp*20)*dt;press+=vp*dt;const ia=ang(wrap(-at-.5));if(pa!==null&&!calm){let da=ia-pa;if(da>3)da-=T;if(da<-3)da+=T;vs+=(-sw*46-vs*4.2)*dt-da*3.2;sw+=vs*dt;sw=Math.max(-.7,Math.min(.7,sw))}else sw=0;pa=ia;
   const kind=KIND[o.kind()]??2,base=kind==0?[1.0,.86,.86]:null,tl=chain(mv(0,.36,0),rx(-.60-press*.4)),dir=(x,y)=>[tl[0]*x+tl[4]*y,tl[1]*x+tl[5]*y,tl[2]*x+tl[6]*y];
   const spot=(x,y,r,q=1)=>put('blot',chain(tl,mv(x+.035,y-.05,-B),sc(r*q,r)),[.24,.07,.12],5);
   const L=[];for(let i=1;i<N;i++){const f=wrap(i-at-.5),a=ang(f),p=loop(a);L.push([i,a,p,f])}
   const ip=loop(ia),dn=Math.sin(-T/4-ia),ib=ia+.62*dn+sw*.5,ta=ia+1.02*dn+sw,cx=Math.cos(ib),cy=Math.sin(ib),kx=ip[0]+Math.cos(ia)*.045,ky=ip[1]+Math.sin(ia)*.045,ix=kx+cx*.16,iy=ky+cy*.16,tx=ix+cx*.2,ty=iy+cy*.2;
   for(const[,,p]of L)spot(p[0],p[1],.155);spot(ix,iy,.2);for(const k of[.12,.22,.32])spot(tx+Math.cos(ta)*k,ty+Math.sin(ta)*k,.13+k*.12);
   put('cord',tl,[.62,.30,.33],4);
   for(const[i,a,p,f]of L){const near=Math.max(0,1-Math.abs(f)),lift=.035*Math.max(0,1-Math.abs(f)*2.2),tone=.84+.3*rnd(i),sz=B*(.985+.03*rnd(i+50)),k=base?base.map((x,j)=>x*(.97+.05*rnd(i+j*7))):[tone,rnd(i+9),rnd(i+21)];
    put('sphere',chain(tl,mv(p[0],p[1],lift),rz(a+T/4),rx(rnd(i)*6+(to-at)*near*1.5+i*1.7),sc(sz*.965,sz,sz)),k,kind,dir(-Math.sin(a),Math.cos(a)))}
   for(const i of[11,22]){const f=wrap(i-at-.5),a=-T/4+(f+.5)*st+GAP/2*side(f),p=loop(a);put('disc',chain(tl,mv(p[0],p[1],0),rz(a+T/4),sc(1,1.02,1.02)),[1.05,.93,.76],1)}
   const im=base||[1,.4,.7];put('sphere',chain(tl,mv(ip[0]+Math.cos(ia)*.012,ip[1]+Math.sin(ia)*.012,0),sc(.062)),[1.05,.93,.76],1);put('imam',chain(tl,mv(ix,iy,0),rz(ib),sc(1,1.05,1.05)),im,kind);
   const tm=chain(tl,mv(tx-cx*.012,ty-cy*.012,-.01),rz(ta));put('cap',tm,[1.05,.93,.76],1);put('threads',tm,kind==0?[.80,.34,.45]:kind==2?[.58,.12,.20]:[.50,.13,.22],4);
   return!(at==to&&was==at&&Math.abs(press)<.0008&&Math.abs(vp)<.01&&Math.abs(sw)<.002&&Math.abs(vs)<.01)}};
 return Object.assign(s,{set(k,mode){if(mode=='tap'){const m=((to%N)+N)%N;to+=((k-m)%N+N)%N;vp+=1.1}else if(mode=='zero'){if(at!==null)at=(at%N+N)%N;to=k}else{to=k;at=k}pa=null;o.stage.wake()}})}
let shared;const stage=()=>shared||=Stage();
return{Stage,Moon,Beads,stage}})();
