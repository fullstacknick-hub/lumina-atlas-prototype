/* ---------- actions for P04–P92 ---------- */
const rr=()=>{save();render()};
const tgl=(arr,v)=>{const i=arr.indexOf(v);i<0?arr.push(v):arr.splice(i,1)};
let recTimer=null;
Object.assign(A,{
 // a gathered pin opens by zooming in; when its photos share one spot, each tap shows the next
 mapsel:id=>{const n=mapEl('atlas').querySelector(`[data-a="mapsel:${id}"]`),m=n&&n._m;let to=id;
  if(m&&m.length>1&&!mapOpen('atlas',n)&&X.mapSel===id){const l=m.map(x=>x.dataset.a.slice(7)).sort((a,b)=>a.slice(1)-b.slice(1));to=l[(l.indexOf(id)+1)%l.length]}X.mapSel=to;rr()},
 mzoom:a=>{const [id,k]=a.split(','),el=mapEl(id);if(!el)return;const w=el.clientWidth,h=el.clientHeight;mapEase(id,k==='fit'?mapHome(id,w,h):zoomAt(id,k==='in'?1.9:1/1.9,w/2,h/2),420)},
 mspot:i=>{if(!mapOpen('footprints',mapEl('footprints').querySelector(`[data-a="mspot:${i}"]`)))A.spot(i)},
 calview:v=>{X.calView=v;rr()},
 calsel:d=>{X.calSel=d;rr()},
 kchip:c=>{X.kq=c;X.khist=[c.toLowerCase(),...X.khist.filter(h=>h!==c.toLowerCase())].slice(0,10);rr()},
 kclear:()=>{X.khist=[];rr()},
 fsort:v=>{X.fsort=v;rr()},
 unfav:id=>{const e=entry(id);e.fav=false;rr();toast('Removed from Favorites')},
 todo:i=>{X.todos[+i].d=!X.todos[+i].d;rr()},
 ckp:v=>{X.ck=+v;rr()},
 checkin:()=>{X.checked=!X.checked;X.quiet=false;X.ckd=15;rr();if(X.checked){burst();toast('Checked in. Good to see you')}},
 importaudio:()=>document.getElementById('afile').click(),
 rec:()=>{if(X.rec){clearInterval(recTimer);X.rec=false;X.media.unshift({kind:'audio',name:'Recording '+fmtT(X.recT),size:fmtT(X.recT)+' · simulated',url:''});X.recT=0;S.stack.pop();S.stack.push('media');dir='push';save();render(true);toast('Saved to Media Library')}
  else{X.rec=true;X.recT=0;rr();recTimer=setInterval(()=>{if(!X.rec||cur()!=='voice'){clearInterval(recTimer);X.rec=false;return}X.recT++;const t=document.getElementById('rect');if(t){t.textContent=fmtT(X.recT);fxPlay(t,'fx-tick')}},1000)}},
 lifetitle:()=>{const t=['Rain on the Window','Second Latte, Same Window','Streetlamps Through the Glass'];X.lifeTitle=t[(t.indexOf(X.lifeTitle)+1)%t.length];rr()},
 rew:t=>{X.lifeAi=t!=='Add the weather'||X.lifeAi;X.lifeBody=t==='Make shorter'?'Rain on the glass. Streetlamps coming on across the road. I stayed for a second latte.':t==='Add the weather'?X.lifeBody.replace(/\s*\(10°C, light rain\)$/,'')+' (10°C, light rain)':'The rain wrote little rivers down the glass while I watched the streetlamps wake up one at a time. I ordered a second latte, mostly as an excuse to stay.';rr();toast('Rewritten on device. Change anything')},
 tagsfor:k=>{X.tagFor=k;go('tags')},
 lifelink:v=>{X.lifeLink=v;rr()},
 lifesave:()=>{const t=document.getElementById('lt'),b=document.getElementById('lb');if(t)X.lifeTitle=t.value;if(b)X.lifeBody=b.value;X.lifeAi=false;back();setTimeout(()=>toast('Note saved'),60)},
 conflict:k=>{X.conflict=k;rr();toast(k==='both'?'Kept both · the copy is named “The Long Way Home (2)”':'Kept the '+k+' version · the other stays in history 30 days')},
 linkas:k=>{X.linked[k]=!X.linked[k];rr()},
 cover:k=>{X.cover=k;rr();toast('Cover updated')},
 tagrm:t=>{const L=X.tags[X.tagFor];L.splice(L.indexOf(t),1);rr()},

 follow:u=>{tgl(X.follow,u);rr()},
 like:i=>{tgl(X.liked,+i);rr()},
 post:i=>{X.post=+i;go('post-options')},
 popt:k=>{const i=X.post;if(k==='later'){tgl(X.later,i);rr()}else if(k==='save'){tgl(X.saved,i);rr()}else if(k==='share'){const p=POSTS[i];if(p.img){sendPhoto({img:p.img,title:p.cap.split(/[.!?]/)[0].slice(0,44),loc:'',from:ph.querySelector('.scr:not(.leave) .pf')});return}(navigator.clipboard?navigator.clipboard.writeText(p.cap):Promise.reject()).then(()=>toast('Caption copied · no share sheet in preview'),()=>toast('Share sheet unavailable here'))}else if(k==='less'){if(!X.hidden.includes(i))X.hidden.push(i);back();setTimeout(()=>toast('Hidden from your feed · undo in Reduced recommendations'),60)}},
 restore:i=>{X.hidden=X.hidden.filter(x=>x!==+i);rr();toast('Restored to the feed')},
 wh:t=>{X.wh=t;rr()},
 hug:()=>toast('Sent anonymously'),
 titlenext:()=>{X.titleIdx=(X.titleIdx+2)%TITLES.length;rr()},
 titlepick:t=>{X.lifeTitle=t;go('editor-life');setTimeout(()=>toast('Title set · opened in the editor'),60)},
 trend:i=>{X.trend=+i;go('trend-'+i)},
 tsel:v=>{const [ti,i]=v.split(':').map(Number);X.tsel[ti]=i;rr()},
 hfav:k=>{X.favs[k]=!X.favs[k];rr()},
 devpri:d=>{X.devPri=d;rr()},
 fp:v=>{X.fp=v;rr()},
 spot:i=>{X.spot=+i;go('spot-'+i)},
 prolink:v=>{X.proLink=v;rr()},
 prosave:()=>{const t=document.getElementById('pt'),b=document.getElementById('pb');if(t)X.proTitle=t.value;if(b)X.proBody=b.value;X.inserted=false;rr();toast('Pro note saved')},
 insertdraft:()=>{const d=TONES[S.tone];if(!X.proBody.includes(d))X.proBody+='\n\n'+d;X.inserted=true;S.stack=S.stack.filter(s=>s!=='draft');if(!S.stack.includes('editor-pro'))S.stack.push('editor-pro');dir='pop';save();render(true);setTimeout(()=>toast('Draft added at the end'),60)},
 shareto:k=>{X.share[k]=!X.share[k];rr()},
 publish:()=>{const names={ig:'Instagram',th:'Threads',long:'Long-image card',gpx:'GPX'};const to=Object.keys(X.share).filter(k=>X.share[k]).map(k=>names[k]).join(', ');X.past.unshift({to,t:'Today '+new Date().toTimeString().slice(0,5),k:X.cover});rr();burst();toast('Preview generated for '+to+' · nothing posted')},
 signupmode:v=>{X.signup=v==='1';rr()},
 signinas:a=>{switchAcct(a);S.signedIn=true;S.stack=[root()];dir='fade';save();render(true);toast('Signed in as '+X.nick)},
 len:v=>{X.len=v;rr()},
 lang:l=>{X.lang=l;rr()},
 ...worldActs,...timeActs,...repActs,...comActs,...vaultActs,...agentActs,...quietActs,...islActs,...sendActs,...fitActs,
 region:r=>{X.region=r;rr()},
 exp:k=>{X.exp=k;rr()},
 download:()=>{const es=S.entries;let txt,type,name;if(X.exp==='md'){txt='# Lumina Atlas · journal export\n\n'+es.map(e=>`## ${e.title}\n${e.dw||''} ${e.d} 2026, ${e.t} · ${e.loc}\n\n${e.body||'(no text)'}\n`).join('\n');type='text/markdown';name='lumina-journals.md'}else{txt=JSON.stringify(es.map(({id,d,t,title,loc,body,cats,tags})=>({id,date:d+' 2026',time:t,title,place:loc,body,categories:cats,tags})),null,2);type='application/json';name='lumina-journals.json'}
  const local=()=>{try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type}));a.download=name;document.body.appendChild(a);a.click();a.remove();toast('Exported '+es.length+' entries · '+name)}catch(err){toast('Downloads are blocked in this preview')}};
  if(window.claude&&window.claude.use){window.claude.use('downloads').then(d=>{if(!d){local();return}return d.save({filename:name,data:txt}).then(()=>toast('Exported '+es.length+' entries · '+name),()=>toast('Download cancelled'))}).catch(local)}else local()},
 plan:k=>{X.plan=k;rr()},
 faq:i=>{X.faq=X.faq===+i?-1:+i;const f=[...ph.querySelectorAll('.fq')];f.forEach((n,k)=>{n.classList.toggle('open',k===X.faq);n.querySelector('button').setAttribute('aria-expanded',k===X.faq)});save()},
 fbs:s=>{X.fb.s=s;rr()},
 copyinv:()=>{const t=document.getElementById('invtx').textContent;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('Invite copied'),()=>toast('Copy blocked here · select the text instead'))},
});
function burst(){const b=ph.querySelector('.btn.acc,.btn.line');const r=document.createElement('div');r.className='burst';for(let i=0;i<12;i++){const s=document.createElement('i');s.style.setProperty('--a',(i*30)+'deg');r.appendChild(s)}ph.appendChild(r);setTimeout(()=>r.remove(),900)}
ph.addEventListener('submit',e=>{const f=e.target.closest('form[data-f]');if(!f)return;e.preventDefault();const k=f.dataset.f,val=id=>(document.getElementById(id)||{}).value||'';
 if(k==='ksubmit'){const q=val('kq').trim();if(q){X.khist=[q.toLowerCase(),...X.khist.filter(h=>h!==q.toLowerCase())].slice(0,10);X.kq=q;rr()}}
 if(k==='todoadd'){const t=val('tdi').trim();if(!t){nope('tdi');toast('Type a task first');return}X.todos.unshift({t,d:false});rr();document.getElementById('tdi').focus()}
 if(k==='tagadd'){const t=val('tgi').trim().replace(/^#/,'');const L=X.tags[X.tagFor];if(!t){nope('tgi');toast('Tag can’t be blank');return}if(L.includes(t)){nope('tgi');toast('Already on this note');return}L.push(t);rr();document.getElementById('tgi').focus()}
 if(k==='whadd'){const t=val('whi').trim();if(!t){nope('whi');toast('Write something first');return}X.whispers.unshift([X.wh==='All'?'Slow Mornings':X.wh,t.split(/[.!?\n]/)[0].slice(0,32),t]);rr();toast('Posted anonymously')}
 if(k==='chatsend'){const t=val('cin').trim();X.chatTone=val('ctone')||X.chatTone;if(!t)return;X.chat.push(['me',t]);rr();const sc=ph.querySelector('.scr:not(.leave)');sc&&(sc.scrollTop=sc.scrollHeight);
  setTimeout(()=>{if(cur()!=='assistant-chat')return;const R={Warm:'That sounds like a good evening to keep. Start with how the light changed, then say why you chose the longer way.',Concise:'Lead with the river. Two sentences on the light, one on why.',Documentary:'18:10 rain stopped. Took the river path. Streetlights on at 18:26. Start there.'};X.chat.push(['ai',R[X.chatTone]]);rr();const s2=ph.querySelector('.scr:not(.leave)');s2&&(s2.scrollTop=s2.scrollHeight)},1100)}
 if(k==='signup'){const n=val('nick').trim();if(!n){nope('nick');toast('Nickname can’t be blank');return}if(X.accounts.map(a=>a.toLowerCase()).includes(n.toLowerCase())||n.toLowerCase()===X.nick.toLowerCase()){nope('nick');toast('That nickname is taken on this device');return}X.accounts.push(n);X.signup=false;A.signinas(n);A.marks()}
 if(k==='profile'){const n=val('pn').trim();if(!n){nope('pn');toast('Nickname can’t be blank');return}const ht=document.getElementById('pht');if(ht){const num=(id,lo,hi)=>{const v=val(id).trim().replace(',','.');return v===''?'':+v>=lo&&+v<=hi?String(+v):null},h=num('pht',50,260),w=num('pwt',2,400);if(h===null||w===null){nope(h===null?'pht':'pwt');toast(h===null?'Height should be between 50 and 260 cm':'Weight should be between 2 and 400 kg');return}X.body={...X.body,h,w}}X.nick=n;X.bio=val('pbio');save();back();setTimeout(()=>toast('Profile saved'),60)}
 if(k==='fbsave'){X.fb.t=val('fbt');rr();toast('Saved as a local draft')}
});
ph.addEventListener('input',e=>{const id=e.target.id;
 if(id==='kq'){X.kq=e.target.value;save();const q=X.kq.trim();fxPatch(document.getElementById('kres'),q?kres(S.entries.filter(x=>match(x,q)),q):kempty())}
 if(id==='fq'){X.fq=e.target.value;save();fxPatch(document.getElementById('fres'),fres())}
 if(id==='lb'){X.lifeBody=e.target.value;if(X.lifeAi){X.lifeAi=false;e.target.classList.remove('gsi');document.getElementById('lbai')?.remove()}save()}
 if(id==='lt'){X.lifeTitle=e.target.value;save()}
 if(id==='locq'){X.locq=e.target.value;save();fxPatch(document.getElementById('locres'),locres())}
 if(id==='fpq'){X.fpq=e.target.value;save();const p=e.target.selectionStart;render();const n=document.getElementById('fpq');if(n){n.focus();n.setSelectionRange(p,p)}}
});
ph.addEventListener('change',e=>{if(e.target.id==='afile'&&e.target.files[0]){const f=e.target.files[0];X.media.unshift({kind:'audio',name:f.name,size:Math.round(f.size/1024)+' KB',url:URL.createObjectURL(f)});if(cur()!=='media')go('media');else rr();toast('Audio added for this session')}});
ph.addEventListener('scroll',e=>{const g=e.target;if(g.id!=='gal')return;const w=g.firstElementChild?g.firstElementChild.offsetWidth+12:1;const i=Math.round(g.scrollLeft/w);g.parentElement.querySelectorAll('.gdots i').forEach((d,k)=>d.classList.toggle('on',k===i));[...g.children].forEach((c,k)=>c.classList.toggle('cur',k===i))},true);
A.mimport=()=>document.getElementById('mfile').click();
ph.addEventListener('change',e=>{if(e.target.id==='mfile'&&e.target.files[0]){const f=e.target.files[0];X.media.unshift({kind:'photo',name:f.name,size:Math.round(f.size/1024)+' KB',url:URL.createObjectURL(f)});rr();toast('Photo added for this session · no entry created')}});

/* ---------- actions for P93–P99, atlas playback and quiet days ---------- */
Object.assign(A,{
 thread:i=>{X.thr=+i;go('thread')},
 tlink:v=>{const [k,s]=v.split(':'),i=X.thr,was=kept(i);X.tl={...X.tl,[lkey(i,k)]:s};rr();
  if(s==='no')toast('Unlinked. Both notes stay as they are');else if(s==='yes')toast(!was&&kept(i)?'Kept as one of your stories':'Linked. Marked as confirmed by you')},
 threadhide:i=>{if(!X.thide.includes(+i))X.thide.push(+i);back();setTimeout(()=>toast('Hidden. You can bring it back below'),60)},
 threadback:()=>{X.thide=[];rr()},
 ckday:d=>{X.ckd=+d;rr()},
 quiet:()=>{X.quiet=!X.quiet;if(X.quiet)X.checked=false;X.ckd=15;rr()},
 atplay:()=>{atOn?atStop():atPlay()},
 pcnew:v=>{const [id,to]=v.split(':');X.pc={id,to:to||X.pc.to,msg:null,flip:false};go('postcard')},
 pcpick:id=>{const l=ph.querySelector('.scr:not(.leave) .pcs').scrollLeft;X.pc.id=id;X.pc.flip=false;rr();ph.querySelector('.scr:not(.leave) .pcs').scrollLeft=l},
 pcflip:()=>{X.pc.flip=!X.pc.flip;save();document.getElementById('pcard').classList.toggle('flip',X.pc.flip)},
 pcto:n=>{X.pc.to=n;rr()},
 pcplace:()=>{X.pcPlace=!X.pcPlace;X.pc.flip=true;rr()},
 pcsend:()=>{const p=X.pc,to=p.to.trim(),m=pcMsg().trim();if(!to){nope('pcname');toast('Add a name first');return}if(!m){nope('pcmsg');toast('Write a few words first');return}
  if(A.pcsend.busy)return;A.pcsend.busy=true;const sc=ph.querySelector('.scr:not(.leave)'),w=ph.querySelector('.scr:not(.leave) .pcw');sc.scrollTo({top:0,behavior:RM()?'auto':'smooth'});
  setTimeout(()=>w.classList.add('gone'),RM()?0:380);
  setTimeout(()=>{A.pcsend.busy=false;X.sent.unshift({id:p.id,to,m});X.pc={...p,msg:null,flip:false};if(cur()==='postcard')rr();else save();toast('On its way to '+to+' (demo)')},RM()?0:1250)},
 isscover:()=>{X.iss++;const g=document.getElementById('iss'),l=g.scrollLeft;rr();const n=document.getElementById('iss');n.scrollLeft=l;issGo(0)},
 isspage:n=>issGo(+n),
 lix:id=>{X.lix=id;rr()},
 sby:k=>{X.sdraft.by=k;rr()},
 seal:()=>{const d=X.sdraft,b=d.b.trim();if(!b){nope('sdb');toast('Write something to seal first');return}if(d.by==='date'&&!(d.date>'2026-11-15')){nope('sdon');toast('Pick a date after today');return}
  X.seals.unshift({by:d.by,on:d.by==='date'?d.date:d.place,made:'2026-11-15',b});d.b='';rr();const sc=ph.querySelector('.scr:not(.leave)');sc.scrollTo({top:0,behavior:RM()?'auto':'smooth'});toast('Sealed. See you then')},
 // the seal breaks and the flap lifts first; then the letter takes the envelope's place
 unseal:i=>{const el=ph.querySelector(`.scr:not(.leave) .env[data-k="${i}"]`),end=()=>cur()==='sealed'?rr():save();X.seals[+i].open=true;if(!el||RM()){end();return}el.classList.add('opening');setTimeout(end,950)},
 marks:()=>{X.mkok='';go('marks')},
 mkans:v=>{X.mkok=v;rr()},
 mkdone:()=>{S.stack.length>1?back():tab(root())},
});
ph.addEventListener('input',e=>{const id=e.target.id,v=e.target.value,tx=(k,t)=>{document.getElementById(k).textContent=t};
 if(id==='atr'){if(atOn)atStop();atSet(+v)}
 if(id==='tend'){X.tend={...X.tend,[X.thr]:v};save()}
 if(id==='pcmsg'){const first=X.pc.msg===null;X.pc.msg=v;save();tx('pcm',v);tx('pcn',v.length+' / '+PCMAX);const c=document.getElementById('pcard');if(!X.pc.flip){X.pc.flip=true;c.classList.add('flip')}if(first){const c=document.getElementById('pcwho');if(c){c.textContent='Your words';fxPlay(c,'fx-txt')}}}
 if(id==='pcname'){X.pc.to=v;save();tx('pcto',v||'Someone');tx('pcgo','Send to '+(v||'…'));ph.querySelectorAll('.scr:not(.leave) .chips button').forEach(b=>b.classList.toggle('on',b.textContent===v))}
 if(id==='isnote'){X.issNote=v;if(X.rep.m10)delete X.rep.m10.close;save()}
 if(id==='sdb'){X.sdraft.b=v;save()}
 if(id==='sdon'){X.sdraft.date=v;save()}
 if(id==='sdpl'){X.sdraft.place=v;save()}
});
ph.addEventListener('change',e=>{if(e.target.id==='atr')save()});
ph.addEventListener('keydown',e=>{const id=e.target.id,d=/^Arrow(Right|Up)$/.test(e.key)?1:/^Arrow(Left|Down)$/.test(e.key)?-1:0;
 if(id==='atr'&&d){e.preventDefault();if(atOn)atStop();atSet(Math.max(0,Math.min(ATL.length-1,Math.round(mapT())+d)));save()}
 if(id==='iss'&&/^Arrow(Left|Right)$/.test(e.key)){e.preventDefault();if(!e.repeat||performance.now()-issT>280)issGo(issP+d)}
 const g=e.target.closest&&e.target.closest('.lxd');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();const a=g.dataset.a;A.lix(a.slice(4));const n=ph.querySelector(`.scr:not(.leave) [data-a="${a}"]`);n&&n.focus({preventScroll:true})}});
// the page is remembered, not read back from a scroll that is still moving, so quick key presses never skip or lose one
const issDots=()=>document.querySelectorAll('#issdots i').forEach((d,k)=>d.classList.toggle('on',k===issP));
function issGo(n){const g=document.getElementById('iss');if(!g)return;issP=Math.max(0,Math.min(g.children.length-1,n));issT=performance.now();issDots();mxSlide(g,issP*g.clientWidth)}
ph.addEventListener('scroll',e=>{const g=e.target;if(g.id!=='iss'||g._slide)return;issP=Math.round(g.scrollLeft/g.clientWidth);issDots()},true);
