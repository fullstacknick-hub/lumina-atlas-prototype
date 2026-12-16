/* ================= giving it back (P93–P99) ================= */
/* ---------- shared helpers ---------- */
const dayOf=e=>parseInt(e.d.split(' ')[1]);
const hourOf=e=>{const [h,m]=e.t.split(':').map(Number);return h+m/60};
const placeOf=e=>e.loc.split(' · ')[0];
const weekEntries=()=>S.entries.filter(e=>dayOf(e)>=9&&dayOf(e)<=15);
const photoCount=l=>l.filter(e=>e.img).length;
const placeCount=l=>new Set(l.map(e=>placeOf(e).replace(/^Home .*/,'Home'))).size;
const plural=(n,w)=>`${n} ${w}${n===1?'':'s'}`;
// wrap the words that made the AI suggest a link; silently skipped if the text was edited
const hlt=(s,w)=>{const t=esc(s),k=w?esc(w):'';const i=k?t.toLowerCase().indexOf(k.toLowerCase()):-1;return i<0?t:`${t.slice(0,i)}<mark class="why">${t.slice(i,i+k.length)}</mark>${t.slice(i+k.length)}`};

/* ---------- P93 Threads / P94 Thread ---------- */
const THREADS=[
 {t:'The Lamp on the Desk',sub:'A small repair that keeps coming up',
  ch:[{id:'e9',w:'fix the desk lamp first'},{id:'e8',w:'cleared enough desk space'},{todo:'Fix the desk lamp'}],
  ln:[['Strong','You planned to fix the desk lamp. The next evening’s note is titled “Monday Under the Lamp”.'],['Strong','The same words, “fix the desk lamp”, are in your to-do list.']],
  open:()=>todoBy('Fix the desk lamp').d?'The lamp is fixed. All this story needs is a last line.':'Still open. The lamp is on your list, so this story has no ending yet.'},
 {t:'Letters to Grandma',sub:'Something you have been meaning to send',
  ch:[{id:'e9',w:'mail the postcards next'},{id:'e4',w:'Wrote a letter to Grandma'},{todo:'Mail the postcards to Grandma'}],
  ln:[['Weak','Postcards on Sunday, a letter on Thursday. The first note never says who they were for.'],['Strong','Both name Grandma, and both are about writing to her.']],
  open:()=>todoBy('Mail the postcards to Grandma').d?'The postcards are ticked off. There may be room for one more.':'The letter is written. The postcards are still waiting.',card:'Grandma'},
 {t:'Overheard',sub:'Three voices that were not talking to you',
  ch:[{id:'e19',w:'a tiny meow'},{id:'e14',w:'Even through the wall'},{id:'e1',w:'recited multiplication tables'}],
  ln:[['Weak','Both notes turn on a sound made by someone you never met.'],['Strong','A neighbour practising, then a child reciting. You wrote down what you heard, not what you saw.']],
  open:'You take fewer photos when you are listening. Two of these three have no picture.'},
 {t:'What the River Does',sub:'Two evenings and one headwind',
  ch:[{id:'e18',w:'matched the easy pace'},{id:'e6',w:'Headwind the whole way'},{id:'e2',w:'detoured along the river'}],
  ln:[['Weak','The riverside path and the bridge are on the same stretch of the Willow River.'],['Strong','GPS puts the bridge and the promenade on one riverside route.']],
  open:'Each time, you took the longer way on purpose.'}];
const lkey=(i,k)=>i+'-'+k;
const lstate=(i,k)=>X.tl[lkey(i,k)]||'ai';
const lcount=i=>THREADS[i].ln.filter((_,k)=>lstate(i,k)==='yes').length;
const lopen=i=>THREADS[i].ln.filter((_,k)=>lstate(i,k)==='ai').length;
const kept=i=>!lopen(i)&&lcount(i)>0;
const threadsFor=id=>THREADS.map((t,i)=>i).filter(i=>!X.thide.includes(i)&&THREADS[i].ch.some(c=>c.id===id));
const todoBy=t=>X.todos.find(x=>x.t===t)||{t,d:false};
// beads and links in miniature: dotted = a guess, solid = confirmed by you
const tline=i=>`<svg class="tmini" viewBox="0 0 120 12" width="120" height="12" aria-hidden="true">${THREADS[i].ln.map((_,k)=>{const s=lstate(i,k);return s==='no'?'':`<line x1="${6+k*54+6}" x2="${6+(k+1)*54-6}" y1="6" y2="6" stroke="${s==='yes'?'var(--ink)':'var(--faint)'}" stroke-width="2" ${s==='yes'?'':'stroke-linecap="round" stroke-dasharray="0.1 4.5"'}/>`}).join('')}${THREADS[i].ch.map((_,k)=>`<circle cx="${6+k*54}" cy="6" r="4" fill="var(--ink)"/>`).join('')}</svg>`;
const tthumb=c=>{if(c.todo)return `<span class="tth ico">${ic('list')}</span>`;const e=byId(c.id);return e&&e.img?`<span class="tth">${im(e.img,'','s')}</span>`:`<span class="tth tx">${e?esc(e.title[0]):''}</span>`};
// a story's title is Lumina's until you keep the story
const ttl=i=>kept(i)?THREADS[i].t:`<span class="gs">${THREADS[i].t}</span>`;
const tcard=i=>{const t=THREADS[i],n=lcount(i);return `<button class="tcard" data-a="thread:${i}"><span class="tths">${t.ch.map(tthumb).join('')}</span><span class="tct ${kept(i)?'ser':''}">${ttl(i)}</span><span class="sub sm">${t.sub}</span><span class="row tcf">${tline(i)}<span class="lbl">${kept(i)?'Kept by you':n?`${n} of ${t.ln.length} links confirmed`:'Suggested'}</span></span></button>`};
V['threads']=()=>{const vis=THREADS.map((_,i)=>i).filter(i=>!X.thide.includes(i)),sg=vis.filter(i=>!kept(i)),kp=vis.filter(kept);
 return `${H('Threads','Moments in your journal that may belong together. Nothing is joined until you say so.')}
 <div class="tkey"><span><i class="dash"></i>Lumina’s guess</span><span><i></i>Confirmed by you</span></div>
 ${kp.length?`<div class="sec"><h2>Your stories</h2><span class="lbl">${kp.length}</span></div><div class="tlist">${kp.map(tcard).join('')}</div>`:''}
 ${sg.length?`<div class="sec"><h2>Noticed this month</h2><span class="lbl">${sg.length} suggested</span></div><div class="tlist">${sg.map(tcard).join('')}</div>`:`<p class="sub sm" style="margin-top:22px">Nothing else to look at. New threads appear when your notes repeat a person, place or object.</p>`}
 ${X.thide.length?`<button class="lnk" style="margin-top:14px" data-a="threadback">Bring back ${plural(X.thide.length,'hidden thread')}</button>`:''}`};
V['thread']=()=>{const i=X.thr,t=THREADS[i],n=lcount(i);
 const chap=(c,k)=>{if(c.todo){const d=todoBy(c.todo);return `<button class="thc" data-a="go:todos"><span class="lbl">To-do list</span><span class="ser thh">${esc(d.t)}</span><span class="row sm sub" style="gap:8px">${chk(d.d)}${d.d?'Done':'Still open'}</span></button>`}
  const e=byId(c.id);if(!e)return '';return `<button class="thc" data-a="open:${e.id}"><span class="lbl">${e.dw} ${e.d} <span class="num">${e.t}</span></span><span class="ser thh">${esc(e.title)}</span>${e.img?pf(e.img,'height:132px;margin:8px 0','','l'):''}<span class="tht">${hlt(e.body,c.w)}</span></button>`};
 const link=k=>{const s=lstate(i,k),[q,why]=t.ln[k];return `<div class="thl ${s}"><div class="lbl">${s==='yes'?'Confirmed by you':s==='no'?'Not linked':`Suggested · ${q} link`}</div>${s==='no'?'':`<p class="sm">${why}</p>`}<div class="row thb">${s==='ai'?`<button class="btn sm" data-a="tlink:${k}:yes">Yes, linked</button><button class="btn sm line" data-a="tlink:${k}:no">Not related</button>`:`<button class="lnk" data-a="tlink:${k}:ai">Undo</button>`}</div></div>`};
 return `${H(ttl(i),t.sub)}
 <div class="row" style="margin-top:14px">${tline(i)}<span class="lbl" id="tcount">${n} of ${t.ln.length} links confirmed</span></div>
 <div class="thr">${t.ch.map((c,k)=>`<div class="thn">${chap(c,k)}</div>${k<t.ln.length?link(k):''}`).join('')}</div>
 <div class="sec"><h2>How it stands</h2></div><p style="font-size:16px;line-height:1.5;margin:0">${typeof t.open==='function'?t.open():t.open}</p>
 ${t.card?`<button class="btn acc" style="margin-top:16px" data-a="pcnew:e0:${t.card}">${ic('send')}Make ${t.card} a postcard</button>`:''}
 ${n?`<div class="sec"><h2>Your last line</h2></div><textarea class="ink" id="tend" rows="3" maxlength="240" placeholder="How would you end it?" aria-label="Your last line">${esc(X.tend[i]||'')}</textarea>`:''}
 <button class="lnk" style="margin-top:16px;color:var(--sub)" data-a="threadhide:${i}">This isn’t a story. Hide it</button>`};

/* ---------- P95 Postcard ---------- */
const PCMAX=180;
const pcMsg=()=>{const p=X.pc;if(p.msg!==null)return p.msg;const b=(byId(p.id)||S.entries[0]).body;if(b.length<=PCMAX)return b;const c=b.slice(0,PCMAX);const s=Math.max(c.lastIndexOf('. '),c.lastIndexOf('? '),c.lastIndexOf('! '));return s>40?c.slice(0,s+1):c.slice(0,c.lastIndexOf(' '))+'…'};
const postmark=e=>{const pl=X.pcPlace?placeOf(e):'Lumina Atlas';return `<svg class="pmk" viewBox="0 0 150 78" aria-hidden="true"><defs><path id="pmarc" d="M12 39 a27 27 0 0 1 54 0"/><path id="pmarc2" d="M8.5 39 a30.5 30.5 0 0 0 61 0"/></defs><g fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="39" cy="39" r="36"/><circle cx="39" cy="39" r="22"/>${[24,34,44,54].map(y=>`<path d="M78 ${y} q9 -7 18 0 t18 0 t18 0 t18 0"/>`).join('')}</g><g fill="currentColor" font-family="Geist Mono,monospace" text-anchor="middle"><text font-size="7.6" font-family="Geist,sans-serif" letter-spacing=".3"><textPath href="#pmarc" startOffset="50%">${esc(pl.slice(0,17))}</textPath></text><text font-size="6.4" letter-spacing=".2"><textPath href="#pmarc2" startOffset="50%">${esc(e.wx.slice(0,16))}</textPath></text><text x="39" y="38" font-size="10" font-weight="600">${e.d}</text><text x="39" y="48" font-size="7.5">${e.t}</text></g></svg>`};
V['postcard']=()=>{const p=X.pc,e=byId(p.id)&&byId(p.id).img?byId(p.id):S.entries.find(x=>x.img),m=pcMsg();
 const mine=p.msg!==null||e.edited||e.src==='user';
 return `${H('Postcard','One photo, a few words, one person.')}
 <div class="pcw"><button class="pcard ${p.flip?'flip':''}" id="pcard" data-a="pcflip" aria-label="Turn the postcard over">
  <span class="pcf">${frame(X.pcf,`${im(e.img,'','l')}<span class="pct ser">${esc(e.title)}</span>`,esc(e.title))}</span>
  <span class="pcb"><span class="pcm ser" id="pcm">${mine?esc(m):`<span class="gs">${esc(m)}</span>`}</span><span class="pcr"><span class="stamp">${im(e.img,'','s')}</span>${postmark(e)}<span class="pca"><small>To</small><span class="ser" id="pcto">${esc(p.to||'Someone')}</span><i></i><i></i></span></span></span></button></div>
 <button class="lnk" style="margin:10px auto 0;display:flex" data-a="pcflip">${ic('refresh','style="width:15px;height:15px;margin-right:5px"')}Turn it over</button>
 <div class="rel pcs" style="margin-top:14px">${S.entries.filter(x=>x.img).map(x=>`<button class="${x.id===e.id?'on':''}" data-a="pcpick:${x.id}" aria-pressed="${x.id===e.id}" aria-label="Use ${esc(x.title)}">${pf(x.img)}</button>`).join('')}</div>
 <div class="glabel">Frame</div>${framePick(X.pcf,'pcframe',e.img)}
 <div class="sec"><h2>Words</h2></div>
 <textarea class="ink ${mine?'':'gsi'}" oninput="this.classList.remove('gsi')" id="pcmsg" rows="4" maxlength="${PCMAX}" aria-label="Postcard message">${esc(m)}</textarea>
 <div class="row lbl" style="margin-top:6px"><span class="sp" id="pcwho">${mine?'Your words':'Lumina’s suggestion'}</span><span id="pcn">${m.length} / ${PCMAX}</span></div>
 <div class="sec"><h2>Who is it for?</h2></div>
 <div class="field"><input id="pcname" value="${esc(p.to)}" maxlength="22" placeholder="One name" autocomplete="off" aria-label="Recipient"></div>
 <div class="chips" style="margin-top:8px">${['Grandma','Mina','Sam'].map(n=>`<button class="${p.to===n?'on':''}" data-a="pcto:${n}">${n}</button>`).join('')}</div>
 <div class="row" style="margin-top:24px"><div class="sp"><b class="sm">Place on the postmark</b><div class="sub xs">${X.pcPlace?esc(placeOf(e))+'. The name only; GPS stays here.':'Hidden. The postmark says Lumina Atlas.'}</div></div>${tg(X.pcPlace,'pcplace','Show place on the postmark')}</div>
 <button class="btn acc" style="margin-top:14px" data-a="pcsend">${ic('send')}<span id="pcgo">Send to ${esc(p.to||'…')}</span></button>
 <p class="lbl" style="text-align:center;margin-top:10px">Demo · Nothing leaves this page</p>
 ${X.sent.length?`<div class="sec"><h2>Sent</h2><span class="lbl">${X.sent.length}</span></div><div class="list">${X.sent.map(s=>{const x=byId(s.id)||e;return `<div class="li">${pf(x.img,'width:60px;height:42px;flex:none')}<div class="sp"><div class="t">To ${esc(s.to)}</div><div class="d ser clamp2">${esc(s.m)}</div></div></div>`}).join('')}</div>`:''}`};

/* ---------- P96 The Monthly Issue ---------- */
const ICOV=['ginkgo','pier','night','oldtown'];
let issP=0,issT=0;
V['issue']=()=>{const es=S.entries,ct=c=>es.filter(e=>e.cats.includes(c)),q=byId('e3'),q2=byId('e2');
 const times=es.slice().sort((a,b)=>hourOf(a)-hourOf(b)),first=times[0],last=times[times.length-1];
 const toc=[['2','In this issue'],['3','Rain, twice'],['4','The morning table'],['5','The month in figures'],['6','Closing note']];
 const pg=(c,h)=>`<section class="ipg ${c}">${h}</section>`,fol=n=>`<span class="fol lbl">November 2026 · ${n}</span>`;
 return `${backbar(`<button class="lnk" data-a="isscover">Change cover</button>`)}
 <div class="iss" id="iss" tabindex="0" aria-label="November issue, swipe or use arrow keys to turn pages">
 ${pg('icv',frame(X.issF,`<div class="icvi">${im(ICOV[X.iss%ICOV.length],'','l')}<span class="covsh"></span><div class="ict"><div class="row lbl"><span class="sp">No. 11</span><span>November 2026, so far</span></div><div class="ser imh">Lumina</div>${lightStrip(Array.from({length:30},(_,i)=>'Nov '+(i+1)),es,'The light of November, day by day')}</div><div class="icb2"><div class="ser" style="font-size:34px;line-height:1.02">Autumn<br>moves slowly</div><p class="sm">The long way home, rain on two windows, and the morning a baguette did not make it to the door.</p></div></div>`,'November 2026'))}
 ${pg('',`<h2 class="ser ih">In this issue</h2><div class="itoc">${toc.slice(1).map(([n,t])=>`<button data-a="isspage:${n-1}"><span class="num">${n}</span><span class="ser">${t}</span></button>`).join('')}</div>${pf('library','flex:1;margin-top:18px','','l')}<p class="xs sub" style="margin:8px 0 0">Looking Up, Nov 6. Old Library.</p>${fol(2)}`)}
 ${pg('',`${pf('rain','height:56%;flex:none;margin:-20px -20px 0','','l')}<h2 class="ser ih" style="margin-top:18px">Rain, twice</h2><blockquote class="ser">“${esc(q?q.body.split('. ')[0]:'')}.”</blockquote><div class="i2"><p class="ser">${esc(q2?q2.body.split('. ').slice(0,1).join('. '):'')}.</p>${pf('night','height:96px')}</div>${fol(3)}`)}
 ${pg('',`<h2 class="ser ih">The morning table</h2><div class="itb">${['e5','e13','e16'].map(id=>{const e=byId(id);return e?`<button data-a="open:${id}">${pf(e.img,'','','l')}<span class="lbl num">${e.t}</span><span class="ser">${esc(e.title)}</span></button>`:''}).join('')}</div>${fol(4)}`)}
 ${pg('ifg',`<h2 class="ser ih">The month in figures</h2><dl>${[[es.length,'notes, over '+new Set(es.map(e=>e.d)).size+' days'],[photoCount(es),'of them began as a photograph'],[placeCount(es),'places, counting home as one'],[first.t,'the earliest: '+esc(first.title)],[last.t,'the latest: '+esc(last.title)]].map(([a,b])=>`<div><dt class="num">${a}</dt><dd class="sm sub">${b}</dd></div>`).join('')}</dl>${fol(5)}`)}
 ${pg('',`<h2 class="ser ih">Closing note</h2><p class="sm sub" style="margin:0 0 12px">The issue closes on November 30. The last page is the only one Lumina will not draft for you.</p><textarea class="ink" id="isnote" rows="7" maxlength="400" placeholder="What do you want to remember about November?" aria-label="Closing note">${esc(X.issNote)}</textarea><div style="flex:1"></div>${emblem(40)}${fol(6)}`)}
 </div><div class="gdots" id="issdots">${toc.concat([0]).map((_,i)=>`<i class="${i===issP?'on':''}"></i>`).join('')}</div>
 <div class="glabel">Cover frame</div>${framePick(X.issF,'issframe',ICOV[X.iss%ICOV.length])}
 <button class="btn line" style="margin-top:16px" data-a="reportm:10">${ic('pen')}Edit in the November report</button>`};

/* ---------- P97 Light Index (Pro) ---------- */
const HFMT=h=>(h%12||12)+(h<12||h===24?' am':' pm');
V['light-index']=()=>{const es=S.entries.slice().sort((a,b)=>dayOf(a)-dayOf(b)||hourOf(a)-hourOf(b)),sel=byId(X.lix)||es[es.length-1];
 let pk=[0,0];for(let h=5;h<=22;h++){const n=es.filter(e=>hourOf(e)>=h&&hourOf(e)<h+2).length;if(n>pk[1])pk=[h,n]}
 const parts=[['Morning','before 11 am',0,11],['Afternoon','11 am to 5 pm',11,17],['Evening','after 5 pm',17,24]].map(([n,s,a,b])=>{const l=es.filter(e=>hourOf(e)>=a&&hourOf(e)<b);return {n,s,t:l.length,p:photoCount(l),im:l.filter(e=>e.img)}});
 const mx=Math.max(...parts.map(p=>p.t)),share=p=>p.t?p.p/p.t:0;
 const head=share(parts[0])>share(parts[2])?'You photograph mornings and write evenings.':'You reach for the camera at every hour.';
 const W=362,L=30,R=10,RH=18,T=8,x=h=>L+(h-6)/(24-6)*(W-L-R),y=d=>T+(d-.5)*RH,H2=T+15*RH,quiet=Array.from({length:15},(_,i)=>i+1).filter(d=>!es.some(e=>dayOf(e)===d));
 return `${H('Light index','When in the day you stop and notice something.')}
 <div class="ser" style="font-size:27px;line-height:1.12;margin-top:20px">${head}</div>
 <p class="sm sub" style="margin:8px 0 0">Your busiest stretch is ${HFMT(pk[0])} to ${HFMT(pk[0]+2)}, with ${pk[1]} of ${es.length} notes.</p>
 <div class="row sm sub lixk"><span><i class="f" style="background:${dotOf((es.find(e=>e.img)||{}).img)}"></i>With a photo</span><span><i></i>Words only</span>${quiet.length?`<span><i class="lxq"></i>Quiet day</span>`:''}</div>
 <p class="sm sub" style="margin:4px 0 0">Each dot takes its colour from the photo.</p>
 <svg class="lix" viewBox="0 0 ${W} ${H2+22}" width="100%" role="group" aria-label="Notes by day and time of day, November 1 to 15">
  ${[6,9,12,15,18,21,24].map(h=>`<line x1="${x(h)}" x2="${x(h)}" y1="${T}" y2="${H2}" stroke="var(--line)"/><text x="${x(h)}" y="${H2+15}" text-anchor="${h===24?'end':'middle'}">${h===12?'noon':h===24?'12 am':HFMT(h)}</text>`).join('')}
  ${[1,5,10,15].map(d=>`<text x="0" y="${y(d)+3.5}">${d===1?'Nov 1':d}</text>`).join('')}
  ${quiet.map(d=>`<line x1="${L}" x2="${W-R}" y1="${y(d)}" y2="${y(d)}" stroke="var(--faint)" stroke-opacity=".5" stroke-width=".75"/>`).join('')}
  ${es.map((e,i)=>{const on=e.id===sel.id,cx=x(hourOf(e)).toFixed(1),cy=y(dayOf(e));return `<g class="lxd ${on?'on':''}" style="--i:${i}" data-a="lix:${e.id}" tabindex="0" role="button" aria-pressed="${on}" aria-label="${esc(e.title)}, ${e.d}, ${e.t}, ${e.img?'photo':'words only'}"><title>${esc(e.title)} · ${e.d}, ${e.t}</title><circle cx="${cx}" cy="${cy}" r="13" fill="transparent"/>${on?`<circle cx="${cx}" cy="${cy}" r="9.5" fill="none" stroke="var(--ink)" stroke-width="1.5"/>`:''}<circle cx="${cx}" cy="${cy}" r="${e.img?5.5:4.5}" fill="${e.img?dotOf(e.img):'var(--bg)'}" stroke="${e.img?'var(--bg)':'var(--ink)'}" stroke-width="${e.img?1.5:2}"/></g>`}).join('')}
 </svg>
 <button class="card selc" style="margin-top:12px" data-a="open:${sel.id}">${sel.img?pf(sel.img,'width:58px;height:58px;flex:none'):tNote(sel).replace('style=""','style="--ts:58px"')}<div class="sp"><div class="lbl">${sel.d} <span class="num">${sel.t}</span></div><div class="ser" style="font-size:20px;line-height:1.12;margin-top:3px">${esc(sel.title)}</div></div><span class="chev">${ic('right')}</span></button>
 <div class="sec"><h2>Photo or words</h2></div>
 ${parts.map(p=>`<div class="lxb"><div class="row sm"><b>${p.n}</b><span class="sub xs sp">${p.s}</span><span class="sub xs">${p.p} of ${p.t} with a photo</span></div><div class="lxt" style="width:${p.t/mx*100}%">${p.im.map(e=>`<i class="f" style="flex:1;background:${dotOf(e.img)}"></i>`).join('')}${p.t-p.p?`<i style="flex:${p.t-p.p}"></i>`:''}</div></div>`).join('')}
 <details class="lxv"><summary class="lnk">View as a table</summary><table><thead><tr><th>Day</th><th>Time</th><th>Note</th><th>Photo</th></tr></thead><tbody>${es.map(e=>`<tr><td>${e.d}</td><td class="num">${e.t}</td><td>${esc(e.title)}</td><td>${e.img?'Yes':'No'}</td></tr>`).join('')}</tbody></table></details>`};

/* ---------- P98 Sealed Notes ---------- */
const longD=v=>{const d=new Date(v+'T12:00');return isNaN(d)?v:d.toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'})};
V['sealed']=()=>{const D=X.sdraft,TODAY='2026-11-15';
 const env=(n,i)=>{const due=n.by==='date'&&n.on<=TODAY,w=n.by==='date'?(due?'Ready to open today':'Opens '+longD(n.on)):'Opens when you return to '+esc(n.on);
  return n.open?`<article class="let"><div class="lbl">Sealed ${longD(n.made)}</div><p class="ser">${esc(n.b)}</p></article>`
  :`<article class="env ${due?'due':''}"><svg viewBox="0 0 362 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0 L181 74 L362 0" fill="none" stroke="var(--line)" stroke-width="1.5" vector-effect="non-scaling-stroke"/></svg><span class="seal">${ic(n.by==='date'?'clock':'pin')}</span><div style="font-size:17px;font-weight:500;line-height:1.3">${w}</div><div class="lbl">Sealed ${longD(n.made)}</div>${due?`<button class="btn sm acc" data-a="unseal:${i}">Open it</button>`:`<button class="lnk" data-a="unseal:${i}">${n.by==='date'?'Demo: skip to that day':'Demo: arrive there'}</button>`}</article>`};
 return `${H('Sealed notes','Write to a later you. Lumina will not read it, summarize it or show it until it opens.')}
 <div class="envs">${X.seals.map(env).join('')}</div>
 <div class="sec"><h2>Seal a new one</h2></div>
 <textarea class="ink" id="sdb" rows="4" maxlength="500" placeholder="Dear later me," aria-label="Sealed note text">${esc(D.b)}</textarea>
 <div style="margin-top:12px">${seg2([['date','On a date'],['place','At a place']],D.by,'sby')}</div>
 <div class="field" style="margin-top:10px">${D.by==='date'?`<input type="date" id="sdon" min="2026-11-16" value="${D.date}" aria-label="Opening date">`:`<select id="sdpl" aria-label="Opening place">${[...new Set(SPOTS.map(s=>s.a))].map(p=>`<option ${D.place===p?'selected':''}>${esc(p)}</option>`).join('')}</select>`}</div>
 <button class="btn" style="margin-top:12px" data-a="seal">${ic('lock')}Seal it</button>`};

/* ---------- P99 Three Voices: why the typeface changes ----------
   One photo, three lines. X.mkok is 'yes' while the suggested line has been kept here; it changes nothing in the journal. */
V['marks']=()=>{const k='ginkgo',x=exifOf(k),w=[byId('e3'),...S.entries].find(e=>e&&e.src==='user'&&e.body),mine=X.mkok==='yes',
  row=(t,ex,d)=>`<section class="vo"><div class="lbl">${t}</div>${ex}<p class="sub">${d}</p></section>`;
 return `<div class="bar"><button class="back" data-a="mkdone">${ic('left')}Back</button><span class="sp"></span></div>
 <h1 style="margin-top:6px">Three voices</h1><p class="sub sm" style="margin:6px 0 0">The type tells you who is speaking.</p>
 ${pf(k,'height:176px;margin-top:20px','','l')}
 ${row('Recorded',`<div class="num vox">08:32<br>${x[1]}<br>GPS ±3 m</div>`,'The phone measured it when you took the photo.')}
 ${row('Written',`<div class="ser vox">${esc(w?(w.body.match(/^.*?[.?!](?=\s|$)/)||[w.body])[0]:'Your own sentence.')}</div>`,'You wrote it, or you kept it.')}
 ${row('Suggested',`<div class="vox ${mine?'ser kept':'sug'}">${mine?'':'<span class="gs">'}Sunlight filtered through the ginkgo trees and landed right at my feet.${mine?'':'</span>'}</div>`,mine?'It is yours now. The underline is gone, and the line is in your serif.':'Lumina drafted this from the photo. When you keep it, the underline goes and it turns to your serif.')}
 ${mine?`<button class="lnk" data-a="mkans:">Undo</button>`:`<button class="btn line" data-a="mkans:yes">Keep it as mine</button>`}
 <button class="btn" style="margin-top:28px" data-a="mkdone">Done</button>`};
