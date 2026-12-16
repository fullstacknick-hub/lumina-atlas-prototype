/* ================= frames, weekly and monthly reports, share covers (P09, P95, P96, P103, P104) ================= */
/* ---------- frames: one set for postcards, issue covers and share covers; sizes hang on --u, so a thumbnail is the real thing ---------- */
const FRAMES=[['none','Full bleed'],['mat','Gallery mat'],['pola','Polaroid'],['gilt','Gilt rule'],['stamp','Postage stamp'],['film','35 mm film'],['corner','Photo corners'],['herb','Botanical'],['wood','Walnut'],['ink','Editorial ink']];
const SPRIG='<svg viewBox="0 0 60 60" aria-hidden="true"><g fill="none" stroke="#5f7a4c" stroke-width="1.3" stroke-linecap="round"><path d="M3 57C14 40 30 22 57 4"/><path d="M14 42c-8-2-10-9-9-15 6 2 10 8 9 15zM25 29c-7-4-8-11-5-17 6 4 8 10 5 17zM38 18c-5-5-5-11-1-15 4 5 5 10 1 15z" fill="#8fa777" fill-opacity=".55"/><path d="M17 40c6 4 13 2 17-3-6-3-13-3-17 3zM29 27c6 3 12 1 16-4-6-2-12-1-16 4z" fill="#a9bd90" fill-opacity=".55"/></g><g fill="#c98d7a"><circle cx="8" cy="22" r="2"/><circle cx="36" cy="38" r="1.8"/><circle cx="49" cy="22" r="1.8"/></g></svg>';
const frame=(k,inner,cap='',cls='')=>`<span class="fr fr-${FRAMES.some(f=>f[0]===k)?k:'none'} ${cls}"><span class="fri">${inner}</span>${k==='corner'?'<i></i><i></i><i></i><i></i>':k==='herb'?`<i>${SPRIG}</i><i>${SPRIG}</i>`:k==='pola'&&cap?`<span class="frc ser">${cap}</span>`:''}</span>`;
const framePick=(cur,act,img)=>`<div class="frp hscr" role="radiogroup" aria-label="Frame">${FRAMES.map(([k,n])=>`<button role="radio" aria-checked="${cur===k}" class="${cur===k?'on':''}" data-a="${act}:${k}"><span class="frt">${frame(k,pim(img,'s'))}</span><small>${n}</small></button>`).join('')}</div>`;
// a picture from the sample set, or one the user added
const pim=(k,sz='l')=>/^data:/.test(k||'')?`<img class="lz ok" src="${k}" alt="Your photo">`:im(k||'ginkgo','',sz);

/* ---------- report data: drafted from the notes, replaced field by field by what you type ---------- */
const REPX={w46:{title:'From desk to ginkgo walk',kw:['the long way','rain','ginkgo'],img:'ginkgo',sum:'Monday belonged to photos under the lamp. Midweek you crossed the bridge into a headwind and kept a slow morning at the café. The week ended outside, by the river and then twice under the ginkgos.'},
 w45:{title:'Things made by hand',kw:['bread','bowls','red tulips'],img:'pottery',sum:'A baguette that did not make it home, a first lopsided bowl, and a neighbour finally getting one phrase right through the wall.'},
 m10:{title:'Autumn moves slowly',kw:['autumn','the long way','rain'],img:'ginkgo',sum:'The long way home, rain on two windows, and the morning a baguette did not make it to the door.'},
 m9:{title:'The same table, four times',kw:['library','rain','the river'],img:'library',sum:'October settled into a habit: Saturday, the Old Library, the table by the tall window. In between, one yellow leaf and a pair of wet shoes.'},
 m8:{title:'The last warm evenings',kw:['sea','market','first page'],img:'pier',sum:'Plums from a careful stack, a pier where nobody wanted to leave, and a new notebook with nothing in it yet.'}};
const perOf=kind=>{if(kind==='w'){const w=weekOf(X.wk);return{kind,key:'w'+w.no,es:w.es,lab:w.lab,no:'No. '+w.no,name:'Weekly',long:'Week '+w.no,days:w.days}}
 const m=monthOf(X.rpM);return{kind,key:'m'+X.rpM,es:m.es,lab:m.name+' 2026',no:'No. '+(X.rpM+1),name:'Monthly',long:m.name,M:m}};
const repDef=P=>{const es=P.es,by=es.slice().sort((a,b)=>words(b.body)-words(a.body)),pic=es.find(e=>e.img),top=tally(es,placeOf)[0];
 return{title:es.length?by[0].title:'A quiet '+(P.kind==='w'?'week':'month'),kw:tally(es,e=>e.tags||[]).slice(0,3).map(x=>x[0]),sum:es.length?`${plural(es.length,'note')} from ${plural(placeCount(es),'place')}, most often ${top[0]}. The longest was “${by[0].title}”.`:'Nothing was written, and that is allowed. The days still belong in the book.',img:pic?pic.img:'river',fr:'none',hi:by.slice(0,3).map(e=>firstS(e.body,130)),hid:by.slice(0,3).map(e=>e.id),plan:'',close:P.key==='m10'?X.issNote:'',priv:'',...REPX[P.key]}};
const repOf=P=>({...repDef(P),...X.rep[P.key]});
const repEd=(P,f)=>!!(X.rep[P.key]&&f in X.rep[P.key]);
const repSet=(P,f,v)=>{X.rep={...X.rep,[P.key]:{...(X.rep[P.key]||{}),[f]:v}};if(P.key==='m10'&&f==='close')X.issNote=v;save()};
const repKind=()=>cur()==='month-report'?'m':cur()==='week'?'w':X.cv.kind;
// a draft is named in words and set in the app's own type (.gs); once you change it, it turns into your serif and can be undone
const repMark=(P,f)=>`<span class="rmk" data-f="${f}">${repEd(P,f)?`<button class="lnk" data-a="repundo:${f}">Use the draft</button>`:f==='title'?'Lumina drafted this from your journal.':f==='hi'?'Chosen from your notes':'Lumina’s draft'}</span>`;
const repVoice=(P,f)=>repEd(P,f)?'ser':'gs';

/* ---------- the share cover: it is given these fields and nothing else ---------- */
const coverOf=P=>{const r=repOf(P);return{mast:P.name,no:P.no,lab:P.lab,kw:r.kw[0]||'',title:r.title,sum:firstS(r.sum,150),img:r.img,fr:r.fr,st:[[P.es.length,'notes'],[photoCount(P.es),'photos'],[placeCount(P.es),'places']]}};
const coverHTML=(c,cls='')=>`<div class="mcov ${cls}">${frame(c.fr,`<span class="mci">${pim(c.img)}<span class="mcs"></span><span class="mct"><span class="mcl"><span>${c.no}</span><span>${esc(c.lab)}</span></span><span class="mcm ser">Lumina</span></span><span class="mcb">${c.kw?`<span class="mck" data-cv="kw">${esc(c.kw)}</span>`:''}<span class="mch ser" data-cv="title">${esc(c.title)}</span><span class="mcd" data-cv="sum">${esc(c.sum)}</span><span class="mcn">${c.st.map(([a,b])=>`<span><b>${a}</b> ${b}</span>`).join('')}</span></span></span>`,esc(c.lab))}</div>`;

const repHead=P=>{const w=P.kind==='w',can=w?[X.wk>WKMIN,X.wk<0]:[X.rpM>MMIN,X.rpM<MMAX];
 return `${backbar(`<span class="lbl repsv" id="repsv">Saves as you type</span>`)}<div class="row" style="margin-top:6px"><h1 class="sp">${w?X.wk===0?'This week':'Week '+P.no.slice(4):P.long}</h1>${stepper(w?'wk':'rpm',can[0],can[1],w?'week':'month')}</div><div class="lbl" style="margin-top:5px">${P.lab}${(w?X.wk===0:X.rpM===MMAX)?' · so far':w?' · 2026':''}</div>
 ${seg2([['week','Weekly'],['month-report','Monthly']],w?'week':'month-report','repkind','margin-top:14px')}`};
const repWords=(P,r)=>`<div class="rcw"><button class="rcv" data-a="cvopen:${P.kind}" aria-label="Open the share cover">${coverHTML(coverOf(P))}</button><div class="sp"><label class="lbl" for="rep-title">Cover title</label><textarea class="rtt ${repVoice(P,'title')}" id="rep-title" rows="3" maxlength="60" aria-label="Cover title">${esc(r.title)}</textarea>${repMark(P,'title')}</div></div>
 <div class="row" style="margin-top:16px"><span class="lbl sp">Keywords · first one on the cover</span>${repMark(P,'kw')}</div>
 <div class="chips" style="margin-top:8px">${r.kw.map((k,i)=>`<button class="tagx ${i?'':'on'}" data-a="repkwx:${i}" aria-label="Remove ${esc(k)}">${esc(k)}${ic('x','style="width:13px;height:13px"')}</button>`).join('')}${r.kw.length<5?`<form class="kwf" data-f="repkw"><input id="repkw" maxlength="18" placeholder="Add a word" autocomplete="off" aria-label="Add a keyword"></form>`:''}</div>
 <div class="row" style="margin-top:18px"><label class="lbl sp" for="rep-sum">Summary</label>${repMark(P,'sum')}</div><textarea class="ink ${repVoice(P,'sum')}" id="rep-sum" rows="5" maxlength="360" style="margin-top:8px">${esc(r.sum)}</textarea>`;
const repHi=(P,r)=>r.hi.length?`<div class="sec"><h2>Highlights</h2>${repMark(P,'hi')}</div><div class="hil">${r.hi.map((h,i)=>{const e=byId(r.hid[i]);return `<div class="hir">${e?`<button data-a="open:${e.id}" aria-label="Open ${esc(e.title)}">${e.img?pf(e.img):tNote(e)}</button>`:''}<textarea class="${e&&!repEd(P,'hi')?voiceOf(e):'ser'}" id="rep-hi-${i}" rows="3" maxlength="150" aria-label="Highlight ${i+1}">${esc(h)}</textarea></div>`}).join('')}</div>`:'';
const repPlaces=P=>{const t=tally(P.es,e=>placeOf(e).replace(/^Home .*/,'Home')).slice(0,4);return t.length?`<div class="sec"><h2>Top places</h2></div><div class="list">${t.map(([p,n],i)=>{const e=P.es.find(x=>x.img&&placeOf(x).startsWith(p));return `<div class="li"><span class="lbl">${i+1}</span>${e?pf(e.img,'width:42px;height:42px;flex:none'):`<span class="ico">${ic('pin')}</span>`}<div class="sp t">${esc(p)}</div><span class="v num">${n}</span></div>`}).join('')}</div>`:''};
const repThemes=(P,prev)=>{const t=tally(P.es,e=>e.cats).slice(0,6),mx=Math.max(1,...t.map(x=>x[1]));return t.length?`<div class="sec"><h2>Themes</h2>${prev?'<span class="lbl">Line: last month</span>':''}</div><div class="thm">${t.map(([c,n],i)=>{const b=prev?prev.filter(e=>e.cats.includes(c)).length:0;return `<div><span class="sm">${c}</span><span class="thx"><i style="width:${n/mx*100}%;--i:${i}"></i>${prev?`<em style="left:${Math.min(100,b/mx*100)}%"></em>`:''}</span><span class="num xs">${n}</span></div>`}).join('')}</div>`:''};
const repPriv=(P,r)=>{const w=P.kind==='w',f=w?'plan':'close';return `<div class="pvb"><div class="row"><span class="ico2">${ic('lock')}</span><div class="sp"><b>Only for you</b><div class="sub xs">Never on the cover, in a post, or read by the Agent</div></div></div>
 <label class="lbl" for="rep-${f}">${w?'Next week':'Closing note'}</label><textarea class="ink" id="rep-${f}" rows="3" maxlength="400" placeholder="${w?'One or two things, kindly sized':'What do you want to remember about '+P.long+'?'}">${esc(f==='close'&&P.key==='m10'?X.issNote:r[f])}</textarea>
 <label class="lbl" for="rep-priv">Private reflection</label><textarea class="ink" id="rep-priv" rows="3" maxlength="600" placeholder="What you would not put on a cover">${esc(r.priv)}</textarea></div>`};
const repGo=P=>`<div class="row" style="margin-top:18px;gap:8px"><button class="btn acc" data-a="cvopen:${P.kind}">${ic('share')}Make the cover</button>${P.kind==='m'&&P.key==='m10'?`<button class="btn line" data-a="go:issue">${ic('book')}Read the issue</button>`:''}</div>`;

/* ---------- P09 Weekly Report ---------- */
const rhythm=P=>{const W=340,L=24,cw=(W-L)/7,y=h=>10+(h-6)/18*132;return `<svg class="rhy" viewBox="0 0 ${W} 172" width="100%" role="group" aria-label="Notes by day and hour">${[6,12,18,24].map(h=>`<line x1="${L}" x2="${W}" y1="${y(h)}" y2="${y(h)}" stroke="var(--line)"/><text x="0" y="${y(h)+3}">${h===24?'12a':h===12?'12p':h>12?h-12+'p':h+'a'}</text>`).join('')}${P.days.map((d,i)=>`<text x="${L+cw*i+cw/2}" y="168" text-anchor="middle">${DAYN[i][0]} ${d.getDate()}</text>`).join('')}${P.es.map((e,i)=>{const d=(dateOf(e).getDay()+6)%7,r=4+Math.sqrt(words(e.body))*1.15;return `<g data-a="open:${e.id}" role="button" tabindex="0" aria-label="${esc(e.title)}, ${e.d} ${e.t}, ${words(e.body)} words" style="--i:${i}"><circle cx="${(L+cw*d+cw/2).toFixed(1)}" cy="${y(hourOf(e)).toFixed(1)}" r="${r.toFixed(1)}" fill="${e.img?dotOf(e.img):'var(--bg)'}" stroke="${e.img?'var(--bg)':'var(--ink)'}" stroke-width="1.5"/></g>`}).join('')}</svg>`};
V['week']=()=>{const P=perOf('w'),r=repOf(P),wd=wordsIn(P.es);
 return `${repHead(P)}
 ${repWords(P,r)}
 <div class="sec"><h2>Writing rhythm</h2><span class="lbl">${wd} words</span></div>
 <div>${P.es.length?rhythm(P):'<p style="margin:0">Seven blank pages. They belong in the book too.</p>'}${P.es.length?`<div class="row sm sub lixk" style="margin:8px 0 0"><span><i class="f" style="background:${dotOf((P.es.find(e=>e.img)||{}).img)}"></i>With a photo, in its colour</span><span><i></i>Words only</span><span>Size: how much you wrote</span></div>`:''}</div>
 ${repThemes(P)}${repPlaces(P)}${repHi(P,r)}${repPriv(P,r)}${repGo(P)}
 ${P.es.length?`<div class="sec"><h2>Every note</h2><span class="lbl">Newest first</span></div><div class="list">${P.es.map(e=>erow(e,', '+e.t)).join('')}</div>`:''}`};

/* ---------- P103 Monthly Report ---------- */
// the month as a contact sheet, in the same cells as the calendar (P05): a photo of the day, a paper cell for words only, a plain number if it was quiet
const dayKey=(M,d)=>MONS[M.m]+' '+d;
const heat=P=>{const M=P.M,rows=Math.ceil((M.first+M.days)/7)*7;
 return `<div class="cg7 lbl">${wkL().map(d=>`<span>${d}</span>`).join('')}</div><div class="cg7 days hmc">${Array.from({length:rows},(_,i)=>{const d=i-M.first+1;if(d<1||d>M.days)return '<span></span>';if(new Date(2026,M.m,d)>TODAY)return `<span class="cd later" style="--i:${i}">${d}</span>`;const l=M.es.filter(e=>e.d===dayKey(M,d)),p=l.find(e=>e.img);return l.length?`<button class="cd ${p?'':'pap'}" style="--i:${i}" data-a="open:${(p||l[0]).id}" aria-label="${dayKey(M,d)}, ${plural(l.length,'note')}">${p?pf(p.img,'','cdp'):''}<span>${d}</span></button>`:`<span class="cd" style="--i:${i}">${d}</span>`}).join('')}</div>
 <p class="lbl" style="margin:12px 0 0">${plural(new Set(M.es.map(e=>e.d)).size,'day')} with a note</p>`};
V['month-report']=()=>{const P=perOf('m'),r=repOf(P),pv0=X.rpM>MMIN?monthOf(X.rpM-1).es:null,df=(a,b)=>!pv0?'':a===b?'same as before':`${Math.abs(a-b)} ${a>b?'more':'fewer'}`,pics=P.es.filter(e=>e.img).slice(0,9);
 return `${repHead(P)}
 <div style="margin-top:20px">${lightStrip(Array.from({length:P.M.days},(_,i)=>dayKey(P.M,i+1)),allE(),`The light of ${P.long}, day by day`)}</div><p class="lbl" style="margin:8px 0 0">Each stripe is one day, in the colours of its photograph.</p>
 ${repWords(P,r)}
 <div class="sec"><h2>The shape of ${P.long}</h2></div>${heat(P)}
 <div class="stats3 rst">${[[P.es.length,'notes',df(P.es.length,pv0?pv0.length:0)],[wordsIn(P.es),'words',df(wordsIn(P.es),pv0?wordsIn(pv0):0)],[photoCount(P.es),'photos',df(photoCount(P.es),pv0?photoCount(pv0):0)]].map(([a,b,c])=>`<div><b>${a}</b><span class="lbl">${b}</span><small>${c}</small></div>`).join('')}</div>
 ${repThemes(P,pv0)}${repPlaces(P)}
 ${pics.length?`<div class="sec"><h2>In pictures</h2></div><div class="mos">${pics.map(e=>`<button data-a="open:${e.id}" aria-label="${esc(e.title)}">${pf(e.img)}</button>`).join('')}</div>`:''}
 ${repHi(P,r)}${repPriv(P,r)}${repGo(P)}`};

/* ---------- P104 Cover Studio ---------- */
const OBJS=[['mag','Magazine'],['env','Letter'],['film','Contact sheet']];
V['cover-studio']=()=>{const P=perOf(X.cv.kind),r=repOf(P),c=coverOf(P),ks=[...new Set([r.img,...P.es.filter(e=>e.img).map(e=>e.img),...(P.es.length<3?['river','ginkgo','oldtown']:[])])];
 return `${backbar(`<button class="lnk" data-a="cvpng">${ic('dl','style="width:15px;height:15px;margin-right:4px"')}Save image</button>`)}<h1 style="margin-top:6px">Cover studio</h1><p class="sub sm" style="margin:6px 0 0">${P.name} report · ${P.lab}. The cover is all that leaves.</p>
 <div class="cvs" id="cvs">${coverHTML(c)}</div>
 <div class="glabel">Frame</div>${framePick(r.fr,'cvframe',r.img)}
 <div class="glabel">Photo</div><div class="rel pcs">${ks.map(k=>`<button class="${k===r.img?'on':''}" data-a="cvimg:${k}" aria-pressed="${k===r.img}" aria-label="Use this photo">${pf(k)}</button>`).join('')}</div>
 <div class="glabel">Send it as</div>${seg2(OBJS,X.cv.obj,'cvobj')}
 <div class="cvl"><div><span class="lbl">On the cover</span>${['Period and masthead','First keyword','Title','First line of the summary','Three counts'].map(t=>`<span class="sm">${ic('check')}${t}</span>`).join('')}</div><div><span class="lbl">Stays here</span>${['Full notes','Plans and reflections','Place names and map','Photo details (EXIF)','Private vault'].map(t=>`<span class="sm sub">${ic('lock')}${t}</span>`).join('')}</div></div>
 <button class="btn acc" id="cvgo" style="margin-top:18px" data-a="cvpub">${ic('send')}Publish</button><button class="btn line" style="margin-top:8px" data-a="${X.cv.kind==='w'?'repjump:week':'repjump:month-report'}">Edit the words</button>`};

// The cover is redrawn inside an SVG at 1080 × 1350 with its photo and fonts packed in, then turned into a PNG.
// It stands in a bare copy of the phone, because the serif, the accent and the theme are variables on .ph.
async function coverPng(){const n=document.createElement('div');n.className='ph'+(ph.classList.contains('dark')?' dark':'');n.lang=ph.lang;n.dir=ph.dir;[...ph.style].filter(k=>k.startsWith('--')).forEach(k=>n.style.setProperty(k,ph.style.getPropertyValue(k)));
 Object.assign(n.style,{position:'static',width:'1080px',height:'1350px',margin:'0',borderRadius:'0',boxShadow:'none',background:'none',overflow:'hidden'});n.appendChild(document.querySelector('#cvs .mcov').cloneNode(true));
 const b64=async u=>{const b=await (await fetch(u)).blob();return new Promise(r=>{const f=new FileReader;f.onload=()=>r(f.result);f.readAsDataURL(b)})};
 for(const i of n.querySelectorAll('img')){i.removeAttribute('onload');i.style.backgroundImage='';i.className='lz ok';if(!/^data:/.test(i.src))i.src=await b64(i.src)}
 let fonts='';try{const l=[...document.querySelectorAll('link[href*="fonts.googleapis.com/css"]')][0];let t=await (await fetch(l.href)).text();const bl=t.match(/\/\* latin \*\/\s*@font-face\s*{[^}]+}/g)||[];for(const x of bl){const u=/url\(([^)]+)\)/.exec(x)[1];fonts+=x.replace(u,await b64(u))}}catch(_){}
 const css=[...document.querySelectorAll('style')].map(s=>s.textContent).join('\n'),xml=new XMLSerializer().serializeToString(n);
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350"><foreignObject width="1080" height="1350"><div xmlns="http://www.w3.org/1999/xhtml" style="width:1080px;height:1350px;font-family:Geist,sans-serif"><style><![CDATA[${fonts}\n${css.replace(/@keyframes[^{]+{(?:[^{}]*{[^{}]*})*[^{}]*}/g,'')}\n.mcov{width:1080px!important;box-shadow:none!important}]]></style>${xml}</div></foreignObject></svg>`;
 const i=new Image;i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);await i.decode();await new Promise(r=>setTimeout(r,120));const c=document.createElement('canvas');c.width=1080;c.height=1350;c.getContext('2d').drawImage(i,0,0);
 return new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(Error('blank')),'image/png'))}

const repActs={
 rpm:n=>{X.rpM=Math.max(MMIN,Math.min(MMAX,X.rpM+ +n));rr()},
 reportm:m=>{X.rpM=+m;go('month-report')},
 repkind:s=>{if(cur()===s)return;S.stack.pop();S.stack.push(s);dir='cut';save();render(true)},
 repjump:s=>{const i=S.stack.lastIndexOf(s);if(i>=0){S.stack=S.stack.slice(0,i+1);dir='pop';keepTop=true;save();render(true)}else go(s)},
 repundo:f=>{const P=perOf(repKind()),o={...X.rep[P.key]};delete o[f];X.rep={...X.rep,[P.key]:o};rr();toast('Back to the draft')},
 repkwx:i=>{const P=perOf(repKind()),k=repOf(P).kw.slice();k.splice(+i,1);repSet(P,'kw',k);rr()},
 cvopen:k=>{X.cv={...X.cv,kind:k};go('cover-studio')},
 cvframe:k=>{repSet(perOf(X.cv.kind),'fr',k);rr()},
 cvimg:k=>{repSet(perOf(X.cv.kind),'img',k);rr()},
 cvobj:k=>{X.cv={...X.cv,obj:k};rr()},
 cvpub:()=>{const P=perOf(X.cv.kind),c=coverOf(P);islSend({cover:c,obj:X.cv.obj,from:document.querySelector('#cvs .mcov'),pics:P.es.filter(e=>e.img).map(e=>e.img)})},
 cvpng:async()=>{toast('Drawing the cover…');try{const b=await coverPng(),a=document.createElement('a'),P=perOf(X.cv.kind);a.href=URL.createObjectURL(b);a.download=`lumina-${P.key}.png`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast('Cover saved as an image')}catch(_){toast(location.protocol==='file:'?'This browser blocks image export from a file. Open it through the preview server':'The image could not be drawn here')}},
 pcframe:k=>{X.pcf=k;X.pc.flip=false;rr()},
 issframe:k=>{X.issF=k;rr();issGo(0)}};
ph.addEventListener('input',e=>{const id=e.target.id||'';if(!/^rep-/.test(id))return;const P=perOf(repKind()),v=e.target.value;let f=id.slice(4);
 if(/^hi-/.test(f)){const h=repOf(P).hi.slice();h[+f.slice(3)]=v;f='hi';repSet(P,f,h)}else repSet(P,f,v);
 // the field itself is never redrawn while you type: it changes voice, and its mark is renewed beside it
 if(e.target.classList.contains('gs'))e.target.classList.replace('gs','ser');
 const sc=ph.querySelector('.scr:not(.leave)'),mk=()=>sc&&sc.querySelector(`.rmk[data-f="${f}"]`),m=mk();if(m&&!m.querySelector('button')){m.outerHTML=repMark(P,f);fxPlay(mk(),'fx-on')}
 const c=coverOf(P);['title','sum'].forEach(k=>ph.querySelectorAll(`[data-cv="${k}"]`).forEach(n=>n.textContent=c[k]));
 const s=document.getElementById('repsv');if(s){s.textContent='Saved';clearTimeout(repSet.h);repSet.h=setTimeout(()=>{s.textContent='Saves as you type'},1600)}});
ph.addEventListener('submit',e=>{if(!e.target.matches('[data-f="repkw"]'))return;e.preventDefault();const P=perOf(repKind()),i=document.getElementById('repkw'),v=i.value.trim().replace(/^#/,''),k=repOf(P).kw;if(!v||k.includes(v)){nope('repkw');return}repSet(P,'kw',[...k,v]);rr();const n=document.getElementById('repkw');n&&n.focus()});
