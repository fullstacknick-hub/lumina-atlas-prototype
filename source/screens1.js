/* ================= remaining screens (P04–P92) ================= */
Object.assign(P,{
 more:'<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',
 filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',
 send:'<path d="M5 12l14-7-5 15-3-6-6-2z"/>',
 copy:'<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
 dl:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
 book:'<path d="M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h10"/>',
 bookmark:'<path d="M7 4h10v16l-5-4-5 4z"/>',
 bike:'<circle cx="6" cy="16" r="3.5"/><circle cx="18" cy="16" r="3.5"/><path d="M6 16l4-8h5l3 8M10 8l2 8h-6M13 5h3"/>',
 walk:'<circle cx="13" cy="4.5" r="1.6"/><path d="M11 21l2-6-3-3 1-4 4 3 3 1M10 12l-2 4"/>',
 bed:'<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.6"/>',
 award:'<circle cx="12" cy="9" r="5"/><path d="M9 13.5 8 21l4-2 4 2-1-7.5"/>',
 flame:'<path d="M12 21c-4 0-6-2.6-6-6 0-4 4-6 4-10 2 1 4 3.5 4 6 1-1 1.5-2 1.6-3 1.6 1.5 2.4 4 2.4 7 0 3.4-2 6-6 6z"/>',
 eyeoff:'<path d="M3 3l18 18M10.6 6.1A9.7 9.7 0 0 1 12 6c5 0 8.5 4 9.5 6a12 12 0 0 1-2.6 3.3M6.2 7.6C4.4 8.8 3.1 10.5 2.5 12c1 2 4.5 6 9.5 6 1.5 0 2.9-.4 4.1-1"/>',
 sync:'<path d="M20 11a8 8 0 0 0-14.5-4.5L4 8M4 13a8 8 0 0 0 14.5 4.5L20 16M4 4v4h4M20 20v-4h-4"/>',
 tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>',
 watch:'<rect x="6" y="6" width="12" height="12" rx="3.5"/><path d="M9 6l1-3h4l1 3M9 18l1 3h4l1-3M12 10v2.5l1.5 1"/>',
 wave:'<path d="M3 12h2M7 8v8M11 5v14M15 9v6M19 11v2"/>',
 sparkles:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>',
 route:'<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7"/>',
 grid:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
 mountain:'<path d="M3 19l6-10 4 6 2-3 6 7z"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
 smile:'<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5v.5M15 9.5v.5"/>',
});

/* ---------- extra state ---------- */
const XDEF=()=>({calView:'month',calSel:'Nov 15',kq:'',khist:['coffee','river','library'],fsort:'Newest',fq:'',
 todos:[{t:'Fix the desk lamp',d:false},{t:'Mail the postcards to Grandma',d:true},{t:'Pick a sunny day for a bike ride',d:false},{t:'Print the ginkgo photo, 5×7',d:false}],
 tl:{},tend:{},thide:[],thr:0,mapT:null,quiet:false,ckd:10,pc:{id:'e0',to:'Grandma',msg:null,flip:false},pcPlace:true,sent:[],iss:0,issNote:'',lix:'e0',mk:0,mkok:'',
 sdraft:{b:'',by:'date',date:'2026-12-24',place:'North Park'},
 seals:[{by:'date',on:'2026-11-15',made:'2026-11-01',b:'By the time you read this the ginkgos will have turned. Did you go and look, or did you only mean to?'},{by:'place',on:'Old Library',made:'2026-11-06',b:'Third table from the tall window. You said you would finish the book here. Sit down and read one chapter before you take a photo.'},{by:'date',on:'2027-03-01',made:'2026-11-08',b:'Is the lamp fixed yet?'}],
 ck:30,checked:false,media:[],rec:false,recT:0,linked:{photos:true,voice:true,loc:true,text:true},cover:'night',
 tags:{life:['rain','café','window'],pro:['run','river','evening']},tagFor:'life',comTab:'near',follow:['Mina'],liked:[],later:[],saved:[],hidden:[],post:0,
 wh:'All',whispers:[],titleIdx:0,chatTone:'Warm',chat:[],favs:{steps:true,hr:true,sleep:true},tsel:[6,6,6,6,6],trend:0,devPri:'Apple Watch',
 fp:'map',fpq:'',locq:'',spot:0,train:0,memo:0,lang:'English',region:'United States',len:'Medium',
 share:{ig:true,th:true,long:false,gpx:false},past:[],plan:'annual',faq:0,fb:{s:'Good',t:''},conflict:null,
 nick:'Alex Rivera',bio:'Collecting small light: ginkgo mornings, rainy windows and the long way home.',
 exp:'md',lifeLink:'pending',proLink:'pending',accounts:['Alex Rivera','Sam'],signup:false,mapSel:'e0',gal:0,lifeTitle:'Rain on the Window',lifeBody:'Drops on the glass merged into tiny streams. Looking through the rain, the streetlamps across the road lit up one by one. I ordered a second latte just to stay.',proTitle:'Evening Jog by the River',proBody:'Ran 6.42 km along Willow River. Crisp air after the rain, legs heavy for the first two kilometres, then easy. Bridge lights came on at 17:40.',inserted:false});
S.x=Object.assign(XDEF(),S.x||{});
S.x.media=[];S.x.rec=false;S.x.chat=[];
const X=new Proxy({},{get:(t,k)=>(S.x||(S.x=XDEF()))[k],set:(t,k,v)=>{(S.x||(S.x=XDEF()))[k]=v;return true}});
const seg2=(items,cur,act,style='')=>`<div class="seg" style="${style}">${items.map(([k,l])=>`<button class="${cur===k?'on':''}" data-a="${act}:${k}">${l}</button>`).join('')}</div>`;
const H=(t,sub='',right='')=>`${backbar(right)}<h1 style="margin-top:6px">${t}</h1>${sub?`<p class="sub sm" style="margin:6px 0 0">${sub}</p>`:''}`;
const TH=(t,sub='',right='')=>`<div class="row" style="padding-top:8px;align-items:flex-end"><div class="sp"><h1>${t}</h1>${sub?`<div class="sub sm" style="margin-top:4px">${sub}</div>`:''}</div>${right}</div>`;
const li=(i,t,d='',v='',to='',extra='')=>`<button class="li" ${to?`data-a="${to}"`:''}>${i?`<span class="ico">${ic(i)}</span>`:''}<div class="sp"><div class="t">${t}</div>${d?`<div class="d">${d}</div>`:''}</div>${v?`<span class="v">${v}</span>`:''}${extra}${to?`<span class="chev">${ic('right')}</span>`:''}</button>`;
const erow=(e,extra='')=>`<button class="li" data-a="open:${e.id}">${e.img?pf(e.img,'width:52px;height:52px;border-radius:12px;flex:none'):`<span class="txtthumb">${esc(e.title[0])}</span>`}<div class="sp"><div class="t ser" style="font-size:19px;line-height:1.15">${esc(e.title)}</div><div class="d">${e.d} · ${esc(e.loc.split(' · ')[0])}${extra}</div></div><span class="chev">${ic('right')}</span></button>`;
const byId=id=>S.entries.find(e=>e.id===id);
const cover=(k,kicker,title,sub,h=220)=>`<div class="pf cov" style="height:${h}px">${im(k)}<div class="covsh"></div><div class="covt"><div class="lbl" style="color:rgba(255,255,255,.78)">${kicker}</div><div class="ser" style="font-size:30px;line-height:1.05;margin-top:4px">${title}</div>${sub?`<div class="sm" style="opacity:.88;margin-top:6px">${sub}</div>`:''}</div></div>`;
const chk=on=>`<span class="ck ${on?'on':''}">${ic('check')}</span>`;
const radio=on=>`<span class="radio ${on?'on':''}"><i></i></span>`;

/* ---------- P04 Memory Atlas ---------- */
const PINS={e0:[96,84],e2:[214,236],e3:[286,150],e5:[160,180],e6:[250,262],e7:[330,300],e8:[60,214],e10:[120,300],e11:[300,96],e12:[200,60],e13:[150,240],e15:[178,206],e16:[40,140],e17:[90,150],e19:[70,40]};
// time travel: position t runs over the photo pins in the order they were taken
const ATL=Object.entries(PINS).filter(([id])=>E0.find(e=>e.id===id&&e.img)).sort((a,b)=>b[0].slice(1)-a[0].slice(1));
const ATSEG=ATL.slice(1).map(([,[x,y]],i)=>{const [a,b]=ATL[i][1],k=i%2?.16:-.16;return `M${a} ${b} Q${((a+x)/2+(y-b)*k).toFixed(1)} ${((b+y)/2-(x-a)*k).toFixed(1)} ${x} ${y}`});
let atOn=false;
const mapT=()=>X.mapT===null?ATL.length-1:X.mapT;
const atIcon=()=>`<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="${atOn?'M7 5h3.6v14H7zM13.4 5H17v14h-3.6z':'M8 5l11 7-11 7z'}"/></svg>`;
const segSt=(i,t)=>{const p=Math.max(0,Math.min(1,t-i)),age=t-i-1;return `stroke-dashoffset:${(1-p).toFixed(3)};opacity:${p?Math.max(.1,1-Math.max(0,age)*.24).toFixed(2):0}`};
// light at each hour: [hour, r,g,b, strength]; positions between pins blend, so playback never strobes
const SKY=[[5,40,52,96,.4],[7,255,170,110,.26],[9.5,255,236,200,.08],[14,255,255,255,0],[16,255,206,130,.16],[17.6,240,120,70,.3],[19,70,62,120,.4],[22,22,30,66,.52]];
const skyAt=h=>{h=Math.max(5,Math.min(22,h));let i=1;while(SKY[i][0]<h)i++;const a=SKY[i-1],b=SKY[i],k=(h-a[0])/(b[0]-a[0]);return [1,2,3,4].map(j=>a[j]+(b[j]-a[j])*k)};
const duskSt=t=>{const i=Math.min(ATL.length-2,Math.floor(t)),k=t-i,h=n=>skyAt(hourOf(byId(ATL[n][0])||E0[0])),a=h(i),b=h(i+1),c=a.map((v,j)=>v+(b[j]-v)*k);return `background:rgba(${c.slice(0,3).map(Math.round).join(',')},${c[3].toFixed(3)})`};
const atCap=t=>{const n=Math.floor(t+.001),e=byId(ATL[n][0]);return `${e.d.toUpperCase()} · ${e.t} · ${n+1} OF ${ATL.length}`};
function atSet(t){const was=X.mapSel;X.mapT=t;const n=Math.floor(t+.001);X.mapSel=ATL[n][0];
 const at=ph.querySelector('.scr:not(.leave) .atlas');if(!at)return;
 at.querySelectorAll('.sg').forEach((p,i)=>p.setAttribute('style',segSt(i,t)));document.getElementById('dusk').setAttribute('style',duskSt(t));
 at.querySelectorAll('.pin').forEach((p,i)=>{p.classList.toggle('wait',i>t+.001);p.classList.toggle('on',i===n)});
 const r=document.getElementById('atr');r.value=t;r.style.setProperty('--p',t/(ATL.length-1)*100+'%');
 const c=atCap(t);document.getElementById('atcap').textContent=c;r.setAttribute('aria-valuetext',c);
 if(was!==X.mapSel){const d=document.createElement('div');d.innerHTML=V['map']();fxPatch(document.getElementById('atsel'),d.querySelector('#atsel').innerHTML)}}
function atStop(){atOn=false;const b=document.getElementById('atplay');if(b){b.innerHTML=atIcon();b.setAttribute('aria-label','Play November')}save()}
function atPlay(){const end=ATL.length-1;if(mapT()>=end-.01)atSet(0);atOn=true;const b=document.getElementById('atplay');b.innerHTML=atIcon();b.setAttribute('aria-label','Pause');
 let last=performance.now(),hold=0;const run=atPlay.id=(atPlay.id||0)+1;
 const step=now=>{if(!atOn||run!==atPlay.id)return;if(cur()!=='map'||!document.getElementById('atr')){atOn=false;return}
  const dt=Math.min(now-last,100);last=now;
  if(RM()){hold+=dt;if(hold>900){hold=0;atSet(Math.min(end,Math.floor(mapT()+.001)+1))}}
  else if(hold>0)hold-=dt;else{const t=mapT(),n=Math.floor(t+.001)+1,nt=Math.min(end,t+dt/850);if(nt>=n){atSet(n);hold=420}else atSet(nt)}
  if(mapT()>=end-.001){atStop();return}requestAnimationFrame(step)};requestAnimationFrame(step)}
V['map']=()=>{const e=byId(X.mapSel)||S.entries[0];const also=S.entries.filter(x=>x.id!==e.id&&x.loc.split(' · ')[0]===e.loc.split(' · ')[0]);
 return `${TH('Memory atlas','Tap a place, or play the month back',`<button class="icb" data-a="go:walk" aria-label="Weekend walk">${ic('route')}</button>`)}
 <div class="atlas"><svg viewBox="0 0 362 367" aria-hidden="true">
  <rect width="362" height="367" fill="var(--card)"/>
  ${[[14,14,120,92],[150,10,96,70],[262,12,88,120],[12,120,70,150],[96,118,120,70],[230,150,118,70],[92,300,110,56],[220,300,130,56]].map(([x,y,w,h],i)=>`<rect class="blk" style="--i:${i}" x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="var(--card2)"/>`).join('')}
  <path class="river" d="M-10 250 C60 230 120 270 190 240 S300 190 380 215" stroke="#8fb4cf" stroke-width="26" fill="none" opacity=".5"/>
  <path d="M0 110 H362 M140 0 V367 M0 290 H362 M256 0 V367" stroke="var(--bg)" stroke-width="7"/>
  ${ATSEG.map((d,i)=>`<path class="sg" d="${d}" pathLength="1" style="${segSt(i,mapT())}"/>`).join('')}
  ${[['NORTH PARK',30,64],['OLD TOWN',176,46],['SOUTHGATE',272,142],['LINDEN',20,196],['WILLOW RIVER',150,276],['EAST SHORE',262,328]].map(([t,x,y])=>`<text x="${x}" y="${y}" font-family="Geist Mono" font-size="8.5" letter-spacing=".08em" fill="var(--faint)">${t}</text>`).join('')}
 </svg>
 <div class="dusk" id="dusk" style="${duskSt(mapT())}"></div>
 ${ATL.map(([id,[x,y]],i)=>{const en=byId(id);if(!en)return '';return `<button class="pin ${X.mapSel===id?'on':''} ${i>mapT()+.001?'wait':''}" style="left:${x}px;top:${y}px;--i:${i}" data-a="mapsel:${id}" aria-label="${esc(en.title)}">${pf(en.img,'','pinph')}</button>`}).join('')}
 <div class="atlas-c lbl" id="atcap">${atCap(mapT())}</div></div>
 <div class="scrub"><button class="scp" id="atplay" data-a="atplay" aria-label="${atOn?'Pause':'Play November'}">${atIcon()}</button><div class="sp"><input type="range" id="atr" min="0" max="${ATL.length-1}" step="0.02" value="${mapT()}" style="--p:${mapT()/(ATL.length-1)*100}%" aria-label="Move through November" aria-valuetext="${atCap(mapT())}"><div class="row lbl"><span class="sp">NOV 1</span><span>NOV 15</span></div></div></div>
 <div id="atsel">
 <button class="card selc" data-a="open:${e.id}" style="margin-top:14px">${pf(e.img||'ginkgo','width:58px;height:58px;border-radius:12px;flex:none')}<div class="sp"><div class="ser" style="font-size:21px;line-height:1.1">${esc(e.loc)}</div><div class="lbl" style="margin-top:4px">${e.d.toUpperCase()} · ${e.t}</div></div><span class="btn sm acc" style="pointer-events:none">Read</span></button>
 <p class="read" style="font-size:19px;margin-top:16px" key="${e.id}">${esc(e.body)}</p>
 ${also.length?`<div class="sec"><h2>Also here</h2><span class="lbl">${also.length} MORE</span></div><div class="rel">${also.map(x=>`<button data-a="open:${x.id}">${x.img?pf(x.img,'height:104px;border-radius:14px'):`<div class="txtcard">${esc(x.title)}</div>`}<b>${esc(x.title)}</b><span class="lbl">${x.d.toUpperCase()}</span></button>`).join('')}</div>`:''}</div>
 <div class="sec"><h2>Nearby notes</h2><span class="lbl">FORMAL ENTRIES</span></div>
 <button class="card" style="width:100%;text-align:left" data-a="go:entry-detail"><div class="row"><b class="sp">Riverside Trail · Evening Jog</b><span class="lbl">YESTERDAY</span></div><div class="mini3">${['night','rain','river'].map(k=>pf(k)).join('')}</div><div class="sub sm" style="margin-top:8px">5 photos · 6.2 km · The rain had just stopped, so I detoured along the river.</div></button>`};

/* ---------- P05 Calendar ---------- */
const NOV=Array.from({length:42},(_,i)=>{const d=i-5;return d});
V['journal-calendar']=()=>{const sel=S.entries.filter(e=>e.d===X.calSel);const all=[...S.entries];
 const head=TH('Calendar','Review by date',`<button class="icb" data-a="go:keywords" aria-label="Search">${ic('search')}</button><button class="icb" data-a="go:find" aria-label="Sort and filter">${ic('filter')}</button>`);
 const segc=seg2([['month','Month'],['timeline','Timeline']],X.calView,'calview','margin-top:16px');
 if(X.calView==='timeline'){
  return `${head}${segc}
  <button class="card wk" data-a="go:week" style="margin-top:14px">${pf('ginkgo','width:64px;height:64px;border-radius:12px;flex:none')}<div class="sp"><div class="lbl">WEEKLY RECAP</div><div class="ser" style="font-size:22px;line-height:1.1;margin-top:3px">This week in Lumina</div><div class="sub xs">Nov 9 — 15 · ${weekEntries().length} notes</div></div><span class="chev">${ic('right')}</span></button>
  <div class="tl">${all.map((e,i)=>`<button class="tli" data-a="open:${e.id}"><div class="tlw"><b class="num">${e.d.split(' ')[1]}</b><span class="lbl">${e.t}</span></div><div class="tld"></div><div class="tlc">${e.img?pf(e.img,'height:150px;border-radius:14px'):''}<div class="ser" style="font-size:21px;line-height:1.12;margin-top:${e.img?8:0}px">${esc(e.title)}</div><div class="sub xs" style="margin-top:2px">${esc(e.loc)}</div><p class="sm sub clamp2" style="margin:6px 0 0">${esc(e.body)}</p></div></button>`).join('')}</div>`}
 return `${head}${segc}
 <div class="card cal" style="margin-top:14px"><div class="row"><b class="sp" style="font-size:15px">November 2026</b><span class="lbl">${plural(photoCount(all),'photo').toUpperCase()} · ${all.length} ENTRIES</span></div>
  <div class="cg7 lbl" style="margin-top:12px">${['M','T','W','T','F','S','S'].map(d=>`<span>${d}</span>`).join('')}</div>
  <div class="cg7 days">${NOV.map((d,i)=>{if(d<1||d>30)return `<span class="cd dim" style="--i:${i}">${d<1?31+d:d-30}</span>`;const key='Nov '+d;const es=S.entries.filter(e=>e.d===key);const ph=es.find(e=>e.img);
   return `<button class="cd ${X.calSel===key?'on':''} ${es.length&&!ph?'tx':''}" style="--i:${i}" data-a="calsel:${key}">${ph?pf(ph.img,'','cdp'):''}<span>${d}</span></button>`}).join('')}</div></div>
 ${sel.length?sel.map(e=>`<button class="card selc" data-a="open:${e.id}" style="margin-top:12px">${e.img?pf(e.img,'width:62px;height:62px;border-radius:12px;flex:none'):`<span class="txtthumb" style="width:62px;height:62px">${esc(e.title[0])}</span>`}<div class="sp"><div class="lbl">${X.calSel.toUpperCase()} · SELECTED</div><div class="ser" style="font-size:21px;line-height:1.1;margin-top:3px">${esc(e.title)}</div><div class="sub xs">${esc(e.loc)} · ${e.t}</div></div></button>`).join('')
 :`<div class="card sm sub" style="margin-top:12px">Nothing written on ${X.calSel}. <button class="lnk" data-a="calsel:Nov 15">Back to Nov 15</button></div>`}
 <div class="sec"><h2>Journal review</h2><span class="lbl">${all.length} ENTRIES</span></div>
 <div class="list">${all.map(e=>erow(e)).join('')}</div>
 <div class="sec"><h2>Places this month</h2></div>
 <div class="pl3">${[['coffee','Corner shop'],['ginkgo','North Park'],['oldtown','Old Town café']].map(([k,t])=>`<button data-a="tab:map">${pf(k,'height:74px;border-radius:12px')}<span class="xs">${t}</span></button>`).join('')}</div>`};

/* ---------- P06 Search Journals ---------- */
const match=(e,q)=>{q=q.toLowerCase();if(q==='text-only')return !e.img;if(q==='photos')return !!e.img;return [e.title,e.loc,e.d,e.t,e.body,e.cats.join(' '),(e.tags||[]).join(' ')].join(' ').toLowerCase().includes(q)};
V['keywords']=()=>{const q=X.kq.trim();const res=q?S.entries.filter(e=>match(e,q)):[];
 return `${H('Search journals')}
 <form class="sbox" data-f="ksubmit" style="margin-top:16px">${ic('search')}<input id="kq" type="search" value="${esc(X.kq)}" placeholder="Title, place, mood, date" autocomplete="off" aria-label="Search journals"><button class="lnk" type="submit">Search</button></form>
 <div id="kres">${q?kres(res,q):kempty()}</div>`};
const kempty=()=>`<div class="sec"><h2>Suggested searches</h2></div><div class="chips">${['Coffee','Walk','Library','Text-only','Rain','Night','River','Bakery'].map((c,i)=>`<button style="--i:${i}" data-a="kchip:${c}">${c}</button>`).join('')}</div>
 <div class="sec"><h2>Search history</h2>${X.khist.length?`<button class="lnk" data-a="kclear">Clear</button>`:''}</div>
 ${X.khist.length?`<div class="list">${X.khist.map(h=>`<button class="li" data-a="kchip:${esc(h)}"><span class="ico">${ic('clock')}</span><div class="sp t">${esc(h)}</div><span class="chev">${ic('right')}</span></button>`).join('')}</div>`:'<p class="sub sm">No history yet. Searches you submit appear here.</p>'}`;
const kres=(res,q)=>`<div class="lbl" style="margin:18px 0 10px">${res.length} RESULT${res.length===1?'':'S'} FOR “${esc(q.toUpperCase())}”</div>${res.length?`<div class="list">${res.map(e=>erow(e)).join('')}</div>`:`<div class="empty">No journals match. Try a place, a month, or “text-only”.</div>`}`;

/* ---------- P07 Search Notes & Filter ---------- */
const dnum=e=>parseInt(e.d.split(' ')[1])*10000+parseInt(e.t.replace(':',''));
V['find']=()=>`${H('Search notes')}
 <label class="sbox" style="margin-top:16px">${ic('search')}<input id="fq" type="search" value="${esc(X.fq)}" placeholder="Filter by any word" aria-label="Filter notes"></label>
 ${seg2([['Newest','Newest'],['Oldest','Oldest'],['Edited','Edited']],X.fsort,'fsort','margin-top:12px')}
 <div id="fres">${fres()}</div>`;
const fres=()=>{let r=S.entries.filter(e=>!X.fq||match(e,X.fq));if(X.fsort==='Edited')r=r.filter(e=>e.edited);r=[...r].sort((a,b)=>X.fsort==='Oldest'?dnum(a)-dnum(b):dnum(b)-dnum(a));
 return r.length?`<div class="list" style="margin-top:14px">${r.map(e=>erow(e,e.edited?' · edited':'')).join('')}</div>`:`<div class="empty">${X.fsort==='Edited'?'No entries edited on this device yet. Open a journal and tap the pencil.':'Nothing matches. Adjust the keyword or the filter.'}</div>`};

/* ---------- P08 Light Gallery ---------- */
V['album']=()=>{const ph=S.entries.filter(e=>e.img);
 return `${H('Light gallery','Swipe left or right to flip through journals.')}
 <div class="gal" id="gal">${ph.map((e,i)=>`<button class="gcard" data-a="open:${e.id}" style="--i:${i}">${pf(e.img,'height:400px;border-radius:22px','','l')}<div class="ser" style="font-size:25px;line-height:1.08;margin-top:12px">${esc(e.title)}</div><div class="lbl" style="margin-top:4px">${e.d.toUpperCase()} · ${esc(e.loc.split(' · ')[0].toUpperCase())}</div><p class="sm sub clamp2" style="margin:6px 0 0">${esc(e.body)}</p></button>`).join('')}</div>
 <div class="gdots">${ph.map((e,i)=>`<i class="${i===0?'on':''}"></i>`).join('')}</div>
 <button class="card selc" style="margin-top:14px" data-a="${S.mode==='pro'?'go:pro-journal':'tab:journal-calendar'}"><span class="ico2">${ic('cal')}</span><div class="sp"><b>All journals</b><div class="sub xs">${S.mode==='pro'?'Pro journal':'Review by date'}</div></div><span class="chev">${ic('right')}</span></button>`};

/* ---------- P09 This Week ---------- */
V['week']=()=>{const wk=weekEntries();
 return `${H('This week in Lumina')}
 <div style="margin-top:16px">${cover('ginkgo','WEEK 46 · 2026','Nov 9 — Nov 15',`${wk.length} notes · ${photoCount(wk)} photographs · ${placeCount(wk)} places`,190)}</div>
 <div class="card" style="margin-top:14px"><div class="row"><span class="lbl sp">RECAP</span>${pv('ai','Written by Gemma 3')}</div><div class="ser" style="font-size:23px;line-height:1.1;margin:8px 0">From desk to ginkgo walk</div><p class="sm" style="margin:0;line-height:1.6">Monday night belonged to photos under the lamp. Midweek you crossed the bridge into a headwind, kept a slow morning at the café, and watched the rain from Southgate Lane. The week ended outside: the long way home by the river, and two laps under the ginkgos.</p></div>
 <button class="card selc" style="margin-top:12px" data-a="go:issue">${pf('ginkgo','width:44px;height:58px;border-radius:4px;flex:none')}<div class="sp"><b>The November issue</b><div class="sub xs">The whole month as a magazine</div></div><span class="chev">${ic('right')}</span></button>
 <div class="sec"><h2>Every note</h2><span class="lbl">NEWEST FIRST</span></div>
 <div class="list">${wk.map(e=>erow(e,' · '+e.t)).join('')}</div>`};

/* ---------- P10 Favorites ---------- */
V['stars']=()=>{const f=S.entries.filter(e=>e.fav);
 return `${H('My favorites',f.length?`${f.length} saved journal${f.length>1?'s':''}, in the order you saved them.`:'')}
 ${f.length?`<div class="list" style="margin-top:16px">${f.map(e=>`<div class="li">${e.img?pf(e.img,'width:52px;height:52px;border-radius:12px;flex:none'):`<span class="txtthumb">${esc(e.title[0])}</span>`}<button class="sp" style="text-align:left" data-a="open:${e.id}"><div class="t ser" style="font-size:19px">${esc(e.title)}</div><div class="d">${e.d} · ${esc(e.loc.split(' · ')[0])}</div></button><button class="icb heart on" data-a="unfav:${e.id}" aria-label="Remove from favorites">${fic('heart')}</button></div>`).join('')}</div>
 <p class="lbl" style="margin-top:12px">PERSONAL JOURNALS ONLY · COMMUNITY BOOKMARKS LIVE IN COMMUNITY ACTIVITY</p>`
 :`<div class="emptyst"><div class="eh">${ic('heart')}</div><b>No favorited journals yet</b><p class="sub sm">Open a journal and tap the heart in the top right. It will wait for you here.</p><button class="btn sm" data-a="tab:assistant-home">Go to Quick Notes</button></div>`}`};

/* ---------- P11 To-Do ---------- */
V['todos']=()=>{const rem=X.todos.filter(t=>!t.d).length;
 return `${H('To-do list')}
 <form class="addbar" data-f="todoadd" style="margin-top:16px"><input id="tdi" placeholder="Something for later" aria-label="New task" autocomplete="off"><button class="btn sm acc" type="submit">Add</button></form>
 <div class="row" style="margin:18px 0 10px"><b class="sp" style="font-size:16px"><span class="num">${rem}</span> remaining · <span class="num">${X.todos.length}</span> total</b><div class="prog" style="width:90px"><i style="width:${X.todos.length?(X.todos.length-rem)/X.todos.length*100:0}%;background:var(--acc)"></i></div></div>
 <div class="list">${X.todos.map((t,i)=>`<button class="li todo ${t.d?'done':''}" data-a="todo:${i}">${chk(t.d)}<div class="sp t">${esc(t.t)}</div><span class="lbl">${t.d?'DONE':'OPEN'}</span></button>`).join('')||'<div class="li sub sm">Nothing yet.</div>'}</div>
 <p class="lbl" style="margin-top:12px">STORED SEPARATELY FOR EACH LOCAL ACCOUNT</p>`};

/* ---------- P12 Daily Check-in ---------- */
// quiet days are blank pages: no streaks, no percentages, nothing to lose
V['checkin']=()=>{const done=[1,2,3,4,5,7,8,9,11,12,13,14].concat(X.checked?[15]:[]),quiet=[6,10].concat(X.quiet?[15]:[]);
 const wk=X.ck===7,days=NOV.map((d,i)=>[d,i]).filter(([d])=>!wk||(d>=9&&d<=15)),D=X.ckd,es=S.entries.filter(e=>e.d==='Nov '+D),isQ=quiet.includes(D);
 const by=S.entries.slice().sort((a,b)=>hourOf(a)-hourOf(b)),first=by[0],last=by[by.length-1];
 return `${H('Check-in','Say hello to the day, or let it be a quiet one.')}
 <div class="card" style="margin-top:16px"><div class="row"><b class="sp" style="font-size:18px">November 2026</b>${seg2([[7,'Week'],[30,'Month']],wk?7:30,'ckp','width:150px')}</div>
  <div class="cg7 lbl" style="margin-top:14px">${['M','T','W','T','F','S','S'].map(d=>`<span>${d}</span>`).join('')}</div>
  <div class="cg7 ckd">${days.map(([d,i])=>{if(d<1||d>30)return `<span class="ckc dim">${d<1?31+d:d-30}</span>`;if(d>15)return `<span class="ckc" style="--i:${i}">${d}</span>`;const on=done.includes(d),q=quiet.includes(d);return `<button class="ckc ${on?'on':''} ${q?'quiet':''} ${d===D?'sel':''}" style="--i:${i}" data-a="ckday:${d}" aria-pressed="${d===D}" aria-label="November ${d}, ${on?'checked in':q?'quiet day':'today'}">${d}</button>`}).join('')}</div>
  <div class="row sm sub ckk"><span><i class="f"></i>Checked in</span><span><i></i>Quiet day</span></div></div>
 <div class="card ckpg ${isQ?'q':''}" style="margin-top:12px"><div class="lbl">NOV ${D}${isQ?' · A QUIET DAY':''}</div>${isQ?`<p class="ser">${es.length?'You didn’t check in, and that’s fine. The day still left something behind.':'A blank page. It belongs in the book too.'}</p>`:!done.includes(D)?`<p class="ser">Today is still open.</p>`:''}${es.map(e=>`<button class="row" data-a="open:${e.id}">${e.img?pf(e.img,'width:44px;height:44px;border-radius:10px;flex:none'):`<span class="txtthumb" style="width:44px;height:44px;font-size:21px">${esc(e.title[0])}</span>`}<span class="sp"><span class="ser" style="font-size:18px;display:block;line-height:1.15">${esc(e.title)}</span><span class="lbl">${e.t}</span></span><span class="chev">${ic('right')}</span></button>`).join('')}</div>
 <div class="row" style="margin-top:14px;gap:8px"><button class="btn ${X.checked?'line':'acc'}" data-a="checkin">${X.checked?ic('check')+'Checked in':'Check in today'}</button><button class="btn line" data-a="quiet" aria-pressed="${X.quiet}">${X.quiet?ic('check')+'Resting today':'Keep today quiet'}</button></div>
 <div class="sec"><h2>What November holds</h2></div>
 <div class="list">${li('sun','Earliest note',esc(first.title),first.t,'open:'+first.id)}${li('moon','Latest note',esc(last.title),last.t,'open:'+last.id)}${li('pin','Places',`${placeCount(S.entries)} so far, counting home as one`,'','tab:map')}${li('book','November issue','Read the month as a magazine','','go:issue')}</div>`};

/* ---------- P13 Media Library ---------- */
V['media']=()=>`${H('Media library','Imported photos and audio are kept for this preview session only.')}
 <div class="list" style="margin-top:16px">${li('img','Import photo','JPEG, HEIF or PNG from this device','','mimport')}${li('music','Import audio','M4A, MP3 or WAV','','importaudio')}${li('rec','Record','Opens the voice recorder','','go:voice')}</div>
 <div class="sec"><h2>Session assets · <span class="num">${X.media.length}</span></h2></div>
 ${X.media.length?`<div class="list">${X.media.map(m=>`<div class="li">${m.kind==='photo'?`<span class="mthumb" style="background-image:url(${m.url})"></span>`:`<span class="ico">${ic('wave')}</span>`}<div class="sp"><div class="t">${esc(m.name)}</div><div class="d">${m.kind==='photo'?'Photo':'Audio'} · ${m.size}</div>${m.kind==='audio'&&m.url?`<audio controls src="${m.url}" style="width:100%;height:32px;margin-top:6px"></audio>`:''}</div></div>`).join('')}</div>`
 :`<div class="emptyst" style="padding-top:26px"><div class="eh">${ic('lib')}</div><p class="sub sm">Nothing imported yet. Imports here do not create journal entries.</p></div>`}`;

/* ---------- P14 Voice Recorder ---------- */
V['voice']=()=>`${H('Voice recorder')}
 <div class="micwrap ${X.rec?'rec':''}"><div class="mic">${ic('mic')}</div><i></i><i></i><i></i></div>
 <div style="text-align:center"><div class="num" style="font-size:34px;letter-spacing:-.02em" id="rect">${fmtT(X.recT)}</div><div class="sub sm">${X.rec?'Recording on device…':'Capture the sound of this moment'}</div></div>
 ${X.rec?`<div class="livewave">${Array.from({length:36},(_,i)=>`<i style="--i:${i}"></i>`).join('')}</div>`:''}
 <button class="btn ${X.rec?'':'acc'}" style="margin-top:20px;border-radius:30px" data-a="rec">${X.rec?ic('check')+'Stop &amp; save':ic('rec')+'Start recording'}</button>
 <p class="lbl" style="text-align:center;margin-top:12px">SAVED TO THIS PREVIEW’S MEDIA LIBRARY WHEN STOPPED · GOING BACK CANCELS</p>
 <button class="card selc" style="margin-top:16px" data-a="importaudio"><span class="ico2">${ic('music')}</span><div class="sp"><b>Import audio from file</b><div class="sub xs">If the microphone is unavailable, pick a recording instead</div></div><span class="chev">${ic('right')}</span></button>`;
const fmtT=s=>`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;
