/* ---------- P17 Lifestyle Note Editor ---------- */
V['editor-life']=()=>`${backbar(`<button class="lnk" data-a="sharelife">${ic('share','style="width:15px;height:15px"')} Share to community</button>`)}
 <div class="row" style="margin-top:6px"><span class="lbl">${ttlGs()?'Suggested title':'Title'}</span><span class="sp"></span><button class="lnk" data-a="lifetitle">Use another</button></div>
 <input class="ttlin ${ttlGs()?'gs':''}" id="lt" value="${esc(X.lifeTitle)}" aria-label="Title" oninput="this.classList.remove('gs')">
 <div class="metaln">${ic('pin','style="width:14px;height:14px"')}Southgate Lane · Corner Café <span class="faint num">±3m</span></div>
 <div class="metaln">${ic('clock','style="width:14px;height:14px"')}<span class="num">Fri, Nov 13, 16:40</span></div>
 <textarea class="ed ${X.lifeAi?'gsi':''}" id="lb" aria-label="Body" style="min-height:170px">${esc(X.lifeBody)}</textarea>${X.lifeAi?'<div class="lbl" id="lbai" style="margin-top:6px">Lumina’s draft</div>':''}
 <div class="row" style="gap:8px;margin-top:10px">${['Rewrite warmer','Make shorter','Add the weather'].map(t=>`<button class="chip2" data-a="rew:${t}">${t}</button>`).join('')}</div>
 <div class="row" style="margin-top:16px;flex-wrap:wrap;gap:6px">${X.tags.life.map(t=>`<span class="pv nt">#${esc(t)}</span>`).join('')}<button class="lnk" data-a="tagsfor:life">${ic('tag','style="width:14px;height:14px"')} Manage tags</button></div>
 <div class="sec"><h2>Suggested link</h2></div>
 <div class="lnkcard ${X.lifeLink==='on'?'ok':X.lifeLink==='off'?'no':''}">${X.lifeLink==='pending'?`<div class="row"><span class="ico2">${ic('route')}</span><div class="sp"><b>16:52 walk · 1.3 km</b><div class="sub xs">Track passes within 40 m of where you took 2 of these photos</div></div></div><div class="acts" style="margin-top:12px"><button class="btn sm" data-a="lifelink:on">Link walk</button><button class="btn sm line" data-a="lifelink:off">Dismiss</button></div>`:`<div class="row sm">${ic(X.lifeLink==='on'?'link':'x','style="width:16px;height:16px"')}<span class="sp">${X.lifeLink==='on'?'Walk linked by you':'Dismissed. Nothing linked.'}</span><button class="lnk" data-a="lifelink:pending">Undo</button></div>`}</div>
 <button class="btn" style="margin-top:18px" data-a="lifesave">Save note</button>
 <div class="sec"><h2>Today’s assets</h2><button class="lnk" data-a="go:sources">Manage ${ic('right','style="width:14px;height:14px"')}</button></div>
 <div class="mini3">${['rain','coffee','street'].map(k=>pf(k)).join('')}</div><div class="lbl" style="margin-top:8px">Saved only on this device · Not shared</div>`;
// a title Lumina proposed stays in its voice until you type in it
const ttlGs=()=>[...TITLES,'Second Latte, Same Window','Streetlamps Through the Glass'].includes(X.lifeTitle);

/* ---------- P19 Sync Conflict ---------- */
V['sync-conflict']=()=>{const c=X.conflict;
 const vcard=(k,dev,time,ex,diff,on)=>`<button class="card vcard ${c===k?'on':''}" data-a="conflict:${k}"><div class="row"><span class="ico2">${ic(k==='local'?'phone':'cloud')}</span><div class="sp"><b>${k==='local'?'Local version':'Cloud version'}</b><div class="lbl">${dev} · ${time}</div></div>${c===k||c==='both'?chk(true):''}</div><p class="ser" style="font-size:18px;line-height:1.4;margin:12px 0 10px">${ex}</p><div class="lbl">${diff}</div></button>`;
 return `${H('Sync conflict')}
 <div class="warnb" style="margin-top:14px">${ic('alert')}<div><b>Both sides edited “The Long Way Home”</b><div class="sm">This phone and iCloud each changed the entry before they could sync. Nothing has been overwritten.</div></div></div>
 ${vcard('local','This device','Today 18:42','Rain stopped right as I left, so I took the river path instead of the bus. <mark class="add">The water filled with scattered light.</mark>','+2 sentences')}
 ${vcard('cloud','iPad','Nov 14, 22:10','Rain stopped right as I left. <mark class="del">I waited under the bridge</mark> until the lights came on.','1 sentence changed')}
 <div class="grid1" style="margin-top:16px"><button class="btn ${c==='local'?'acc':''}" data-a="conflict:local">Keep local version</button><button class="btn ${c==='cloud'?'acc':'line'}" data-a="conflict:cloud">Keep cloud version</button><button class="btn ${c==='both'?'acc':'ghost'}" data-a="conflict:both">Keep both</button></div>
 <p class="lbl" style="margin-top:12px;line-height:1.6">The unselected version stays in version history for 30 days<br>No live cloud is connected</p>`};

/* ---------- P20 Linked Assets ---------- */
V['sources']=()=>{const L=X.linked;const rows=[['photos',tPrint(['night','rain','river']),'Photos','3 items · 18:12–18:41'],['voice',tSound(15,2),'Voice',S.voice==='done'?'0:42 · Transcribed on device':'0:42 · Not transcribed'],['loc',tMap('prom'),'Location','<span class="num">Willow River Promenade ±3m</span>'],['text',tNote('Rain stopped right as I left. Took the river path'),'Text','14 words · Written by you']];
 return `${H('Linked assets')}
 <div class="card" style="margin-top:14px"><div class="ser" style="font-size:22px">The Long Way Home</div><div class="lbl" style="margin-top:4px">Sat, Nov 14, 18:10</div></div>
 <p class="sub sm" style="margin:14px 0 10px">Select assets to link to this note. Unlinking keeps the original asset.</p>
 <div class="list tobl">${rows.map(([k,i,t,d])=>`<button class="li" data-a="linkas:${k}">${i}<div class="sp"><div class="t">${t}</div><div class="d">${d}</div></div>${chk(L[k])}</button>`).join('')}</div>
 <div class="lbl" style="margin-top:12px">${Object.values(L).filter(Boolean).length} of 4 linked</div>`};

/* ---------- P21 Voice Asset ---------- */
V['audio']=()=>`${H('Voice asset')}
 <div class="card" style="margin-top:14px"><b style="font-size:17px">Willow River Promenade</b><div class="lbl" style="margin-top:3px">Nov 14, 18:24</div>
 <div class="wave big" aria-hidden="true">${Array.from({length:48},(_,i)=>`<i style="height:${6+Math.abs(Math.sin(i*1.3)*22+Math.sin(i*.5)*9)}px;--i:${i%12}"></i>`).join('')}</div>
 <div class="row lbl"><span>00:00</span><span class="sp"></span><span>00:42</span></div></div>
 ${S.voice==='done'?`<p class="ser" style="font-size:21px;line-height:1.4;margin:22px 0 0">${vtxt.done}</p><p class="lbl" style="margin:8px 0 0">Transcribed on device</p>`:`<div class="infer" style="margin-top:20px"><b>Original audio saved</b><p class="sm" style="margin:6px 0 0;opacity:.85">Transcription has not completed. The recording itself is intact and stays on this phone. Retry from the capture session.</p></div>`}
 <div class="row" style="margin-top:16px"><button class="btn line" data-a="go:sources">Manage links</button><button class="btn" data-a="go:capture-hub">Capture session</button></div>`;

/* ---------- P22 Choose Photo ---------- */
V['gallery']=()=>{const ks=['night','rain','river','oldtown','street','coffee','ginkgo','pier','trail','bike','books','balcony'];
 return `${H('Choose photo','Tap a photo to use as the preview cover.')}
 <div class="pgrid">${ks.map((k,i)=>`<button class="${X.cover===k?'on':''}" style="--i:${i}" data-a="cover:${k}" aria-pressed="${X.cover===k}">${pf(k)}${X.cover===k?`<span class="pick">${ic('check')}</span>`:''}</button>`).join('')}</div>
 <p class="lbl" style="margin-top:12px">Sample photos · Import your own from Quick Notes</p>`};

/* ---------- P23 Manage Tags ---------- */
V['tags']=()=>{const t=X.tags[X.tagFor];
 return `${H('Manage tags',X.tagFor==='pro'?'For the Pro note editor':'For the Lifestyle note editor')}
 <form class="addbar" data-f="tagadd" style="margin-top:16px"><span class="faint" style="padding-left:6px">#</span><input id="tgi" placeholder="New tag" aria-label="New tag" autocomplete="off"><button class="btn sm acc" type="submit">Add to this note</button></form>
 <div class="sec"><h2>Added</h2><span class="lbl">Tap to remove</span></div>
 <div class="chips">${t.map((x,i)=>`<button class="tagx" style="--i:${i}" data-a="tagrm:${esc(x)}">#${esc(x)}${ic('x','style="width:13px;height:13px"')}</button>`).join('')||'<span class="sub sm">No tags yet.</span>'}</div>`};

/* ---------- P25 Old Town Walk ---------- */
V['event']=()=>`${H('Old Town Walk')}
 <div style="margin-top:14px">${cover('oldtown','This week','Passed through 3 times','4.1 km on Saturday',190)}</div>
 <div class="card" style="margin-top:22px"><b style="font-size:16px">Why these are grouped</b><p class="sub sm" style="margin:6px 0 0;line-height:1.5">Photos within 40 m of the same streets on three days, with overlapping walk tracks. Fixed sample grouping.</p></div>
 <div class="sec"><h2>Related entries</h2></div>
 <div class="list">${['e2','e5','e15'].map(id=>erow(byId(id))).join('')}</div>`;

/* ---------- posts (the P26 screen is in community.js) ---------- */
const POSTS=[
 {u:'Sam',img:'street',place:'Riverside · Linden District',dist:'2.1 km away',cap:'In the alley behind the old cinema, right after the rain. Every puddle had its own streetlight.',l:48,c:6},
 {u:'Jordan',img:'books',place:'North Park · Morning reading nook',dist:'2.6 km away',cap:'Found a bench where the sun arrives at 8:10 exactly. Brought the book I keep failing to finish.',l:31,c:4},
 {u:'Mina',img:'oldtown',place:'Old Town · Market Street',dist:'3.4 km away',cap:'Saturday lights strung over the lane. The bakery stayed open late for once.',l:72,c:11},
 {u:'Theo',img:'pier',place:'East Shore Pier',dist:'5.0 km away',cap:'Low tide, two of us, one thermos. We stayed until the orange was gone.',l:55,c:7}];
const avatar=portraitOf; // lumen.js

/* ---------- P27 Post Options ---------- */
V['post-options']=()=>{const p=POSTS[X.post];const i=X.post;const rl=X.later.includes(i),sv=X.saved.includes(i);
 return `${H('Post options')}
 <div class="pf" style="height:220px;margin-top:14px">${im(p.img,'','s')}<span class="ptag">${p.place}</span></div>
 <div class="row" style="margin-top:12px">${avatar(p.u)}<b class="sm sp">${p.u}</b><span class="lbl">${p.dist}</span></div>
 <p class="ser" style="font-size:19px;line-height:1.4;margin:10px 0 0">${p.cap}</p>
 <div class="act3">${[['later','book',rl?'Remove':'Read later',rl],['save','bookmark',sv?'Unsave':'Save',sv],['share','share','Share',false]].map(([k,ico,l,on])=>`<button class="${on?'on':''}" data-a="popt:${k}"><span>${ic(ico)}</span>${l}</button>`).join('')}</div>
 <div class="list" style="margin-top:16px">${li('eyeoff','Show less like this','Adjust the local community feed','','popt:less')}${li('bookmark','Community activity','Read later, saved and hidden','','go:collection5')}</div>`};

/* ---------- P28–P31 Community lists ---------- */
V['collection5']=()=>`${H('Community activity','Separate from your personal journal favorites.')}
 <div class="list" style="margin-top:16px">${li('book','Read later','',String(X.later.length),'go:later5')}${li('bookmark','Saved posts','',String(X.saved.length),'go:saved5')}${li('eyeoff','Reduced recommendations','',String(X.hidden.length),'go:less5')}</div>`;
const plist=(arr,act)=>arr.length?`<div class="list" style="margin-top:16px">${arr.map(i=>{const p=POSTS[i];return `<button class="li" data-a="${act}:${i}">${pf(p.img,'width:52px;height:52px;flex:none')}<div class="sp"><div class="t">${p.u} · ${p.place.split(' · ')[0]}</div><div class="d ser clamp2">${p.cap}</div></div></button>`}).join('')}</div>`:`<div class="emptyst"><div class="eh">${ic('more')}</div><b>No items yet</b><p class="sub sm">Add posts from the ••• menu at the bottom right of any community post.</p><button class="btn sm" data-a="go:community">Open community</button></div>`;
V['later5']=()=>`${H('Read later',X.later.length?'Tap a post for its options.':'')}${plist(X.later,'post')}`;
V['saved5']=()=>`${H('Saved posts',X.saved.length?'Tap a post for its options.':'')}${plist(X.saved,'post')}`;
V['less5']=()=>`${H('Reduced recommendations',X.hidden.length?'Tap a post to bring it back to the feed.':'')}${plist(X.hidden,'restore')}`;

/* ---------- P32 Whisper Wall ---------- */
const WH=[['Slow Mornings','18 min ago','Early autumn','No alarm, a window cracked open, the radiator ticking. I let the coffee go cold on purpose.'],['Unsent Words','1 hr ago','Deleted it again','Deleted the same message for the third time. Maybe some words are meant to stay drafts.'],['Late Night','1 hr ago','Corner store','Said goodnight to the corner store cat. It did not say it back, which felt fair.'],['Slow Mornings','2 hr ago','No plans','No alarm set today. The light got to decide when I woke up.']];
V['tree-hole']=()=>{const all=[...X.whispers.map(w=>[w[0],'now',w[1],w[2]]),...WH].filter(w=>X.wh==='All'||w[0]===X.wh);
 return `${H('Whisper wall','Anonymous text space · Nothing is linked to your name')}
 <form class="whin" data-f="whadd" style="margin-top:14px"><textarea id="whi" placeholder="Say it here. No name, no photo." aria-label="Anonymous note"></textarea><div class="row"><span class="lbl sp">Posts to “${X.wh==='All'?'Slow Mornings':X.wh}”</span><button class="btn sm acc" type="submit">${ic('send','style="width:15px;height:15px"')}Post</button></div></form>
 <div class="cats" style="margin-top:14px">${['All','Slow Mornings','Unsent Words','Late Night'].map(t=>`<button class="${X.wh===t?'on':''}" data-a="wh:${t}">${t}</button>`).join('')}</div>
 <div class="whl">${all.map((w,i)=>`${i===2?`<div class="help">${ic('chat')}<div class="sp"><b>Need someone to listen?</b><div class="xs">A free 24-hour support line is a tap away. (Demo banner.)</div></div><button class="btn sm" data-a="toast:Demo only · no call is placed">Talk now</button></div>`:''}<div class="wcard" style="--i:${i}"><div class="lbl">${w[0]} · ${w[1]}</div><div class="ser" style="font-size:22px;line-height:1.15;margin:6px 0 4px">${esc(w[2])}</div><p class="ser" style="font-size:17.5px;margin:0;line-height:1.45">${esc(w[3])}</p><div class="row" style="margin-top:10px;gap:14px"><button class="rx" data-a="hug">${ic('heart')}Hug</button><button class="rx" data-a="hug">${ic('smile')}Me too</button></div></div>`).join('')}</div>`};

/* ---------- P33 Note Assistant ---------- */
V['assistant-tools']=()=>`${H('Note assistant','Writing &amp; reflection · On device')}
 <div class="card sugg" style="margin-top:18px">
  <div class="mini3" style="margin-top:0">${['oldtown','street','night'].map(k=>pf(k)).join('')}</div>
  <b style="display:block;font-size:17px;line-height:1.35;margin-top:14px">3 new photos in Old Town. Turn them into today’s journal?</b>
  <div class="row" style="margin-top:12px"><button class="btn sm acc" data-a="go:capture-hub">Write today’s journal</button><button class="btn sm line" data-a="toast:Kept for later">Later</button></div></div>
 <div class="chips" style="margin-top:14px">${[['Summarize my week','go:week'],['Find a place','tab:map'],['Polish draft','go:editor-life'],['Plan a walk','go:walk']].map(([t,a],i)=>`<button style="--i:${i}" data-a="${a}">${t}</button>`).join('')}</div>
 <button class="askbar" data-a="go:assistant-chat">${ic('chat')}<span class="sp">Ask anything about your atlas…</span>${ic('send')}</button>
 <div class="sec"><h2>Recent notes</h2><button class="lnk" data-a="tab:journal-calendar">Show all</button></div>
 <div class="list">${[byId('e2'),byId('e5'),byId('e0')].map(e=>erow(e)).join('')}</div>`;

/* ---------- P34 Smart Note Chat ---------- */
const TITLES=['Rainy Walk Home','The River Kept the Lights','A Longer Route, On Purpose','After the Rain, Before Dinner'];
V['assistant-chat']=()=>`${backbar(`<span class="lbl">On device</span>`,'Assistant')}
 <div class="chat">
  <div class="bub me" style="--i:0">What should I write about today?</div>
  <div class="bub ai" style="--i:1"><div class="lbl" style="margin-bottom:4px">Gemma 3</div>Raindrops on the window made the evening streetlights feel softer. You took the long way home by the river, so start there.<div class="row" style="margin-top:8px"><button class="lnk" data-a="toast:Copied to clipboard">${ic('copy','style="width:14px;height:14px"')} Copy</button></div></div>
  <div class="card bubc" style="--i:2"><div class="row">${pf('rain','width:46px;height:46px;flex:none')}<div class="sp"><div class="ser" style="font-size:19px;line-height:1.15">The Long Way Home</div><div class="lbl" style="margin-top:3px">3 photos · 0:42 audio</div></div></div></div>
  <div class="card bubc" style="--i:3"><b class="sm">Writing outline</b><ol class="ol">${['The longer route, chosen because the rain stopped','Streetlights coming on, one by one, on the water','What you heard: the 0:42 voice memo','Arriving home lighter than you left'].map(t=>`<li>${t}</li>`).join('')}</ol></div>
  <div class="card bubc" style="--i:4"><div class="row"><b class="sm sp">Title ideas</b><button class="lnk" data-a="titlenext">${ic('refresh','style="width:14px;height:14px"')} Refresh</button></div>
   ${[0,1].map(k=>{const t=TITLES[(X.titleIdx+k)%TITLES.length];return `<button class="tpick" data-a="titlepick:${t}"><span class="gs">${t}</span>${ic('right','style="width:14px;height:14px"')}</button>`}).join('')}</div>
  ${X.chat.map((m,i)=>`<div class="bub ${m[0]}" style="--i:${i}">${esc(m[1])}</div>`).join('')}
  ${X.chat.length&&X.chat[X.chat.length-1][0]==='me'?`<div class="bub ai typing"><i></i><i></i><i></i></div>`:''}
 </div>
 <form class="composer" data-f="chatsend"><select id="ctone" aria-label="Tone">${['Warm','Concise','Documentary'].map(t=>`<option ${X.chatTone===t?'selected':''}>${t}</option>`).join('')}</select><input id="cin" placeholder="Message" autocomplete="off" aria-label="Message"><button class="sendb" type="submit" aria-label="Send">${ic('send')}</button></form>`;

/* ---------- P35 Weekend Walk ---------- */
V['walk']=()=>`${H('Weekend walk')}
 <div style="margin-top:14px">${cover('trail','Saturday · Suggested route','North Park to Old Town','2.4 km · about 35 minutes on foot',200)}</div>
 <div class="sec"><h2>Stops along the way</h2><span class="lbl">Sample itinerary</span></div>
 <div class="stops">${[['1','North Park Ginkgo Walk','08:30','Head south from the North Gate; the ginkgos are brightest before 9.','ginkgo','e0'],['2','Willow River Promenade','09:05','Follow the river path east for 1.2 km. Benches by the second bridge.','river','e2'],['3','Old Town Café','09:40','Take Market Street up the hill. Window seat on the left.','coffee','e5']].map(([n,t,tm,d,k,id],i)=>`<button class="stop" style="--i:${i}" data-a="open:${id}" aria-label="${t}. Open ${esc(byId(id).title)}"><div class="sn">${n}</div><div class="sp"><div class="row"><b class="sp">${t}</b><span class="lbl">${tm}</span></div><p class="sm sub" style="margin:4px 0 8px">${d}</p>${pf(k,'height:96px')}<span class="lnk" style="margin-top:4px">${esc(byId(id).title)}${ic('right','style="width:13px;height:13px"')}</span></div></button>`).join('')}</div>
 <button class="btn acc" style="margin-top:18px" data-a="tab:map">${ic('map')}Open neighbourhood map</button>`;
