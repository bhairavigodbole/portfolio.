/* ===== EDIT YOUR CONTENT HERE ===== */
const PROJECTS=[
 {t:'3TFlow',tag:'Enterprise Platform',y:'2026',role:'UI/UX Design Intern',tools:'Figma',res:'An enterprise platform for client service and operations at SSK Technologies.',img:'assets/ssk-dashboard.jpg',bg:'#0a57ff',fg:'#ffffff'},
 {t:'Coniq',tag:'Web Platform',y:'2025',role:'UI/UX Design',tools:'Figma',res:'A marketplace dashboard for discovering and booking medical device demos.',img:'assets/coniq.png',bg:'#f4f6fb',fg:'#1f0005',pins:[{x:36,y:35,t:'Summary cards: explain why you put these four numbers first.'},{x:12,y:55,t:'Navigation: explain your sidebar decisions here.'},{x:78,y:60,t:'Upcoming demos: describe how users scan and act on this list.'}]},
 {t:'Aayu',tag:'Mobile App',y:'2026',role:'UX Researcher · UI Designer',tools:'',res:'Connecting caregivers and families for trusted elderly care.',img:'assets/aayu-cover.jpg',bg:'#001bc4',fg:'#ffffff'},
 {t:'Svayaa',tag:'Mobile App',y:'2025',role:'User Research · Concept Design',tools:'Figma, Adobe Illustrator',res:'Rethinking emotional care in pregnancy and postpartum.',img:'assets/svayaa-cover.jpg',bg:'#f44b5e',fg:'#ffffff'}];
const FEEDBACK=[
 ['Try writing: “The Aayu research felt so real. I loved the caregiver journey.”','Example · name a project you liked'],
 ['Try writing: “The Coniq iceberg made a complex problem easy to follow.”','Example · say what stood out'],
 ['Try writing: “Would love to chat about a UX internship at our team.”','Example · recruiters, say hi'],
 ['Try writing: “Could the Svayaa onboarding be even calmer? Here is an idea…”','Example · share a suggestion']];
/* Paste your Web3Forms access key between the quotes (see README). */
const CONFIG={key:'002f0c03-1852-4cfb-8872-0185859f9265'};
const STICKERS=['❤️','🔥','👏','✨','😍','💡'],COL=['#ffe27a','#ccff33','#ffb6c8','#f3f1ee','#b9d7ff'],
 NOTECOL=['#ffe27a','#ccff33','#ffb6c8','#b9d7ff','#ffc58a','#c9b6ff','#a8f0c6','#f3f1ee'],
 PENCOL=['#ccff33','#ff4d6d','#ffd23f','#4dc3ff','#f3f1ee','#1f0005'],PENW=[3,6,12];
/* ================================== */
const $=s=>document.querySelector(s),cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const STAR='<svg viewBox="0 0 24 24"><path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z"/></svg>';
const HEART='<svg viewBox="0 0 24 24" stroke-linejoin="round"><path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/></svg>';
$('#track').innerHTML=Array(8).fill(['Research','Strategy','Interactions','Systems'].map(w=>`<span>${STAR}${w}</span>`).join('')).join('');
let S={items:[],paths:[],liked:{}};try{Object.assign(S,JSON.parse(localStorage.getItem('board-v2'))||{})}catch(e){}
let B=null;
const save=()=>{B=null;try{localStorage.setItem('board-v2',JSON.stringify(S))}catch(e){}};
/* ---------- build the board ---------- */
const SECS={hello:{x:0,y:0,w:780,h:560,t:'About me'},work:{x:860,y:0,w:1730,h:560,t:'Selected work · 4 projects'},
 contact:{x:0,y:640,w:780,h:440,t:'Say hello'},fb:{x:860,y:640,w:1730,h:440,t:'Visitor book'}};
const sec=(id,h)=>{const s=SECS[id];return `<div class="sec" id="${id}" style="left:${s.x}px;top:${s.y}px;width:${s.w}px;height:${s.h}px"><span class="lab">${s.t}</span>${h}</div>`};
const sn=(h,p,sm,x,y,c,r)=>`<div class="sn" style="left:${x}px;top:${y}px;--c:${c};--r:${r}deg">${h?`<h5>${h}</h5>`:''}${p}${sm?`<small>${sm}</small>`:''}</div>`;
const layer=p=>p.img?`background-image:url(${p.img})`:`background:${p.bg};color:${p.fg}`;
const card=(p,i)=>`<article class="pcard" data-i="${i}" style="left:${40+430*i}px;top:70px"><div class="stack"><i class="s2" style="${layer(p)}"></i><i class="s1" style="${layer(p)}"></i><div class="s0" style="${layer(p)}">${p.img?'':`<em>${p.tag}</em><b>0${i+1}</b>`}</div></div><div class="info"><small>${p.tag} · ${p.y}</small><h3>${p.t}</h3><p>${p.res}</p><span class="go">View case study →</span></div><button class="like${S.liked[i]?' liked':''}" data-i="${i}" aria-label="Like ${p.t}">${HEART}</button></article>`;
const skills=[['Research','Understanding people first'],['Strategy','Turning insight into direction'],['Interactions','Details that feel effortless'],['Systems','Consistency that scales']];
const conn=[0,1,2].map(i=>{const x=40+430*i+360;return `<path d="M${x+6} 190C${x+26} 160 ${x+44} 160 ${x+64} 190" marker-end="url(#ar)"/>`}).join('');
const world=$('#world');
world.innerHTML=
 sec('hello',`<img class="portrait" src="assets/portrait.png" alt=""><h2 class="big">I design experiences that feel like they were made <em>just for you.</em></h2><div class="abt-skills"><div class="abt-row"><b>Tools</b><div class="abt-chips tools"><span>Figma</span><span>Adobe Illustrator</span><span>Claude</span><span>Grok</span><span>Lovable</span><span>Figma Make</span></div></div><div class="abt-row"><b>Design skills</b><div class="abt-chips"><span>Wireframing</span><span>Prototyping</span><span>User Flows</span><span>Design Systems</span></div></div><div class="abt-row"><b>Soft skills</b><div class="abt-chips"><span>Cross-functional Communication</span><span>Agile Collaboration</span><span>Problem Solving</span></div></div></div>`+skills.map((s,i)=>sn(s[0],s[1],'',40+i*178,350,COL[i],[-3,2,-2,3][i])).join('').replace(/width:210px/g,''))+
 sec('work',`<svg class="conn" width="1730" height="560"><defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M1 1L9 5L1 9" fill="none" stroke="currentColor" stroke-width="2" style="stroke:var(--accent)"/></marker></defs>${conn}</svg>`+PROJECTS.map(card).join(''))+
 sec('contact',`<h2 class="cta">Let’s make something together.</h2><div class="ctas"><a class="cta2" href="https://mail.google.com/mail/?view=cm&fs=1&to=bhairavigodbole@gmail.com" target="_blank" rel="noopener">Say hello →</a><a class="cta2 alt" href="https://www.linkedin.com/in/bhairavi-godbole-39669425b/" target="_blank" rel="noopener">LinkedIn ↗</a><a class="cta2 alt" href="assets/Bhairavi-Godbole-CV.pdf" download="Bhairavi-Godbole-CV.pdf">Download CV ↓</a></div>`)+
 sec('fb',FEEDBACK.map((f,i)=>sn('',f[0],f[1],40+i*275,70,COL[(i+1)%5],[-2.5,2,-1.5,2.5][i])).join('')+`<div class="hintcard"><b>Your turn.</b> Pick the sticky note tool (N) and click anywhere on the board to leave feedback. Press Send: it lands in my inbox and joins this wall. Drop a ❤️ with the sticker tool (S) on any project you like.</div>`)+
 `<svg id="ink"></svg>`;
document.querySelectorAll('#hello .sn').forEach(n=>n.style.width='168px');
$('#chips').innerHTML=[['↑ Intro','top'],['About','hello'],['Work','work'],['Visitor book','fb'],['Contact','contact'],['Show all','all']].map(c=>`<button class="chip" data-go="${c[1]}">${c[0]}</button>`).join('');
/* ---------- user items (notes, stickers, drawings) ---------- */
const ink=$('#ink');
function mk(it){const el=document.createElement('div');el.dataset.id=it.id;
 if(it.k==='s'){el.className='stamp';el.textContent=it.e;el.style.cssText=`left:${it.x}px;top:${it.y}px;--r:${it.r}deg`}
 else{el.className='sn user';el.style.cssText=`left:${it.x}px;top:${it.y}px;--c:${it.c};--r:${it.r}deg`;
  el.innerHTML='<div class="grip"><button class="cc" title="Change color">●</button><button class="x" title="Delete">×</button></div><div class="tx" contenteditable="true" data-ph="Type your feedback… (Ctrl+Enter to send)"></div><div class="sendrow"><input class="nm" placeholder="Name (optional)" maxlength="40"><button class="send">Send</button></div>';
  const tx=el.querySelector('.tx');tx.textContent=it.t||'';tx.oninput=()=>{it.t=tx.innerText;save()};
  const btn=el.querySelector('.send'),nm=el.querySelector('.nm');
  btn.title='Send  (Ctrl/⌘ + Enter)';tx.onkeydown=e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();btn.click()}};nm.onkeydown=tx.onkeydown;
  btn.onclick=async()=>{const txt=(it.t||'').trim();if(txt.length<3){btn.textContent='Write first';setTimeout(()=>btn.textContent='Send',1500);return}
   if(CONFIG.key.startsWith('PASTE')){btn.textContent='No key set';console.warn('Add your Web3Forms access key in board.js (CONFIG.key).');return}
   const now=Date.now();S.sentAt=(S.sentAt||[]).filter(t=>now-t<864e5);if(S.sentAt.length>=5){btn.textContent='Limit reached';return}
   btn.disabled=true;btn.textContent='Sending…';
   try{const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
     body:JSON.stringify({access_key:CONFIG.key,subject:'New feedback on your portfolio board',from_name:'Portfolio board',name:nm.value.trim()||'Anonymous',message:txt,about:about(it),botcheck:''})});
    const j=await r.json();if(!j.success)throw 0;it.sent=true;S.sentAt.push(now);lock(el,tx);shelve(it,el)}
   catch(e){btn.disabled=false;btn.textContent='Try again'}};
  el.querySelector('.x').onclick=()=>rm(it,el);el.querySelector('.cc').onclick=()=>{it.c=NOTECOL[(NOTECOL.indexOf(it.c)+1)%NOTECOL.length];el.style.setProperty('--c',it.c);save()}
  if(it.sent)lock(el,tx)}
 world.appendChild(el);return el}
function lock(el,tx){tx.contentEditable='false';el.classList.add('sent');el.querySelector('.sendrow').innerHTML='<span class="ok">✓ Sent. Thank you!</span>';const cc=el.querySelector('.cc');if(cc)cc.remove()}
function about(it){const cx=it.x+105,cy=it.y+80;let best=null,bd=1e9;PROJECTS.forEach((p,i)=>{const x=SECS.work.x+40+430*i+180,y=SECS.work.y+260,d=Math.hypot(cx-x,cy-y);if(d<bd){bd=d;best=p.t}});return bd<420?'Near project: '+best:'General feedback'}
const rm=(it,el)=>{S.items=S.items.filter(i=>i!==it);el.remove();grow();save()};
/* Visitor book grows to fit the notes inside it */
function dims(ex){const f=SECS.fb;let w=1730,h=440;S.items.forEach(i=>{if(i!==ex&&i.k==='n'&&i.book){w=Math.max(w,i.x-f.x+260);h=Math.max(h,i.y-f.y+290)}});return{w,h}}
function grow(){const d=dims(null),f=SECS.fb;f.w=d.w;f.h=d.h;B=null;const el=document.getElementById('fb');if(el){el.style.width=d.w+'px';el.style.height=d.h+'px'}}
function touch(it){const f=SECS.fb,d=dims(it),cx=it.x+105-f.x,cy=it.y+70-f.y;it.book=cx>0&&cx<d.w&&cy>0&&cy<d.h;grow();save()}
function shelve(it,el){const f=SECS.fb;let moved=false;
 if(!it.book){const n=S.items.filter(i=>i.book&&i!==it).length;it.x=f.x+40+(n%6)*275;it.y=f.y+320+Math.floor(n/6)*260;it.book=true;moved=true;
  el.classList.add('glide');el.style.left=it.x+'px';el.style.top=it.y+'px';setTimeout(()=>el.classList.remove('glide'),900)}
 grow();save();if(moved)setTimeout(()=>fly('fb'),350)}
const drawPath=o=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',typeof o==='string'?o:o.d);if(o.c){p.style.stroke=o.c;p.style.strokeWidth=o.w}ink.appendChild(p);return p};
S.items.forEach(mk);S.paths.forEach(drawPath);grow();
/* ---------- camera ---------- */
const bd=$('#board'),cam={x:0,y:0,z:1},tg={x:0,y:0,z:1};
/* the canvas is only as big as the content: zoom-out stops when it fills the screen, panning stops at the edges */
function bounds(){const v=Object.values(SECS);let x0=0,y0=0,x1=Math.max(...v.map(s=>s.x+s.w)),y1=Math.max(...v.map(s=>s.y+s.h));
 S.items.forEach(i=>{x0=Math.min(x0,i.x-30);y0=Math.min(y0,i.y-30);x1=Math.max(x1,i.x+(i.k==='n'?240:40));y1=Math.max(y1,i.y+(i.k==='n'?260:40))});
 S.paths.forEach(p=>{const n=(typeof p==='string'?p:p.d).match(/-?\d+/g)||[];for(let k=0;k<n.length-1;k+=2){x0=Math.min(x0,+n[k]-10);x1=Math.max(x1,+n[k]+10);y0=Math.min(y0,+n[k+1]-10);y1=Math.max(y1,+n[k+1]+10)}});
 return{x:x0-30,y:y0-30,w:x1-x0+60,h:y1-y0+60}}
const bnd=()=>B||(B=bounds());
const minZ=()=>{const d=bnd();return cl(Math.min((innerWidth-60)/d.w,(innerHeight-200)/d.h),.12,1.4)};
function clampCam(t){const d=bnd(),W=innerWidth,H=innerHeight,M=100,T=80,Bm=120;t.z=cl(t.z,minZ(),2.2);const cw=d.w*t.z,ch=d.h*t.z;
 t.x=cw+2*M<=W?(W-cw)/2-d.x*t.z:cl(t.x,W-M-(d.x+d.w)*t.z,M-d.x*t.z);
 t.y=ch+T+Bm<=H?T+(H-T-Bm-ch)/2-d.y*t.z:cl(t.y,H-Bm-(d.y+d.h)*t.z,T-d.y*t.z)}
const rect=id=>{if(id==='all')return bnd();if(false){const v=Object.values(SECS);return{x:-50,y:-50,w:Math.max(...v.map(s=>s.x+s.w))+100,h:Math.max(...v.map(s=>s.y+s.h))+100}}const s=SECS[id];return{x:s.x-30,y:s.y-50,w:s.w+60,h:s.h+90}};
function fly(id,now){const r=rect(id);const nar=innerWidth<700;tg.z=cl(Math.min((innerWidth-(nar?36:100))/r.w,(innerHeight-(nar?150:210))/r.h),minZ(),1.4);
 tg.x=innerWidth/2-(r.x+r.w/2)*tg.z;tg.y=(innerHeight-60)/2-(r.y+r.h/2)*tg.z;if(now)Object.assign(cam,tg)}
function zoomAt(cx,cy,f){const wx=(cx-tg.x)/tg.z;tg.z=cl(tg.z*f,minZ(),2.2);tg.x=cx-wx*tg.z;const wy=(cy-tg.y)/tg.z;tg.y=cy-wy*tg.z}
const toW=(cx,cy)=>({x:(cx-cam.x)/cam.z,y:(cy-cam.y)/cam.z});
fly('work',true);
/* ---------- intro → board transition ---------- */
const sp=$('#spacer'),intro=$('#intro');let cur=0,active=false,pending=null,wlock=false,wgap=1e9,lastW=0;
/* wheel gesture tracking: a gap of 180ms+ with no wheel events means the hand was lifted */
addEventListener('wheel',()=>{const n=performance.now();wgap=n-lastW;lastW=n},{passive:true,capture:true});
const max=()=>Math.max(1,document.documentElement.scrollHeight-innerHeight);
(function tick(){const p=cl(scrollY/max());cur+=(p-cur)*.08;if(Math.abs(p-cur)<1e-4)cur=p;
 const e=cur*cur*(3-2*cur);
 intro.style.transform=`scale(${1+e*e*6})`;intro.style.opacity=cl(1-e*1.6);intro.style.visibility=e>=.65?'hidden':'visible';intro.style.pointerEvents=e>.1?'none':'auto';
 bd.style.opacity=cl(e*1.5-.2);bd.style.visibility=e>.02?'visible':'hidden';bd.style.transform=`scale(${.82+.18*e})`;
 $('#nav').style.opacity=cl(1-e*3);$('#nav').style.pointerEvents=e>.3?'none':'auto';
 const was=active;active=cur>.96;if(active&&!was)wlock=true;bd.classList.toggle('on',active);
 if(active&&pending){fly(pending);pending=null}
 clampCam(tg);for(const k of['x','y','z'])cam[k]+=(tg[k]-cam[k])*.16;
 world.style.transform=`translate(${cam.x}px,${cam.y}px) scale(${cam.z})`;
 let g=28*cam.z;while(g<20)g*=2;while(g>=60)g/=2;bd.style.backgroundSize=g+'px '+g+'px';bd.style.backgroundPosition=`${cam.x}px ${cam.y}px`;
 $('#zl').textContent=Math.round(cam.z*100)+'%';requestAnimationFrame(tick)})();
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(!g)return;e.preventDefault();const id=g.dataset.go;
 if(id==='top'){scrollTo({top:0,behavior:'smooth'});return}
 if(active)fly(id);else{pending=id;scrollTo({top:max(),behavior:'smooth'})}});
/* ---------- tools ---------- */
let tool='move',noteC=NOTECOL[0],penC=PENCOL[0],penW=6,stk='❤️',mode=null,start=null,cur2=null,justPlaced=false;
const ghost=$('#ghost'),pal=$('#pal');
function renderPal(){const sw=(cs,cur)=>cs.map(c=>`<button class="sw${c===cur?' on':''}" data-c="${c}" style="--c:${c}" aria-label="Colour ${c}"></button>`).join('');
 pal.innerHTML=tool==='sticker'?STICKERS.map(s=>`<button data-e="${s}" class="${s===stk?'on':''}">${s}</button>`).join('')
  :tool==='sticky'?sw(NOTECOL,noteC)
  :tool==='pen'?sw(PENCOL,penC)+'<i class="psep"></i>'+PENW.map(w=>`<button class="sz${w===penW?' on':''}" data-w="${w}" aria-label="Thickness ${w}"><i style="width:${w+4}px;height:${w+4}px"></i></button>`).join(''):''}
pal.onclick=e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.e)stk=b.dataset.e;else if(b.dataset.c){if(tool==='sticky')noteC=b.dataset.c;else penC=b.dataset.c}else if(b.dataset.w)penW=+b.dataset.w;
 renderPal();setGhost()};
function setGhost(){ghost.className=tool==='sticky'?'sq':tool==='pen'?'dot':'';ghost.textContent=tool==='sticker'?stk:'';
 ghost.style.background=tool==='sticky'?noteC:tool==='pen'?penC:'';if(tool==='pen')ghost.style.width=ghost.style.height=Math.max(6,penW*cam.z)+'px'}
function setTool(t){tool=t;bd.dataset.tool=t;document.querySelectorAll('.tool[data-tool]').forEach(b=>b.classList.toggle('on',b.dataset.tool===t));pal.classList.toggle('show',t==='sticker'||t==='sticky'||t==='pen');renderPal();setGhost();if(t==='move')ghost.style.opacity=0}
document.querySelectorAll('.tool[data-tool]').forEach(b=>b.onclick=()=>setTool(b.dataset.tool));
$('#zin').onclick=()=>zoomAt(innerWidth/2,innerHeight/2,1.3);$('#zout').onclick=()=>zoomAt(innerWidth/2,innerHeight/2,1/1.3);$('#zl').onclick=()=>fly('all');
$('#reset').onclick=()=>{if(!confirm('Remove all your notes, stickers, drawings and likes from this board?'))return;
 S={items:[],paths:[],liked:{}};save();grow();world.querySelectorAll('.stamp,.sn.user').forEach(n=>n.remove());ink.innerHTML='';document.querySelectorAll('.like').forEach(l=>l.classList.remove('liked'))};
bd.addEventListener('wheel',e=>{if(!active)return;e.preventDefault();
 if(wlock){if(wgap>180)wlock=false;else return}
 if(e.ctrlKey||e.metaKey)zoomAt(e.clientX,e.clientY,Math.exp(-e.deltaY*.012));else{tg.x-=e.deltaX;tg.y-=e.deltaY}},{passive:false});
bd.addEventListener('pointerdown',e=>{if(!active||e.target.closest('.ui'))return;const w=toW(e.clientX,e.clientY);
 if(tool==='sticky'){e.preventDefault();const it={id:Date.now(),k:'n',x:Math.round(w.x-105),y:Math.round(w.y-30),c:noteC,r:+(Math.random()*6-3).toFixed(1),t:''};
  S.items.push(it);mk(it).querySelector('.tx').focus();touch(it);justPlaced=true;setTimeout(()=>justPlaced=false,400);setTool('move');return}
 if(tool==='sticker'){e.preventDefault();const it={id:Date.now(),k:'s',e:stk,x:Math.round(w.x),y:Math.round(w.y),r:Math.round(Math.random()*30-15)};S.items.push(it);mk(it);save();return}
 if(tool==='pen'){e.preventDefault();bd.setPointerCapture(e.pointerId);mode='pen';cur2={d:`M${w.x|0} ${w.y|0}`,c:penC,w:penW,el:null};cur2.el=drawPath(cur2);return}
 const el=e.target.closest('.stamp,.sn.user');
 if(el&&!e.target.closest('button')&&(el.classList.contains('stamp')||e.target.closest('.grip'))){bd.setPointerCapture(e.pointerId);mode='drag';
  start={el,it:S.items.find(i=>String(i.id)===el.dataset.id),mx:e.clientX,my:e.clientY,x:parseFloat(el.style.left),y:parseFloat(el.style.top)};return}
 if(!e.target.closest('.pcard,a,button,[contenteditable]')){bd.setPointerCapture(e.pointerId);mode='pan';start={mx:e.clientX,my:e.clientY,x:tg.x,y:tg.y}}});
bd.addEventListener('pointermove',e=>{
 if((tool==='sticky'||tool==='sticker'||tool==='pen')&&active&&!e.target.closest('.ui')){const o=tool==='pen'?0:12;ghost.style.opacity=1;ghost.style.left=e.clientX+o+'px';ghost.style.top=e.clientY+o+'px'}else ghost.style.opacity=0;
 if(mode==='pan'){tg.x=start.x+e.clientX-start.mx;tg.y=start.y+e.clientY-start.my;clampCam(tg);cam.x=tg.x;cam.y=tg.y}
 else if(mode==='drag'){start.el.style.left=(start.it.x=Math.round(start.x+(e.clientX-start.mx)/cam.z))+'px';start.el.style.top=(start.it.y=Math.round(start.y+(e.clientY-start.my)/cam.z))+'px'}
 else if(mode==='pen'){const w=toW(e.clientX,e.clientY);cur2.d+=` L${w.x|0} ${w.y|0}`;cur2.el.setAttribute('d',cur2.d)}});
const endMode=()=>{if(mode==='pen'){S.paths.push({d:cur2.d,c:cur2.c,w:cur2.w})}if(mode==='drag'&&start.it&&start.it.k==='n')touch(start.it);if(mode==='drag'||mode==='pen')save();mode=null};
bd.addEventListener('pointerup',endMode);bd.addEventListener('pointercancel',endMode);bd.addEventListener('pointerleave',()=>ghost.style.opacity=0);
bd.addEventListener('dblclick',e=>{const el=e.target.closest('.stamp');if(el)rm(S.items.find(i=>String(i.id)===el.dataset.id),el)});
addEventListener('keydown',e=>{if(e.target.isContentEditable||e.metaKey||e.ctrlKey||!active)return;const k=e.key.toLowerCase();
 if(k==='escape'){if($('#project').style.display==='block')$('#back').click();else setTool('move')}
 else if(k==='v')setTool('move');else if(k==='n')setTool('sticky');else if(k==='s')setTool('sticker');else if(k==='p')setTool('pen');
 else if(k==='+'||k==='=')$('#zin').click();else if(k==='-')$('#zout').click();else if(k==='0')fly('all')});
/* ---------- likes + opening projects ---------- */
bd.addEventListener('click',e=>{if(tool!=='move'||justPlaced)return;
 const lk=e.target.closest('.like');
 if(lk){const i=lk.dataset.i;S.liked[i]=!S.liked[i];lk.classList.toggle('liked',!!S.liked[i]);save();
  if(S.liked[i])for(let n=0;n<7;n++){const b=document.createElement('span');b.className='b';b.textContent='❤️';b.style.setProperty('--dx',(Math.random()*90-45)+'px');b.style.animationDelay=n*40+'ms';lk.appendChild(b);setTimeout(()=>b.remove(),1200)}return}
 const c=e.target.closest('.pcard');if(c)openP(+c.dataset.i,c)});
const pj=$('#project');let from='';
function openP(i,c){const p=PROJECTS[i],r=c.querySelector('.stack').getBoundingClientRect();
 from=`inset(${r.top}px ${innerWidth-r.right}px ${innerHeight-r.bottom}px ${r.left}px round 14px)`;
 const pins=(p.pins||[{x:22,y:32,t:'Explain a design decision here.'},{x:62,y:58,t:'Add another note about this screen.'},{x:80,y:30,t:'Point out an interaction or detail.'}]).map((q,n)=>`<button class="hp" style="left:${q.x}%;top:${q.y}%"><span>${n+1}</span><span class="tip">${q.t}</span></button>`).join('');
 $('#pc').innerHTML=`<div class="pj"><h2>${p.t}</h2><div class="meta"><div><small>Type</small>${p.tag}</div><div><small>Role</small>${p.role}</div><div><small>Year</small>${p.y}</div><div><small>Tools</small>${p.tools}</div></div>
 <div class="herowrap">${p.img?`<img class="heroimg" src="${p.img}" alt="${p.t}">`:`<div class="hero2" style="background:${p.bg}">Replace with project hero image</div>`}${pins}</div>
 <h3>Overview</h3><p>Describe the problem and your goal for this project here.</p>
 <h3>Research</h3><p>Share your research, users and key insights.</p><div class="grid2"><div>Image</div><div>Image</div></div>
 <h3>Solution</h3><p>Walk through the final design decisions and interactions.</p><div class="grid2"><div>Image</div><div>Image</div><div>Image</div><div>Image</div></div></div>`;
 $('#pc').querySelectorAll('.hp').forEach(h=>h.onclick=()=>{const on=h.classList.contains('on');$('#pc').querySelectorAll('.hp').forEach(x=>x.classList.remove('on'));h.classList.toggle('on',!on)});
 pj.scrollTop=0;pj.style.display='block';document.body.style.overflow='hidden';
 pj.animate([{clipPath:from,opacity:.4},{clipPath:'inset(0 0 0 0 round 0px)',opacity:1}],{duration:850,easing:'cubic-bezier(.76,0,.2,1)'});
 $('#pc').animate([{transform:'scale(.82)'},{transform:'scale(1)'}],{duration:1000,easing:'cubic-bezier(.2,.8,.2,1)'})}
$('#back').onclick=()=>{pj.animate([{clipPath:'inset(0 0 0 0 round 0px)'},{clipPath:from,opacity:0}],{duration:650,easing:'cubic-bezier(.76,0,.2,1)'}).onfinish=()=>{pj.style.display='none';document.body.style.overflow=''}};
