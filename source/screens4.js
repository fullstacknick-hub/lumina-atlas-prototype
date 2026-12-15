/* ---------- P77 Local Sign-in ---------- */
V['signin']=()=>`<div class="signhero"><div class="stack3">${['ginkgo','night','coffee'].map((k,i)=>`<div class="sp3" style="--r:${[-9,3,12][i]}deg;--x:${[-70,0,70][i]}px;--i:${i}">${pf(k,'height:100%')}</div>`).join('')}</div><div class="emb">${emblem(46)}</div></div>
 <div style="text-align:center"><div class="wm" style="font:400 44px/1 'Instrument Serif',serif">Lumina<i style="color:var(--acci)">.</i></div><h1 style="margin-top:10px;font-size:30px">${X.signup?'Make a nickname':'Welcome back'}</h1><p class="sub sm" style="margin:6px auto 0;max-width:270px">${X.signup?'A name for this device only. No password, no email.':'Choose an account to keep capturing today.'}</p></div>
 ${X.signup?`<form data-f="signup" style="margin-top:22px"><div class="field"><input id="nick" placeholder="Nickname" autocomplete="off" aria-label="Nickname"></div><button class="btn acc" style="margin-top:12px" type="submit">Create &amp; sign in</button><button class="btn line" style="margin-top:8px" type="button" data-a="signupmode:0">I already have one</button></form>`
 :`<div class="list" style="margin-top:22px">${X.accounts.map((a,i)=>`<button class="li" data-a="signinas:${esc(a)}">${i===0?`<span class="av" style="width:42px;height:42px">${im('portrait','','s')}</span>`:avatar(a,42)}<div class="sp"><div class="t">${esc(a===X.accounts[0]?X.nick:a)}</div><div class="d">${i===0?'1,284 journals · last used today':'Local account'}</div></div><span class="chev">${ic('right')}</span></button>`).join('')}</div>
 <button class="btn acc" style="margin-top:14px" data-a="signinas:${esc(X.accounts[0])}">Sign in</button><button class="btn line" style="margin-top:8px" data-a="signupmode:1">Sign up</button>`}
 <p class="lbl" style="text-align:center;margin-top:14px">LOCAL DEMO · NO PASSWORD · SAVED ONLY ON THIS DEVICE</p>`;

/* ---------- P78 Profile ---------- */
V['profile']=()=>`${H('Profile')}
 <div style="text-align:center;margin-top:18px"><span class="av" style="width:104px;height:104px;display:inline-block;box-shadow:0 0 0 4px var(--bg),0 0 0 5px var(--line)">${im('portrait','','s')}</span><div class="lbl" style="margin-top:10px">LOCAL ACCOUNT · SINCE MARCH 2023</div></div>
 <form data-f="profile" style="margin-top:18px"><div class="field"><label class="lbl" for="pn" style="display:block;margin-bottom:6px">NICKNAME</label><input id="pn" value="${esc(X.nick)}" autocomplete="off"></div>
 <div class="field" style="margin-top:12px"><label class="lbl" for="pbio" style="display:block;margin-bottom:6px">BIO</label><textarea id="pbio" rows="3">${esc(X.bio)}</textarea></div>
 <button class="btn" style="margin-top:16px" type="submit">Save profile</button></form>`;

/* ---------- P80 Writing Tone ---------- */
const LENS={Short:1,Medium:2,Detailed:3};
V['tone']=()=>{const base=TONES[S.tone];const s=base.split(/(?<=\.)\s/);const txt=X.len==='Short'?s[0]:X.len==='Medium'?base:base+(S.tone==='Bullet Points'?'\nLegs heavy for 2 km, then easy':' Legs were heavy for the first two kilometres; after that the pace looked after itself.');
 return `${H('Writing tone')}
 <div class="glabel">Narrative style</div><div class="tone">${Object.keys(TONES).map(t=>`<button class="${S.tone===t?'on':''}" data-a="tone:${t}">${t}</button>`).join('')}</div>
 <div class="glabel">Journal length</div>${seg2([['Short','Short'],['Medium','Medium'],['Detailed','Detailed']],X.len,'len')}
 <div class="card" style="margin-top:16px"><div class="row"><span class="lbl sp">SAMPLE PREVIEW</span>${pv('ai','Sample')}</div><div class="ser" style="font-size:22px;margin-top:8px">A pause in Southgate</div><p class="preview" key="${S.tone}${X.len}" style="margin-top:8px">${esc(txt)}</p></div>
 <div class="list" style="margin-top:12px">${li('sparkles','Writing &amp; models','Model choice, on-device privacy &amp; history','','go:writing-model')}</div>`};

/* ---------- P81 Language / P82 Region ---------- */
const LANGP={English:['Today','Recent notes','Neighbourhood map'],Spanish:['Hoy','Notas recientes','Mapa del barrio'],Japanese:['今日','最近のノート','近所の地図']};
V['lang']=()=>`${H('App language')}
 <div class="list" style="margin-top:16px">${Object.keys(LANGP).map(l=>`<button class="li" data-a="lang:${l}">${radio(X.lang===l)}<div class="sp t">${l}</div><span class="v">${{English:'English',Spanish:'Español',Japanese:'日本語'}[l]}</span></button>`).join('')}</div>
 <div class="card" style="margin-top:14px"><div class="lbl">DISPLAY PREVIEW</div><div class="langp" key="${X.lang}">${LANGP[X.lang].map((t,i)=>`<span style="--i:${i}">${t}</span>`).join('')}</div></div>
 <p class="lbl" style="margin-top:12px">PREVIEWS THE PREFERENCE ONLY · OTHER SCREENS STAY IN ENGLISH</p>`;
const REG={'United States':['Sunday, Nov 15, 2026','8:32 AM','11/15/2026'],'United Kingdom':['Sunday 15 Nov 2026','08:32','15/11/2026'],Canada:['Sunday, November 15, 2026','8:32 a.m.','2026-11-15'],Japan:['2026年11月15日(日)','8:32','2026/11/15']};
V['region']=()=>`${H('Country &amp; region')}
 <div class="list" style="margin-top:16px">${Object.keys(REG).map(r=>`<button class="li" data-a="region:${r}">${radio(X.region===r)}<div class="sp t">${r}</div></button>`).join('')}</div>
 <div class="card" style="margin-top:14px"><div class="lbl">DATE FORMAT PREVIEW</div><div class="langp" key="${X.region}">${REG[X.region].map((t,i)=>`<span class="num" style="--i:${i}">${t}</span>`).join('')}</div></div>
 <p class="lbl" style="margin-top:12px">FIXED SAMPLE DATE · YOUR DEVICE LOCALE IS NOT CHANGED</p>`;

/* ---------- P85 Data & Storage ---------- */
V['storage']=()=>`${H('Data &amp; storage')}
 <div class="card" style="margin-top:16px"><div class="row"><span class="lbl sp">LOCAL ATLAS DATABASE</span><span class="num sm">of 8 GB</span></div><div class="big" style="font-size:34px;margin-top:6px"><span class="cnt">1.42</span><small class="sm sub" style="font-family:Geist;letter-spacing:0"> GB used</small></div>
  <div class="stor">${[['Photos',1.08,'var(--acc)'],['Audio',.19,'#2776C6'],['Tracks',.09,'#28795C'],['Notes',.06,'var(--ink)']].map(([t,g,c],i)=>`<i style="flex:${g};background:${c};--i:${i}" title="${t}"></i>`).join('')}</div>
  <div class="storl">${[['Photos','1.08 GB','var(--acc)'],['Audio','190 MB','#2776C6'],['Tracks','90 MB','#28795C'],['Notes','60 MB','var(--ink)']].map(([t,g,c])=>`<span><i style="background:${c}"></i>${t} <b class="num">${g}</b></span>`).join('')}</div></div>
 <div class="glabel">Open format export</div>
 <div class="list">${li('text','Markdown archive (.md)','About 4 MB · text and dates','','go:export')}${li('db','Structured JSON (.json)','About 6 MB · every field','','go:export')}${li('route','GPX tracks','About 12 MB · workouts only','','toast:GPX export is listed for completeness in this preview')}</div>
 ${S.mode==='pro'?`<div class="glabel">Privacy redaction &amp; sync</div><div class="list"><div class="li"><div class="sp"><div class="t">Hide 300 m around home</div></div>${tg(S.priv.home,'priv:home','Hide 300 m around home')}</div><div class="li"><div class="sp"><div class="t">Strip shared photo EXIF</div></div>${tg(S.priv.exif,'priv:exif','Strip EXIF')}</div><div class="li"><div class="sp"><div class="t">End-to-end encrypted backup</div></div>${tg(S.priv.e2e,'priv:e2e','Encrypted backup')}</div></div>`:''}
 <p class="lbl" style="margin-top:12px">ILLUSTRATIVE FIGURES · DISK USAGE IS NOT READ</p>`;

/* ---------- P86 Export ---------- */
V['export']=()=>`${H('Export notes')}
 <div class="card" style="margin-top:16px"><div class="lbl">LOCAL PHOTO JOURNALS</div><div class="big" style="font-size:34px;margin-top:6px"><span class="cnt">${S.entries.length}</span><small class="sm sub" style="font-family:Geist;letter-spacing:0"> entries</small></div></div>
 <div class="glabel">Format</div>
 <div class="list">${[['md','Markdown','Plain-text notes, one heading per entry'],['json','JSON','Structured fields for other apps']].map(([k,t,d])=>`<button class="li" data-a="exp:${k}">${radio(X.exp===k)}<div class="sp"><div class="t">${t}</div><div class="d">${d}</div></div></button>`).join('')}</div>
 <p class="sub sm" style="margin:12px 0">Includes dates, titles, places and body text. Original photos are not included. GPX lives in Data &amp; storage.</p>
 <button class="btn acc" data-a="download">${ic('dl')}Download notes</button>`;

/* ---------- P87 Subscription / P88 details ---------- */
V['subscription']=()=>`${TH('Subscription','Lumina Atlas Pro',`<span class="probadge">PRO</span>`)}
 <div class="card procard" style="margin-top:16px"><div class="lbl" style="color:rgba(255,255,255,.7)">FULL CONTROL</div><div class="ser" style="font-size:30px;margin:4px 0">Lumina Atlas Pro</div><div class="row sm"><span class="sp">Unlocked · renews Jan 2027</span>${ic('check')}</div></div>
 <div class="glabel">Included Pro benefits</div>
 <div class="list">${li('chip','Dual-engine AI','Gemma 3 on device, Gemini 2.5 Flash when you choose')}${li('watch','Wearable data','Apple Watch, Garmin, iPhone sources')}${li('dl','Open export','Markdown, JSON and GPX, always yours')}</div>
 <div class="glabel">Plan</div>
 <div class="plans">${[['annual','Annual','$14.99','/ year','Save 37%'],['monthly','Monthly','$1.99','/ month','']].map(([k,t,p,u,b])=>`<button class="plan ${X.plan===k?'on':''}" data-a="plan:${k}"><div class="row"><b class="sp">${t}</b>${X.plan===k?chk(true):''}</div><div class="big" style="font-size:28px;margin-top:8px">${p}<small class="xs sub" style="font-family:Geist;letter-spacing:0"> ${u}</small></div>${b?`<span class="pv us" style="margin-top:8px">${b}</span>`:'<span class="lbl" style="margin-top:8px;display:block">FLEXIBLE</span>'}</button>`).join('')}</div>
 <button class="btn line" style="margin-top:14px" data-a="go:support-plan">Manage subscription in App Store</button>
 <div class="glabel">Free vs Pro</div>
 <div class="cmp">${[['','Free','Pro'],['Photo journals','✓','✓'],['On-device AI','✓','✓'],['Cloud model option','—','✓'],['Health &amp; workouts','—','✓'],['GPX &amp; JSON export','—','✓']].map((r,i)=>`<div class="${i?'':'h'}">${r.map(c=>`<span>${c}</span>`).join('')}</div>`).join('')}</div>`;
V['support-plan']=()=>`${H('Subscription details')}
 <div class="card" style="margin-top:16px"><div class="ser" style="font-size:24px">Lumina Atlas Pro</div><div class="lbl" style="margin-top:4px">PROTOTYPE PREVIEW · ALL FEATURES UNLOCKED</div></div>
 <div class="list" style="margin-top:12px">${li('db','Data &amp; storage','','','go:storage')}${S.mode==='pro'?li('shield','Privacy dashboard','','','go:privacy'):''}</div>
 <p class="lbl" style="margin-top:12px">THIS PROTOTYPE DOES NOT CONNECT TO AN APP STORE OR CHARGE ANYTHING</p>`;

/* ---------- P89 About / P90 Help / P91 Feedback / P92 Invite ---------- */
V['about']=()=>`${H('About Lumina')}
 <div style="text-align:center;margin-top:26px"><div class="embspin" style="color:var(--ink);display:inline-block">${emblem(72)}</div><div style="font:400 40px/1 'Instrument Serif',serif;margin-top:10px">Lumina Atlas</div><div class="lbl" style="margin-top:6px">SNAP FREELY, LOOK BACK SLOWLY</div></div>
 <div class="card" style="margin-top:22px"><div class="row"><span class="sp">Version</span><b class="num">2.5.0</b></div><div class="lbl" style="margin-top:4px">PROTOTYPE PREVIEW · DEC 14, 2026</div></div>
 <div class="card" style="margin-top:12px"><div class="lbl">WHAT’S NEW</div>${[['Threads','Moments that may belong together, joined only when you agree.'],['Postcards','One photo, a few words, one person.'],['An atlas you can replay','Drag through November and watch the route draw itself.'],['Quiet days','Check-in no longer counts streaks.']].map(([t,d])=>`<div style="margin-top:10px"><b class="sm">${t}</b><div class="sub xs">${d}</div></div>`).join('')}</div>
 <div class="list" style="margin-top:12px">${li('shield','What the three marks mean','','','marks')}${li('help','Help &amp; FAQ','','','go:help')}${li('share','Share Lumina','','','go:invite')}</div>`;
const FAQ=[['How do I start my first journal?','Tap the camera in the centre of the bar and take a photo. If “Write a journal after each photo” is on, a draft appears marked AI until you edit it.'],['Where can I find earlier photos?','Calendar shows every day with a thumbnail. Search finds titles, places and words; Memory Atlas finds them by place.'],['How do I switch to Pro mode?','Me → Mode → Pro. You stay on the same screen and keep every journal; only the tabs and the depth change.'],['Does sharing include my exact location?','No. Publish & Share removes exact GPS and EXIF, and hides 300 m around home if that protection is on.']];
V['help']=()=>`${H('Help &amp; FAQ')}
 <div class="faq" style="margin-top:16px">${FAQ.map(([q,a],i)=>`<div class="fq ${X.faq===i?'open':''}"><button data-a="faq:${i}" aria-expanded="${X.faq===i}"><span class="sp">${q}</span><span class="pm">${ic('plus')}</span></button><div class="fa"><div><p>${a}</p></div></div></div>`).join('')}</div>
 <div class="list" style="margin-top:16px">${li('sun','Appearance &amp; theme','','','go:appearance')}${S.mode==='pro'?li('shield','Privacy dashboard','','','go:privacy'):''}</div>`;
V['feedback']=()=>`${H('Feedback','How was your journaling experience?')}
 <div class="faces">${[['Okay','smile'],['Good','smile'],['Love It','heart']].map(([t,i],k)=>`<button class="${X.fb.s===t?'on':''}" data-a="fbs:${t}"><span>${k===2?fic('heart'):ic(i)}</span>${t}</button>`).join('')}</div>
 <form data-f="fbsave"><div class="field" style="margin-top:16px"><label class="lbl" for="fbt" style="display:block;margin-bottom:6px">WHAT COULD BE IMPROVED?</label><textarea id="fbt" rows="5" placeholder="Anything at all">${esc(X.fb.t)}</textarea></div>
 <button class="btn" style="margin-top:14px" type="submit">Save locally</button></form>
 <p class="lbl" style="margin-top:12px">SAVED AS A LOCAL DRAFT ONLY · NOT SUBMITTED ANYWHERE</p>`;
V['invite']=()=>`${H('Share app')}
 <div style="text-align:center;margin-top:24px"><div style="color:var(--ink);display:inline-block">${emblem(52)}</div><div style="font:400 38px/1 'Instrument Serif',serif;margin-top:8px">Lumina Atlas</div><div class="ser" style="font-size:20px;color:var(--sub);font-style:italic;margin-top:6px">Snap freely, look back slowly.</div></div>
 <div class="card" style="margin-top:22px"><div class="lbl">INVITE A FRIEND</div><p class="ser" style="font-size:19px;line-height:1.45;margin:8px 0 0" id="invtx">I’ve been using Lumina Atlas to capture small moments: a photo, a place, a few honest words. It keeps everything on my phone. Try it with me?</p></div>
 <button class="btn acc" style="margin-top:14px" data-a="copyinv">${ic('copy')}Copy invite text</button>
 <p class="lbl" style="text-align:center;margin-top:10px">COPIES TO YOUR CLIPBOARD · NOBODY IS CONTACTED</p>`;
