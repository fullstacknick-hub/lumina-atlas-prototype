/* ---------- P38 Health Data ---------- */
const TR=[
 {k:'steps',t:'Steps',u:'steps',v:[6120,7480,5890,4680,9090,6885,8420],dec:0,c:'var(--acc)',ic:'walk'},
 {k:'hr',t:'Resting heart rate',u:'bpm',v:[60,59,61,62,58,57,58],dec:0,c:'#C33662',ic:'pulse'},
 {k:'sleep',t:'Sleep',u:'hr',v:[7.1,6.8,7.6,6.3,7.2,8.1,7.4],dec:1,c:'#2776C6',ic:'bed'},
 {k:'vo2',t:'Cardio fitness',u:'ml/kg/min',v:[44.3,44.6,45.0,45.2,45.6,45.9,46.2],dec:1,c:'#28795C',ic:'run'},
 {k:'pace',t:'Running pace',u:'sec/km',v:[372,368,365,360,359,368,352],dec:0,c:'#AA6627',ic:'run'}];
const DAYN=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],DAYE=['e8','e7','e6','e5','e3','e2','e0'];
const nf=(x,d)=>d?x.toFixed(d):Math.round(x).toLocaleString('en-US');
V['health']=()=>{const F=X.favs;const n=Object.values(F).filter(Boolean).length;
 const cards=[['steps','Steps','17:05','8,420','steps','walk',0],['hr','Heart rate','14:32','72','bpm · resting 58','pulse',1],['sleep','Sleep','Today','7 hr 24 min','','bed',2]].filter(c=>F[c[0]]);
 return `${TH('Health data','Summary · sample data',`<span class="probadge">PRO</span>`)}
 <div class="row" style="margin-top:16px"><span class="glabel sp" style="margin:0">Favorites · ${n}</span><button class="lnk" data-a="go:favorites">Edit favorites</button></div>
 <div class="hcards">${cards.map(([k,t,tm,v,u,i,ti],j)=>`<button class="hc" style="--i:${j}" data-a="trend:${ti}"><div class="row"><span class="hic" style="color:${TR[ti].c}">${ic(i)}</span><b class="sp sm">${t}</b><span class="lbl">${tm}</span></div><div class="hv"><span class="cnt">${v}</span> <small class="sub">${u}</small></div>${spark(TR[ti].v,TR[ti].c)}</button>`).join('')||'<div class="sub sm">No favorites selected.</div>'}</div>
 <div class="sec"><h2>Highlights</h2></div>
 <div class="card"><div class="lbl">WALKING &amp; RUNNING DISTANCE</div><div class="row" style="align-items:flex-end;margin-top:8px"><div class="sp"><div class="big" style="font-size:34px"><span class="cnt">9.8</span><small class="sm sub" style="font-family:Geist;letter-spacing:0"> km today</small></div></div><div style="text-align:right"><div class="num sm">5.1 km</div><div class="lbl">7-DAY AVG</div></div></div>
  <div class="cmpbar"><i style="width:100%;--c:var(--acc)"></i><i style="width:52%;--c:var(--card2)"></i></div><div class="row lbl" style="justify-content:space-between"><span>TODAY</span><span>AVERAGE</span></div></div>
 <button class="card selc" style="margin-top:12px" data-a="open:e3">${pf('rain','width:58px;height:58px;border-radius:12px;flex:none')}<div class="sp"><div class="lbl">LINKED JOURNAL · 14:32</div><div class="ser" style="font-size:20px;line-height:1.1">Southgate Lane · window hot latte</div><div class="sub xs">Heart rate 72 when you wrote it</div></div></button>
 <button class="card selc" style="margin-top:12px" data-a="go:run"><span class="ico2">${ic('run')}</span><div class="sp"><b>Outdoor run · 6.42 km</b><div class="sub xs">Willow River Trail · 38:08 · 146 bpm</div></div><span class="chev">${ic('right')}</span></button>
 <div class="card" style="margin-top:12px"><div class="row"><span class="lbl sp">WEEKLY OVERVIEW · 11/4 – 11/10</span></div><div class="wov">${[62,80,55,40,96,70,88].map((h,i)=>`<div><i style="height:${h}%;--i:${i}"></i><span class="lbl">${DAYN[i][0]}</span></div>`).join('')}</div></div>`};

/* ---------- P39 Edit Health Favorites ---------- */
V['favorites']=()=>`${H('Edit health favorites','Selected metrics appear on the Health Data screen.')}
 <div class="list" style="margin-top:16px">${[['steps','walk','Steps'],['hr','pulse','Resting heart rate'],['sleep','bed','Sleep']].map(([k,i,t])=>`<button class="li" data-a="hfav:${k}"><span class="ico">${ic(i)}</span><div class="sp t">${t}</div>${chk(X.favs[k])}</button>`).join('')}</div>
 <p class="lbl" style="margin-top:12px">HEALTH METRICS ONLY · JOURNAL FAVORITES ARE SEPARATE</p>`;

/* ---------- P40–P44 Trends ---------- */
TR.forEach((T,ti)=>{V['trend-'+ti]=()=>{const sel=X.tsel[ti];const v=T.v;const mx=Math.max(...v),mn=Math.min(...v);const avg=v.reduce((a,b)=>a+b,0)/7;const e=byId(DAYE[sel]);
 const lo=T.k==='steps'?0:mn-(mx-mn)*0.8,W=330,Hh=150,bw=W/7;
 return `${H(T.t)}
 <div class="lbl" style="margin-top:14px">NOV ${9+sel} · ${DAYN[sel].toUpperCase()}DAY</div>
 <div class="big" style="margin-top:6px;font-size:40px"><span class="cnt" key="${ti}-${sel}">${nf(v[sel],T.dec)}</span><small class="sm sub" style="font-family:Geist;letter-spacing:0;margin-left:6px">${T.u}</small></div>
 ${T.k==='pace'?`<div class="sub xs" style="margin-top:4px">${Math.floor(v[sel]/60)}'${String(v[sel]%60).padStart(2,'0')}" per km · lower is faster</div>`:''}
 <svg class="chart tchart" tabindex="0" viewBox="0 0 ${W} ${Hh+24}" width="100%" style="margin-top:14px" role="img" aria-label="${T.t} per day">
  <line x1="0" x2="${W}" y1="${Hh-(avg-lo)/(mx-lo)*Hh*.9}" y2="${Hh-(avg-lo)/(mx-lo)*Hh*.9}" stroke="${T.c}" stroke-dasharray="2 3"/>
  ${v.map((x,i)=>{const h=Math.max(3,(x-lo)/(mx-lo)*Hh*.9);return `<rect data-a="tsel:${ti}:${i}" x="${i*bw+bw*.22}" y="${Hh-h}" width="${bw*.56}" height="${h}" rx="4" fill="${i===sel?T.c:'var(--ink)'}" opacity="${i===sel?1:.14}" style="cursor:pointer;--i:${i}"/>`}).join('')}
  <line x1="0" x2="${W}" y1="${Hh}" y2="${Hh}" stroke="var(--ink)"/>
  ${DAYN.map((d,i)=>`<text x="${i*bw+bw/2}" y="${Hh+16}" text-anchor="middle" font-size="9.5" fill="${i===sel?'var(--ink)':'var(--faint)'}" font-family="Geist Mono">${d.toUpperCase()}</text>`).join('')}</svg>
 <div class="lbl" style="margin-top:6px">TAP A BAR TO VIEW THAT DAY’S RECORD · SAMPLE DATA</div>
 <div class="kv" style="grid-template-columns:repeat(2,minmax(0,1fr))"><div><span class="lbl">WEEKLY AVG</span><b>${avg.toFixed(1)} ${T.u}</b></div><div><span class="lbl">WEEKLY RANGE</span><b>${nf(mn,T.dec)}–${nf(mx,T.dec)}</b></div></div>
 <div class="sec"><h2>Note from that day</h2></div>
 ${e?erow(e):''}
 ${ti===1?'<p class="lbl" style="margin-top:10px">ILLUSTRATIVE · NOT A MEDICAL READING</p>':''}`}});

/* ---------- P45 Fitness ---------- */
const ring=(r,p,c,i)=>{const L=2*Math.PI*r;return `<circle cx="60" cy="60" r="${r}" fill="none" stroke="${c}" stroke-opacity=".18" stroke-width="11"/><circle class="arc" style="--L:${L.toFixed(1)};--i:${i}" cx="60" cy="60" r="${r}" fill="none" stroke="${c}" stroke-width="11" stroke-linecap="round" stroke-dasharray="${(L*p).toFixed(1)} ${L.toFixed(1)}" transform="rotate(-90 60 60)"/>`};
V['fitness']=()=>`${TH('Fitness','Sun, Nov 15',`<span class="probadge">PRO</span>`)}
 <div class="card rings"><svg viewBox="0 0 120 120" width="120" height="120" aria-hidden="true">${ring(50,.87,'#E55524',0)}${ring(37,1,'#28795C',1)}${ring(24,.75,'#2776C6',2)}</svg>
  <div class="sp">${[['Move','520','/600 kcal','#E55524'],['Exercise','42','/30 min','#28795C'],['Stand','9','/12 h','#2776C6']].map(([t,a,b,c])=>`<div class="rl"><i style="background:${c}"></i><span class="sm sp">${t}</span><b class="num"><span class="cnt">${a}</span></b><span class="xs sub num">${b}</span></div>`).join('')}</div></div>
 <div class="sec"><h2>Workouts</h2><button class="lnk" data-a="go:sessions">All workouts ${ic('right','style="width:14px;height:14px"')}</button></div>
 <button class="card" style="width:100%;text-align:left;padding:0;overflow:hidden" data-a="go:run">${pf('trail','height:130px','','l')}<div style="padding:14px 16px"><div class="row"><b class="sp">Outdoor run · Willow River Trail</b><span class="lbl">17:05</span></div>
  <div class="row num" style="margin-top:10px;gap:16px">${[['6.42','KM'],['38:08','TIME'],["5'56\"",'/KM'],['146','BPM'],['38 m','ELEV']].map(([a,b])=>`<div><div style="font-size:17px">${a}</div><div class="lbl">${b}</div></div>`).join('')}</div>
  <div class="zones">${[['#8d8d86',6],['#2776C6',18],['#28795C',44],['#E55524',27],['#C33662',5]].map(([c,w])=>`<i style="flex:${w};background:${c}"></i>`).join('')}</div></div></button>
 <div class="sec"><h2>Trends</h2></div>
 <div class="list">${li('run','Cardio fitness','46.2 VO2 max · above average for age','','trend:3')}${li('clock','Running pace',`5'52" /km Sunday · improving`,'','trend:4')}</div>
 <div class="list" style="margin-top:12px">${li('watch','Data sources &amp; fitness devices','Apple Watch · Garmin · iPhone','','go:devices')}</div>
 <div class="card" style="margin-top:12px"><div class="row"><span class="lbl sp">TRAINING LOAD · LAST 7 DAYS</span><span class="num sm">Optimal</span></div><div class="wov">${[30,55,20,0,70,45,88].map((h,i)=>`<div><i style="height:${Math.max(h,3)}%;--i:${i};${i===6?'background:var(--acc);opacity:1':''}"></i><span class="lbl">${DAYN[i][0]}</span></div>`).join('')}</div></div>`;

/* ---------- P46 Run Detail ---------- */
V['run']=()=>{const pts=[[10,90],[40,80],[70,86],[100,60],[130,64],[160,40],[190,48],[220,30],[250,38],[280,22],[310,30],[340,16]];
 return `${H('Run detail','Outdoor run · Nov 15')}
 <div class="card" style="margin-top:14px;padding:0;overflow:hidden"><svg viewBox="0 0 362 130" width="100%" aria-hidden="true" style="display:block;background:var(--card2)"><path d="M0 100 C80 92 120 120 200 96 S320 60 362 72" stroke="#8fb4cf" stroke-width="16" opacity=".5" fill="none"/><polyline class="trace" pathLength="1" points="${pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="var(--acc)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="10" cy="90" r="5" fill="#fff" stroke="var(--acc)" stroke-width="2"/><circle class="endp" cx="340" cy="16" r="6" fill="var(--acc)"/></svg>
  <div style="padding:14px 16px"><div class="big" style="font-size:38px"><span class="cnt">6.42</span><small class="sm sub" style="font-family:Geist;letter-spacing:0"> km</small></div><div class="lbl" style="margin-top:4px">17:05 – 17:43 · WILLOW RIVER TRAIL</div></div></div>
 <div class="kv" style="grid-template-columns:repeat(3,minmax(0,1fr))">${[['MOVING','38:08'],['AVG PACE',"5'56\""],['AVG HR','146'],['ELEV GAIN','38 m'],['CADENCE','168'],['KCAL','412']].map(([a,b])=>`<div><span class="lbl">${a}</span><b>${b}</b></div>`).join('')}</div>
 <div class="card" style="margin-top:12px"><div class="row"><span class="lbl sp">EFFORT &amp; LINKED NOTE</span>${pv('us','You')}</div><div class="row" style="margin-top:8px"><b class="sp">Felt easy · 8/10</b><button class="lnk" data-a="go:pro-journal">View note</button></div><div class="effort">${Array.from({length:10},(_,i)=>`<i class="${i<8?'on':''}" style="--i:${i}"></i>`).join('')}</div></div>
 <div class="sec"><h2>Splits</h2><span class="lbl">PER KM · AVG 5'56"</span></div>
 <div class="splits">${[["6'08\"",.82],["5'59\"",.88],["5'54\"",.92],["5'51\"",.95],["5'46\"",1]].map(([p,w],i)=>`<div class="spl"><span class="num lbl">${i+1}</span><div class="sbar"><i style="width:${w*100}%;--i:${i}"></i></div><span class="num sm">${p}</span></div>`).join('')}</div>
 <p class="lbl" style="margin-top:6px">SAMPLE SUBSET · DOES NOT SUM TO 6.42 KM</p>
 <div class="card" style="margin-top:12px"><div class="lbl">HEART RATE RECOVERY · 2 MIN POST-RUN</div><div class="big" style="font-size:30px;margin-top:6px">−<span class="cnt">38</span><small class="sm sub" style="font-family:Geist;letter-spacing:0"> bpm</small></div><div class="sub xs">From 164 to 126 · good recovery</div></div>`};

/* ---------- P47 Data Sources ---------- */
V['devices']=()=>`${H('Data sources')}
 <div class="glabel">Recording devices</div>
 <div class="list">${[['watch','Apple Watch Series 11','Heart rate, steps &amp; sleep','2 min ago'],['run','Garmin Forerunner 265','Runs, pace &amp; cadence','Today 17:50'],['phone','iPhone 18 Pro','Steps, location &amp; camera','Live']].map(([i,t,d,s])=>`<div class="li"><span class="ico">${ic(i)}</span><div class="sp"><div class="t">${t}</div><div class="d">${d}</div></div><span class="lbl"><i class="dotlive"></i>${s.toUpperCase()}</span></div>`).join('')}</div>
 <div class="glabel">Priority source for overlapping workouts</div>
 <div class="list">${['Apple Watch','Garmin','iPhone'].map(d=>`<button class="li" data-a="devpri:${d}">${radio(X.devPri===d)}<div class="sp t">${d}</div>${X.devPri===d?'<span class="lbl">PRIORITY</span>':''}</button>`).join('')}</div>
 <p class="lbl" style="margin-top:12px">DEVICE CONNECTIONS AND SYNC TIMES ARE SAMPLE DATA</p>`;

/* ---------- P48 Workout Log ---------- */
const TRN=[{t:'Outdoor run',p:'Willow River Trail',km:'6.42 km',dur:'38:08',hr:146,img:'trail',d:'Nov 15',ic:'run',notes:['e2','e3']},{t:'Morning walk',p:'North Park',km:'2.10 km',dur:'27:36',hr:98,img:'ginkgo',d:'Nov 7',ic:'walk',notes:['e6']},{t:'Night run',p:'Riverside Trail',km:'4.00 km',dur:'24:20',hr:138,img:'night',d:'Nov 4',ic:'run',notes:['e2']},{t:'Cycling',p:'Old Town Loop',km:'12.6 km',dur:'45:16',hr:124,img:'bike',d:'Nov 1',ic:'bike',notes:['e8']}];
V['sessions']=()=>`${H('Workout log','November · 4 workouts')}
 <div class="list" style="margin-top:16px">${TRN.map((w,i)=>li(w.ic,`${w.t} · <span class="num">${w.km}</span>`,`${w.d} · ${w.p}`,'',i===0?'go:run':'go:training-'+i)).join('')}</div>
 <div class="glabel">Trends</div>
 <div class="list">${li('run','Cardio fitness (last 7 days)','','','trend:3')}${li('clock','Running pace (last 7 days)','','','trend:4')}</div>`;

/* ---------- P49–P52 Briefs ---------- */
TRN.forEach((w,i)=>{V['training-'+i]=()=>`${H(w.t[0].toUpperCase()+w.t.slice(1))}
 <div style="margin-top:14px">${cover(w.img,w.d.toUpperCase()+' · '+w.t.toUpperCase(),w.p,w.km,200)}</div>
 <div class="list" style="margin-top:14px">${li('clock','Duration','',`<span class="num">${w.dur}</span>`)}${li('pulse','Avg heart rate','',`<span class="num">${w.hr} bpm</span>`)}${li('watch','Device',i===0||i===2?'Garmin Forerunner 265':'Apple Watch Series 11','','go:devices')}</div>
 <div class="sec"><h2>Notes along the route</h2></div>
 <div class="list">${w.notes.map(id=>erow(byId(id))).join('')}</div>`});

/* ---------- P53 Footprints ---------- */
const SPOTS=[
 {n:'Southgate Lane · Corner Café',a:'Southgate Lane',cap:'Nov 7 · Stayed 42 min',img:'coffee',rel:['e2','e3'],v:14,x:262,y:120},
 {n:'North Park · Ginkgo Walk',a:'North Park',cap:'Nov 7 · Morning walk 2.1 km',img:'ginkgo',rel:['e0','e19'],v:11,x:80,y:70},
 {n:'Willow River Promenade',a:'Willow River',cap:'Nov 15 · Outdoor run 6.42 km',img:'river',rel:['e3','e2'],v:18,x:190,y:236,run:true},
 {n:'Library No. 3 · South Window',a:'Library No. 3',cap:'Nov 2 · Includes 2 voice memos',img:'desk',rel:['e8'],v:6,x:120,y:150},
 {n:'Old Town Weekend Bakery',a:'Old Town',cap:'Oct 28 · Morning regular spot',img:'bread',rel:['e5','e13'],v:9,x:200,y:60},
 {n:'Riverside Jogging Path · East Section',a:'Riverside',cap:'Nov 12 · Evening walk 3.4 km',img:'trail',rel:['e0'],v:7,x:300,y:250,run:true},
 {n:'Old Library · 2nd Floor Reading Room',a:'Old Library',cap:'Nov 9 · Stayed 1 hr 18 min',img:'library',rel:['e8','e12'],v:5,x:40,y:200},
 {n:'Willow River Bridge · Shelter',a:'Willow River',cap:'Nov 6 · Stayed 22 min after rain stopped',img:'bike',rel:['e3'],v:4,x:150,y:280},
 {n:'Old Town Café',a:'Old Town',cap:'Nov 12 · Morning light by the window',img:'oldtown',rel:['e5'],v:8,x:236,y:40},
 {n:'Linden District',a:'Linden District',cap:'Nov 10 · Rainy night alley',img:'street',rel:['e2'],v:3,x:30,y:300}];
V['footprints']=()=>{const q=X.fpq.toLowerCase();const sp=SPOTS.map((s,i)=>({...s,i})).filter(s=>!q||(s.n+' '+s.cap).toLowerCase().includes(q));
 return `${TH('Footprints','',seg2([['map','Map'],['album','Album']],X.fp,'fp','width:150px'))}
 <label class="sbox" style="margin-top:14px">${ic('search')}<input id="fpq" type="search" value="${esc(X.fpq)}" placeholder="Search places" aria-label="Search places"><button class="icb" type="button" data-a="go:locations" aria-label="Voice search">${ic('mic')}</button></label>
 ${X.fp==='map'?`<div class="atlas" style="height:330px;margin-top:14px"><svg viewBox="0 0 362 330" aria-hidden="true"><rect width="362" height="330" fill="var(--card)"/>${[[14,14,110,80],[140,12,90,70],[250,10,100,90],[12,110,80,140],[104,108,120,90],[240,120,110,80],[100,290,120,36],[236,290,120,36]].map(([x,y,w,h],i)=>`<rect class="blk" style="--i:${i}" x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="var(--card2)"/>`).join('')}<path class="river" d="M-10 250 C60 230 120 270 190 240 S300 200 380 230" stroke="#8fb4cf" stroke-width="24" fill="none" opacity=".5"/><path d="M0 100 H362 M130 0 V330 M236 0 V330" stroke="var(--bg)" stroke-width="7"/></svg>
  ${sp.map((s,k)=>`<button class="clu" style="left:${s.x}px;top:${s.y}px;--i:${k};--s:${(0.8+s.v/30).toFixed(2)}" data-a="spot:${s.i}" aria-label="${esc(s.n)}"><span class="num">${s.v}</span></button>`).join('')}</div>`
 :`<div class="alb">${sp.map((s,k)=>`<button style="--i:${k}" data-a="spot:${s.i}">${pf(s.img,'height:120px;border-radius:14px')}<b>${esc(s.a)}</b><span class="lbl">${s.v} VISITS</span></button>`).join('')}</div>`}
 <div class="sec"><h2>Frequent places</h2><button class="lnk" data-a="go:locations">Location index ${ic('right','style="width:14px;height:14px"')}</button></div>
 <div class="list">${sp.slice(0,5).map(s=>`<button class="li" data-a="spot:${s.i}">${pf(s.img,'width:48px;height:48px;border-radius:11px;flex:none')}<div class="sp"><div class="t">${esc(s.n)}</div><div class="d">${esc(s.cap)}</div></div><span class="v num">${s.v}</span><span class="chev">${ic('right')}</span></button>`).join('')||'<div class="li sub sm">No places match.</div>'}</div>
 <div class="card" style="margin-top:12px"><div class="lbl">PLACE INSIGHTS · LAST 30 DAYS</div><div class="stats3" style="box-shadow:none;padding-top:8px;margin-top:4px">${[['6','frequent spots'],['2','new this week'],['9.4 h','time out']].map(([a,b])=>`<div><b class="cnt">${a}</b><span class="lbl">${b.toUpperCase()}</span></div>`).join('')}</div><div class="sub xs" style="text-align:center;margin-top:8px">Most visited · Southgate Lane (14 visits)</div></div>`};

/* ---------- P54 Location Index ---------- */
V['locations']=()=>`${H('Location index','Ten places, newest visit first.')}
 <label class="sbox" style="margin-top:14px">${ic('search')}<input id="locq" type="search" value="${esc(X.locq)}" placeholder="Place, date or activity" aria-label="Filter places"></label>
 <div id="locres">${locres()}</div>`;
const locres=()=>{const q=X.locq.toLowerCase();const r=SPOTS.map((s,i)=>({...s,i})).filter(s=>!q||(s.n+' '+s.cap).toLowerCase().includes(q));
 return r.length?`<div class="list" style="margin-top:14px">${r.map(s=>li('pin',esc(s.n),esc(s.cap),'','spot:'+s.i)).join('')}</div>`:`<div class="empty">No place matches “${esc(X.locq)}”. Try another keyword.</div>`};

/* ---------- P55–P64 Spots ---------- */
SPOTS.forEach((s,i)=>{V['spot-'+i]=()=>`${H(esc(s.n))}
 <div style="margin-top:14px">${cover(s.img,s.a.toUpperCase(),esc(s.cap),'',210)}</div>
 <div class="sec"><h2>Visit log</h2><span class="lbl">${s.v} VISITS</span></div>
 <div class="list">${li('clock','Last visit',esc(s.cap))}${s.run?li('run','Outdoor run','6.42 km · heart rate &amp; splits','','go:run'):li('cal','Earlier','Oct 31 · 25 min')}${li('route','Nearby walk route','North Park to Old Town · 2.4 km','','go:walk')}</div>
 <div class="sec"><h2>Related photo journals</h2></div>
 <div class="list">${s.rel.map(id=>erow(byId(id))).join('')}</div>`});

/* ---------- P65 Pro Journal ---------- */
const MEMOS=[{h:'Sat, Nov 14 · Southgate Lane · HR 72 bpm',img:'street',b:'Ran 6 km along Willow River; crisp air after the rain. Afterwards I sat by the café window sorting film photos until the light went orange.'},{h:'Fri, Nov 6 · North Park · 4.0 km · HR 118',img:'ginkgo',b:'Early morning at North Park was quiet, a thin layer of ginkgo leaves on the path. Two birds kept calling across the pond like they were checking in.'},{h:'Sun, Nov 2 · Library No. 3',img:'desk',b:'Saturday night desk. Sorting this week’s photos under the lamp; the stack of books moved to the floor so the prints could dry.'}];
V['pro-journal']=()=>`${TH('Journal','',`<button class="icb" data-a="go:find" aria-label="Search">${ic('search')}</button><button class="icb" data-a="go:camera-pro" aria-label="New entry">${ic('plus')}</button>`)}
 <div class="stats3" style="margin-top:14px">${[['1,284','entries since 2023'],['48,200','words written'],[new Set(S.entries.map(e=>e.d)).size,'days in November']].map(([a,b])=>`<div><b class="cnt">${a}</b><span class="lbl">${b.toUpperCase()}</span></div>`).join('')}</div>
 <div class="sec"><h2>Journal review</h2><span class="lbl">LOCAL</span></div>
 <div class="list">${S.entries.slice(0,4).map(e=>erow(e)).join('')}</div>
 <div class="sec"><h2>Note ideas</h2><button class="lnk" data-a="go:ideas">All ideas ${ic('right','style="width:14px;height:14px"')}</button></div>
 <button class="card" style="width:100%;text-align:left" data-a="go:editor-pro"><div class="mini3">${['coffee','street','rain'].map(k=>pf(k)).join('')}</div><div class="row" style="margin-top:10px"><b class="sp">Southgate Lane · evening stroll &amp; coffee</b>${pv('ai','Idea')}</div><div class="lbl" style="margin-top:2px">NOV 7 · 3 PHOTOS · 1 AUDIO</div></button>
 <button class="card selc" style="margin-top:12px" data-a="go:run"><span class="ico2">${ic('run')}</span><div class="sp"><b>Outdoor run · 6.42 km</b><div class="sub xs">Today 17:05 · write it up?</div></div><span class="chev">${ic('right')}</span></button>
 <div class="sec"><h2>Recent entries</h2></div>
 <div class="list">${MEMOS.map((m,i)=>`<button class="li" data-a="go:memo-${i}">${pf(m.img,'width:48px;height:48px;border-radius:11px;flex:none')}<div class="sp"><div class="d lbl">${m.h.toUpperCase()}</div><div class="t clamp2" style="font-size:14px">${m.b}</div></div><span class="chev">${ic('right')}</span></button>`).join('')}</div>`;

/* ---------- P66 Note Ideas ---------- */
V['ideas']=()=>`${H('Note ideas','Curated from this week’s photos')}
 <div class="ideas">${[['Stroll &amp; coffee','Southgate Lane · photos &amp; audio','coffee','go:editor-pro'],['Six kilometres by the river','Willow River · run + 2 photos','trail','go:run'],['Street scenes this week','Old Town · 9 photos','oldtown','go:week']].map(([t,d,k,a],i)=>`<button class="idea" style="--i:${i}" data-a="${a}">${pf(k,'height:150px;border-radius:16px')}<div class="row" style="margin-top:8px"><span class="ser sp" style="font-size:21px">${t}</span>${pv('ai','Prompt')}</div><div class="lbl">${d.toUpperCase()}</div></button>`).join('')}</div>
 <div class="sec"><h2>Moments to revisit</h2></div>
 <div class="list">${['e0','e7','e12'].map(id=>erow(byId(id))).join('')}</div>`;

/* ---------- P67 Pro Note Editor ---------- */
V['editor-pro']=()=>`${backbar(`<button class="lnk" data-a="go:share-pro">${ic('share','style="width:15px;height:15px"')} Publish</button>`)}
 <div class="row lbl" style="margin-top:4px;gap:10px"><span>24MM ƒ/1.4 · PRORAW</span><span class="sp"></span><span style="color:#C33662">${fic('heart').replace('class="i"','class="i" style="width:11px;height:11px"')} 74 BPM</span></div>
 <input class="ttlin" id="pt" value="${esc(X.proTitle)}" aria-label="Title">
 <div class="metaln">${ic('pin','style="width:14px;height:14px"')}Willow River Trail · stayed 38 min${pv('dv','GPS')}</div>
 <div class="metaln">${ic('mic','style="width:14px;height:14px"')}Audio cue · 0:12 at the bridge${pv('dv','Device')}</div>
 <textarea class="ed" id="pb" aria-label="Body" style="min-height:150px">${esc(X.proBody)}${X.inserted?'\n\n'+TONES[S.tone]:''}</textarea>
 ${X.inserted?`<div class="lbl" style="margin-top:6px">${pv('ai','Inserted draft')} STAYS MARKED UNTIL YOU EDIT IT</div>`:''}
 <div class="row" style="margin-top:14px;flex-wrap:wrap;gap:6px">${X.tags.pro.map(t=>`<span class="pv nt">#${esc(t)}</span>`).join('')}<button class="lnk" data-a="tagsfor:pro">${ic('tag','style="width:14px;height:14px"')} Tags</button><span class="sp"></span><button class="lnk" data-a="go:writing-model">${ic('sparkles','style="width:14px;height:14px"')} Models</button></div>
 <div class="sec"><h2>Suggested link</h2>${X.proLink==='pending'?pv('ai','Pending'):X.proLink==='on'?pv('us','Linked'):pv('nt','Later')}</div>
 <div class="lnkcard ${X.proLink==='on'?'ok':''}">${X.proLink==='pending'?`<div class="row"><span class="ico2">${ic('run')}</span><div class="sp"><b>Today 17:05 · outdoor run</b><div class="sub xs">Overlaps this note by 38 min · 6.42 km</div></div><button class="lnk" data-a="go:run">Track</button></div><div class="acts" style="margin-top:12px"><button class="btn sm" data-a="prolink:on">Confirm link</button><button class="btn sm line" data-a="prolink:later">Later</button></div>`:`<div class="row sm">${ic(X.proLink==='on'?'link':'clock','style="width:16px;height:16px"')}<span class="sp">${X.proLink==='on'?'Run linked by you':'Deferred. Ask again tomorrow.'}</span><button class="lnk" data-a="prolink:pending">Undo</button></div>`}</div>
 <button class="btn" style="margin-top:16px" data-a="prosave">Save note</button>
 <div class="sec"><h2>Data provenance</h2><span class="lbl">3 SOURCES</span></div>
 <div class="ledger"><div class="lg"><span class="k">Photos</span><span class="v sm">3 · ProRAW · EXIF intact</span>${pv('dv','Device')}</div><div class="lg"><span class="k">Workout</span><span class="v sm">Garmin · 6.42 km</span>${pv('dv','Watch')}</div><div class="lg"><span class="k">Text</span><span class="v sm">${X.inserted?'Yours + inserted draft':'Written by you'}</span>${X.inserted?pv('ai','Mixed'):pv('us','You')}</div></div>`;

/* ---------- P70 Writing Draft ---------- */
V['draft']=()=>`${H('Writing draft',`${S.tone} · ${X.len.toLowerCase()} · drafted on device`)}
 <div class="card" style="margin-top:16px"><div class="row"><span class="lbl sp">EVENING JOG</span>${pv('ai','Draft')}</div><div class="ser" style="font-size:24px;margin:8px 0">Evening jog</div><p class="preview" style="margin:0">${TONES[S.tone]}</p></div>
 <button class="btn acc" style="margin-top:16px" data-a="insertdraft">${ic('pen')}Insert into Pro note</button>`;

/* ---------- P71–P73 Memos ---------- */
MEMOS.forEach((m,i)=>{V['memo-'+i]=()=>`${H('Note detail')}
 <div style="margin-top:14px">${cover(m.img,'DAILY RECORD',m.h.split(' · ').slice(1).join(' · '),m.h.split(' · ')[0],190)}</div>
 <p class="read" style="font-size:20px">${m.b}</p>
 <div class="row" style="margin-top:14px;gap:6px">${pv('us','Written by you')}${i<2?pv('dv','Watch data'):''}</div>
 <button class="btn line" style="margin-top:20px" data-a="go:share-pro">${ic('share')}Share settings</button>`});

/* ---------- P74 Publish & Share ---------- */
V['share-pro']=()=>{const sh=X.share;const n=Object.values(sh).filter(Boolean).length;
 return `${TH('Publish &amp; share','Publish with redaction',`<button class="lnk" data-a="go:past">History</button>`)}
 <div class="card" style="margin-top:16px"><div class="row"><span class="lbl sp">SHARE PREVIEW · INSTAGRAM</span><button class="lnk" data-a="go:gallery">Adjust photos</button></div>
  <div class="collage" style="height:200px;margin:10px 0 0;border-radius:14px;overflow:hidden">${[X.cover,'rain','river'].map(k=>pf(k)).join('')}</div>
  <div class="ser" style="font-size:22px;margin-top:10px">The Long Way Home</div><div class="lbl">SOUTHGATE LANE · AREA ONLY</div></div>
 <div class="okb">${ic('shield')}<span class="sp sm"><b>Location &amp; photo redaction active</b><br>Exact GPS and EXIF are removed from every copy.</span></div>
 <div class="glabel">Target platforms</div>
 <div class="list">${[['ig','Instagram','Square crop · caption'],['th','Threads','Text first · 1 photo'],['long','Long-image card','One tall image for any app'],['gpx','GPX','Route only, start/end fuzzed']].map(([k,t,d])=>`<button class="li" data-a="shareto:${k}">${chk(sh[k])}<div class="sp"><div class="t">${t}</div><div class="d">${d}</div></div></button>`).join('')}</div>
 <button class="btn acc" style="margin-top:16px" ${n?'':'disabled'} data-a="publish">${n?`Publish to ${n} selected platform${n>1?'s':''}`:'Select a platform'}</button>
 <p class="lbl" style="text-align:center;margin-top:10px">GENERATES A LOCAL PREVIEW · NOTHING IS POSTED</p>`};

/* ---------- P75 Share Preview History ---------- */
V['past']=()=>`${H('Share preview history','Shows locally generated previews only; nothing is posted.')}
 ${X.past.length?`<div class="list" style="margin-top:16px">${X.past.map(p=>`<div class="li">${pf(p.k,'width:48px;height:48px;border-radius:11px;flex:none')}<div class="sp"><div class="t">The Long Way Home</div><div class="d">${p.to} · ${p.t}</div></div>${pv('nt','Preview')}</div>`).join('')}</div>`
 :`<div class="emptyst"><div class="eh">${ic('share')}</div><b>No share previews yet</b><p class="sub sm">Go back and select platforms to generate one.</p><button class="btn sm" data-a="back">Choose platforms</button></div>`}`;
