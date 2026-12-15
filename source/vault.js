/* ================= private vault (P105, P106) =================
   Encrypted for real with the browser's own WebCrypto: passcode -> PBKDF2 -> AES-GCM, one random iv per save.
   The key and everything opened with it live only in the variables below. Never copy them into S or X (those are saved as plain text).
   One store per account: localStorage "lumina-vault:<account>" holds salt, a check value and ciphertext, nothing readable. */
const VSUB=globalThis.crypto&&crypto.subtle,VIT=310000,VP='lumina-vault:';
let vKey=null,vItems=null,vStage='',vPin='',vFirst='',vMsg='',vBusy=false,vSel=null,vCat='all',vShow={},vDel=null,vTimer=0,vPicking=false,vGen=0;
const vMem={}; // session-only fallback when the browser has no WebCrypto
const b64=u=>{let s='';new Uint8Array(u).forEach(c=>s+=String.fromCharCode(c));return btoa(s)},ub64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const vRead=()=>{if(!VSUB)return vMem[S.who]||null;try{return JSON.parse(localStorage.getItem(VP+S.who)||'null')}catch(e){return null}};
const vWrite=r=>{if(!VSUB){vMem[S.who]=r;return true}try{localStorage.setItem(VP+S.who,JSON.stringify(r));return true}catch(e){return false}};
const vAny=()=>Object.keys(vMem).length>0||Object.keys(localStorage).some(k=>k.startsWith(VP));
function vLock(){if(!vKey&&!vPin&&!vFirst&&!vStage)return;vGen++;vKey=vItems=vSel=vDel=null;vPin=vFirst=vStage=vMsg='';vShow={};vBusy=false;clearTimeout(vTimer)}
function vWipeAll(){vLock();Object.keys(vMem).forEach(k=>delete vMem[k]);Object.keys(localStorage).filter(k=>k.startsWith(VP)).forEach(k=>localStorage.removeItem(k))}
const vEnc=async(key,id,o)=>{if(!VSUB)return{id,iv:'',ct:JSON.stringify(o)};const iv=crypto.getRandomValues(new Uint8Array(12)),ct=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:new TextEncoder().encode(id)},key,new TextEncoder().encode(JSON.stringify(o)));return{id,iv:b64(iv),ct:b64(ct)}};
const vDec=async(key,r)=>JSON.parse(VSUB?new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:ub64(r.iv),additionalData:new TextEncoder().encode(r.id)},key,ub64(r.ct))):r.ct);
const vDerive=async(pin,salt)=>{if(!VSUB)return{pin};const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pin),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:ub64(salt),iterations:VIT},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])};

const VK={note:['Notes','text'],photo:['Photos','img'],id:['IDs','user'],health:['Health','pulse'],place:['Places','pin']};
// [label, value, hidden until revealed]
const VSEED=()=>[
 {k:'id',t:'Passport (sample)',f:[['Number','X00000042',1],['Name','Alex Rivera',0],['Expires','12 Mar 2031',0]],b:''},
 {k:'id',t:'Health insurance card (sample)',f:[['Member no.','SAMPLE-884-201',1],['Group','LA-0001',1]],b:'Bring this one to the clinic on Linden Street.'},
 {k:'note',t:'What I did not say on the phone',f:[],b:'She asked if I was all right and I said yes too quickly. I will tell her in the letter, not on a call.'},
 {k:'health',t:'Blood test, 4 November (sample)',f:[['Ferritin','22 µg/L',1],['Vitamin D','41 nmol/L',1]],b:'A little low. Repeat in January.'},
 {k:'place',t:'The bench',f:[['Where','North Park, behind the glasshouse',1]],b:'Nobody else needs to know about this one.'},
 {k:'photo',t:'Grandma’s handwriting',f:[],img:'desk',b:'The last page of the recipe book.'}];
async function vCreate(pin){const g=++vGen,salt=VSUB?b64(crypto.getRandomValues(new Uint8Array(16))):'',key=await vDerive(pin,salt),items=VSEED().map((o,i)=>({...o,id:'v'+i,at:'Nov '+(4+i*2)})),r={v:1,salt,it:VIT,chk:await vEnc(key,'chk',{ok:1}),items:[],n:0,until:0,...(VSUB?{}:{pin})};for(const o of items)r.items.push(await vEnc(key,o.id,o));if(g!==vGen)return;
 if(!vWrite(r)){vMsg='This browser’s storage is full';return}vKey=key;vItems=items;vStage=vPin=vFirst=vMsg='';vTouch()}
async function vOpen(pin){const g=++vGen,r=vRead(),key=await vDerive(pin,r.salt);let ok=false;try{ok=VSUB?(await vDec(key,r.chk)).ok===1:r.pin===pin}catch(e){}
 if(g!==vGen)return;if(!ok){r.n=(r.n||0)+1;if(r.n>=3)r.until=Date.now()+5000*2**Math.min(r.n-3,6);vWrite(r);vPin='';vMsg=r.n>=3?'':'That is not the passcode';return}
 const l=[];for(const q of r.items)l.push(await vDec(key,q));if(g!==vGen)return;r.n=0;r.until=0;vWrite(r);vKey=key;vItems=l;vPin=vStage=vMsg='';vTouch()}
// one save at a time, so a slow older save can never land on top of a newer one
let vQ=Promise.resolve();
const vPut=o=>vQ=vQ.catch(()=>{}).then(async()=>{const g=vGen;if(!vKey)return false;const q=await vEnc(vKey,o.id,o);if(g!==vGen)return false;const r=vRead(),i=r.items.findIndex(x=>x.id===o.id);i<0?r.items.unshift(q):r.items[i]=q;return vWrite(r)});
// any touch restarts the clock; when it runs out the key is dropped
function vTouch(){clearTimeout(vTimer);if(vKey)vTimer=setTimeout(vAway,X.vauto*1000)}
function vAway(){if(!vKey)return;const on=/^vault/.test(cur());vLock();if(on){S.stack=S.stack.filter(s=>s!=='vault-item');if(cur()!=='vault')S.stack.push('vault');save();render();toast('Vault locked')}}
['pointerdown','keydown','input'].forEach(t=>document.addEventListener(t,()=>vKey&&vTouch(),{passive:true}));
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!vPicking)vAway()});

const vDots=()=>`<div class="vdots ${vBusy?'busy':''}" id="vdots" role="status" aria-label="${vPin.length} of 6 digits">${[0,1,2,3,4,5].map(i=>`<i class="${i<vPin.length?'on':''}"></i>`).join('')}</div>`;
const vWait=()=>{const r=vRead();return r?Math.max(0,Math.ceil(((r.until||0)-Date.now())/1000)):0};
const vPad=(t,d)=>{const w=vStage?0:vWait();return `${backbar('')}<div class="vpad"><span class="vseal ${vBusy?'busy':''}">${ic('lock')}</span><h1>${t}</h1><p class="sub sm" id="vmsg">${w?`Too many tries. Wait ${w} s`:vMsg||d}</p>${vDots()}
 <div class="vkeys ${w?'off':''}">${[1,2,3,4,5,6,7,8,9,'',0,'del'].map(k=>k===''?'<span></span>':`<button data-a="vk:${k}" ${w||vBusy?'disabled':''} aria-label="${k==='del'?'Delete':k}">${k==='del'?ic('left'):k}</button>`).join('')}</div></div>`};
const vMask=s=>s.replace(/[^\s-]/g,(c,i)=>i<s.length-2?'•':c);

/* ---------- P105 ---------- */
V['vault']=()=>{const r=vRead();
 if(vStage==='new')return vPad('Choose a passcode','Six digits. It cannot be recovered, by anyone.');
 if(vStage==='again')return vPad('Once more','So a slip of the thumb does not lock you out.');
 if(!r)return `${backbar()}<div class="vintro"><span class="vseal">${ic('lock')}</span><h1>Private vault</h1><p class="sub">A drawer with its own key, for the few things that should not sit beside the rest of your journal.</p></div>
 <div class="list tobl" style="margin-top:20px">${[[tCard(),'IDs and cards','Numbers stay covered until you lift them'],[tPrint(['desk','tulips']),'Notes and photos','Not in search, reports or your atlas'],[tPulse(),'Health and place records','Not read by the Agent or any model']].map(([i,t,d])=>`<div class="li">${i}<div class="sp"><div class="t">${t}</div><div class="d">${d}</div></div></div>`).join('')}</div>
 <button class="btn acc" style="margin-top:18px" data-a="vstart">Create the vault</button>
 <p class="sub xs" style="margin:14px 4px 0">${VSUB?'Encrypted in this browser with AES-256. A six-digit passcode keeps out someone holding your phone; it would not stop an expert with a copy of the file. This is a prototype, so use made-up details.':'This browser cannot encrypt, so the vault lasts only until the page closes.'}</p>`;
 if(!vKey){const w=vWait();if(w)setTimeout(()=>{if(cur()==='vault'&&!vKey&&!vStage)render()},1000);return vPad('Vault is locked',`${plural(r.items.length,'item')} inside`)}
 const l=vItems.filter(o=>vCat==='all'||o.k===vCat),cloud=X.vcloud&&r.items[0];
 return `${backbar(`<button class="btn sm" data-a="vlock">${ic('lock','style="width:14px;height:14px"')}Lock now</button>`)}<h1 style="margin-top:6px">Private vault</h1><p class="sub sm" style="margin:6px 0 0">Open. Locks when you leave, or after ${X.vauto<60?X.vauto+' seconds':plural(X.vauto/60,'minute')} without a touch.</p>
 <div class="cats" style="margin-top:14px">${[['all','All'],...Object.entries(VK).map(([k,v])=>[k,v[0]])].map(([k,n])=>`<button class="${vCat===k?'on':''}" data-a="vcat:${k}">${n}<span class="c">${k==='all'?vItems.length:vItems.filter(o=>o.k===k).length}</span></button>`).join('')}</div>
 ${l.length?`<div class="list tobl" style="margin-top:12px">${l.map(o=>`<button class="li" data-a="vopen:${o.id}">${o.img?`<span class="pf" style="width:42px;height:42px;border-radius:12px;flex:none">${pim(o.img,'s')}</span>`:`${tVault[o.k]()}`}<div class="sp"><div class="t">${esc(o.t)||'Untitled'}</div><div class="d">${o.f.length?`<span class="num">${esc(vMask(o.f[0][1]))||'Empty'}</span>`:VK[o.k][0]}</div></div><span class="chev">${ic('right')}</span></button>`).join('')}</div>`:'<div class="empty">Nothing of this kind yet.</div>'}
 <div class="glabel">Put something away</div><div class="vadd">${Object.entries(VK).map(([k,[n,i]])=>`<button data-a="vadd:${k}">${tVault[k]()}<span>${n.replace(/s$/,'')}</span></button>`).join('')}</div><input type="file" id="vf" accept="image/*" hidden>
 <div class="sec"><h2>Who cannot see in</h2></div><div class="vno">${['Personal Agent','AI models','Search','Reports & covers','Community','Exports','Other accounts'].map(t=>`<span>${ic('lock')}${esc(t)}</span>`).join('')}</div>
 <div class="glabel">Lock after</div>${seg2([['30','30 s'],['60','1 min'],['300','5 min']],String(X.vauto),'vauto')}
 <div class="list" style="margin-top:12px"><div class="li"><span class="ico">${ic('cloud')}</span><div class="sp"><div class="t">Encrypted cloud copy</div><div class="d">${X.vcloud?'Only scrambled text would leave. The key does not.':'Off. The vault is only in this browser'}</div></div>${tg(X.vcloud,'vcloud','Encrypted cloud copy')}</div></div>
 ${cloud?`<div class="vct"><div class="row lbl"><span class="sp">ALL THE CLOUD WOULD HOLD</span>SIMULATED</div><code>${esc(cloud.ct.slice(0,132))}…</code></div>`:''}
 <button class="signout" style="margin-top:20px" data-a="vwipe">${vDel==='all'?'Tap again. This cannot be undone':'Erase the vault'}</button>`};

/* ---------- P106 ---------- */
V['vault-item']=()=>{const o=vItems&&vItems.find(x=>x.id===vSel);if(!o)return V['vault']();const cov=o.f.some(f=>f[2]);
 return `${backbar(`<span class="lbl" id="vsv">${ic('lock','style="width:12px;height:12px;vertical-align:-2px;margin-right:4px"')}ENCRYPTED</span>`,'Vault')}
 <div class="lbl" style="margin-top:8px">${VK[o.k][0].toUpperCase()} · ADDED ${esc((o.at||'').toUpperCase())}</div>
 <input class="ttlin" id="vt" value="${esc(o.t)}" maxlength="60" placeholder="Name it" aria-label="Name" autocomplete="off">
 ${o.img?`<div class="pf" style="height:280px;border-radius:20px;margin-top:12px">${pim(o.img)}</div>`:''}
 ${o.f.length?`<div class="card vcard2"><div class="row"><span class="lbl sp">DETAILS</span>${cov?`<button class="lnk" data-a="vshow">${ic(vShow.on?'eyeoff':'eye','style="width:15px;height:15px;margin-right:4px"')}${vShow.on?'Cover':'Reveal for 10 s'}</button>`:''}</div>${o.f.map(([n,v,h],i)=>`<label class="vfd"><span class="lbl">${esc(n.toUpperCase())}</span>${h&&!vShow.on&&v?`<span class="num vmk">${esc(vMask(v))}</span>`:`<input class="num" id="vf-${i}" value="${esc(v)}" maxlength="60" placeholder="Made-up details only" autocomplete="off" aria-label="${esc(n)}">`}</label>`).join('')}</div>`:''}
 <textarea class="ink" id="vb" rows="${o.k==='note'?9:4}" maxlength="2000" style="margin-top:14px" placeholder="${o.k==='note'?'Write here. Nobody else reads this.':'A note to yourself'}" aria-label="Note">${esc(o.b)}</textarea>
 <div class="warnb vsafe">${ic('shield')}<span>The Agent, search and reports do not know this exists.</span></div>
 <button class="delb ${vDel===o.id?'ask':''}" style="margin:18px auto 0" data-a="vdel">${ic('trash')}${vDel===o.id?'Tap again to delete for good':'Delete'}</button>`};

const vShake=()=>{const n=document.getElementById('vdots');if(n)fxPlay(n,'fx-nope')};
const vaultActs={
 vstart:()=>{vStage='new';vPin=vMsg='';render()},
 vk:async k=>{if(vBusy||(!vStage&&vWait()))return;if(k==='del')vPin=vPin.slice(0,-1);else if(vPin.length<6)vPin+=k;
  const d=document.getElementById('vdots');d&&[...d.children].forEach((n,i)=>n.classList.toggle('on',i<vPin.length));if(vMsg){vMsg='';const m=document.getElementById('vmsg');if(m)m.textContent=vStage==='again'?'So a slip of the thumb does not lock you out.':vStage?'Six digits. It cannot be recovered, by anyone.':''}
  if(vPin.length<6)return;const pin=vPin;
  if(vStage==='new'){vFirst=pin;vPin='';vStage='again';setTimeout(render,RM()?0:160);return}
  if(vStage==='again'&&pin!==vFirst){vStage='new';vPin=vFirst='';vMsg='Those two did not match. Start again';render();vShake();return}
  const g=vGen;vBusy=true;d&&d.classList.add('busy');if(vStage==='again')await vCreate(pin);else await vOpen(pin);if(!/^vault/.test(cur())){vBusy=false;vLock();return}if(g+1!==vGen)return;vBusy=false;vPin='';render();if(!vKey)vShake()},
 vlock:()=>{vLock();render();toast('Vault locked')},
 vcat:c=>{vCat=c;render()},
 vopen:id=>{vSel=id;vShow={};vDel=null;go('vault-item')},
 vadd:async k=>{if(k==='photo'){vPicking=true;document.getElementById('vf').click();setTimeout(()=>{vPicking=false},60000);return}const o={id:'v'+Date.now(),k,t:'',b:'',f:k==='id'?[['Number','',1],['Expires','',0]]:k==='health'?[['Result','',1]]:k==='place'?[['Where','',1]]:[],at:dkey(TODAY)};vItems.unshift(o);if(!await vPut(o)){if(!vItems)return;vItems.shift();toast('This browser’s storage is full');return}vaultActs.vopen(o.id);setTimeout(()=>{const n=document.getElementById('vt');n&&n.focus()},500)},
 vshow:()=>{clearTimeout(vaultActs.h);vShow={on:!vShow.on};render();if(vShow.on)vaultActs.h=setTimeout(()=>{if(vShow.on){vShow={};if(cur()==='vault-item'&&vKey)render()}},10000)},
 vdel:()=>{const id=vSel;if(vDel!==id){vDel=id;render();setTimeout(()=>{if(vDel===id){vDel=null;if(cur()==='vault-item'&&vKey)render()}},3200);return}vDel=null;const r=vRead();r.items=r.items.filter(q=>q.id!==id);vWrite(r);vItems=vItems.filter(o=>o.id!==id);back();toast('Deleted')},
 vwipe:()=>{if(vDel!=='all'){vDel='all';render();setTimeout(()=>{if(vDel==='all'){vDel=null;if(cur()==='vault'&&vKey)render()}},3200);return}delete vMem[S.who];localStorage.removeItem(VP+S.who);X.vcloud=false;vLock();rr();toast('Vault erased')},
 vauto:n=>{X.vauto=+n;rr();vTouch()},
 vcloud:()=>{X.vcloud=!X.vcloud;rr()}};
let vSaveT=0;
ph.addEventListener('input',e=>{const id=e.target.id||'';if(cur()!=='vault-item'||!vKey||!/^v(t|b|f-\d+)$/.test(id))return;const o=vItems.find(x=>x.id===vSel);if(!o)return;if(id==='vt')o.t=e.target.value;else if(id==='vb')o.b=e.target.value;else o.f[+id.slice(3)][1]=e.target.value;
 vPut(o).then(ok=>{const s=document.getElementById('vsv');if(s&&vKey){s.lastChild.textContent=ok?'SAVED, ENCRYPTED':'STORAGE IS FULL';clearTimeout(vSaveT);vSaveT=setTimeout(()=>{if(s.isConnected)s.lastChild.textContent='ENCRYPTED'},1600)}})});
ph.addEventListener('change',async e=>{if(e.target.id!=='vf')return;vPicking=false;if(!e.target.files[0]||!vKey)return;try{const img=await shrink(e.target.files[0]);if(!vKey)return;const o={id:'v'+Date.now(),k:'photo',t:'',b:'',f:[],img,at:dkey(TODAY)};vItems.unshift(o);if(!await vPut(o)){if(!vItems)return;vItems.shift();toast('This browser’s storage is full, so the photo was not added');return}vaultActs.vopen(o.id)}catch(_){toast('That file could not be read as a photo')}});
addEventListener('keydown',e=>{if(!/^vault/.test(cur())||vKey||(!vStage&&!vRead())||e.target.matches('input,textarea')||e.ctrlKey||e.metaKey||e.altKey)return;if(/^\d$/.test(e.key)){e.preventDefault();vaultActs.vk(e.key)}else if(e.key==='Backspace'){e.preventDefault();vaultActs.vk('del')}});
