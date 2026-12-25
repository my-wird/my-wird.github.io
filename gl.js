// Small 3D drawing made for وردي: a rose-gold crescent and a ring of prayer beads, lit in real time. No library.
const G3=(()=>{
const VS='attribute vec3 p,q;uniform mat4 m;uniform vec2 c;varying vec3 n,w;void main(){vec4 a=m*vec4(p,1.);w=a.xyz;n=mat3(m[0].xyz,m[1].xyz,m[2].xyz)*q;gl_Position=vec4(a.xy*c.y,-a.z,c.x-a.z);}',
FS=`precision mediump float;varying vec3 n,w;uniform highp vec2 c;uniform vec3 k;uniform float g;
void main(){vec3 N=normalize(n),V=normalize(vec3(0.,0.,c.x)-w),R=reflect(-V,N);
float a=max(dot(R,normalize(vec3(-.5,.75,.6))),0.),b=max(dot(R,normalize(vec3(.8,.1,.55))),0.),h=R.y*.5+.5,f=pow(1.-max(dot(N,V),0.),3.);
vec3 e=mix(vec3(.50,.25,.20),vec3(.87,.59,.44),smoothstep(.05,.55,h));e=mix(e,vec3(1.,.85,.67),smoothstep(.56,.98,h));
e+=vec3(1.,.93,.82)*(pow(a,34.)*.85+pow(b,16.)*.2)+vec3(.98,.72,.74)*f*.35;
float d=dot(N,normalize(vec3(-.4,.7,.6)))*.5+.5;
vec3 s=k*(.42+.68*d)+vec3(1.)*(pow(a,60.)*.95+pow(b,10.)*.10)+vec3(1.,.88,.9)*f*.45;
gl_FragColor=vec4(mix(s,e*k,g),1.);}`;
// ---- shapes: positions and normals
const grid=(U,V,f)=>{const P=[],I=[],e=1e-3;for(let i=0;i<=U;i++)for(let j=0;j<=V;j++){const u=i/U,v=j/V,a=f(u,v),u2=u>.5?-e:e,v2=v>.5?-e:e,b=f(u+u2,v),c=f(u,v+v2),x=b.map((t,k)=>(t-a[k])/u2),y=c.map((t,k)=>(t-a[k])/v2);let N=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];const l=Math.hypot(...N)||1;P.push(...a,...N.map(t=>t/l))}
 for(let i=0;i<U;i++)for(let j=0;j<V;j++){const a=i*(V+1)+j,b=a+V+1;I.push(a,b,a+1,b,b+1,a+1)}return{P,I}};
const T=Math.PI*2,sphere=(()=>{const P=[],I=[],U=14,V=20;for(let i=0;i<=U;i++)for(let j=0;j<=V;j++){const a=i/U*Math.PI,b=j/V*T,x=[Math.sin(a)*Math.cos(b),Math.cos(a),Math.sin(a)*Math.sin(b)];P.push(...x,...x)}for(let i=0;i<U;i++)for(let j=0;j<V;j++){const a=i*(V+1)+j,b=a+V+1;I.push(a,a+1,b,b,a+1,b+1)}return{P,I}})();
const flip=o=>{for(let i=3;i<o.P.length;i+=6)for(let j=0;j<3;j++)o.P[i+j]*=-1;return o};
// the crescent of the logo, made round like a real ornament
const moon=()=>grid(110,22,(u,v)=>{const a=(-5+280*u)*T/360,ox=215*Math.cos(a),oy=215*Math.sin(a),ix=19+195*Math.cos(a),iy=-21+195*Math.sin(a),t=Math.pow(Math.max(0,Math.sin(Math.min(1,Math.max(0,u))*Math.PI)),.42),mx=(ox+ix)/2,my=(oy+iy)/2,hx=(ox-ix)/2*t,hy=(oy-iy)/2*t,r=Math.hypot(hx,hy)*1.15,b=v*T;return[(mx+hx*Math.cos(b))/220,-(my+hy*Math.cos(b))/220,r*Math.sin(b)/220]});
const star=()=>{const P=[],I=[],K=16;for(const z of[1,-1])for(let i=0;i<K;i++){const p=j=>{const a=j/K*T+T/4,r=j%2?.62:1;return[r*Math.cos(a),r*Math.sin(a),0]},t=[p(i),p(i+1),[0,0,.5*z]],e=t[1].map((x,k)=>x-t[0][k]),f=t[2].map((x,k)=>x-t[0][k]);let N=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]];const l=Math.hypot(...N)*(N[2]*z<0?-1:1);N=N.map(x=>x/l);for(const x of t){I.push(P.length/6);P.push(...x,...N)}}return{P,I}};
const ring=()=>grid(90,8,(u,v)=>{const a=u*T,b=v*T,r=1+.011*Math.cos(b);return[r*Math.cos(a),r*Math.sin(a),.011*Math.sin(b)]});
const tassel=()=>grid(30,26,(u,v)=>{const b=v*T,q=[[0,.0],[.03,.055],[.12,.06],[.2,.04],[.24,.055],[.3,.05],[1,.105],[1.001,0]];let i=0;while(i<q.length-2&&u>q[i+1][0])i++;const s=Math.min(1,(u-q[i][0])/(q[i+1][0]-q[i][0])),r=(q[i][1]+(q[i+1][1]-q[i][1])*s)*(1+(u>.3?.10*Math.cos(b*13):0));return[r*Math.cos(b),-u*.36,r*Math.sin(b)]});
const MESH={moon,star,ring,tassel,sphere:()=>sphere};
// ---- matrices, column by column
const mul=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)for(let k=0;k<4;k++)o[c*4+r]+=a[k*4+r]*b[c*4+k];return o},
 mv=(x,y,z)=>[1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1],sc=(x,y=x,z=x)=>[x,0,0,0,0,y,0,0,0,0,z,0,0,0,0,1],
 rx=a=>{const c=Math.cos(a),s=Math.sin(a);return[1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1]},ry=a=>{const c=Math.cos(a),s=Math.sin(a);return[c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1]},rz=a=>{const c=Math.cos(a),s=Math.sin(a);return[c,s,0,0,-s,c,0,0,0,0,1,0,0,0,0,1]},
 chain=(...m)=>m.reduce(mul);
function Stage(){const cv=document.createElement('canvas');cv.className='gl';cv.setAttribute('aria-hidden','true');let gl,U,buf,cur,raf=0,last=0;
 const init=()=>{gl=cv.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true});if(!gl)return false;const pr=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))return false;gl.attachShader(pr,x)}
  gl.bindAttribLocation(pr,0,'p');gl.bindAttribLocation(pr,1,'q');gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return false;gl.useProgram(pr);U={};for(const k of['m','c','k','g'])U[k]=gl.getUniformLocation(pr,k);gl.enable(gl.DEPTH_TEST);gl.enableVertexAttribArray(0);gl.enableVertexAttribArray(1);buf={};return true};
 const ok=init();cv.addEventListener('webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(raf);raf=0});cv.addEventListener('webglcontextrestored',()=>{init();wake()});
 const put=(name,m,k=[1,1,1],g=1)=>{let b=buf[name];if(!b){const o=MESH[name]();b=buf[name]={v:gl.createBuffer(),i:gl.createBuffer(),n:o.I.length};gl.bindBuffer(gl.ARRAY_BUFFER,b.v);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(o.P),gl.STATIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b.i);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(o.I),gl.STATIC_DRAW)}
  gl.bindBuffer(gl.ARRAY_BUFFER,b.v);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b.i);gl.vertexAttribPointer(0,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(1,3,gl.FLOAT,false,24,12);gl.uniformMatrix4fv(U.m,false,m);gl.uniform3fv(U.k,k);gl.uniform1f(U.g,g);gl.drawElements(gl.TRIANGLES,b.n,gl.UNSIGNED_SHORT,0)};
 const frame=now=>{raf=0;if(!cur||!cv.isConnected||document.hidden||gl.isContextLost())return;const dt=Math.min(.05,(now-last)/1000);
  if(cur.slow&&cur.slow()&&now-last<30){raf=requestAnimationFrame(frame);return}last=now;
  const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1),w=Math.round(cv.clientWidth*d),h=Math.round(cv.clientHeight*d);
  if(w&&r.bottom>-40&&r.top<innerHeight+40){if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform2f(U.c,cur.D,cur.D/cur.E);if(cur.draw(put,now/1000,dt)===false)return}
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
// the beads: every tap draws the next bead past the front
function Beads(o){let at=null,to=0,kick=0,on=0,vk=0;const N=34,st=T/N,R=.97,pearl=[1.02,.79,.82],gold=[1.04,1,.98];
 const s={D:4.6,E:1.3,draw(put,t,dt){if(at===null)at=to;const calm=o.calm();at=calm?to:at+(to-at)*Math.min(1,dt*11);if(Math.abs(to-at)<.002)at=to;vk+=(-kick*160-vk*13)*dt;kick+=vk*dt;
   const tl=chain(mv(0,.05,0),rx(-.66-kick*.5),ry(calm?0:.05*Math.sin(t*.9)));put('ring',chain(tl,sc(R)),[.95,.8,.75]);
   for(let i=0;i<N;i++){const a=-T/4+(i-at)*st,im=i==0,x=R*Math.cos(a),y=R*Math.sin(a),lit=i>0&&i<=on,near=Math.max(0,1-Math.abs(((i-at)%N+N*1.5)%N-N/2));
    if(im){put('sphere',chain(tl,mv(x,y,0),rz(a),sc(.12,.088,.088)),[1,.9,.86]);put('tassel',chain(tl,mv(x*1.11,y*1.11,0),rz(a+T/4)),[.50,.13,.25],.05)}
    else put('sphere',chain(tl,mv(x,y,0),sc(.0835*(1+near*(.10+Math.min(.09,Math.max(0,kick)*.8))))),lit?gold:pearl,lit?1:0)}
   return!(at==to&&Math.abs(kick)<.001&&Math.abs(vk)<.01&&calm)}};s.slow=()=>at==to&&Math.abs(vk)<.02;
 return Object.assign(s,{set(k,mode){on=k;if(mode=='tap'){const m=((to%N)+N)%N;to+=((k-m)%N+N)%N;kick+=.02;vk+=2.6}else if(mode=='zero'){at=((at||0)%N+N)%N;to=k}else{to=k;at=k}o.stage.wake()}})}
let shared;const stage=()=>shared||=Stage();
return{Stage,Moon,Beads,stage}})();
