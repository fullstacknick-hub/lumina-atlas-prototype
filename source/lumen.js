/* ================= the light: Lumen, the Agent's orb, and every mood light =================
   orb(size,{...}) is the Agent's orb: a Paper Shaders mesh gradient under glass (paper-shaders.js, drawn by ORB).
   lum(size,{mood:[v,e],...}) is a mood light, with its own small shader (LUM). Both are <canvas class="lum">. lumMount() paints it after each render and keeps the moving ones moving.
   A still light (o.still) is painted once. Without WebGL the CSS gradient behind the canvas stands in. */
const hex3=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
const mix3=(a,b,k)=>a.map((x,i)=>x+(b[i]-x)*k);
const css3=c=>`rgb(${c.map(x=>Math.round(Math.max(0,Math.min(1,x))*255)).join(' ')})`;
// five moving points of colour, lamplight to rose
const ORB_PAL=['#fff1d6','#ffb35c','#ef5a2a','#e2517c','#ff8f5e'].map(hex3);
// six anchors for a mood: heavy, middling, light across; still or stirred up. What lies between is blended, then kept from going grey.
const MOOD_PAL={hs:['#0d1630','#2c4f8c','#6f9fd0','#3a5aa0','#d9e8fa'],ms:['#12283f','#3f7fae','#b5d6e6','#6f86cc','#f2f7ff'],ls:['#0e3a3c','#2f9c8c','#e6e08a','#4aa5c9','#fffbe0'],ht:['#260824','#861f52','#e04a58','#6a2468','#ffd6cc'],mt:['#33123f','#ab4f9c','#ffb07c','#6f62cc','#ffe8dc'],lt:['#521230','#fa6432','#ffc44c','#ea4d8c','#fff5d8']};
Object.keys(MOOD_PAL).forEach(k=>MOOD_PAL[k]=MOOD_PAL[k].map(hex3));
const vivid=(c,k)=>{const l=c[0]*.3+c[1]*.59+c[2]*.11;return c.map(x=>Math.max(0,Math.min(1,l+(x-l)*k)))};
const moodPal=(v,e)=>{const s=x=>x*x*(3-2*x),k=s(v<.5?v*2:v*2-1),[a,b]=v<.5?['h','m']:['m','l'],E=s(s(Math.max(0,Math.min(1,e))));return MOOD_PAL.hs.map((_,i)=>{const c=mix3(mix3(MOOD_PAL[a+'s'][i],MOOD_PAL[b+'s'][i],k),mix3(MOOD_PAL[a+'t'][i],MOOD_PAL[b+'t'][i],k),E);return vivid(c,i===4?1:1+.8*(1-Math.abs(2*E-1)))})};
const moodVars=(v,e)=>{const p=moodPal(v,e);return `--m0:${css3(p[0])};--m1:${css3(p[1])};--m2:${css3(p[2])};--m3:${css3(p[3])};--m4:${css3(p[4])}`};

const LUM_FS=`precision highp float;varying vec2 p;uniform float t,e;uniform vec3 a,b,c,d,f;
void main(){
 float r=length(p),an=atan(p.y,p.x);
 float R=.74+.010*sin(t*.8)+e*(.020*sin(an*3.+t*1.2)+.012*sin(an*5.-t*1.9));
 vec2 q=p/R;float rr=length(q),z=sqrt(max(0.,1.-rr*rr));
 vec2 u=q*(1.18-.46*z);float T=t*(.22+.5*e);
 vec2 w=u*1.15;
 for(int i=1;i<5;i++){float k=float(i);w+=(.62/k)*vec2(sin(k*1.6*w.y+T*1.2+k*1.3),cos(k*1.45*w.x-T+k*2.4));}
 float n1=.5+.5*sin(w.x*1.5+w.y*.8),n2=.5+.5*sin(w.y*1.7-w.x*.6+T*.7),n3=.5+.5*sin(w.x*.9-w.y*1.2-T*.5);
 vec3 col=mix(b,d,smoothstep(.45,1.,n1));
 col=mix(col,c,smoothstep(.35,.95,n2));
 col=mix(col,a,smoothstep(.52,1.,n3)*.82);
 // petals of light that cross inside the glass
 float g=0.;
 for(int j=0;j<3;j++){float k=float(j),s=k*2.094+T*.32;vec2 m=vec2(u.x*cos(s)-u.y*sin(s),u.x*sin(s)+u.y*cos(s));
  float y=m.y-.30*sin(m.x*2.1+T*1.7+k*1.9)*(1.-.55*m.x*m.x);g+=(.011+.006*e)/(abs(y)+.016)*smoothstep(1.02,.15,abs(m.x));}
 col+=mix(c,f,.72)*g*.62*smoothstep(1.,.45,rr);
 float core=exp(-dot(u,u)*5.2);col+=f*core*(.20+.10*sin(t*1.1));
 // glass: darker towards the foot, a lit rim, a soft window and its echo
 col*=.80+.34*z+.16*q.y;
 float rim=pow(1.-z,3.2);col=mix(col,mix(c,f,.55),rim*(.34+.34*smoothstep(-.3,1.,q.y-q.x*.4)));
 col-=a*.0+vec3(.10)*pow(1.-z,2.)*smoothstep(.2,-1.,q.y);
 vec2 h=(q-vec2(-.30,.52))*mat2(.86,.5,-.5,.86);float hi=exp(-(h.x*h.x*7.+h.y*h.y*34.));col+=vec3(1.)*hi*.62;
 vec2 h2=q-vec2(.36,-.60);col+=f*exp(-dot(h2,h2)*26.)*.26;
 float al=1.-smoothstep(.972,1.,rr);
 float o=max(0.,r-R),gl=exp(-o*10.5)*(.40+.12*e)*(1.-smoothstep(.74,1.,r));
 vec3 hc=mix(b,c,.45+.35*sin(an+t*.4));
 col=clamp(col,0.,1.);
 vec3 O=col*al+hc*gl*(1.-al);float A=al+gl*(1.-al);
 gl_FragColor=vec4(O,A);}`;
// drawing is timed: where it is slow (no graphics card) the light is drawn smaller and less often, and waits while screens move
let lumQ=1,lumCost=0,lumNext=0;
const LUM=(()=>{const N=640,cv=document.createElement('canvas');cv.width=cv.height=N;let g=null,U={};
 const boot=()=>{try{g=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});if(!g)return false;const sh=(k,s)=>{const o=g.createShader(k);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(o));return o};
  const P0=g.createProgram();g.attachShader(P0,sh(g.VERTEX_SHADER,'attribute vec2 v;varying vec2 p;void main(){p=v;gl_Position=vec4(v,0.,1.);}'));g.attachShader(P0,sh(g.FRAGMENT_SHADER,LUM_FS));g.linkProgram(P0);if(!g.getProgramParameter(P0,g.LINK_STATUS))throw Error(g.getProgramInfoLog(P0));g.useProgram(P0);
  g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const l=g.getAttribLocation(P0,'v');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
  'teabcdf'.split('').forEach(n=>U[n]=g.getUniformLocation(P0,n));g.disable(g.BLEND);return true}catch(x){console.warn('Lumen falls back to CSS:',x.message);g=null;return false}};
 let ok=boot();cv.addEventListener('webglcontextlost',e=>{e.preventDefault();ok=false});cv.addEventListener('webglcontextrestored',()=>{ok=boot();lumMount()});
 return{ok:()=>ok,draw(to,pal,t,e){if(!ok)return false;const n=Math.max(48,Math.min(N,to.width*lumQ)|0);g.viewport(0,0,n,n);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.uniform1f(U.t,t);g.uniform1f(U.e,e);'abcdf'.split('').forEach((k,i)=>g.uniform3fv(U[k],pal[i]));g.drawArrays(g.TRIANGLES,0,3);const x=to.getContext('2d');x.clearRect(0,0,to.width,to.height);x.imageSmoothingQuality='high';x.drawImage(cv,0,N-n,n,n,0,0,to.width,to.height);return true}}})();
/* The Agent's orb. One WebGL2 canvas is shared by every orb on the page and copied out, like LUM.
   Time is kept here and runs faster while it thinks, so the light never jumps between screens or re-renders. */
const ORB=(()=>{const N=320,cv=document.createElement('canvas');cv.width=cv.height=N;let g=null,U={},t=0,last=0,e=0;
 const boot=()=>{try{g=cv.getContext('webgl2',{alpha:true,antialias:false});if(!g)return false;const sh=(k,s)=>{const o=g.createShader(k);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(o));return o},p=g.createProgram();
  g.attachShader(p,sh(g.VERTEX_SHADER,'#version 300 es\nin vec2 v;out vec2 v_objectUV;void main(){v_objectUV=v*.5;gl_Position=vec4(v,0.,1.);}'));g.attachShader(p,sh(g.FRAGMENT_SHADER,PAPER_MESH));g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p));g.useProgram(p);
  g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const l=g.getAttribLocation(p,'v');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
  ['time','colors','colorsCount','distortion','swirl','grainMixer','grainOverlay'].forEach(n=>U[n]=g.getUniformLocation(p,'u_'+n));g.uniform4fv(U.colors,new Float32Array(ORB_PAL.flatMap(c=>[...c,1])));g.uniform1f(U.colorsCount,ORB_PAL.length);g.uniform1f(U.grainMixer,0);g.uniform1f(U.grainOverlay,0);return true}catch(x){console.warn('The orb falls back to CSS:',x.message);g=null;return false}};
 let ok=boot();cv.addEventListener('webglcontextlost',x=>{x.preventDefault();ok=false});cv.addEventListener('webglcontextrestored',()=>{ok=boot();lumMount()});
 return{ok:()=>ok,draw(to,now,think){if(!ok)return;const dt=last&&now>last?Math.min(.12,now-last):0;last=now;e+=((think?1:0)-e)*(1-Math.exp(-2.6*dt));t+=dt*(.42+1.25*e);const n=Math.max(40,Math.min(N,to.width*lumQ)|0);
  g.viewport(0,0,n,n);g.uniform1f(U.time,t);g.uniform1f(U.distortion,.78+.2*e);g.uniform1f(U.swirl,.12+.3*e);g.drawArrays(g.TRIANGLES,0,3);const x=to.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(cv,0,N-n,n,n,0,0,to.width,to.height)}}})();
// size is the sphere; it has no halo of its own, only a soft shadow
const orb=(size,o={})=>`<span class="lorb ${o.cls||''} ${o.think?'think':''}" style="--o:${size}px" aria-hidden="true"><canvas class="lum" width="${Math.min(320,size*2)}" height="${Math.min(320,size*2)}" data-orb="${o.think?1:0}"></canvas></span>`;
// size is the whole canvas; the sphere itself fills about three quarters of it, the rest is its glow
const lum=(size,o={})=>`<canvas class="lum ${o.cls||''}" width="${Math.round(size*Math.min(2,o.dpr||2))}" height="${Math.round(size*Math.min(2,o.dpr||2))}" style="width:${size}px;height:${size}px;${o.style||''}" data-k="${o.k||'m'}" data-e="${o.e??.3}" ${o.mood?`data-mood="${o.mood.map(x=>(+x).toFixed(3)).join(',')}"`:''} ${o.still?'data-still="1"':''} ${o.id?`id="${o.id}"`:''} aria-hidden="true"></canvas>`;
let lumL=[],lumOn=0,lumT=performance.now()/1000;const lumSt={}; // energy and colour carry over a re-render, so a light never jumps
const lumPal=c=>moodPal(...c.dataset.mood.split(',').map(Number));
function lumPaint(c,t,snap){if(c.dataset.orb){ORB.draw(c,t,c.dataset.orb==='1');return}const k=c.dataset.k,e=+c.dataset.e,p=lumPal(c),s=lumSt[k]||(lumSt[k]={e,p});const q=snap?1:1-Math.exp(-3.4*Math.min(.25,t-(s.t??t)+.001));s.t=t;s.e+=(e-s.e)*q;s.p=s.p.map((x,i)=>mix3(x,p[i],q));LUM.draw(c,s.p,t,s.e)}
function lumMount(){const all=[...document.querySelectorAll('canvas.lum')];const bad=all.filter(c=>!(c.dataset.orb?ORB:LUM).ok());bad.forEach(c=>c.classList.add('css'));if(bad.length)all.splice(0,all.length,...all.filter(c=>!bad.includes(c)));
 const t=performance.now()/1000;all.forEach(c=>{if(c.dataset.still){if(!c._d){c._d=1;LUM.draw(c,lumPal(c),40+[...(c.dataset.mood||'')].reduce((a,x)=>a+x.charCodeAt(0),0)%60,+c.dataset.e)}}else lumPaint(c,lumClock(t),RM()||!c.isConnected)});
 lumL=all.filter(c=>!c.dataset.still);if(lumL.length&&!lumOn&&!RM())lumOn=requestAnimationFrame(lumLoop)}
// a clock that only runs while something is on screen, so a returning light picks up where it was
let lumAcc=20,lumLast=0;const lumClock=t=>{if(lumLast&&t-lumLast<.5)lumAcc+=t-lumLast;lumLast=t;return lumAcc};
function lumLoop(now){lumOn=0;lumL=lumL.filter(c=>c.isConnected);if(!lumL.length||RM())return;lumOn=requestAnimationFrame(lumLoop);if(now<lumNext||lumCost>4&&ph.querySelector('.scr.leave'))return;const t=lumClock(now/1000),a=performance.now();let n=0;
 lumL.forEach(c=>{const r=c.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight||c.closest('.leave'))return;n++;lumPaint(c,t)});
 if(n){lumCost+=(performance.now()-a-lumCost)*.2;lumQ=lumCost>3?.5:lumCost<1?1:lumQ;lumNext=now+Math.max(30,Math.min(120,lumCost*9))}}

/* ================= the camera button: a lens you press ================= */
const LENS_BTN=`<span class="lens"><svg viewBox="0 0 64 64" aria-hidden="true"><defs>
 <radialGradient id="lnB" cx=".36" cy=".2" r="1"><stop offset="0" stop-color="#fff" stop-opacity=".62"/><stop offset=".34" stop-color="#fff" stop-opacity=".12"/><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".34"/></radialGradient>
 <linearGradient id="lnR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#191417"/><stop offset=".55" stop-color="#3a3034"/><stop offset="1" stop-color="#8f8078"/></linearGradient>
 <radialGradient id="lnG" cx=".5" cy=".58" r=".62"><stop offset="0" stop-color="#ffdca0"/><stop offset=".2" stop-color="#f0823c"/><stop offset=".46" stop-color="#8c2f63"/><stop offset=".74" stop-color="#261c4d"/><stop offset="1" stop-color="#0b0913"/></radialGradient>
 <linearGradient id="lnI" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a4450"/><stop offset="1" stop-color="#121016"/></linearGradient>
 <linearGradient id="lnC" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bfe9ff" stop-opacity=".85"/><stop offset=".5" stop-color="#b48cff" stop-opacity=".18"/><stop offset="1" stop-color="#5ee0c0" stop-opacity=".5"/></linearGradient><clipPath id="lnK"><circle cx="32" cy="32" r="17.5"/></clipPath></defs>
 <circle cx="32" cy="32" r="31" fill="var(--acc)"/><circle cx="32" cy="32" r="31" fill="url(#lnB)"/><circle class="knurl" cx="32" cy="32" r="28.2" fill="none" stroke="#000" stroke-opacity=".2" stroke-width="3" stroke-dasharray=".9 1.56"/>
 <circle cx="32" cy="32" r="23" fill="url(#lnR)"/><circle cx="32" cy="32" r="19.6" fill="#08070b"/><circle cx="32" cy="32" r="17.5" fill="url(#lnG)"/>
 <g clip-path="url(#lnK)"><g class="iris">${[0,1,2,3,4,5,6].map(i=>`<g transform="rotate(${(i*360/7).toFixed(2)} 32 32)"><path class="bl" d="M18 6H62V19.2L32 21.4Z" fill="url(#lnI)" stroke="#000" stroke-opacity=".5" stroke-width=".5"/></g>`).join('')}</g></g>
 <circle cx="32" cy="32" r="16.8" fill="none" stroke="url(#lnC)" stroke-width="1.1"/><path d="M19.6 26.5c2-5.4 6.8-8.8 12.4-8.9 2.4 0 2.8 1.7.6 2.3-4.600 1.200-7.800 3.700-9.900 7.700-1.200 2.300-4 1.500-3.100-1.100z" fill="#fff" fill-opacity=".72"/><circle cx="39.800" cy="40.400" r="2" fill="#9ff0da" fill-opacity=".55"/></svg></span>`;

/* ================= faces: a portrait, and where in it the face is ================= */
const FACE={Alex:['portrait',.53,.35,2.2],Sam:['p_sam',.46,.31,1.95],Jordan:['p_jordan',.605,.27,2.1],Mina:['p_mina',.55,.40,2],Theo:['p_theo',.49,.38,1.75],Ines:['p_ines',.50,.36,1.15,1.5],Ravi:['p_ravi',.62,.46,2],Odile:['p_odile',.52,.36,1.5]};
const faceOf=u=>FACE[(u||'').split(' ')[0]]||(u===X.nick&&S.who==='Alex Rivera'?FACE.Alex:u===X.nick?FACE[S.who.split(' ')[0]]:null);
const portraitOf=(u,s=34,cls='')=>{const f=faceOf(u);if(!f)return `<span class="uav ${cls}" style="width:${s}px;height:${s}px;font-size:${Math.round(s*.46)}px"><em class="ser">${esc((u||'Y')[0])}</em></span>`;
 const [k,cx,cy,z,ar]=f,Hp=ar?z*ar*100:z*100,Wp=ar?z*100:z*150,cl=(v,m)=>Math.max(100-m,Math.min(0,v));return `<span class="uav pic ${cls}" style="width:${s}px;height:${s}px"><img src="img/${s>60?'l':'s'}/${k}.webp" alt="" style="width:${Wp}%;height:${Hp}%;left:${cl(50-cx*Wp,Wp).toFixed(1)}%;top:${cl(50-cy*Hp,Hp).toFixed(1)}%"></span>`};

/* ================= objects: what is stored, shown as itself ================= */
const tObj=(cls,html,st='')=>`<span class="tob ${cls}" style="${st}" aria-hidden="true">${html}</span>`;
const tPrint=ks=>tObj('tpr',[].concat(ks).slice(0,3).map((k,i,l)=>`<i style="--n:${i-(l.length-1)/2}">${im(k,'','s')}</i>`).join(''),`--c:${[].concat(ks).length}`);
const tMap=(k,z=.2)=>tObj('tmp',`<span class="cmap" data-map="mini" data-p="${k}" data-z="${z}"><canvas class="mb"></canvas></span><b class="tpin"></b>`);
const tRoute=i=>tObj('tmp trt',`<span class="cmap" data-map="mini" data-r="${i}"><canvas class="mb"></canvas><svg class="trl"></svg></span>`);
const tSound=(n=15,seed=1)=>tObj('tsn',`<span class="twv">${Array.from({length:n},(_,i)=>`<i style="height:${(16+Math.abs(Math.sin(i*1.9*seed+seed)*52+Math.sin(i*.7)*26)).toFixed(0)}%"></i>`).join('')}</span>`);
const tNote=e=>tObj('tnt',`<span class="ser">${esc((typeof e==='string'?e:e.body||e.title).slice(0,70))}</span>`);
const tDoc=k=>tObj('tdc t-'+k,{md:'<b># Nov 15</b><span>Sunlight filtered through the ginkgo…</span>',json:'<b>{</b><span>"d":"Nov 15",<br>"at":"08:32",<br>"gps":null</span>',gpx:''}[k]+`<em>${k.toUpperCase()}</em>`);
const tPulse=()=>tObj('tpl','<svg viewBox="0 0 48 48"><path d="M3 27h9l3-9 5 18 4-13 2.500 4H45" fill="none" stroke="#ff6b7d" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" pathLength="1"/></svg><b class="num">58</b>');
const tCard=()=>tObj('tid',`<i>${im('portrait','','s')}</i><span></span><span></span><span></span>`);
const tClip=k=>tObj('tcl',im(k,'','s')+'<b></b><em class="num">0:18</em>');
const tSeal=()=>tObj('tsl','<i></i><b class="ser">L</b>');
const tVault={note:()=>tObj('tnt cov','<u></u><u></u><u></u><u></u>'),photo:()=>tPrint(['desk']),id:tCard,health:tPulse,place:()=>tMap('park',.16)};

// AI and model features use the same line icons and plate as every other row
const GLY={core:'chip',cloud:'cloud',voice:'mic',key:'key',local:'phone',redact:'shield',models:'layers',out:'share'};
const gly=n=>`<span class="ico">${ic(GLY[n]||n)}</span>`;
