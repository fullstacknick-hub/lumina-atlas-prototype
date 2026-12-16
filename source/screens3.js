/* ---------- P38 Health Data ---------- */
const TR=[
 {k:'steps',t:'Steps',u:'steps',v:[6120,7480,5890,4680,9090,6885,8420],dec:0,c:'var(--acc)',ic:'walk'},
 {k:'hr',t:'Resting heart rate',u:'bpm',v:[60,59,61,62,58,57,58],dec:0,c:'#C33662',ic:'pulse'},
 {k:'sleep',t:'Sleep',u:'hr',v:[7.1,6.8,7.6,6.3,7.2,8.1,7.4],dec:1,c:'#2776C6',ic:'bed'},
 {k:'vo2',t:'Cardio fitness',u:'ml/kg/min',v:[44.3,44.6,45.0,45.2,45.6,45.9,46.2],dec:1,c:'#28795C',ic:'run'},
 {k:'pace',t:'Running pace',u:'sec/km',v:[372,368,365,360,359,368,352],dec:0,c:'#AA6627',ic:'run'}];
const DAYN=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],DAYE=['e8','e7','e6','e5','e3','e2','e0'];
const DAYF=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const nf=(x,d)=>d?x.toFixed(d):Math.round(x).toLocaleString('en-US');
V['health']=()=>{const F=X.favs;const n=Object.values(F).filter(Boolean).length;
 const cards=[['steps','Steps','17:05','8,420','steps','walk',0],['hr','Heart rate','14:32','72','bpm · resting 58','pulse',1],['sleep','Sleep','Today','7 hr 24 min','','bed',2]].filter(c=>F[c[0]]);
 const stp=TR[0].v,best=stp.indexOf(Math.max(...stp)),lk=byId('e3');
 return `${H('Health data','Sample data',`<span class="probadge">PRO</span>`)}
 <div class="row" style="margin-top:16px"><span class="glabel sp" style="margin:0">Favorites · ${n}</span><button class="lnk" data-a="go:favorites">Edit favorites</button></div>
 <div class="hcards">${cards.map(([k,t,tm,v,u,i,ti],j)=>`<button class="hc" style="--i:${j}" data-a="trend:${ti}"><div class="row"><span class="hic" style="color:${TR[ti].c}">${ic(i)}</span><b class="sp sm">${t}</b><span class="lbl">${tm}</span></div><div class="hv">${v} <small class="sub">${u}</small></div>${spark(TR[ti].v,TR[ti].c)}</button>`).join('')||'<div class="sub sm">No favorites selected.</div>'}</div>
 <div class="sec"><h2>Highlights</h2></div>
 <div class="card"><div class="lbl">Walking &amp; running distance</div>
  ${[['Today','9.8 km',100,'var(--acc)'],['Average','5.1 km',52,'var(--card2)']].map(([t,v,w,c])=>`<div class="row" style="gap:12px;margin-top:10px"><span class="sm" style="width:62px">${t}</span><div class="cmpbar sp" style="margin:0"><i style="width:${w}%;--c:${c}"></i></div><span class="num sm" style="width:52px;text-align:end">${v}</span></div>`).join('')}
  <div class="lbl" style="margin-top:8px">Average of the last 7 days</div></div>
 <button class="card selc" style="margin-top:16px" data-a="open:e3">${pf('rain','width:58px;height:58px;flex:none')}<div class="sp"><div class="ser" style="font-size:20px;line-height:1.1">${esc(lk.title)}</div><div class="sub sm" style="margin-top:3px">Heart rate <span class="num">72</span> when you wrote it</div><div class="lbl">${lk.d}, ${lk.t}</div></div><span class="chev">${ic('right')}</span></button>
 <button class="card selc" data-a="go:run"><span class="ico2">${ic('run')}</span><div class="sp"><b>Outdoor run · 6.42 km</b><div class="sub sm">Willow River Trail</div><div class="num xs sub" style="margin-top:2px">38:08, 146 bpm</div></div><span class="chev">${ic('right')}</span></button>
 <div class="sec"><h2>Weekly overview</h2><span class="lbl">Nov 9 – 15</span></div>
 <p class="sub sm" style="margin:0">Steps each day. The most was ${nf(stp[best],0)}, on ${DAYF[best]}.</p>
 <div class="wov" style="margin-top:16px">${stp.map((s,i)=>`<div><i style="height:${Math.round(s/stp[best]*100)}%;--i:${i}"></i><span class="lbl">${DAYN[i]}</span></div>`).join('')}</div>`};

/* ---------- P39 Edit Health Favorites ---------- */
V['favorites']=()=>`${H('Edit health favorites','Selected metrics appear on the Health Data screen.')}
 <div class="list" style="margin-top:16px">${[['steps','walk','Steps'],['hr','pulse','Resting heart rate'],['sleep','bed','Sleep']].map(([k,i,t])=>`<button class="li" data-a="hfav:${k}"><span class="ico">${ic(i)}</span><div class="sp t">${t}</div>${chk(X.favs[k])}</button>`).join('')}</div>
 <p class="lbl" style="margin-top:12px">Favorite journals are kept separately.</p>`;

/* ---------- P40–P44 Trends ---------- */
// Steps are counted from zero, so they are bars. The others never come near zero: a line, on an axis cut to round values around the week
const trF=(T,x)=>T.k==='pace'?`${Math.floor(Math.round(x)/60)}'${String(Math.round(x)%60).padStart(2,'0')}"`:nf(x,T.dec);
const trAxis=(T,mn,mx)=>{if(T.k==='steps')return [0,Math.ceil(mx/2500)*2500];const r=mx-mn,st=[.5,1,2,5,10,20,50].find(s=>r/s<=3)||100;return [Math.floor(mn/st)*st,Math.ceil(mx/st)*st]};
TR.forEach((T,ti)=>{V['trend-'+ti]=()=>{const sel=X.tsel[ti];const v=T.v;const mx=Math.max(...v),mn=Math.min(...v);const avg=v.reduce((a,b)=>a+b,0)/7;const e=byId(DAYE[sel]);
 const bars=T.k==='steps',u=T.k==='pace'?'per km':T.u,[lo,hi]=trAxis(T,mn,mx),W=330,Hh=156,G=38,bw=(W-G)/7,px=i=>+(G+i*bw+bw/2).toFixed(1),py=x=>+(16+(hi-x)/(hi-lo)*(Hh-16)).toFixed(1);
 const tick=(y,t)=>`<text x="0" y="${y+3.5}" font-size="10" fill="var(--faint)" font-family="Geist">${t}</text>`,ys=py(v[sel]);
 return `${H(T.t)}
 <div class="sub sm" style="margin-top:14px">${DAYF[sel]}, Nov ${9+sel}</div>
 <div class="big" style="margin-top:6px;font-size:40px">${trF(T,v[sel])}<small class="sm sub" style="font-family:Geist;letter-spacing:0;margin-inline-start:6px">${u}</small></div>
 ${T.k==='pace'?'<div class="sub sm" style="margin-top:4px">Lower is faster</div>':''}
 <svg class="chart tchart" tabindex="0" viewBox="0 0 ${W} ${Hh+24}" width="100%" style="margin-top:14px" role="img" aria-label="${T.t} per day">
  ${[hi,lo].map(x=>tick(py(x),T.k==='pace'?trF(T,x):x.toLocaleString('en-US'))).join('')}${tick(py(avg),'avg')}
  <line x1="${G}" x2="${W}" y1="${py(hi)}" y2="${py(hi)}" stroke="var(--line)"/>
  <line x1="${G}" x2="${W}" y1="${py(lo)}" y2="${py(lo)}" stroke="${bars?'var(--ink)':'var(--line)'}"/>
  ${bars?v.map((x,i)=>`<rect data-a="tsel:${ti}:${i}" x="${(px(i)-bw*.28).toFixed(1)}" y="${py(x)}" width="${(bw*.56).toFixed(1)}" height="${(Hh-py(x)).toFixed(1)}" rx="4" fill="${i===sel?T.c:'var(--ink)'}" opacity="${i===sel?1:.14}" style="cursor:pointer;--i:${i}"/>`).join(''):''}
  <line x1="${G}" x2="${W}" y1="${py(avg)}" y2="${py(avg)}" stroke="var(--faint)" stroke-dasharray="2 3"/>
  ${bars?'':`<polyline points="${v.map((x,i)=>px(i)+','+py(x)).join(' ')}" fill="none" stroke="var(--sub)" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>${v.map((x,i)=>`<circle cx="${px(i)}" cy="${py(x)}" r="${i===sel?6:3}" fill="${i===sel?T.c:'var(--sub)'}"/>`).join('')}`}
  <text x="${px(sel)}" y="${bars?ys-7:ys>26?ys-11:ys+21}" text-anchor="middle" font-size="12" font-weight="500" fill="var(--ink)" stroke="var(--bg)" stroke-width="4" paint-order="stroke" font-family="Geist Mono" pointer-events="none">${trF(T,v[sel])}</text>
  ${DAYN.map((d,i)=>`<text x="${px(i)}" y="${Hh+18}" text-anchor="middle" font-size="10" fill="${i===sel?'var(--ink)':'var(--faint)'}" font-family="Geist">${d}</text>`).join('')}
  ${bars?'':v.map((x,i)=>`<rect data-a="tsel:${ti}:${i}" x="${(px(i)-bw/2).toFixed(1)}" y="0" width="${bw.toFixed(1)}" height="${Hh+24}" fill="transparent" style="cursor:pointer"/>`).join('')}</svg>
 <div class="lbl" style="margin-top:6px">Tap a day to open its record</div>
 <div class="kv" style="grid-template-columns:repeat(2,minmax(0,1fr))"><div><span class="lbl">Weekly avg</span><b>${T.k==='hr'?avg.toFixed(1):trF(T,avg)} ${u}</b></div><div><span class="lbl">Weekly range</span><b>${trF(T,mn)}–${trF(T,mx)}</b></div></div>
 <div class="sec"><h2>Note from that day</h2></div>
 ${e?erow(e):''}
 ${ti===1?'<p class="lbl" style="margin-top:10px">Illustrative · Not a medical reading</p>':''}`}});

/* ---------- activity ring (P45, P47 are in routes.js) ---------- */
const ring=(r,p,c,i)=>{const L=2*Math.PI*r;return `<circle cx="60" cy="60" r="${r}" fill="none" stroke="${c}" stroke-opacity=".18" stroke-width="11"/><circle class="arc" style="--L:${L.toFixed(1)};--i:${i}" cx="60" cy="60" r="${r}" fill="none" stroke="${c}" stroke-width="11" stroke-linecap="round" stroke-dasharray="${(L*p).toFixed(1)} ${L.toFixed(1)}" transform="rotate(-90 60 60)"/>`};
/* ---------- P46 Run Detail ---------- */
V['run']=()=>{
 return `${H('Run detail','Outdoor run · Nov 15')}
 ${wkMap(0,310)}
 <div class="row" style="margin-top:16px;align-items:flex-end"><div class="sp"><div class="big" style="font-size:38px">6.42<small class="sm sub" style="font-family:Geist;letter-spacing:0"> km</small></div><div class="num sm sub" style="margin-top:8px">17:05–17:43</div></div><div class="lbl" style="text-align:end">Willow River Trail<br>Recorded by Garmin</div></div>
 <div class="kv" style="grid-template-columns:repeat(3,minmax(0,1fr))">${[['Moving','38:08'],['Avg pace',"5'56\""],['Avg heart rate','146 bpm'],['Climb','38 m'],['Cadence','168'],['Energy','412 kcal']].map(([a,b])=>`<div><span class="lbl">${a}</span><b>${b}</b></div>`).join('')}</div>
 <div class="card" style="margin-top:24px"><div class="lbl">Effort &amp; linked note</div><div class="row" style="margin-top:4px"><span class="ser sp" style="font-size:20px">Felt easy, 8 of 10</span><button class="lnk" data-a="go:pro-journal">View note</button></div><div class="effort">${Array.from({length:10},(_,i)=>`<i class="${i<8?'on':''}" style="--i:${i}"></i>`).join('')}</div></div>
 <div class="sec"><h2>Splits</h2><span class="lbl">Per km</span></div>
 <div class="list">${[["6'08\"",.82,138,166,4],["5'59\"",.88,143,167,6],["5'54\"",.92,146,168,19],["5'51\"",.95,149,169,3],["5'46\"",1,155,171,6]].map(([p,w,h,c,u],i)=>fold('sp'+i,`<div class="spl sp"><span class="lbl">${i+1}</span><div class="sbar"><i style="width:${w*100}%;--i:${i}"></i></div><span class="num sm">${p}</span></div>`,`<div class="fin row num" style="gap:24px">${[[h+' bpm','Avg heart rate'],[c,'Cadence'],['+'+u+' m','Climb']].map(([a,b])=>`<div><div style="font-size:17px">${a}</div><div class="lbl">${b}</div></div>`).join('')}</div>`)).join('')}</div>
 <p class="lbl" style="margin-top:6px">Five sample splits. They do not add up to 6.42 km.</p>
 <div class="sec"><h2>Heart rate recovery</h2></div>
 <div class="big" style="font-size:30px">−38<small class="sm sub" style="font-family:Geist;letter-spacing:0"> bpm</small></div><div class="sub sm" style="margin-top:6px">From 164 to 126 in the two minutes after the run</div><div class="sub sm">Good recovery</div>`};

/* ---------- workouts (P48–P52 and P110 are in routes.js) ---------- */
const TRN=[{t:'Outdoor run',p:'Willow River Trail',km:'6.42 km',dur:'38:08',hr:146,img:'trail',d:'Nov 15',ic:'run',notes:['e2','e3']},{t:'Morning walk',p:'North Park',km:'2.10 km',dur:'27:36',hr:98,img:'ginkgo',d:'Nov 7',ic:'walk',notes:['e6']},{t:'Night run',p:'Riverside Trail',km:'4.00 km',dur:'24:20',hr:138,img:'night',d:'Nov 4',ic:'run',notes:['e2']},{t:'Cycling',p:'Old Town Loop',km:'12.6 km',dur:'45:16',hr:124,img:'bike',d:'Nov 1',ic:'bike',notes:['e8']}];
/* ---------- P53 Footprints ---------- */
const SPOTS=[
 {n:'Southgate Lane · Corner Café',a:'Southgate Lane',cap:'Nov 7 · Stayed 42 min',img:'coffee',rel:['e2','e3'],v:14,p:'cafe'},
 {n:'North Park · Ginkgo Walk',a:'North Park',cap:'Nov 7 · Morning walk 2.1 km',img:'ginkgo',rel:['e0','e19'],v:11,p:'ginkgo'},
 {n:'Willow River Promenade',a:'Willow River',cap:'Nov 15 · Outdoor run 6.42 km',img:'river',rel:['e3','e2'],v:18,p:'prom',run:true},
 {n:'Library No. 3 · South Window',a:'Library No. 3',cap:'Nov 2 · Includes 2 voice memos',img:'desk',rel:['e8'],v:6,p:'lib3'},
 {n:'Old Town Weekend Bakery',a:'Old Town',cap:'Oct 28 · Morning regular spot',img:'bread',rel:['e5','e13'],v:9,p:'bakery'},
 {n:'Riverside Jogging Path · East Section',a:'Riverside',cap:'Nov 12 · Evening walk 3.4 km',img:'trail',rel:['e0'],v:7,p:'east',run:true},
 {n:'Old Library · 2nd Floor Reading Room',a:'Old Library',cap:'Nov 9 · Stayed 1 hr 18 min',img:'library',rel:['e8','e12'],v:5,p:'oldlib'},
 {n:'Willow River Bridge · Shelter',a:'Willow River',cap:'Nov 6 · Stayed 22 min after rain stopped',img:'bike',rel:['e3'],v:4,p:'bridge'},
 {n:'Old Town Café',a:'Old Town',cap:'Nov 12 · Morning light by the window',img:'oldtown',rel:['e5'],v:8,p:'oldcafe'},
 {n:'Linden District',a:'Linden District',cap:'Nov 10 · Rainy night alley',img:'street',rel:['e2'],v:3,p:'alley'}];
V['footprints']=()=>{const q=X.fpq.toLowerCase();const sp=SPOTS.map((s,i)=>({...s,i})).filter(s=>!q||(s.n+' '+s.cap).toLowerCase().includes(q));
 return `${TH('Footprints','',seg2([['map','Map'],['album','Album']],X.fp,'fp','width:150px'))}
 <label class="sbox" style="margin-top:14px">${ic('search')}<input id="fpq" type="search" value="${esc(X.fpq)}" placeholder="Search places" aria-label="Search places"><button class="icb" type="button" data-a="go:world" aria-label="World atlas">${ic('globe')}</button><button class="icb" type="button" data-a="go:locations" aria-label="Voice search">${ic('mic')}</button></label>
 ${X.fp==='map'?`${mapBox('footprints',350,'Map of visited places',spotPins(sp))}
 <p class="sub xs" style="margin:8px 0 0">Bigger means more visits. Photos that overlap gather; tap to open them out.</p>`
 :`<div class="alb">${sp.map((s,k)=>`<button style="--i:${k}" data-a="spot:${s.i}">${pf(s.img,'height:120px')}<b>${esc(s.a)}</b><span class="lbl">${s.v} visits</span></button>`).join('')}</div>`}
 <div class="sec"><h2>Frequent places</h2><button class="lnk" data-a="go:locations">Location index ${ic('right','style="width:14px;height:14px"')}</button></div>
 <div class="list">${sp.slice(0,5).map(s=>`<button class="li" data-a="spot:${s.i}">${pf(s.img,'width:48px;height:48px;flex:none')}<div class="sp"><div class="t">${esc(s.n)}</div><div class="d">${esc(s.cap)}</div></div><span class="v num">${s.v}</span><span class="chev">${ic('right')}</span></button>`).join('')||'<div class="li sub sm">No places match.</div>'}</div>
 <div class="sec"><h2>Place insights</h2><span class="lbl">Last 30 days</span></div>
 <div class="stats3" style="margin-top:0">${[['6','Frequent spots'],['2','New this week'],['9.4 h','Time out']].map(([a,b])=>`<div><b>${a}</b><span class="lbl">${b}</span></div>`).join('')}</div><div class="sub sm" style="margin-top:14px">Most visited · ${esc([...SPOTS].sort((a,b)=>b.v-a.v)[0].a)}</div>`};

/* ---------- P54 Location Index ---------- */
V['locations']=()=>`${H('Location index','Ten places, with your latest visit to each.')}
 <label class="sbox" style="margin-top:14px">${ic('search')}<input id="locq" type="search" value="${esc(X.locq)}" placeholder="Place, date or activity" aria-label="Filter places"></label>
 <div id="locres">${locres()}</div>`;
const locres=()=>{const q=X.locq.toLowerCase();const r=SPOTS.map((s,i)=>({...s,i})).filter(s=>!q||(s.n+' '+s.cap).toLowerCase().includes(q));
 return r.length?`<div class="list" style="margin-top:14px">${r.map(s=>li('pin',esc(s.n),esc(s.cap),'','spot:'+s.i)).join('')}</div>`:`<div class="empty">No place matches “${esc(X.locq)}”. Try another keyword.</div>`};


/* ---------- P65 Pro Journal ---------- */
const MEMOS=[{d:'Sat, Nov 14',p:'Southgate Lane',r:'72 bpm',img:'street',b:'Ran 6 km along Willow River; crisp air after the rain. Afterwards I sat by the café window sorting film photos until the light went orange.'},{d:'Fri, Nov 6',p:'North Park',r:'4.0 km, 118 bpm',img:'ginkgo',b:'Early morning at North Park was quiet, a thin layer of ginkgo leaves on the path. Two birds kept calling across the pond like they were checking in.'},{d:'Mon, Nov 2',p:'Library No. 3',r:'',img:'desk',b:'Monday night desk. Sorting this week’s photos under the lamp; the stack of books moved to the floor so the prints could dry.'}];
V['pro-journal']=()=>`${H('Journal','',`<button class="icb" data-a="go:find" aria-label="Search">${ic('search')}</button><button class="icb" data-a="go:editor-pro" aria-label="Write a note">${ic('pen')}</button><button class="icb camb1" data-a="go:camera-pro" aria-label="Open Pro camera">${ic('cam')}</button>`)}
 <div class="stats3" style="margin-top:14px">${[['1,284','entries since 2023'],['48,200','words written'],[new Set(S.entries.map(e=>e.d)).size,'days in November']].map(([a,b])=>`<div><b>${a}</b><span class="lbl">${b}</span></div>`).join('')}</div>
 <div class="sec"><h2>Journal review</h2></div>
 <div class="list">${S.entries.slice(0,4).map(e=>erow(e)).join('')}</div>
 <div class="sec"><h2>Note ideas</h2><button class="lnk" data-a="go:ideas">All ideas ${ic('right','style="width:14px;height:14px"')}</button></div>
 <button class="card" style="width:100%;text-align:start" data-a="go:editor-pro"><div class="mini3" style="margin-top:0">${['coffee','street','rain'].map(k=>pf(k)).join('')}</div><b style="display:block;margin-top:10px">Evening stroll and coffee</b><div class="sub sm" style="margin-top:2px">Southgate Lane, Nov 7 · 3 photos, 1 audio</div></button>
 <button class="card selc" style="margin-top:12px" data-a="go:run"><span class="ico2">${ic('run')}</span><div class="sp"><b>Outdoor run · 6.42 km</b><div class="sub xs">Today 17:05 · write it up?</div></div><span class="chev">${ic('right')}</span></button>
 <div class="sec"><h2>Recent entries</h2></div>
 <div class="list">${MEMOS.map((m,i)=>`<button class="li" data-a="go:memo-${i}">${pf(m.img,'width:48px;height:48px;flex:none')}<div class="sp"><div class="d ser clamp2" style="margin-top:0">${m.b}</div><div class="lbl" style="margin-top:4px">${m.d} · ${m.p}</div></div><span class="chev">${ic('right')}</span></button>`).join('')}</div>`;

/* ---------- P66 Note Ideas ---------- */
V['ideas']=()=>`${H('Note ideas','Curated from this week’s photos')}
 <div class="ideas">${[['Stroll &amp; coffee','Southgate Lane · photos &amp; audio','coffee','go:editor-pro'],['Six kilometres by the river','Willow River · run + 2 photos','trail','go:run'],['Street scenes this week','Old Town · 9 photos','oldtown','go:week']].map(([t,d,k,a],i)=>`<button class="idea" style="--i:${i}" data-a="${a}">${pf(k,'height:150px')}<div class="row" style="margin-top:8px"><span class="sp" style="font-size:17px;font-weight:500"><span class="gs">${t}</span></span></div><div class="lbl" style="margin-top:3px">${d}</div></button>`).join('')}</div>
 <div class="sec"><h2>Moments to revisit</h2></div>
 <div class="list">${['e0','e7','e12'].map(id=>erow(byId(id))).join('')}</div>`;

/* ---------- P67 Pro Note Editor ---------- */
V['editor-pro']=()=>`${backbar(`<button class="lnk" data-a="go:share-pro">${ic('share','style="width:15px;height:15px"')} Publish</button>`)}
 <div class="row num sub" style="margin-top:4px;gap:10px;font-size:12.5px"><span>24 mm ƒ/1.4 ProRAW</span><span class="sp"></span><span>${fic('heart').replace('class="i"','class="i" style="width:11px;height:11px"')} 74 bpm</span></div>
 <input class="ttlin" id="pt" value="${esc(X.proTitle)}" aria-label="Title">
 <div class="metaln">${ic('pin','style="width:14px;height:14px"')}Willow River Trail · stayed 38 min</div>
 <div class="metaln">${ic('mic','style="width:14px;height:14px"')}Audio cue · 0:12 at the bridge</div>
 <textarea class="ed" id="pb" aria-label="Body" style="min-height:150px">${esc(X.proBody)}${X.inserted?'\n\n'+TONES[S.tone]:''}</textarea>
 ${X.inserted?`<div class="lbl" style="margin-top:6px">Lumina’s draft was added at the end. You can change anything.</div>`:''}
 <div class="row" style="margin-top:14px;flex-wrap:wrap;gap:6px">${X.tags.pro.map(t=>`<span class="pv nt">#${esc(t)}</span>`).join('')}<button class="lnk" data-a="tagsfor:pro">${ic('tag','style="width:14px;height:14px"')} Tags</button><span class="sp"></span><button class="lnk" data-a="go:writing-model">${ic('chip','style="width:14px;height:14px"')} Models</button></div>
 <div class="sec"><h2>Suggested link</h2></div>
 <div class="lnkcard ${X.proLink==='on'?'ok':''}">${X.proLink==='pending'?`<div class="row"><span class="ico2">${ic('run')}</span><div class="sp"><b>Today 17:05 · outdoor run</b><div class="sub xs">Overlaps this note by 38 min · 6.42 km</div></div><button class="lnk" data-a="go:run">Track</button></div><div class="acts" style="margin-top:12px"><button class="btn sm" data-a="prolink:on">Confirm link</button><button class="btn sm line" data-a="prolink:later">Later</button></div>`:`<div class="row sm">${ic(X.proLink==='on'?'link':'clock','style="width:16px;height:16px"')}<span class="sp">${X.proLink==='on'?'Run linked by you':'Deferred. Ask again tomorrow.'}</span><button class="lnk" data-a="prolink:pending">Undo</button></div>`}</div>
 <button class="btn" style="margin-top:16px" data-a="prosave">Save note</button>
 <div class="sec"><h2>Data provenance</h2></div>
 <div class="ledger"><div class="lg"><span class="k">Photos</span><span class="v num">3 ProRAW, EXIF intact</span></div><div class="lg"><span class="k">Workout</span><span class="v num">Garmin, 6.42 km</span></div><div class="lg"><span class="k">Text</span><span class="v"><span class="ser">Written by you</span>${X.inserted?'<br><span class="gs">A draft added at the end</span>':''}</span></div></div>`;

/* ---------- P70 Writing Draft ---------- */
V['draft']=()=>`${H('Writing draft',`${S.tone} · ${X.len}`)}
 <p class="preview gs" style="margin:20px 0 0">${TONES[S.tone]}</p><p class="lbl" style="margin:14px 0 0">Lumina drafted this on your phone.</p>
 <button class="btn acc" style="margin-top:16px" data-a="insertdraft">${ic('pen')}Insert into Pro note</button>`;

/* ---------- P71–P73 Memos ---------- */
MEMOS.forEach((m,i)=>{V['memo-'+i]=()=>`${H('Note detail')}
 <div style="margin-top:14px">${cover(m.img,'',m.p,m.d,190)}</div>
 <p class="read" style="font-size:20px">${m.b}</p>
 ${m.r?`<p class="sub sm" style="margin:14px 0 0">From your watch <span class="num">${m.r}</span></p>`:''}
 <button class="btn line" style="margin-top:20px" data-a="go:share-pro">${ic('share')}Share settings</button>`});

/* ---------- P74 Publish & Share ---------- */
V['share-pro']=()=>{const sh=X.share;const n=Object.values(sh).filter(Boolean).length;
 return `${H('Publish &amp; share','Publish with redaction',`<button class="lnk" data-a="go:past">History</button>`)}
 <div class="card" style="margin-top:16px"><div class="row"><b class="sp">Share preview</b><button class="lnk" data-a="go:gallery">Adjust photos</button></div>
  <div class="collage" style="height:200px;margin:10px 0 0">${[...new Set([X.cover,'night','rain','river'])].slice(0,3).map(k=>pf(k)).join('')}</div>
  <div class="ser" style="font-size:22px;margin-top:10px">The Long Way Home</div><div class="lbl" style="margin-top:3px">Willow River · Area only</div></div>
 <div class="okb">${ic('shield')}<span class="sp sm"><b>Location &amp; photo redaction active</b><br>Exact GPS and EXIF are removed from every copy.</span></div>
 <div class="glabel">Target platforms</div>
 <div class="list" data-nt>${[['ig','Instagram','Square crop · caption'],['th','Threads','Text first · 1 photo'],['long','Long-image card','One tall image for any app'],['gpx','GPX','Route only, start/end fuzzed']].map(([k,t,d])=>`<button class="li" data-a="shareto:${k}">${chk(sh[k])}<div class="sp"><div class="t">${t}</div><div class="d">${d}</div></div></button>`).join('')}</div>
 <button class="btn acc" style="margin-top:16px" ${n?'':'disabled'} data-a="publish">${n?`Publish to ${n} selected platform${n>1?'s':''}`:'Select a platform'}</button>
 <p class="lbl" style="text-align:center;margin-top:10px">Generates a local preview · Nothing is posted</p>`};

/* ---------- P75 Share Preview History ---------- */
V['past']=()=>`${H('Share preview history','Shows locally generated previews only; nothing is posted.')}
 ${X.past.length?`<div class="list" style="margin-top:16px">${X.past.map(p=>`<div class="li">${pf(p.k,'width:48px;height:48px;flex:none')}<div class="sp"><div class="t ser" style="font-size:19px;line-height:1.15">${esc(p.title||'The Long Way Home')}</div><div class="d">${p.to} · ${p.t}</div></div></div>`).join('')}</div>`
 :`<div class="emptyst"><div class="eh">${ic('share')}</div><b>No share previews yet</b><p class="sub sm">Go back and select platforms to generate one.</p><button class="btn sm" data-a="back">Choose platforms</button></div>`}`;
