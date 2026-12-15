/* ================= community: feed, your posts, Daily Picks, new post (P26, P107, P108) =================
   POSTS (screens2.js) are sample neighbours and are referred to by index, so only ever add to the end.
   X.myposts are yours: real in this app, kept per account, never sent anywhere. */
POSTS.push(
 {u:'Ines',img:'coffee',place:'Old Town Café',dist:'3.1 km away',cap:'The corner table gets eleven minutes of direct sun. I have stopped telling people which eleven.',l:64,c:9},
 {u:'Ravi',img:'trail',place:'Riverside Jogging Path · East',dist:'1.8 km away',cap:'Fog until the second bridge, then all of it at once. Slowest run of the month and the best one.',l:39,c:5},
 {u:'Mina',img:'tulips',place:'Southgate Lane',dist:'2.9 km away',cap:'The florist gives away the bent ones after six. Bent ones last longer, I think.',l:57,c:8},
 {u:'Odile',img:'pottery',place:'Linden District · Clay Studio',dist:'1.2 km away',cap:'My fourth bowl. The first three are holding paperclips and I am proud of them.',l:33,c:3},
 {u:'Jordan',img:'library',place:'Old Library',dist:'3.6 km away',cap:'Second floor, rain on the tall window, nobody speaking. Four hundred people and it sounds like one.',l:81,c:12},
 {u:'Sam',img:'rain',place:'Southgate Lane · Corner Café',dist:'2.8 km away',cap:'Waited out the shower behind this glass. It stopped twenty minutes before I noticed.',l:45,c:6});
// [key, label, sample posts, words that count as writing about it yourself]
const TOPICS=[['rain','Rain & windows',[0,9,8],/rain|window|umbrella/i],['water','By the water',[3,5],/river|pier|sea|tide|water/i],['cafe','Café corners',[4,9],/café|coffee|latte|table/i],['morning','Slow mornings',[1,4],/morning|sunlight|slow/i],['books','Reading rooms',[8,1],/library|book|read/i],['night','Night walks',[0,2],/streetlight|night|lamp/i],['run','Easy miles',[5],/run|jog|path|ride|bike/i],['flowers','Flowers & gardens',[6],/tulip|flower|ginkgo|garden/i],['hand','Made by hand',[7],/clay|bowl|bread|letter/i],['town','Old streets',[2,6],/old town|market|lane|street/i]];
const PTIMES=['06:30','07:00','07:30','08:00','08:30','09:00'];
const wroteOf=k=>{const t=TOPICS.find(x=>x[0]===k);return allE().filter(e=>t[3].test(e.title+' '+e.body+' '+e.tags.join(' ')))};
// up to three posts, each from a different chosen topic, with the reason it was picked
const picksOf=()=>{const used=new Set(X.hidden),out=[];for(let r=0;r<3&&out.length<3;r++)for(const k of X.picks.topics){if(out.length>2)break;const t=TOPICS.find(x=>x[0]===k),i=t&&t[2][r];if(i===undefined||used.has(i))continue;used.add(i);const n=wroteOf(k).length;out.push({i,k,why:n?`You chose ${t[1]}, and wrote about it ${n===1?'once':n+' times'}`:`You chose ${t[1]}`})}return out};
const picksOn=()=>X.picks.on&&X.picks.topics.length>0;

const areaOf=loc=>(loc||'').split(' · ')[0];
const isHome=loc=>/^Home/.test(loc||'');
const myPost=id=>X.myposts.find(p=>p.id===id);
// false when the browser has no room left; nothing is half-saved
function addPost(p){const o={id:'m'+Date.now(),cap:(p.cap||'').trim(),img:p.img||null,cover:p.cover||null,place:p.place&&!isHome(p.loc)?areaOf(p.loc):'',t:'Today '+new Date().toTimeString().slice(0,5),l:0,me:false};X.myposts=[o,...X.myposts];if(save())return true;X.myposts=X.myposts.filter(x=>x!==o);save();return false}
let delAsk=null;

const myCard=(p,k,mine)=>`<article class="post mine" style="--i:${k}">${p.cover?coverHTML(p.cover):p.img?`<div class="pf" style="height:260px;border-radius:18px">${pim(p.img)}${p.place?`<span class="ptag">${ic('pin','style="width:12px;height:12px"')}${esc(p.place)}</span>`:''}</div>`:''}
 <div class="row" style="margin-top:${p.cover||p.img?10:0}px">${avatar(X.nick||'Y')}<div class="sp"><b class="sm">${esc(X.nick)}</b><div class="lbl">${esc(p.t.toUpperCase())}${p.place?'':' · PLACE HIDDEN'}</div></div>${pv('us','You')}</div>
 ${p.cap?`<p class="${p.img||p.cover?'sm':'ser ptx'}" style="margin:8px 0 6px;line-height:1.5;white-space:pre-line">${esc(p.cap)}</p>`:''}
 <div class="row"><button class="rx ${p.me?'on':''}" data-a="mylike:${p.id}" aria-pressed="${p.me}" aria-label="Like your post">${p.me?fic('heart'):ic('heart')}<span class="num">${p.l+(p.me?1:0)}</span></button><span class="sp"></span>${mine?`<button class="delb ${delAsk===p.id?'ask':''}" data-a="mydel:${p.id}">${ic('trash')}${delAsk===p.id?'Tap again to delete':'Delete'}</button>`:''}</div></article>`;
const nbCard=(p,k,why)=>`<article class="post" style="--i:${k}">${why?`<div class="whyp">${ic('sun')}${why}</div>`:''}<div class="pf" style="height:240px;border-radius:18px">${im(p.img,'','l')}<span class="ptag">${ic('pin','style="width:12px;height:12px"')}${p.place}</span></div>
 <div class="row" style="margin-top:10px">${avatar(p.u)}<div class="sp"><b class="sm">${p.u}</b><div class="lbl">${p.dist.toUpperCase()}</div></div><button class="btn sm ${X.follow.includes(p.u)?'line':''}" data-a="follow:${p.u}">${X.follow.includes(p.u)?'Following':'Follow'}</button></div>
 <p class="sm" style="margin:8px 0 6px;line-height:1.55">${p.cap}</p>
 <div class="row"><button class="rx ${X.liked.includes(p.i)?'on':''}" data-a="like:${p.i}">${X.liked.includes(p.i)?fic('heart'):ic('heart')}<span class="num">${p.l+(X.liked.includes(p.i)?1:0)}</span></button><button class="rx" data-a="toast:Comments are read-only in this preview">${ic('chat')}<span class="num">${p.c}</span></button><span class="sp"></span><button class="icb" data-a="post:${p.i}" aria-label="Post options">${ic('more')}</button></div></article>`;
const picksCard=()=>{const l=picksOf();return picksOn()&&l.length?`<button class="pkc" data-a="go:picks"><span class="sp"><span class="lbl">DAILY PICKS · ${X.picks.time}</span><b class="ser">${plural(l.length,'post')} for this morning</b></span><span class="pks">${l.map(p=>`<i>${im(POSTS[p.i].img,'','s')}</i>`).join('')}</span></button>`:`<button class="pkc" data-a="go:picks"><span class="sp"><span class="lbl">DAILY PICKS</span><b class="ser">Three posts a morning, on things you like</b></span><span class="lnk">Choose</span></button>`};

/* ---------- P26 Community ---------- */
V['community']=()=>{const t=X.comTab,all=POSTS.map((p,i)=>({...p,i})).filter(p=>!X.hidden.includes(p.i)),pk=picksOn()?picksOf():[];
 const tools=`<button class="icb" data-a="go:collection5" aria-label="Community activity">${ic('bookmark')}</button><button class="icb" data-a="newpost" aria-label="New post">${ic('pen')}</button>`;
 const score=p=>(X.follow.includes(p.u)?3:0)+(X.liked.includes(p.i)?1:0)+X.picks.topics.filter(k=>TOPICS.find(x=>x[0]===k)[2].includes(p.i)).length*2+p.l/100;
 const km=p=>parseFloat(p.dist),list=t==='near'?all.sort((a,b)=>km(a)-km(b)):t==='follow'?all.filter(p=>X.follow.includes(p.u)):all.sort((a,b)=>score(b)-score(a));
 const body=t==='mine'?(X.myposts.length?X.myposts.map((p,i)=>myCard(p,i,true)).join(''):`<div class="emptyst" style="padding-top:44px"><div class="eh">${ic('pen')}</div><b>Nothing posted yet</b><p class="sub sm">Share a photograph, a cover or just a sentence. Your place stays hidden unless you show it.</p><button class="btn" style="width:auto;padding:0 22px" data-a="newpost">Write a post</button></div>`)
  :`${t==='you'?picksCard()+X.myposts.slice(0,1).map((p,i)=>myCard(p,i)).join(''):''}${list.length?list.map((p,k)=>{const w=t==='you'&&pk.find(x=>x.i===p.i);return nbCard(p,k,w?w.why:'')}).join(''):`<div class="empty">${t==='follow'?'Follow someone from Nearby to see them here.':'Every post is hidden. Restore them from Reduced recommendations.'}</div>`}`;
 return `${S.mode==='pro'?TH('Community','12 people nearby',`<span class="row" style="gap:8px">${tools}</span>`):`${backbar(tools)}<h1 style="margin-top:6px">Community</h1><p class="sub sm" style="margin:6px 0 0">12 people nearby · neighbourhood corners, not followers</p>`}
 ${seg2([['you','For you'],['near','Nearby'],['follow','Following'],['mine','Mine']],t,'comtab','margin-top:14px')}
 ${body}`};

/* ---------- P107 Daily Picks ---------- */
V['picks']=()=>{const K=X.picks,l=picksOf();return `${H('Daily picks','Three posts each morning, then it stops. There is nothing to scroll.')}
 <div class="card row" style="margin-top:16px"><div class="sp"><b>Deliver every morning</b><div class="sub xs">${K.on?K.topics.length?`Next: tomorrow at ${K.time}`:'Choose a topic to start':'Off'}</div></div>${tg(K.on,'pkon','Daily Picks')}</div>
 <div class="glabel">What you like · up to five</div>
 <div class="tpg">${TOPICS.map(([k,n,p],i)=>{const on=K.topics.includes(k);return `<button class="${on?'on':''}" style="--i:${i}" data-a="pktopic:${k}" aria-pressed="${on}">${im(POSTS[p[0]].img,'','s')}<span>${n}</span>${on?`<i>${ic('check')}</i>`:''}</button>`}).join('')}</div>
 <div class="glabel">Arrives at</div>
 <div class="pkt" role="radiogroup" aria-label="Delivery time">${PTIMES.map((t,i)=>`<button role="radio" aria-checked="${K.time===t}" class="${K.time===t?'on':''}" data-a="pktime:${t}"><i style="--h:${i/(PTIMES.length-1)}"></i><span class="num">${t}</span></button>`).join('')}</div>
 ${l.length?`<div class="sec"><h2>This morning</h2><button class="lnk" data-a="pktest">Preview the alert</button></div><div class="list">${l.map(p=>`<button class="li" data-a="post:${p.i}">${pf(POSTS[p.i].img,'width:56px;height:56px;border-radius:12px;flex:none')}<div class="sp"><div class="t">${POSTS[p.i].u} · ${areaOf(POSTS[p.i].place)}</div><div class="d">${p.why}</div></div><span class="chev">${ic('right')}</span></button>`).join('')}</div>`:''}
 <p class="sub sm" style="margin:16px 4px 0">Picks are matched on this phone from the topics you choose. Nothing about your journal is sent to find them.</p>`};

/* ---------- P108 New Post ---------- */
const drPrev=()=>{const d=X.dr;return `<div class="dpv">${d.img?`<div class="pf" style="height:230px;border-radius:16px">${pim(d.img)}${d.place&&d.loc&&!isHome(d.loc)?`<span class="ptag">${ic('pin','style="width:12px;height:12px"')}${esc(areaOf(d.loc))}</span>`:''}</div>`:''}<div class="row" style="margin-top:${d.img?10:0}px">${avatar(X.nick||'Y',30)}<div class="sp"><b class="sm">${esc(X.nick)}</b><div class="lbl">NOW${d.place&&d.loc&&!isHome(d.loc)?'':' · PLACE HIDDEN'}</div></div></div><p class="${d.img?'sm':'ser ptx'}" id="dpc" style="margin:8px 0 0;white-space:pre-line">${d.cap?esc(d.cap):'<span class="faint">Your words appear here</span>'}</p></div>`};
V['compose']=()=>{const d=X.dr,src=d.src||(d.img?/^data:/.test(d.img)?'up':'j':'t'),js=allE().filter(e=>e.img),home=isHome(d.loc),ok=d.cap.trim()||d.img;
 return `${backbar(`<button class="btn sm acc" id="drgo" data-a="drpost" ${ok?'':'disabled'}>Post</button>`,'Cancel')}<h1 style="margin-top:6px">New post</h1>
 <textarea class="ink" id="drcap" rows="4" maxlength="400" style="margin-top:14px" placeholder="What did you notice?" aria-label="Post text">${esc(d.cap)}</textarea><div class="lbl" style="text-align:end;margin-top:6px"><span id="drn">${d.cap.length}</span>/400</div>
 ${seg2([['j','From journal'],['up','Upload'],['t','Text only']],src,'drsrc','margin-top:8px')}
 ${src==='j'?`<div class="jpk hscr">${js.map(e=>`<button class="${d.img===e.img?'on':''}" data-a="drpick:${e.id}" aria-pressed="${d.img===e.img}" aria-label="${esc(e.title)}">${pf(e.img)}<span class="lbl">${e.d.toUpperCase()}</span></button>`).join('')}</div>`:src==='up'?`<button class="upb" data-a="drup">${ic('img')}<span class="sp"><b>${/^data:/.test(d.img||'')?'Choose another photo':'Choose a photo'}</b><small>Made smaller on this phone. Time, camera and GPS are removed.</small></span></button>`:''}
 <input type="file" id="drf" accept="image/*" hidden>
 <div class="list" style="margin-top:14px"><div class="li"><span class="ico">${ic('pin')}</span><div class="sp"><div class="t">Show the area</div><div class="d">${home?'Written at home. Home is never shown':d.loc?d.place?`People will see “${esc(areaOf(d.loc))}”`:'Hidden. Only you know where this was':'This post has no place'}</div></div>${home||!d.loc?`<span class="lbl">HIDDEN</span>`:tg(d.place,'drplace','Show the area')}</div></div>
 <div class="glabel">How it will look</div>${drPrev()}
 <p class="lbl" style="margin:14px 2px 0;line-height:1.6">POSTS TO THIS APP’S OWN COMMUNITY · YOUR JOURNAL ENTRY STAYS PRIVATE</p>`};

// drawing to a canvas also drops everything the file knew about time, camera and place
async function shrink(f){const u=URL.createObjectURL(f),i=new Image;i.src=u;try{await i.decode()}finally{URL.revokeObjectURL(u)}const k=Math.min(1,1080/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=Math.round(i.width*k);c.height=Math.round(i.height*k);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(i,0,0,c.width,c.height);const w=c.toDataURL('image/webp',.78);return /^data:image\/webp/.test(w)?w:c.toDataURL('image/jpeg',.8)}
const comActs={
 comtab:t=>{X.comTab=t;delAsk=null;rr()},
 newpost:()=>{if(X.dr.from)X.dr={cap:'',img:null,loc:'',place:false};go('compose')},
 sharelife:()=>{const t=document.getElementById('lt'),b=document.getElementById('lb');if(t)X.lifeTitle=t.value;if(b)X.lifeBody=b.value;X.dr={cap:(X.lifeTitle+'\n\n'+X.lifeBody).slice(0,400),img:'rain',loc:'Southgate Lane · Corner Café',place:false,src:'j',from:'life'};go('compose')},
 drsrc:s=>{const d=X.dr;X.dr={...d,src:s,img:s==='t'||(s==='up')!==/^data:/.test(d.img||'')?null:d.img,loc:s==='j'?d.loc:'',place:false};rr();if(s==='up')comActs.drup()},
 drpick:id=>{const e=byId(id),d=X.dr,off=d.img===e.img;X.dr={...d,img:off?null:e.img,loc:off?'':e.loc,place:false};keepTop=true;rr()},
 drplace:()=>{X.dr={...X.dr,place:!X.dr.place};rr()},
 drup:()=>{const f=document.getElementById('drf');f&&f.click()},
 drpost:()=>{const d=X.dr;if(!d.cap.trim()&&!d.img)return;if(!addPost(d)){toast('This browser’s storage is full. Delete an older post or use a journal photo');return}X.dr={cap:'',img:null,loc:'',place:false};X.comTab='mine';delAsk=null;
  const i=S.stack.lastIndexOf('community');S.stack=i>=0?S.stack.slice(0,i+1):[...S.stack.slice(0,-1),'community'];dir='pop';save();render(true);islPing('Posted to Community',d.place&&d.loc&&!isHome(d.loc)?'Showing '+esc(areaOf(d.loc)):'Place hidden')},
 mylike:id=>{const p=myPost(id);p.me=!p.me;rr()},
 mydel:id=>{if(delAsk!==id){delAsk=id;rr();clearTimeout(comActs.h);comActs.h=setTimeout(()=>{if(delAsk===id){delAsk=null;if(cur()==='community')rr()}},3200);return}clearTimeout(comActs.h);delAsk=null;X.myposts=X.myposts.filter(p=>p.id!==id);rr();toast('Post deleted')},
 pkon:()=>{X.picks={...X.picks,on:!X.picks.on};rr()},
 pktopic:k=>{const t=X.picks.topics.slice();tgl(t,k);if(t.length>5){toast('Five is the limit. Let one go first');return}X.picks={...X.picks,topics:t,on:t.length?X.picks.on||X.picks.topics.length===0:X.picks.on};rr()},
 pktime:t=>{X.picks={...X.picks,time:t};rr()},
 pktest:()=>islPing('Your three for this morning',picksOf().map(p=>POSTS[p.i].u).join(', '),'sun')};
ph.addEventListener('input',e=>{if(e.target.id!=='drcap')return;const v=X.dr.cap=e.target.value;save();document.getElementById('drn').textContent=v.length;const p=document.getElementById('dpc');if(v)p.textContent=v;else p.innerHTML='<span class="faint">Your words appear here</span>';document.getElementById('drgo').disabled=!v.trim()&&!X.dr.img});
ph.addEventListener('change',async e=>{if(e.target.id!=='drf'||!e.target.files[0])return;const old=X.dr;try{const u=await shrink(e.target.files[0]);X.dr={...X.dr,img:u,src:'up',loc:'',place:false};if(!save()){X.dr=old;save();rr();toast('This browser’s storage is full, so the photo was not added');return}rr()}catch(_){toast('That file could not be read as a photo')}});
