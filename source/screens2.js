/* ---------- P17 Lifestyle Note Editor ---------- */
V['editor-life']=()=>`${backbar(`<button class="lnk" data-a="go:community">${ic('share','style="width:15px;height:15px"')} Share to community</button>`)}
 <div class="lbl" style="margin-top:6px">EDIT NOTE · CONTINUE WRITING</div>
 <div class="row" style="margin-top:10px">${pv('ai','Suggested title')}<span class="sp"></span><button class="lnk" data-a="lifetitle">Use another</button></div>
 <input class="ttlin" id="lt" value="${esc(X.lifeTitle)}" aria-label="Title">
 <div class="metaln">${ic('pin','style="width:14px;height:14px"')}Southgate Lane · Corner Café <span class="faint num">±3m</span>${pv('dv','GPS')}</div>
 <div class="metaln">${ic('clock','style="width:14px;height:14px"')}<span class="num">Fri, Nov 13 · 16:40</span>${pv('dv','Device')}</div>
 <textarea class="ed" id="lb" aria-label="Body" style="min-height:170px">${esc(X.lifeBody)}</textarea>
 <div class="row" style="gap:8px;margin-top:10px">${['Rewrite warmer','Make shorter','Add the weather'].map(t=>`<button class="chip2" data-a="rew:${t}">${ic('sparkles','style="width:14px;height:14px"')}${t}</button>`).join('')}</div>
 <div class="row" style="margin-top:16px;flex-wrap:wrap;gap:6px">${X.tags.life.map(t=>`<span class="pv nt">#${esc(t)}</span>`).join('')}<button class="lnk" data-a="tagsfor:life">${ic('tag','style="width:14px;height:14px"')} Manage tags</button></div>
 <div class="sec"><h2>Suggested link</h2>${X.lifeLink==='pending'?pv('ai','Pending'):X.lifeLink==='on'?pv('us','Linked'):pv('nt','Dismissed')}</div>
 <div class="lnkcard ${X.lifeLink==='on'?'ok':X.lifeLink==='off'?'no':''}">${X.lifeLink==='pending'?`<div class="row"><span class="ico2">${ic('route')}</span><div class="sp"><b>16:52 walk · 1.3 km</b><div class="sub xs">Track passes within 40 m of where you took 2 of these photos</div></div></div><div class="acts" style="margin-top:12px"><button class="btn sm" data-a="lifelink:on">Link walk</button><button class="btn sm line" data-a="lifelink:off">Dismiss</button></div>`:`<div class="row sm">${ic(X.lifeLink==='on'?'link':'x','style="width:16px;height:16px"')}<span class="sp">${X.lifeLink==='on'?'Walk linked by you':'Dismissed. Nothing linked.'}</span><button class="lnk" data-a="lifelink:pending">Undo</button></div>`}</div>
 <button class="btn" style="margin-top:18px" data-a="lifesave">Save note</button>
 <div class="sec"><h2>Today’s assets</h2><button class="lnk" data-a="go:sources">Manage ${ic('right','style="width:14px;height:14px"')}</button></div>
 <div class="mini3">${['rain','coffee','street'].map(k=>pf(k)).join('')}</div><div class="lbl" style="margin-top:8px">3 PHOTOS · SAVED LOCALLY · NOT SHARED</div>`;

/* ---------- P19 Sync Conflict ---------- */
V['sync-conflict']=()=>{const c=X.conflict;
 const vcard=(k,dev,time,ex,diff,on)=>`<button class="card vcard ${c===k?'on':''}" data-a="conflict:${k}"><div class="row"><span class="ico2">${ic(k==='local'?'phone':'cloud')}</span><div class="sp"><b>${k==='local'?'Local version':'Cloud version'}</b><div class="lbl">${dev} · ${time}</div></div>${c===k||c==='both'?chk(true):''}</div><p class="ser" style="font-size:18px;line-height:1.4;margin:12px 0 10px">${ex}</p><div class="row lbl" style="gap:12px"><span>${diff}</span><span>3 PHOTOS</span></div></button>`;
 return `${H('Sync conflict','',`<span class="pv ai">2 versions</span>`)}
 <div class="warnb" style="margin-top:14px">${ic('alert')}<div><b>Both sides edited “The Long Way Home”</b><div class="sm">This phone and iCloud each changed the entry before they could sync. Nothing has been overwritten.</div></div></div>
 ${vcard('local','This device','Today 18:42','Rain stopped right as I left, so I took the river path instead of the bus. <mark class="add">The water filled with scattered light.</mark>','+2 SENTENCES')}
 ${vcard('cloud','iPad · synced','Nov 15 22:10','Rain stopped right as I left. <mark class="del">I waited under the bridge</mark> until the lights came on.','1 SENTENCE CHANGED')}
 <div class="grid1" style="margin-top:16px"><button class="btn ${c==='local'?'acc':''}" data-a="conflict:local">Keep local version</button><button class="btn ${c==='cloud'?'acc':'line'}" data-a="conflict:cloud">Keep cloud version</button><button class="btn ${c==='both'?'acc':'ghost'}" data-a="conflict:both">Keep both</button></div>
 <p class="lbl" style="margin-top:12px;line-height:1.6">THE UNSELECTED VERSION STAYS IN VERSION HISTORY FOR 30 DAYS · NO LIVE CLOUD IS CONNECTED</p>`};

/* ---------- P20 Linked Assets ---------- */
V['sources']=()=>{const L=X.linked;const rows=[['photos','img','Photos','3 items · 18:12–18:41'],['voice','mic','Voice','42 s · no transcript yet'],['loc','pin','Location','Willow River Promenade ±3 m'],['text','text','Text','14 words · written by you']];
 return `${H('Linked assets')}
 <div class="card" style="margin-top:14px"><div class="ser" style="font-size:22px">The Long Way Home</div><div class="lbl" style="margin-top:4px">OLD TOWN LANE 3 · 18:10</div></div>
 <p class="sub sm" style="margin:14px 0 10px">Select assets to link to this note. Unlinking keeps the original asset.</p>
 <div class="list">${rows.map(([k,i,t,d])=>`<button class="li" data-a="linkas:${k}"><span class="ico">${ic(i)}</span><div class="sp"><div class="t">${t}</div><div class="d">${d}</div></div>${chk(L[k])}</button>`).join('')}</div>
 <div class="lbl" style="margin-top:12px"><span class="num">${Object.values(L).filter(Boolean).length}</span> OF 4 LINKED</div>`};

/* ---------- P21 Voice Asset ---------- */
V['audio']=()=>`${H('Voice asset')}
 <div class="card" style="margin-top:14px"><div class="lbl">NOV 7 · 18:24</div><div class="ser" style="font-size:22px;margin-top:4px">Old Town Lane 3</div>
 <div class="wave big" aria-hidden="true">${Array.from({length:48},(_,i)=>`<i style="height:${6+Math.abs(Math.sin(i*1.3)*22+Math.sin(i*.5)*9)}px;--i:${i%12}"></i>`).join('')}</div>
 <div class="row lbl"><span>00:00</span><span class="sp"></span><span>00:42</span></div></div>
 <div class="infer" style="margin-top:12px"><div class="row"><b class="sp">Original audio saved</b>${pv('dv','Device')}</div><p class="sm" style="margin:8px 0 0;opacity:.85">Transcription has not completed. The recording itself is intact and stays on this phone. Retry from the capture session.</p></div>
 <div class="row" style="margin-top:16px"><button class="btn line" data-a="go:sources">Manage links</button><button class="btn" data-a="go:capture-hub">Capture session</button></div>`;

/* ---------- P22 Choose Photo ---------- */
V['gallery']=()=>{const ks=['night','rain','river','oldtown','street','coffee','ginkgo','pier','trail','bike','books','balcony'];
 return `${H('Choose photo','Tap a photo to use as the preview cover.')}
 <div class="pgrid">${ks.map((k,i)=>`<button class="${X.cover===k?'on':''}" style="--i:${i}" data-a="cover:${k}" aria-pressed="${X.cover===k}">${pf(k)}${X.cover===k?`<span class="pick">${ic('check')}</span>`:''}</button>`).join('')}</div>
 <p class="lbl" style="margin-top:12px">SAMPLE PHOTOS · IMPORT YOUR OWN FROM QUICK NOTES</p>`};

/* ---------- P23 Manage Tags ---------- */
V['tags']=()=>{const t=X.tags[X.tagFor];
 return `${H('Manage tags',X.tagFor==='pro'?'For the Pro note editor':'For the Lifestyle note editor')}
 <form class="addbar" data-f="tagadd" style="margin-top:16px"><span class="faint" style="padding-left:6px">#</span><input id="tgi" placeholder="New tag" aria-label="New tag" autocomplete="off"><button class="btn sm acc" type="submit">Add to this note</button></form>
 <div class="sec"><h2>Added</h2><span class="lbl">TAP TO REMOVE</span></div>
 <div class="chips">${t.map((x,i)=>`<button class="tagx" style="--i:${i}" data-a="tagrm:${esc(x)}">#${esc(x)}${ic('x','style="width:13px;height:13px"')}</button>`).join('')||'<span class="sub sm">No tags yet.</span>'}</div>`};

/* ---------- P25 Old Town Walk ---------- */
V['event']=()=>`${H('Old Town Walk')}
 <div style="margin-top:14px">${cover('oldtown','THIS WEEK · EVENT','Old Town Walk','Passed through 3 times · 4.1 km on Saturday',190)}</div>
 <div class="card" style="margin-top:12px"><div class="row"><span class="lbl sp">WHY THESE ARE GROUPED</span>${pv('ai','Inferred')}</div><p class="sm" style="margin:8px 0 0">Photos within 40 m of the same streets on three days, with overlapping walk tracks. Fixed sample grouping.</p></div>
 <div class="sec"><h2>Related entries</h2><span class="lbl">3</span></div>
 <div class="list">${['e2','e5','e15'].map(id=>erow(byId(id))).join('')}</div>`;

/* ---------- P26 Community ---------- */
const POSTS=[
 {u:'Sam',img:'street',place:'Riverside · Linden District',dist:'2.1 km away',cap:'In the alley behind the old cinema, right after the rain. Every puddle had its own streetlight.',l:48,c:6},
 {u:'Jordan',img:'books',place:'North Park · Morning reading nook',dist:'2.6 km away',cap:'Found a bench where the sun arrives at 8:10 exactly. Brought the book I keep failing to finish.',l:31,c:4},
 {u:'Mina',img:'oldtown',place:'Old Town · Market Street',dist:'3.4 km away',cap:'Saturday lights strung over the lane. The bakery stayed open late for once.',l:72,c:11},
 {u:'Theo',img:'pier',place:'East Shore Pier',dist:'5.0 km away',cap:'Low tide, two of us, one thermos. We stayed until the orange was gone.',l:55,c:7}];
const avatar=(u,s=34)=>`<span class="uav" style="width:${s}px;height:${s}px;background:hsl(${u.charCodeAt(0)*17%360} 30% 62%)">${u[0]}</span>`;
V['community']=()=>{let ps=POSTS.map((p,i)=>({...p,i})).filter(p=>!X.hidden.includes(p.i));if(X.comTab==='follow')ps=ps.filter(p=>X.follow.includes(p.u));
 return `${H('Stroll community','12 people nearby · neighbourhood corners, not followers')}
 ${seg2([['near','Nearby corners'],['follow','Following']],X.comTab,'comtab','margin-top:14px')}
 <button class="li" style="padding:12px 2px" data-a="go:collection5"><span class="ico">${ic('bookmark')}</span><div class="sp t">Community activity</div><span class="v num">${X.later.length+X.saved.length+X.hidden.length}</span><span class="chev">${ic('right')}</span></button>
 ${ps.length?ps.map((p,k)=>`<article class="post" style="--i:${k}"><div class="pf" style="height:240px;border-radius:18px">${im(p.img,'','s')}<span class="ptag">${ic('pin','style="width:12px;height:12px"')}${p.place}</span></div>
  <div class="row" style="margin-top:10px">${avatar(p.u)}<div class="sp"><b class="sm">${p.u}</b><div class="lbl">${p.dist.toUpperCase()}</div></div><button class="btn sm ${X.follow.includes(p.u)?'line':''}" data-a="follow:${p.u}">${X.follow.includes(p.u)?'Following':'Follow'}</button></div>
  <p class="sm" style="margin:8px 0 6px;line-height:1.55">${p.cap}</p>
  <div class="row"><button class="rx ${X.liked.includes(p.i)?'on':''}" data-a="like:${p.i}">${X.liked.includes(p.i)?fic('heart'):ic('heart')}<span class="num">${p.l+(X.liked.includes(p.i)?1:0)}</span></button><button class="rx" data-a="toast:Comments are read-only in this preview">${ic('chat')}<span class="num">${p.c}</span></button><span class="sp"></span><button class="icb" data-a="post:${p.i}" aria-label="Post options">${ic('more')}</button></div></article>`).join('')
 :`<div class="empty">${X.comTab==='follow'?'Follow someone from Nearby corners to see them here.':'Every nearby post is hidden. Restore them from Reduced recommendations.'}</div>`}`};

/* ---------- P27 Post Options ---------- */
V['post-options']=()=>{const p=POSTS[X.post];const i=X.post;const rl=X.later.includes(i),sv=X.saved.includes(i);
 return `${H('Post options')}
 <div class="pf" style="height:220px;border-radius:20px;margin-top:14px">${im(p.img,'','s')}<span class="ptag">${p.place}</span></div>
 <div class="row" style="margin-top:12px">${avatar(p.u)}<b class="sm sp">${p.u}</b><span class="lbl">${p.dist.toUpperCase()}</span></div>
 <p class="ser" style="font-size:19px;line-height:1.4;margin:10px 0 0">${p.cap}</p>
 <div class="act3">${[['later','book',rl?'Remove':'Read later',rl],['save','bookmark',sv?'Unsave':'Save',sv],['share','share','Share',false]].map(([k,ico,l,on])=>`<button class="${on?'on':''}" data-a="popt:${k}"><span>${ic(ico)}</span>${l}</button>`).join('')}</div>
 <div class="list" style="margin-top:16px">${li('eyeoff','Show less like this','Adjust the local community feed','','popt:less')}${li('bookmark','Community activity','Read later, saved and hidden','','go:collection5')}</div>`};

/* ---------- P28–P31 Community lists ---------- */
V['collection5']=()=>`${H('Community activity','Separate from your personal journal favorites.')}
 <div class="list" style="margin-top:16px">${li('book','Read later','',`<span class="num">${X.later.length}</span>`,'go:later5')}${li('bookmark','Saved posts','',`<span class="num">${X.saved.length}</span>`,'go:saved5')}${li('eyeoff','Reduced recommendations','',`<span class="num">${X.hidden.length}</span>`,'go:less5')}</div>`;
const plist=(arr,hint,act)=>arr.length?`<div class="list" style="margin-top:16px">${arr.map(i=>{const p=POSTS[i];return `<button class="li" data-a="${act}:${i}">${pf(p.img,'width:52px;height:52px;border-radius:12px;flex:none')}<div class="sp"><div class="t">${p.u} · ${p.place.split(' · ')[0]}</div><div class="d clamp2">${p.cap}</div><div class="lbl" style="margin-top:4px">${hint}</div></div></button>`}).join('')}</div>`:`<div class="emptyst"><div class="eh">${ic('more')}</div><b>No items yet</b><p class="sub sm">Add posts from the ••• menu at the bottom right of any community post.</p><button class="btn sm" data-a="go:community">Open community</button></div>`;
V['later5']=()=>`${H('Read later')}${plist(X.later,'TAP TO OPEN POST OPTIONS','post')}`;
V['saved5']=()=>`${H('Saved posts')}${plist(X.saved,'SAVED · TAP TO MANAGE','post')}`;
V['less5']=()=>`${H('Reduced recommendations')}${plist(X.hidden,'TAP TO RESTORE RECOMMENDATIONS','restore')}`;

/* ---------- P32 Whisper Wall ---------- */
const WH=[['Slow Mornings','18m ago','Early autumn','No alarm, a window cracked open, the radiator ticking. I let the coffee go cold on purpose.'],['Unsent Words','1h ago','Deleted it again','Deleted the same message for the third time. Maybe some words are meant to stay drafts.'],['Late Night','1h ago','Corner store','Said goodnight to the corner store cat. It did not say it back, which felt fair.'],['Slow Mornings','2h ago','No plans','No alarm set today. The light got to decide when I woke up.']];
V['tree-hole']=()=>{const all=[...X.whispers.map(w=>[w[0],'now',w[1],w[2]]),...WH].filter(w=>X.wh==='All'||w[0]===X.wh);
 return `${H('Whisper wall','Anonymous text space · nothing is linked to your name')}
 <form class="whin" data-f="whadd" style="margin-top:14px"><textarea id="whi" placeholder="Say it here. No name, no photo." aria-label="Anonymous note"></textarea><div class="row"><span class="lbl sp">POSTS AS “${X.wh==='All'?'SLOW MORNINGS':X.wh.toUpperCase()}”</span><button class="btn sm acc" type="submit">${ic('send','style="width:15px;height:15px"')}Post</button></div></form>
 <div class="cats" style="margin-top:14px">${['All','Slow Mornings','Unsent Words','Late Night'].map(t=>`<button class="${X.wh===t?'on':''}" data-a="wh:${t}">${t}</button>`).join('')}</div>
 <div class="whl">${all.map((w,i)=>`${i===2?`<div class="help">${ic('chat')}<div class="sp"><b>Need someone to listen?</b><div class="xs">A free 24-hour support line is a tap away. (Demo banner.)</div></div><button class="btn sm" data-a="toast:Demo only · no call is placed">Talk now</button></div>`:''}<div class="wcard" style="--i:${i}"><div class="row"><span class="lbl sp">${w[0].toUpperCase()} · ${w[1].toUpperCase()}</span></div><div class="ser" style="font-size:20px;margin:6px 0 4px">${esc(w[2])}</div><p class="sm" style="margin:0;line-height:1.55">${esc(w[3])}</p><div class="row" style="margin-top:10px;gap:14px"><button class="rx" data-a="hug">${ic('heart')}Hug</button><button class="rx" data-a="hug">${ic('smile')}Me too</button></div></div>`).join('')}</div>`};

/* ---------- P33 Note Assistant ---------- */
V['assistant-tools']=()=>`${TH('Note assistant','Writing &amp; reflection · always ready',`<span class="pv us">On device</span>`)}
 <div class="card sugg" style="margin-top:16px"><div class="row"><span class="lbl sp">TODAY’S SUGGESTION · 3 PHOTOS</span>${pv('ai','Suggestion')}</div>
  <div class="mini3" style="margin-top:10px">${['oldtown','street','night'].map(k=>pf(k)).join('')}</div>
  <div class="ser" style="font-size:22px;line-height:1.15;margin-top:10px">3 new photos in Old Town. Turn them into today’s journal?</div>
  <div class="row" style="margin-top:12px"><button class="btn sm acc" data-a="go:capture-hub">Write today’s journal</button><button class="btn sm line" data-a="toast:Kept for later">Later</button></div></div>
 <div class="chips" style="margin-top:14px">${[['Summarize my week','go:week'],['Find a place','tab:map'],['Polish draft','go:editor-life'],['Plan a walk','go:walk']].map(([t,a],i)=>`<button style="--i:${i}" data-a="${a}">${t}</button>`).join('')}</div>
 <button class="askbar" data-a="go:assistant-chat">${ic('sparkles')}<span class="sp">Ask anything about your atlas…</span>${ic('send')}</button>
 <div class="sec"><h2>Recent notes</h2><button class="lnk" data-a="tab:journal-calendar">Show all</button></div>
 <div class="list">${[byId('e2'),byId('e5'),byId('e0')].map(e=>erow(e)).join('')}</div>`;

/* ---------- P34 Smart Note Chat ---------- */
const TITLES=['Rainy Walk Home','The River Kept the Lights','A Longer Route, On Purpose','After the Rain, Before Dinner'];
V['assistant-chat']=()=>`${backbar(`<span class="pv us">On device</span>`,'Assistant')}
 <div class="chat">
  <div class="bub me" style="--i:0">What should I write about today?</div>
  <div class="bub ai" style="--i:1"><div class="lbl" style="margin-bottom:4px">GEMMA 3 · ON DEVICE</div>Raindrops on the window made the evening streetlights feel softer. You took the long way home by the river, so start there.<div class="row" style="margin-top:8px"><button class="lnk" data-a="toast:Copied to clipboard">${ic('copy','style="width:14px;height:14px"')} Copy</button></div></div>
  <div class="card bubc" style="--i:2"><div class="row">${pf('rain','width:46px;height:46px;border-radius:10px;flex:none')}<div class="sp"><b class="sm">Rain on the Window · The Long Way Home</b><div class="lbl">OLD TOWN · 3 PHOTOS · 0:42 AUDIO</div></div></div></div>
  <div class="card bubc" style="--i:3"><div class="lbl">WRITING OUTLINE · RAINY WALK HOME</div><ol class="ol">${['The longer route, chosen because the rain stopped','Streetlights coming on, one by one, on the water','What you heard: the 0:42 voice memo','Arriving home lighter than you left'].map(t=>`<li>${t}</li>`).join('')}</ol></div>
  <div class="card bubc" style="--i:4"><div class="row"><span class="lbl sp">TITLE IDEAS · PICK ONE</span><button class="lnk" data-a="titlenext">${ic('refresh','style="width:14px;height:14px"')} Refresh</button></div>
   ${[0,1].map(k=>{const t=TITLES[(X.titleIdx+k)%TITLES.length];return `<button class="tpick" data-a="titlepick:${t}"><span class="ser">${t}</span>${ic('right','style="width:14px;height:14px"')}</button>`}).join('')}</div>
  ${X.chat.map((m,i)=>`<div class="bub ${m[0]}" style="--i:${i}">${esc(m[1])}</div>`).join('')}
  ${X.chat.length&&X.chat[X.chat.length-1][0]==='me'?`<div class="bub ai typing"><i></i><i></i><i></i></div>`:''}
 </div>
 <form class="composer" data-f="chatsend"><select id="ctone" aria-label="Tone">${['Warm','Concise','Documentary'].map(t=>`<option ${X.chatTone===t?'selected':''}>${t}</option>`).join('')}</select><input id="cin" placeholder="Message" autocomplete="off" aria-label="Message"><button class="sendb" type="submit" aria-label="Send">${ic('send')}</button></form>`;

/* ---------- P35 Weekend Walk ---------- */
V['walk']=()=>`${H('Weekend walk')}
 <div style="margin-top:14px">${cover('trail','SATURDAY · SUGGESTED ROUTE','North Park to Old Town','2.4 km · about 35 minutes on foot',200)}</div>
 <div class="sec"><h2>Stops along the way</h2><span class="lbl">SAMPLE ITINERARY</span></div>
 <div class="stops">${[['01','North Park Ginkgo Walk','08:30','Head south from the North Gate; the ginkgos are brightest before 9.','ginkgo'],['02','Willow River Promenade','09:05','Follow the river path east for 1.2 km. Benches by the second bridge.','river'],['03','Old Town Café','09:40','Take Market Street up the hill. Window seat on the left.','coffee']].map(([n,t,tm,d,k],i)=>`<div class="stop" style="--i:${i}"><div class="sn num">${n}</div><div class="sp"><div class="row"><b class="sp">${t}</b><span class="lbl">${tm}</span></div><p class="sm sub" style="margin:4px 0 8px">${d}</p>${pf(k,'height:96px;border-radius:12px')}</div></div>`).join('')}</div>
 <button class="btn acc" style="margin-top:18px" data-a="tab:map">${ic('map')}Open neighbourhood map</button>`;
