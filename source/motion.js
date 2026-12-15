/* ---------- motion, part two ----------
   render() and fxDiff() call into these. Anything that plays by itself checks RM() first;
   drags stay available under "reduce motion" because the finger drives them. */
const EASE='cubic-bezier(.16,1,.3,1)';
const mxK=()=>ph.offsetWidth/ph.getBoundingClientRect().width||1; // the phone may be scaled to fit
const mxA=(el,kf,o)=>RM()||!el.animate?null:el.animate(kf,{easing:EASE,...o});

/* --- photo continuity: card -> hero -> card --- */
let mxFrom=null,mxOrigin=null;
// called before the DOM is replaced; decides whether this navigation can be a zoom
function mxZoom(old,s){
 const from=mxFrom;mxFrom=null;
 if(dir==='push'&&s==='photo-note'){
  mxOrigin=null;const g=from&&old.contains(from)&&entry(S.cur).img&&from.querySelector('img.lz');if(!g)return null;
  const box=g.parentElement,r=box.getBoundingClientRect();if(r.width<30)return null;
  const act=from.dataset.a;mxOrigin={scr:lastScreen,act,i:[...old.querySelectorAll('[data-a]')].filter(n=>n.dataset.a===act).indexOf(from)};
  g.classList.add('mx-hide');return {d:'zoom',src:g.getAttribute('src'),r,rad:getComputedStyle(box).borderTopLeftRadius,pos:g.style.objectPosition}}
 if(dir==='pop'&&lastScreen==='photo-note'&&mxOrigin&&mxOrigin.scr===s&&mxOrigin.act==='open:'+S.cur&&old.scrollTop<300){
  const g=old.querySelector('.hero img');if(!g)return null;
  return {d:'unzoom',src:g.getAttribute('src'),r:g.parentElement.getBoundingClientRect(),rad:'0px',pos:g.style.objectPosition,old:g}}
 return null}
// called once the new screen is laid out
function mxLand(z,sc){
 let g;if(z.d==='zoom')g=sc.querySelector('.hero img');
 else{const t=[...sc.querySelectorAll('[data-a]')].filter(n=>n.dataset.a===mxOrigin.act)[mxOrigin.i];g=t&&t.querySelector('img.lz');mxOrigin=null}
 if(!g)return;const box=g.parentElement,b=ph.getBoundingClientRect(),k=mxK(),t=box.getBoundingClientRect();
 if(t.bottom<b.top||t.top>b.bottom||t.right<b.left||t.left>b.right)return;
 const kf=(r,rad)=>({left:(r.left-b.left)*k+'px',top:(r.top-b.top)*k+'px',width:r.width*k+'px',height:r.height*k+'px',borderRadius:rad});
 const f=document.createElement('div'),c=document.createElement('img');f.className='mxfly';c.src=z.src;c.alt='';c.style.objectPosition=z.pos;f.appendChild(c);
 const end=kf(t,getComputedStyle(box).borderTopLeftRadius);Object.assign(f.style,end);ph.insertBefore(f,fxLayer);
 g.classList.add('mx-hide');if(z.old)z.old.classList.add('mx-hide');
 const done=()=>{g.classList.remove('mx-hide');f.remove()};
 const a=mxA(f,[kf(z.r,z.rad),end],{duration:540});if(a)a.onfinish=done;setTimeout(done,a?700:0)}

/* --- gliding layout: measure before, compare after, play the difference --- */
let mxSnap=null;
const mxMeasure=root=>{const m=new Map();root.querySelectorAll('*').forEach(n=>{if(!n.ownerSVGElement)m.set(n,n.getBoundingClientRect())});return m};
// side-scrolling strips keep their place across a re-render
const MXSTRIP='.strip,.cats,.rel,.tone,.gal,.iss,.typerow,.chips,.row';
const mxStrips=sc=>[...sc.querySelectorAll(MXSTRIP)].map(n=>n.scrollLeft);
const mxStripsBack=(sc,l)=>{const n=[...sc.querySelectorAll(MXSTRIP)];if(n.length===l.length)n.forEach((x,i)=>{if(l[i])x.scrollLeft=l[i]})};
// pairs run parent-first; a child only plays what its parent isn't already moving it by
function mxGlide(pairs,snap){
 const b=ph.getBoundingClientRect(),k=mxK(),off=new Map(),seen=r=>r.bottom>b.top-80&&r.top<b.bottom+80;
 const plan=pairs.map(([n,o,ok])=>{const a=snap.get(o),z=a&&n.getBoundingClientRect(),up=off.get(n.parentElement)||[0,0];off.set(n,up);
  if(!a||!ok||!a.width||!z.width||(!seen(a)&&!seen(z)))return null;
  const dx=a.left-z.left,dy=a.top-z.top,x=dx-up[0],y=dy-up[1];
  if(Math.abs(x)+Math.abs(y)<2||Math.abs(y)>520)return null;off.set(n,[dx,dy]);return [n,x*k,y*k]}).filter(Boolean);
 if(plan.length<140)plan.forEach(([n,x,y])=>mxA(n,[{translate:`${x}px ${y}px`},{translate:'0px 0px'}],{duration:480}))}
// rows that were removed fade where they stood while their neighbours close the gap
const MXROW='.li,.tagx,.post,.wcard,.env,.tcard,.asset,.jc,.hc,.chips>*,.bub';
function mxLeave(gone,parent,snap){
 const l=gone.filter(o=>snap.has(o)&&o.matches(MXROW));if(!parent||!l.length||l.length>4)return;const k=mxK(),b=ph.getBoundingClientRect();
 l.forEach(o=>{const r=snap.get(o);if(!r.width||r.bottom<b.top||r.top>b.bottom)return;
  o.className=clsOf(o).join(' ')+' fx-ghost';o.inert=true;o.setAttribute('aria-hidden','true');o.removeAttribute('id');o.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));
  Object.assign(o.style,{position:'absolute',margin:0,left:0,top:0,width:r.width*k+'px',height:r.height*k+'px',animation:'none',zIndex:0});parent.appendChild(o);
  const q=o.getBoundingClientRect();o.style.left=(r.left-q.left)*k+'px';o.style.top=(r.top-q.top)*k+'px';
  const a=mxA(o,[{opacity:1,scale:1},{opacity:0,scale:.92}],{duration:260,fill:'forwards'});if(a)a.onfinish=()=>o.remove();setTimeout(()=>o.remove(),a?400:0)})}

/* --- numbers roll, charts morph, words arrive --- */
const mxTween=(ms,fn)=>{const t0=performance.now(),f=now=>{const p=Math.max(0,Math.min(1,(now-t0)/ms));if(fn(p>=1?1:1-Math.pow(2,-10*p))!==false&&p<1)requestAnimationFrame(f)};fn(0);requestAnimationFrame(f)};
const NUMRE=/^([^A-Za-z\d]*)(\d[\d,]*(?:\.\d+)?)(\D*)$/;
function mxNumbers(n,o){
 const tx=e=>[...e.childNodes].filter(c=>c.nodeType===3),a=tx(n),b=tx(o);if(a.length!==b.length)return false;let hit=false;
 a.forEach((t,i)=>{const to=t.data.match(NUMRE),fr=b[i].data.match(NUMRE);if(!to||!fr||t.data===b[i].data||/^0\d/.test(to[2]))return;
  const v=s=>parseFloat(s.replace(/,/g,'')),x=v(fr[2]),y=v(to[2]),dec=(to[2].split('.')[1]||'').length,comma=(to[2]+fr[2]).includes(',');
  if(!dec&&Math.abs(x-y)<2)return;hit=true;const last=t.data;
  mxTween(650,p=>{if(p===1){t.data=last;return false}if(p&&!t.isConnected)return false;const c=x+(y-x)*p;t.data=to[1]+(dec?c.toFixed(dec):comma?Math.round(c).toLocaleString('en-US'):Math.round(c))+to[3]})});
 return hit}
function mxShape(n,o){
 const g=(e,a)=>e.getAttribute(a),tag=n.tagName;
 if(tag==='rect'||tag==='circle'){const A={},B={};
  (tag==='rect'?['x','y','width','height']:['r']).forEach(a=>{if(g(n,a)!==g(o,a)&&g(n,a)&&g(o,a)&&!/%/.test(g(n,a)+g(o,a))){A[a]=g(o,a)+'px';B[a]=g(n,a)+'px'}});
  [['fill','fill'],['opacity','opacity'],['stroke','stroke'],['stroke-dasharray','strokeDasharray']].forEach(([a,c])=>{if(g(n,a)!==g(o,a)&&g(n,a)&&g(o,a)){A[c]=g(o,a);B[c]=g(n,a)}});
  if(Object.keys(A).length)mxA(n,[A,B],{duration:620})}
 else if(tag==='line'||tag==='polyline'){(tag==='line'?['x1','x2','y1','y2']:['points']).forEach(a=>{const to=g(n,a),fr=g(o,a);if(to===fr||!to||!fr)return;
  const x=fr.trim().split(/[\s,]+/).map(Number),y=to.trim().split(/[\s,]+/).map(Number);if(x.length!==y.length||x.concat(y).some(isNaN))return;
  mxTween(620,p=>{if(p===1){n.setAttribute(a,to);return false}if(p&&!n.isConnected)return false;n.setAttribute(a,y.map((v,i)=>(x[i]+(v-x[i])*p).toFixed(2)).join(' '))})})}}
function mxGrow(n){if(n.tagName!=='rect'||!n.dataset.a)return;const o={transformBox:'fill-box',transformOrigin:'50% 100%'};mxA(n,[{transform:'scaleY(0)',...o},{transform:'scaleY(1)',...o}],{duration:620})}
function mxWords(el){
 if(RM()||el.children.length)return;const t=el.textContent,w=t.split(/(\s+)/),step=Math.min(34,900/w.length);el.textContent='';
 w.forEach((s,i)=>{if(!s.trim()){el.append(s);return}const n=document.createElement('span');n.className='mxw';n.style.setProperty('--w',Math.round(i*step));n.textContent=s;el.append(n)});
 setTimeout(()=>{if(el.isConnected)el.textContent=t},1500)}

/* --- after every render --- */
let mxFocus=null;
function mxAfter(sc,nav,top){
 if(!sc)return;
 const bar=sc.querySelector('.bar');if(bar){const f=y=>bar.classList.toggle('mx-stuck',y>6);sc.addEventListener('scroll',()=>f(sc.scrollTop),{passive:true});f(top)}
 if(nav)mxFocus=null;const fo=sc.querySelector('.focus');if(fo&&mxFocus)Object.assign(fo.style,mxFocus);
 mxEdge.classList.toggle('on',mxCanBack())}
// a blocked submit shakes the field it is about
function nope(id){const n=document.getElementById(id);if(n){fxPlay(n.closest('.addbar,.sbox,.whin')||n,'fx-nope');n.focus({preventScroll:true})}}

/* --- tap to focus in the viewfinder --- */
ph.addEventListener('click',e=>{const vf=e.target.closest('.vf');if(!vf||e.target.closest('button,.camb,.camtop'))return;const fo=vf.querySelector('.focus');if(!fo)return;
 const b=ph.getBoundingClientRect(),k=mxK(),lim=(v,a,z)=>Math.max(a,Math.min(z,v));
 mxFocus={left:lim((e.clientX-b.left)*k-59,8,276)+'px',top:lim((e.clientY-b.top)*k-59,160,470)+'px'};Object.assign(fo.style,mxFocus);fxPlay(fo,'fx-lock')});

/* --- drags: swipe back from the left edge, pull the sheet down --- */
const mxEdge=document.createElement('b');mxEdge.className='mx-edge';fxLayer.appendChild(mxEdge);
const mxCanBack=()=>S.signedIn&&S.stack.length>1&&!sheet&&!qm;
let mxD=null;
ph.addEventListener('dragstart',e=>e.preventDefault());
ph.addEventListener('pointerdown',e=>{
 if(e.button>0||mxD)return;const k=mxK(),x=(e.clientX-ph.getBoundingClientRect().left)*k,sh=e.target.closest('.sheet');
 if(sh&&!e.target.closest('button'))mxD={kind:'sheet',el:sh};
 else if(x<26&&mxCanBack()&&!e.target.closest('input,textarea,select'))mxD={kind:'back',el:ph.querySelector('.scr:not(.leave)')};
 if(mxD)Object.assign(mxD,{id:e.pointerId,x:e.clientX,y:e.clientY,k,t:e.timeStamp,v:0,last:0,on:false})});
function mxBegin(d){
 d.on=true;ph.classList.add('mx-drag');try{ph.setPointerCapture(d.id)}catch(_){}
 d.el.classList.remove('in-push','in-pop','in-fade','in-zoom','enter');d.el.style.animation='none';
 if(d.kind==='back'){const top=S.stack.pop(),p=cur();let html='';try{html=(V[p]||(()=>later(p)))()}finally{S.stack.push(top)}
  // the screen underneath is a still copy; the real one is rendered when the swipe completes
  const u=d.under=document.createElement('div');u.className='scr leave'+(hasBar(p)?' hasbar':'')+(/^camera/.test(p)?' full':'')+(p==='photo-note'&&entry(S.cur).img?' top0':'');u.innerHTML=html;trDom(u);u.inert=true;u.setAttribute('aria-hidden','true');
  u.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));d.el.before(u);mapMount(u);u.scrollTop=SCROLLS.get(p)||0;d.el.classList.add('mx-top')}}
function mxMove(d,v){
 d.pos=Math.max(0,v);
 if(d.kind==='sheet'){d.el.style.translate=`0 ${d.pos}px`;return}
 const p=Math.min(1,d.pos/ph.offsetWidth);d.el.style.translate=d.pos+'px 0';d.under.style.translate=-30*(1-p)+'% 0';d.under.style.filter=`brightness(${.82+.18*p})`}
function mxStop(d){mxD=null;ph.classList.remove('mx-drag');if(d.under)d.under.remove();d.el.classList.remove('mx-top');d.el.style.translate=''}
addEventListener('pointermove',e=>{const d=mxD;if(!d||e.pointerId!==d.id||d.settle)return;
 if(!d.el.isConnected){mxStop(d);return}
 const dx=(e.clientX-d.x)*d.k,dy=(e.clientY-d.y)*d.k,main=d.kind==='back'?dx:dy,cross=d.kind==='back'?dy:dx;
 if(!d.on){if(Math.abs(cross)>10&&Math.abs(cross)>Math.abs(main)){mxD=null;return}if(main<8)return;mxBegin(d)}
 const dt=Math.max(1,e.timeStamp-d.t);d.v=d.v*.5+(main-d.last)/dt*.5;d.last=main;d.t=e.timeStamp;mxMove(d,main)});
function mxEnd(e){const d=mxD;if(!d||e.pointerId!==d.id||d.settle)return;if(!d.on){mxD=null;return}
 if(!d.el.isConnected){mxStop(d);return}
 const size=d.kind==='back'?ph.offsetWidth:d.el.offsetHeight,v=e.timeStamp-d.t>80?0:d.v,go=e.type==='pointerup'&&(v>.45||d.pos>size*.4);
 if(d.kind==='sheet'&&go){mxD=null;ph.classList.remove('mx-drag');A.closesheet();return}
 const fin=()=>{if(!go||!d.el.isConnected){mxStop(d);return}mxD=null;ph.classList.remove('mx-drag');S.stack.pop();editing=false;dir='cut';save();render(true)};
 if(RM()){fin();return}
 d.settle=true;const from=d.pos,to=go?size:0;
 mxTween(300,p=>{if(mxD!==d)return false;if(!d.el.isConnected){mxStop(d);return false}mxMove(d,from+(to-from)*p);if(p===1)fin()})}
addEventListener('pointerup',mxEnd);addEventListener('pointercancel',mxEnd);

/* --- appearance and accent open outward from the tap --- */
let mxPt=null;addEventListener('pointerdown',e=>{mxPt={x:e.clientX,y:e.clientY,t:performance.now()}},true);
function themeSwap(fn){
 if(!document.startViewTransition||RM()){fn();return}
 const b=ph.getBoundingClientRect(),p=mxPt&&performance.now()-mxPt.t<1500?mxPt:{x:b.left+b.width/2,y:b.top+b.height/2},R=Math.hypot(Math.max(p.x,innerWidth-p.x),Math.max(p.y,innerHeight-p.y));
 const t=document.startViewTransition(fn);
 t.ready.then(()=>document.documentElement.animate({clipPath:[`circle(0px at ${p.x}px ${p.y}px)`,`circle(${R}px at ${p.x}px ${p.y}px)`]},{duration:700,easing:'cubic-bezier(.4,0,.2,1)',pseudoElement:'::view-transition-new(root)'})).catch(()=>{});
 t.finished.catch(()=>{})}

/* --- the Motion control: plays by default, Reduced turns it off, the choice is remembered --- */
const mxPref=()=>{try{return localStorage.getItem('lumina-motion')}catch(_){return null}};
function motionUI(){setSeg('c-motion',RM()?'reduced':'full');document.getElementById('c-motion-n').hidden=!!mxPref()||!matchMedia('(prefers-reduced-motion: reduce)').matches}
function motionSet(v){try{localStorage.setItem('lumina-motion',v)}catch(_){}
 document.documentElement.dataset.motion=v;if(atOn)atStop();render(true)}
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',motionUI);
