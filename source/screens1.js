/* ================= remaining screens (P04–P92) ================= */

/* ---------- extra state ---------- */
const XDEF=()=>({wk:0,calM:10,rpM:10,fold:{},rep:{},cv:{kind:'w',obj:'mag'},pcf:'mat',issF:'none',body:{h:'',w:'',unit:'cm'},
 myposts:[],dr:{cap:'',img:null,loc:'',place:false},picks:{on:false,topics:[],time:'08:00'},vauto:60,vcloud:false,
 ag:{src:{journal:true,photos:true,places:true,health:true,workouts:true,history:true},kept:[],gone:[],fix:{},chat:[],tab:'today'},
 conn:{apple:{on:true,dir:'in',w:true,r:true,h:true},garmin:{on:true,dir:'in',w:true,r:true,h:true},komoot:{on:true,dir:'in',w:true,r:true,h:false}},connId:'strava',wst:{},
 moods:null,calView:'month',calSel:'Nov 15',kq:'',khist:['coffee','river','library'],fsort:'Newest',fq:'',
 todos:[{t:'Fix the desk lamp',d:false},{t:'Mail the postcards to Grandma',d:true},{t:'Pick a sunny day for a bike ride',d:false},{t:'Print the ginkgo photo, 5×7',d:false}],
 tl:{},tend:{},thide:[],thr:0,mapT:null,quiet:false,ckd:10,pc:{id:'e0',to:'Grandma',msg:null,flip:false},pcPlace:true,sent:[],iss:0,issNote:'',lix:'e0',mkok:'',
 sdraft:{b:'',by:'date',date:'2026-12-24',place:'North Park'},
 seals:[{by:'date',on:'2026-11-15',made:'2026-11-01',b:'By the time you read this the ginkgos will have turned. Did you go and look, or did you only mean to?'},{by:'place',on:'Old Library',made:'2026-11-06',b:'Third table from the tall window. You said you would finish the book here. Sit down and read one chapter before you take a photo.'},{by:'date',on:'2027-03-01',made:'2026-11-08',b:'Is the lamp fixed yet?'}],
 ck:30,checked:false,media:[],rec:false,recT:0,linked:{photos:true,voice:true,loc:true,text:true},cover:'night',
 tags:{life:['rain','café','window'],pro:['run','river','evening']},tagFor:'life',comTab:'you',follow:['Mina'],liked:[],later:[],saved:[],hidden:[],post:0,
 wh:'All',whispers:[],titleIdx:0,chatTone:'Warm',chat:[],favs:{steps:true,hr:true,sleep:true},tsel:[6,6,6,6,6],trend:0,devPri:'Apple Watch',
 fp:'map',fpq:'',locq:'',spot:0,train:0,memo:0,lang:'en',region:'US',wsel:null,len:'Medium',
 share:{ig:true,th:true,long:false,gpx:false},past:[],plan:'annual',faq:0,fb:{s:'Good',t:''},conflict:null,
 nick:'Alex Rivera',bio:'Collecting small light: ginkgo mornings, rainy windows and the long way home.',
 exp:'md',formalBody:null,lifeAi:false,lifeLink:'pending',proLink:'pending',accounts:['Alex Rivera','Sam'],signup:false,mapSel:'e0',gal:0,lifeTitle:'Rain on the Window',lifeBody:'Drops on the glass merged into tiny streams. Looking through the rain, the streetlamps across the road lit up one by one. I ordered a second latte just to stay.',proTitle:'Evening Jog by the River',proBody:'Ran 6.42 km along Willow River. Crisp air after the rain, legs heavy for the first two kilometres, then easy. Bridge lights came on at 17:40.',inserted:false});
S.x=Object.assign(XDEF(),S.x||{});
S.x.lang=LOLD[S.x.lang]||S.x.lang;S.x.region=ROLD[S.x.region]||S.x.region;if(!LANGS.some(l=>l[0]===S.x.lang))S.x.lang='en';
S.x.media=[];S.x.rec=false;S.x.chat=[];
const X=new Proxy({},{get:(t,k)=>(S.x||(S.x=XDEF()))[k],set:(t,k,v)=>{(S.x||(S.x=XDEF()))[k]=v;return true}});
const seg2=(items,cur,act,style='')=>`<div class="seg" style="${style}">${items.map(([k,l])=>`<button class="${cur===k?'on':''}" data-a="${act}:${k}">${l}</button>`).join('')}</div>`;
const H=(t,sub='',right='')=>`${backbar(right)}<h1 style="margin-top:6px">${t}</h1>${sub?`<p class="sub" style="font-size:15px;margin:6px 0 0">${sub}</p>`:''}`;
const TH=(t,sub='',right='')=>`<div class="row" style="padding-top:8px;align-items:flex-end"><div class="sp"><h1>${t}</h1>${sub?`<div class="sub" style="font-size:15px;margin-top:4px">${sub}</div>`:''}</div>${right}</div>`;
const li=(i,t,d='',v='',to='',extra='')=>`<button class="li" ${to?`data-a="${to}"`:''}>${i?`<span class="ico">${ic(i)}</span>`:''}<div class="sp"><div class="t">${t}</div>${d?`<div class="d">${d}</div>`:''}</div>${v?`<span class="v">${v}</span>`:''}${extra}${to?`<span class="chev">${ic('right')}</span>`:''}</button>`;
const erow=(e,extra='')=>`<button class="li" data-a="open:${e.id}">${e.img?pf(e.img,'width:52px;height:52px;flex:none'):tNote(e)}<div class="sp"><div class="t ser" style="font-size:19px;line-height:1.15">${esc(e.title)}</div><div class="d" style="font-size:15px">${e.d}${extra}</div></div><span class="chev">${ic('right')}</span></button>`;
// whose words a text is set in: the dotted hand is Lumina's draft, until you change or keep it
const voiceOf=e=>e.src==='ai'&&!e.edited&&e.body?'gs':'ser';
const byId=id=>S.entries.find(e=>e.id===id)||S.arch.find(e=>e.id===id);
const cover=(k,kicker,title,sub,h=220)=>`<div class="pf cov" style="height:${h}px">${im(k)}<div class="covsh"></div><div class="covt">${kicker?`<div style="font-size:15px;opacity:.88;margin-bottom:4px">${kicker}</div>`:''}<div class="ser" style="font-size:30px;line-height:1.05">${title}</div>${sub?`<div style="font-size:15px;opacity:.88;margin-top:6px">${sub}</div>`:''}</div></div>`;
const chk=on=>`<span class="ck ${on?'on':''}">${ic('check')}</span>`;
const radio=on=>`<span class="radio ${on?'on':''}"><i></i></span>`;

/* ---------- P04 Memory Atlas ---------- */
// time travel: position t runs over the photos in the order they were taken; places come from map.js
const ATL=E0.filter(e=>e.img).map(e=>[e.id]).reverse();
const atXY=id=>placeXY(placeKey((byId(id)||E0.find(e=>e.id===id)).loc)||'park');
let atOn=false;
// always a position on the timeline, whatever was saved
const atFit=t=>Math.max(0,Math.min(ATL.length-1,t));
const mapT=()=>Number.isFinite(X.mapT)?atFit(X.mapT):ATL.length-1;
const atIcon=()=>`<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="${atOn?'M7 5h3.6v14H7zM13.4 5H17v14h-3.6z':'M8 5l11 7-11 7z'}"/></svg>`;
// light at each hour: [hour, r,g,b, strength]; positions between pins blend, so playback never strobes
const SKY=[[5,40,52,96,.4],[7,255,170,110,.26],[9.5,255,236,200,.08],[14,255,255,255,0],[16,255,206,130,.16],[17.6,240,120,70,.3],[19,70,62,120,.4],[22,22,30,66,.52]];
const skyAt=h=>{h=Math.max(5,Math.min(22,h));let i=1;while(SKY[i][0]<h)i++;const a=SKY[i-1],b=SKY[i],k=(h-a[0])/(b[0]-a[0]);return [1,2,3,4].map(j=>a[j]+(b[j]-a[j])*k)};
const duskSt=t=>{const i=Math.min(ATL.length-2,Math.floor(t)),k=t-i,h=n=>skyAt(hourOf(byId(ATL[n][0])||E0[0])),a=h(i),b=h(i+1),c=a.map((v,j)=>v+(b[j]-v)*k);return `background:rgba(${c.slice(0,3).map(Math.round).join(',')},${c[3].toFixed(3)})`};
const atCap=t=>{const n=Math.floor(t+.001),e=byId(ATL[n][0]);return `${e.d}, ${e.t}`};
function atSet(t){t=atFit(Number.isFinite(t)?t:0);const was=X.mapSel,moved=mapT();X.mapT=t;const n=Math.floor(t+.001);X.mapSel=ATL[n][0];
 const at=ph.querySelector('.scr:not(.leave) .atlas');if(!at)return;
 document.getElementById('dusk').setAttribute('style',duskSt(t));
 at.querySelectorAll('.pin').forEach((p,i)=>{p.classList.toggle('wait',i>t+.001);p.classList.toggle('on',i===n)});
 if(MV.atlas&&at.clientWidth){paintTrail(at,MV.atlas,at.clientWidth,at.clientHeight);mapPins(at,MV.atlas,at.clientWidth,at.clientHeight);if(moved!==t&&was!==X.mapSel)mapSee('atlas',atXY(X.mapSel))}
 const r=document.getElementById('atr');r.value=t;r.style.setProperty('--p',t/(ATL.length-1)*100+'%');
 const c=atCap(t);document.getElementById('atcap').textContent=c;r.setAttribute('aria-valuetext',c);
 if(was!==X.mapSel){const d=document.createElement('div');d.innerHTML=V['map']();fxPatch(document.getElementById('atsel'),d.querySelector('#atsel').innerHTML)}}
function atStop(){atOn=false;const b=document.getElementById('atplay');if(b){b.innerHTML=atIcon();b.setAttribute('aria-label','Play November')}save()}
function atPlay(){const end=ATL.length-1;if(mapT()>=end-.01)atSet(0);A.mzoom('atlas,fit');atOn=true;const b=document.getElementById('atplay');b.innerHTML=atIcon();b.setAttribute('aria-label','Pause');
 let last=performance.now(),hold=0;const run=atPlay.id=(atPlay.id||0)+1;
 const step=now=>{if(!atOn||run!==atPlay.id)return;if(cur()!=='map'||!document.getElementById('atr')){atOn=false;return}
  const dt=Math.max(0,Math.min(now-last,100));last=now; // the first frame can carry a time before play was pressed
  if(RM()){hold+=dt;if(hold>900){hold=0;atSet(Math.min(end,Math.floor(mapT()+.001)+1))}}
  else if(hold>0)hold-=dt;else{const t=mapT(),n=Math.floor(t+.001)+1,nt=Math.min(end,t+dt/850);if(nt>=n){atSet(n);hold=420}else atSet(nt)}
  if(mapT()>=end-.001){atStop();return}requestAnimationFrame(step)};requestAnimationFrame(step)}
V['map']=()=>{const e=byId(X.mapSel)||S.entries[0];const also=S.entries.filter(x=>x.id!==e.id&&x.loc.split(' · ')[0]===e.loc.split(' · ')[0]);
 return `${TH('Memory atlas','',`<button class="icb" data-a="go:world" aria-label="World atlas">${ic('globe')}</button><button class="icb" data-a="go:walk" aria-label="Weekend walk">${ic('route')}</button>`)}
 ${mapBox('atlas',380,'Map of your photo places',`${ATL.map(([id],i)=>{const en=byId(id);if(!en)return '';const [x,y]=atXY(id);return `<button class="pin ${X.mapSel===id?'on':''} ${i>mapT()+.001?'wait':''}" data-x="${x}" data-y="${y}" style="--i:${i}" data-a="mapsel:${id}" aria-label="${esc(en.title)}">${pf(en.img,'','pinph')}</button>`}).join('')}
 <div class="atlas-c lbl" id="atcap">${atCap(mapT())}</div>`,`<div class="dusk" id="dusk" style="${duskSt(mapT())}"></div>`)}
 <div class="scrub"><button class="scp" id="atplay" data-a="atplay" aria-label="${atOn?'Pause':'Play November'}">${atIcon()}</button><div class="sp"><input type="range" id="atr" min="0" max="${ATL.length-1}" step="0.02" value="${mapT()}" style="--p:${mapT()/(ATL.length-1)*100}%" aria-label="Move through November" aria-valuetext="${atCap(mapT())}"><div class="row lbl"><span class="sp">Nov 1</span><span>Nov 15</span></div></div></div>
 <p class="sub" style="font-size:15px;margin:12px 0 0">The dotted path is a guess.</p>

 <div id="atsel">
 <button class="card selc" data-a="open:${e.id}" style="margin-top:14px">${pf(e.img||'ginkgo','width:58px;height:58px;flex:none')}<div class="sp"><div class="ser" style="font-size:21px;line-height:1.1">${esc(e.title)}</div><div class="sub" style="font-size:15px;margin-top:4px">${e.d}</div></div><span class="btn sm acc" style="pointer-events:none">Read</span></button>
 <p class="read ${voiceOf(e)}" style="${voiceOf(e)==='ser'?'font-size:19px;':''}margin-top:16px" key="${e.id}">${esc(e.body)}</p>
 ${also.length?`<div class="sec"><h2>Also here</h2></div><div class="rel">${also.map(x=>`<button data-a="open:${x.id}">${x.img?pf(x.img,'height:104px'):`<div class="txtcard">${esc(x.title)}</div>`}<b>${esc(x.title)}</b></button>`).join('')}</div>`:''}</div>
 <div class="sec"><h2>Nearby notes</h2></div>
 <button class="card" style="width:100%;text-align:start" data-a="go:entry-detail"><div class="mini3" style="margin-top:0">${['night','rain','river'].map(k=>pf(k)).join('')}</div><div class="ser" style="font-size:21px;line-height:1.1;margin-top:10px">The Long Way Home</div><p style="font-size:17px;line-height:1.4;margin:8px 0 0"><span class="${X.formalBody===null&&S.draftMode==='auto'?'gs':'ser'}">${esc(firstS(formalBody()))}</span></p></button>`};

/* ---------- P05 Calendar ---------- */
const NOV=Array.from({length:42},(_,i)=>{const d=i-5;return d});
V['journal-calendar']=()=>{const sel=allE().filter(e=>e.d===X.calSel);
 const M=monthOf(X.calM),mon=M.es,rows=Math.ceil((M.first+M.days)/7)*7,nav=stepper('calm',X.calM>MMIN,X.calM<MMAX,'month');
 const head=TH('Calendar','',`<button class="icb" data-a="go:keywords" aria-label="Search">${ic('search')}</button><button class="icb" data-a="go:find" aria-label="Sort and filter">${ic('filter')}</button>`);
 const segc=seg2([['month','Month'],['timeline','Timeline']],X.calView,'calview','margin-top:16px');
 if(X.calView==='timeline'){
  return `${head}${segc}
  <div class="row" style="margin-top:14px"><b class="sp" style="font-size:15px">${M.name} 2026</b>${nav}</div>
  <button class="card wk" data-a="go:week" style="margin-top:14px">${pf('ginkgo','width:64px;height:64px;flex:none')}<div class="sp"><b style="font-size:17px">This week in Lumina</b></div><span class="chev">${ic('right')}</span></button>
  <div class="tl">${mon.map((e,i)=>`<button class="tli" data-a="open:${e.id}"><div class="tlw"><b>${e.d.split(' ')[1]}</b></div><div class="tld"></div><div class="tlc">${e.img?pf(e.img,'height:150px'):''}<div class="ser" style="font-size:21px;line-height:1.12;margin-top:${e.img?8:0}px">${esc(e.title)}</div><p class="${voiceOf(e)} clamp2" style="font-size:${voiceOf(e)==='ser'?'16.5px;line-height:1.4':'14px;line-height:1.5'};margin:6px 0 0">${esc(e.body)}</p></div></button>`).join('')}</div>`}
 return `${head}${segc}
 <div class="card cal" style="margin-top:14px"><div class="row"><div class="sp"><b style="font-size:17px">${M.name} 2026</b></div>${nav}</div>
  <div class="cg7 lbl" style="margin-top:12px">${wkL().map(d=>`<span>${d}</span>`).join('')}</div>
  <div class="cg7 days">${Array.from({length:rows},(_,i)=>{const dt=new Date(2026,X.calM,i-M.first+1),d=dt.getDate();if(dt.getMonth()!==X.calM)return `<span class="cd dim" style="--i:${i}">${d}</span>`;const key=dkey(dt),es=mon.filter(e=>e.d===key);if(dt>TODAY)return `<span class="cd later" style="--i:${i}">${d}</span>`;const ph=es.find(e=>e.img);
   return `<button class="cd ${X.calSel===key?'on':''} ${es.length&&!ph?'tx':''}" style="--i:${i}" data-a="calsel:${key}">${ph?pf(ph.img,'','cdp'):''}<span>${d}</span></button>`}).join('')}</div></div>
 ${sel.length?sel.map(e=>`<button class="card selc" data-a="open:${e.id}" style="margin-top:12px">${e.img?pf(e.img,'width:62px;height:62px;flex:none'):tNote(e).replace('style=""','style="--ts:62px"')}<div class="sp"><div class="ser" style="font-size:21px;line-height:1.1">${esc(e.title)}</div></div></button>`).join('')
 :`<div class="card sub" style="margin-top:12px;font-size:15px">Nothing written on ${X.calSel}. <button class="lnk" data-a="calsel:Nov 15">Back to Nov 15</button></div>`}
 <button class="card selc" style="margin-top:12px" data-a="reportm:${X.calM}"><span class="ico2">${ic('book')}</span><div class="sp"><b>${M.name} report</b></div><span class="chev">${ic('right')}</span></button>
 <div class="sec"><h2>Journal review</h2></div>
 <div class="list">${mon.filter(e=>e.d!==X.calSel).map(e=>erow(e)).join('')}</div>
 <div class="sec"><h2>Places this month</h2></div>
 <div class="pl3">${tally(mon.filter(e=>e.img),placeOf).slice(0,3).map(([p])=>[mon.find(e=>e.img&&placeOf(e)===p).img,esc(p)]).map(([k,t])=>`<button data-a="tab:map">${pf(k,'height:74px')}<span style="font-size:15px">${t}</span></button>`).join('')}</div>`};

/* ---------- P06 Search Journals ---------- */
const match=(e,q)=>{q=q.toLowerCase();if(q==='text-only')return !e.img;if(q==='photos')return !!e.img;return [e.title,e.loc,e.d,e.t,e.body,e.cats.join(' '),(e.tags||[]).join(' ')].join(' ').toLowerCase().includes(q)};
V['keywords']=()=>{const q=X.kq.trim();const res=q?S.entries.filter(e=>match(e,q)):[];
 return `${H('Search journals')}
 <form class="sbox" data-f="ksubmit" style="margin-top:16px">${ic('search')}<input id="kq" type="search" value="${esc(X.kq)}" placeholder="Title, place, mood, date" autocomplete="off" aria-label="Search journals"><button class="lnk" type="submit">Search</button></form>
 <div id="kres">${q?kres(res,q):kempty()}</div>`};
const kempty=()=>`<div class="sec"><h2>Suggested searches</h2></div><div class="chips">${['Coffee','Walk','Library','Text-only','Rain','Night','River','Bakery'].map((c,i)=>`<button style="--i:${i}" data-a="kchip:${c}">${c}</button>`).join('')}</div>
 ${X.khist.length?`<div class="sec"><h2>Search history</h2><button class="lnk" data-a="kclear">Clear</button></div><div class="list">${X.khist.map(h=>`<button class="li" data-a="kchip:${esc(h)}"><span class="ico">${ic('clock')}</span><div class="sp t">${esc(h)}</div><span class="chev">${ic('right')}</span></button>`).join('')}</div>`:''}`;
const kres=(res,q)=>`${res.length?`<div class="list" style="margin-top:14px">${res.map(e=>erow(e)).join('')}</div>`:`<div class="empty">No journals match. Try a place, a month, or “text-only”.</div>`}`;

/* ---------- P07 Search Notes & Filter ---------- */
const dnum=e=>parseInt(e.d.split(' ')[1])*10000+parseInt(e.t.replace(':',''));
V['find']=()=>`${H('Search notes')}
 <label class="sbox" style="margin-top:16px">${ic('search')}<input id="fq" type="search" value="${esc(X.fq)}" placeholder="Filter by any word" aria-label="Filter notes"></label>
 ${seg2([['Newest','Newest'],['Oldest','Oldest'],['Edited','Edited']],X.fsort,'fsort','margin-top:12px')}
 <div id="fres">${fres()}</div>`;
const fres=()=>{let r=S.entries.filter(e=>!X.fq||match(e,X.fq));if(X.fsort==='Edited')r=r.filter(e=>e.edited);r=[...r].sort((a,b)=>X.fsort==='Oldest'?dnum(a)-dnum(b):dnum(b)-dnum(a));
 return r.length?`<div class="list" style="margin-top:14px">${r.map(e=>erow(e)).join('')}</div>`:`<div class="empty">${X.fsort==='Edited'?'No entries edited on this device yet. Open a journal and tap the pencil.':'Nothing matches. Adjust the keyword or the filter.'}</div>`};

/* ---------- P08 Light Gallery ---------- */
V['album']=()=>{const ph=S.entries.filter(e=>e.img);
 return `${H('Light gallery')}
 <div class="gal" id="gal">${ph.map((e,i)=>`<button class="gcard" data-a="open:${e.id}" style="--i:${i}">${pf(e.img,'height:400px','','l')}<div class="ser" style="font-size:25px;line-height:1.08;margin-top:12px">${esc(e.title)}</div><div class="sub" style="font-size:15px;margin-top:4px">${e.d}</div><p class="${voiceOf(e)} clamp2" style="font-size:${voiceOf(e)==='ser'?'16.5px;line-height:1.4':'14px;line-height:1.5'};margin:6px 0 0">${esc(e.body)}</p></button>`).join('')}</div>
 <div class="gdots">${ph.map((e,i)=>`<i class="${i===0?'on':''}"></i>`).join('')}</div>
 <button class="btn" style="margin-top:16px" data-a="sendgal">${ic('send')}Send this photo</button>
 <button class="card selc" style="margin-top:12px" data-a="${S.mode==='pro'?'go:pro-journal':'tab:journal-calendar'}"><span class="ico2">${ic('cal')}</span><div class="sp"><b>All journals</b></div><span class="chev">${ic('right')}</span></button>`};

/* ---------- P10 Favorites ---------- */
V['stars']=()=>{const f=S.entries.filter(e=>e.fav);
 return `${H('My favorites')}
 ${f.length?`<div class="list" style="margin-top:16px">${f.map(e=>`<div class="li">${e.img?pf(e.img,'width:52px;height:52px;flex:none'):tNote(e)}<button class="sp" style="text-align:start" data-a="open:${e.id}"><div class="t ser" style="font-size:19px">${esc(e.title)}</div><div class="d" style="font-size:15px">${e.d}</div></button><button class="icb heart on" data-a="unfav:${e.id}" aria-label="Remove from favorites">${fic('heart')}</button></div>`).join('')}</div>`
 :`<div class="emptyst"><div class="eh">${ic('heart')}</div><b>No favorited journals yet</b><button class="btn sm" style="margin-top:18px" data-a="tab:assistant-home">Go to Quick Notes</button></div>`}`};

/* ---------- P11 To-Do ---------- */
V['todos']=()=>{const rem=X.todos.filter(t=>!t.d).length;
 return `${H('To-do list')}
 <form class="addbar" data-f="todoadd" style="margin-top:16px"><input id="tdi" placeholder="Something for later" aria-label="New task" autocomplete="off"><button class="btn sm acc" type="submit">Add</button></form>
 <div class="row" style="margin:18px 0 10px"><b class="sp" style="font-size:16px">${rem} of ${X.todos.length} open</b><div class="prog" style="width:90px"><i style="width:${X.todos.length?(X.todos.length-rem)/X.todos.length*100:0}%;background:var(--acc)"></i></div></div>
 <div class="list">${X.todos.map((t,i)=>`<button class="li todo ${t.d?'done':''}" data-a="todo:${i}">${chk(t.d)}<div class="sp t">${esc(t.t)}</div></button>`).join('')||'<div class="li sub" style="font-size:15px">Nothing yet.</div>'}</div>
`};

/* ---------- P12 Daily Check-in ---------- */
// quiet days are blank pages: no streaks, no percentages, nothing to lose
V['checkin']=()=>{const done=[1,2,3,4,5,7,8,9,11,12,13,14].concat(X.checked?[15]:[]),quiet=[6,10].concat(X.quiet?[15]:[]);
 const wk=X.ck===7,days=NOV.map((d,i)=>[d,i]).filter(([d])=>!wk||(d>=9&&d<=15)),D=X.ckd,es=S.entries.filter(e=>e.d==='Nov '+D),isQ=quiet.includes(D);
 const by=S.entries.slice().sort((a,b)=>hourOf(a)-hourOf(b)),first=by[0],last=by[by.length-1];
 return `${H('Check-in')}
 <div class="card" style="margin-top:16px"><div class="row"><b class="sp" style="font-size:18px">November 2026</b>${seg2([[7,'Week'],[30,'Month']],wk?7:30,'ckp','width:150px')}</div>
  <div class="cg7 lbl" style="margin-top:14px">${wkL().map(d=>`<span>${d}</span>`).join('')}</div>
  <div class="cg7 ckd">${days.map(([d,i])=>{if(d<1||d>30)return `<span class="ckc dim">${d<1?31+d:d-30}</span>`;if(d>15)return `<span class="ckc" style="--i:${i}">${d}</span>`;const on=done.includes(d),q=quiet.includes(d);return `<button class="ckc ${on?'on':''} ${q?'quiet':''} ${d===D?'sel':''}" style="--i:${i}" data-a="ckday:${d}" aria-pressed="${d===D}" aria-label="November ${d}, ${on?'checked in':q?'quiet day':'today'}">${d}</button>`}).join('')}</div>
  <div class="row sub ckk" style="font-size:15px"><span><i class="f"></i>Checked in</span><span><i></i>Quiet day</span></div></div>
 <div class="card ckpg ${isQ?'q':''}" style="margin-top:24px"><div class="sub" style="font-size:15px">Nov ${D}${isQ?' · A quiet day':''}</div>${isQ?`<p>${es.length?'You didn’t check in, and that’s fine. The day still left something behind.':'A blank page. It belongs in the book too.'}</p>`:!done.includes(D)?`<p>Today is still open.</p>`:''}${es.map(e=>`<button class="row" data-a="open:${e.id}">${e.img?pf(e.img,'width:44px;height:44px;flex:none'):tNote(e).replace('style=""','style="--ts:44px"')}<span class="sp"><span class="ser" style="font-size:18px;display:block;line-height:1.15">${esc(e.title)}</span></span><span class="chev">${ic('right')}</span></button>`).join('')}</div>
 <div class="row" style="margin-top:14px;gap:8px"><button class="btn ${X.checked?'line':'acc'}" data-a="checkin">${X.checked?ic('check')+'Checked in':'Check in today'}</button><button class="btn line" data-a="quiet" aria-pressed="${X.quiet}">${X.quiet?ic('check')+'Resting today':'Keep today quiet'}</button></div>
 <div class="sec"><h2>What November holds</h2></div>
 <div class="list">${li('sun','Earliest note',esc(first.title),'','open:'+first.id)}${li('moon','Latest note',esc(last.title),'','open:'+last.id)}${li('pin','Places','',String(placeCount(S.entries)),'tab:map')}${li('book','November issue','','','go:issue')}</div>`};

/* ---------- P13 Media Library ---------- */
V['media']=()=>`${H('Media library')}
 <div class="list tobl" style="margin-top:16px">${[[tPrint(['tulips','bike']),'Import photo','mimport'],[tSound(15,1),'Import audio','importaudio'],[tObj('trc','<i></i>'),'Record','go:voice']].map(([i,t,a])=>`<button class="li" data-a="${a}">${i}<div class="sp"><div class="t">${t}</div></div><span class="chev">${ic('right')}</span></button>`).join('')}</div>
 <div class="sec"><h2>Session assets</h2></div>
 ${X.media.length?`<div class="list">${X.media.map(m=>`<div class="li">${m.kind==='photo'?`<span class="mthumb" style="background-image:url(${m.url})"></span>`:tSound(15,3)}<div class="sp"><div class="t">${esc(m.name)}</div>${m.kind==='audio'&&m.url?`<audio controls src="${m.url}" style="width:100%;height:32px;margin-top:6px"></audio>`:''}</div></div>`).join('')}</div>`
 :`<div class="emptyst" style="padding-top:26px"><div class="ehp">${tPrint(['desk','books','pottery'])}</div></div>`}`;

/* ---------- P14 Voice Recorder ---------- */
V['voice']=()=>`${H('Voice recorder')}
 <div class="micwrap ${X.rec?'rec':''}"><div class="mic">${ic('mic')}</div><i></i><i></i><i></i></div>
 <div style="text-align:center"><div class="num" style="font-size:34px;letter-spacing:-.02em" id="rect">${fmtT(X.recT)}</div></div>
 ${X.rec?`<div class="livewave">${Array.from({length:36},(_,i)=>`<i style="--i:${i}"></i>`).join('')}</div>`:''}
 <button class="btn ${X.rec?'':'acc'}" style="margin-top:20px" data-a="rec">${X.rec?ic('check')+'Stop &amp; save':ic('rec')+'Start recording'}</button>
 ${X.rec?'<p class="sub" style="text-align:center;margin-top:12px;font-size:15px">Going back cancels</p>':''}
 <button class="card selc" style="margin-top:16px" data-a="importaudio"><span class="ico2">${ic('music')}</span><div class="sp"><b>Import audio from file</b></div><span class="chev">${ic('right')}</span></button>`;
const fmtT=s=>`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;
