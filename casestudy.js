/* ===== EDIT YOUR CONIQ CASE STUDY HERE ===== */
/* small helpers used by the 3TFlow case study below */
const lst=a=>`<ul class="cs-list">${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const gal=(title,imgs)=>`<figure class="cs-gal"><a class="cs-main" href="${imgs[0]}" target="_blank" rel="noopener" aria-label="Open ${title} full size"><img src="${imgs[0]}" alt="${title}" loading="lazy"></a><figcaption><b>${title}</b>${imgs.length>1?`<span class="cs-thumbs">${imgs.map((u,i)=>`<button data-th="${u}" class="${i?'':'on'}" aria-label="Show screen ${i+1} of ${title}">${i+1}</button>`).join('')}</span>`:''}</figcaption></figure>`;
const logo=(title,src)=>`<figure class="cs-logo"><img src="${src}" alt="${title}" loading="lazy"><figcaption><b>${title}</b></figcaption></figure>`;
const roleCard=(n,t,a)=>`<div class="cs-card"><i>${n}</i><h5>${t}</h5>${lst(a)}</div>`;
const CASES={
 'Coniq':{
  color:'#1f5efa',                       /* hero background colour */
  result:{big:'One dashboard',small:'to discover, evaluate and book medical device demos.'},
  chapters:{
   problem:'Coniq is designed for medical device manufacturers navigating B2B hospital procurement. The process is often slow and costly due to hospitals relying on in-person product demonstrations for validation, while digital demonstrations lack the trust and credibility needed to influence purchasing decisions. The goal was to bridge this gap by making digital product validation more reliable, accessible, and efficient, helping manufacturers streamline procurement and scale their sales process.',
   research:'The healthcare procurement ecosystem is structurally and culturally designed around physical verification. Lack of digital verification frameworks and entrenched trust biases cause hospitals to distrust digital demonstrations, reinforcing dependence on physical demos.',
   process:'From the research I defined one clear problem, then generated and prioritised ideas, and structured them into a single platform for hospitals and manufacturers.',
   solution:'To digitally legitimize medical device validation and procurement by creating a secure, interactive, and transparent bridge between hospitals and manufacturers, reducing dependence on physical demos while maintaining trust and procedural credibility.'},
  /* Before / after slider. Put your old screen in assets/ and write its path, e.g. 'assets/coniq-before.png'.
     Set show:false to hide the whole section. */
  compare:{show:true,before:'assets/coniq-before.png'}
 },
 '3TFlow':{
  color:'#0a57ff',
  result:{big:'6 months',small:'designing a connected enterprise platform for client service and operations.'},
  ch:[['context','Context'],['role','My role'],['scope','Scope'],['challenges','Challenges'],['growth','Growth']],
  chapters:{
   context:'3TFlow is a web-based enterprise platform developed to support SSK Technologies\u2019 clients across service management, task execution, time tracking and operational workflows through one connected experience. I worked on it as a UI/UX intern from March to August 2026.',
   role:'Across six months I worked on the full design process: understanding requirements, shaping flows and structure, designing the screens, and refining them through design reviews, work with my colleague and discussions with the dev team.',
   scope:'These are the areas of the product I designed, from the MVP foundation to the later feature expansion. Use the numbers under a preview to switch between screens, and click a preview to open it full size.',
   challenges:'Working on a live enterprise product meant keeping feedback and handoff under control. These were my main challenges and what helped.',
   growth:'Six months on a real product changed how I design and how I work with people.'},
  extra:{
   context:`<h4>User roles</h4><div class="cs-chips"><span>Support Admin</span><span>Support Manager</span><span>Support Agent</span><span>Client Manager</span><span>Client User</span></div>
    <div class="cs-cols"><div><h4>MVP: core product foundation</h4>${lst(['Ticket Management System','Task Management System','Timesheet Management','License Management','Client Creation','Project Creation','Audit Log','Ticket Allocation','User Profile'])}</div>
    <div><h4>Feature expansion</h4>${lst(['Feedback System','Leaderboard','Calendar','Reports','Change Request Ticket','Service Request Ticket'])}</div></div>`,
   role:`<div class="cs-cards">${roleCard(1,'UX',['Requirement understanding','User flows','Information architecture','Interaction design','Workflow structuring'])}${roleCard(2,'UI',['Wireframes','High-fidelity screens','States and interactions','Consistent UI patterns'])}${roleCard(3,'Iteration',['Design reviews','Feedback incorporation','Refinement'])}${roleCard(4,'Collaboration',['Working with my colleague','Discussions with the dev team','Presenting design decisions'])}</div>`,
   scope:`<h4>MVP: core product foundation</h4><div class="cs-gals">
    ${gal('1. Dashboard',['assets/ssk-dashboard.jpg'])}
    ${gal('2. Contract Creation & Management',['assets/ssk-contract-1.jpg','assets/ssk-contract-2.jpg','assets/ssk-contract-3.jpg','assets/ssk-contract-4.jpg'])}
    ${gal('3. Client Creation',['assets/ssk-clients.jpg','assets/ssk-new-client.jpg'])}
    ${gal('4. Project Creation',['assets/ssk-projects.jpg','assets/ssk-new-project-1.jpg','assets/ssk-new-project-2.jpg','assets/ssk-new-project-3.jpg'])}
    ${gal('5. Task Management',['assets/ssk-tasks-flow.jpg','assets/ssk-tasks-table.jpg'])}
    ${gal('6. Audit Log',['assets/ssk-audit.jpg'])}</div>
    <h4>Feature expansion</h4><div class="cs-gals">
    ${gal('4. Service Feedback & System Feedback',['assets/ssk-feedback-service.jpg','assets/ssk-feedback-system.jpg','assets/ssk-feedback-dashboard.jpg','assets/ssk-feedback-export.jpg'])}
    ${gal('5. Leaderboard',['assets/ssk-leaderboard.jpg','assets/ssk-achievements.jpg'])}
    ${gal('6. Change Request Ticket',['assets/ssk-change-request.jpg'])}</div>
    <h4>Additional contributions</h4><div class="cs-logos">${logo('3TFlow logo design','assets/logo-3tflow.png')}${logo('Torna logo design','assets/logo-torna.png')}</div>`,
   challenges:`<div class="cs-cols"><div><h4>Challenges faced</h4>${lst(['Keeping track of all feedback discussed during design review meetings and ensuring every requested change was implemented without missing any updates.','Managing the design-to-development handoff process efficiently and understanding the best practices for sharing screens with developers.','Learning how proper file organization and component management directly impact collaboration and development efficiency.'])}</div>
    <div><h4>How I handled them</h4>${lst(['Keeping a single source of truth for design files minimizes inconsistencies and reduces rework.','Managing the design-to-development handoff process efficiently and understanding the best practices for sharing screens with developers.','Taking detailed notes during review sessions and ensuring all feedback is implemented on the same day to avoid missing any updates.'])}</div></div>`,
   growth:`<h4>How I grew as a UX designer</h4><div class="cs-grow"><div class="cs-fl"><small>Before</small><ol><li>Screen</li><li>Flow</li><li>UI</li></ol></div><span class="cs-to">\u2192</span>
    <div class="cs-fl after"><small>After</small><ol><li>User</li><li>Goal</li><li>Workflow</li><li>States + Edge cases</li><li>Roles + Dependencies</li><li>Interface</li><li>Iteration</li></ol></div></div>
    <h4>How I grew as a professional</h4><ul class="cs-ins"><li><b>Let the work speak</b>I learned that effort becomes meaningful when it is visible in the quality, depth and reliability of the work I deliver.</li>
    <li><b>Respect is part of professionalism</b>I learned that being respectful and considerate with seniors and teammates creates space for better communication, feedback and collaboration.</li>
    <li><b>Accountability over defensiveness</b>I learned that acknowledging a mistake and working to correct it helps me grow much more than trying to justify it.</li>
    <li><b>Ideas need a voice</b>I learned to speak up about my ideas and explain the reasoning behind them. Not every idea will be accepted, but communicating the thinking behind it is part of being a designer.</li>
    <li><b>Focus on what I can control</b>I learned to focus on the quality of my contribution, how I respond to feedback and how consistently I show up, rather than on things outside my control.</li></ul>`}}};
/* ===========================================*/
(()=>{
const CH=[['problem','Problem'],['research','Research'],['process','Process'],['solution','Solution']];
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const pc=$('#pc');let view=null;
const slot=(title,text)=>`<div class="cs-slot"><b>${title}</b><span>${text}</span></div>`;

function html(p,c){
 const chs=c.ch||CH;
 const pins=(c.pins||[]).map((q,n)=>({...q,t:(p.pins&&p.pins[n]&&p.pins[n].t)||'Explain this design decision here.'}));
 const annotated=!pins.length?'':`<div class="cs-anno">
  <div class="cs-screen"><div class="cs-zoom"><img src="${p.img}" alt="${p.t} dashboard"><i class="cs-spot"></i></div>
   ${pins.map((q,n)=>`<button class="cs-pin" data-pin="${n}" aria-label="Zoom into ${q.title}" aria-pressed="false"></button>`).join('')}</div>
  <aside class="cs-note" aria-live="polite">
   <div class="cs-notebody"></div>
   <div class="cs-notenav"><button data-step="-1" aria-label="Previous note">←</button><button data-step="1" aria-label="Next note">→</button><button class="cs-full" data-full>Full screen view</button></div>
  </aside></div>`;
 const compare=!(c.compare&&c.compare.show)?'':`<h4>Before and after</h4>
  <div class="cs-compare" style="--v:50%">
   <img src="${p.img}" alt="After: the redesigned screen" draggable="false">
   <div class="cs-before">${c.compare.before?`<img src="${c.compare.before}" alt="Before: the earlier screen" draggable="false">`:slot('Your earlier version goes here','Set compare.before in casestudy.js')}</div>
   <span class="cs-tag l">Before</span><span class="cs-tag r">After</span><i class="cs-handle"><b>‹ ›</b></i>
   <input type="range" min="0" max="100" value="50" aria-label="Compare before and after">
  </div>`;
 const dflt={
  research:'<h4>Key insights</h4><ul class="cs-ins"><li><b>Event</b>The visible problem is a strong dependence on physical validation and low trust in digital demonstrations.</li><li><b>Pattern / Trend</b>Over time, the system shows a predictable pattern — decision-makers consistently value physical experience over digital trust, creating recurring inefficiencies.</li><li><b>Structure</b>The system is built around physical validation — digital tools lack procedural legitimacy and technological support within healthcare procurement.</li><li><b>Mental Model</b>A deep-rooted culture of caution and skepticism drives reliance on physical validation. Trust and safety beliefs discourage adoption of digital alternatives.</li></ul><h4>Design methodology</h4><img class="cs-fig" src="assets/coniq-design-methodology.png" alt="Design methodology: Double Diamond with Discover, Define, Develop and Deliver">',
  process:`<ul class="cs-ins"><li><b>Final problem statement</b>Hospitals rely on in-person physical demonstrations to validate devices. Even with digital marketing, this trust gap between digital demos and physical verification leads to longer sales cycles, higher operational costs and reduced scalability for manufacturers.</li></ul><h4>Ideation: what to build first</h4><div class="cs-cards">${roleCard(1,'Must have',['Third-party certification for virtual demos (a \u201cDigitally Verified\u201d badge)','Digital trial reports and feedback dashboard','Interactive 3D models of each device'])}${roleCard(2,'Should have',['Live expert demos through AR / mixed reality','Virtual validation repository of peer-verified reports','Chat, call and ticket queries in one place'])}${roleCard(3,'Could have',['Post-purchase maintenance assistant','AI-based device recommendations'])}${roleCard(4,'Won\u2019t have',['Fully automated AI procurement','Nationwide inter-hospital demo network','Holographic demonstration pods'])}</div><h4>Structuring the platform</h4><ul class="cs-ins"><li><b>Two roles, one platform</b>Manufacturers manage device listings, demos and feedback. Hospitals search and compare devices, track demos, and manage purchases, warranties and service requests.</li><li><b>Trust from the first step</b>Onboarding verifies organisation details and licences, with multi-factor authentication and policy acceptance, before anyone reaches a dashboard.</li></ul><h4>Information architecture</h4><img class="cs-fig" src="assets/coniq-information-architecture.png" alt="Information architecture of the Coniq platform: onboarding, dashboards and side navigation">`,
  solution:annotated+compare};
 const extra=c.extra||dflt;
 return{pins,markup:`<div class="cs" style="--cs:${c.color}">
 <header class="cs-hero"><div class="cs-stick">
  <h1 class="cs-title">${p.t}</h1>
  <div class="cs-lead"><p>${p.res}</p><div class="cs-key"><strong>${c.result.big}</strong><span>${c.result.small}</span></div></div>
  <div class="cs-mock"><div class="cs-bar"><i></i><i></i><i></i><span>${p.t} · Dashboard</span></div><img src="${p.img}" alt="${p.t} dashboard in a browser window"></div>
  <span class="cs-cue">Scroll ↓</span>
 </div></header>
 <div class="cs-meta"><div><small>Type</small>${p.tag}</div><div><small>Role</small>${p.role}</div><div><small>Year</small>${p.y}</div><div><small>Tools</small>${p.tools}</div></div>
 <div class="cs-body">
  <nav class="cs-menu" aria-label="Chapters">${chs.map((s,n)=>`<button data-ch="${s[0]}"><i>0${n+1}</i>${s[1]}</button>`).join('')}</nav>
  <div class="cs-chapters">${chs.map((s,n)=>`<section class="cs-ch" data-id="${s[0]}"><h3><i>0${n+1}</i>${s[1]}</h3><p>${c.chapters[s[0]]}</p>${extra[s[0]]||''}</section>`).join('')}</div>
 </div></div>`}}

/* hero: the mockup starts tilted, then slides and scales into place as you scroll */
function layout(){if(!view)return;const{hero,stick,mock,lead}=view,W=stick.clientWidth,H=stick.clientHeight,w=mock.offsetWidth,h=mock.offsetHeight,narrow=W<860;
 let s,cx,cy;
 if(narrow){const top=lead.offsetTop+lead.offsetHeight+28;s=Math.max(.5,Math.min(.94,(H-top-24)/h));cx=W/2;cy=top+h*s/2}
 else{s=Math.min(.62,(H*.62)/h);cx=W-w*s/2-W*.04;cy=H-h*s/2-H*.09}
 view.from={x:cx-W/2,y:cy-H/2,s,tilt:narrow?.5:1};view.range=Math.max(1,hero.offsetHeight-H);frame()}
function frame(){if(!view)return;const{mock,from,title,lead,cue,menu,secs}=view;
 const still=reduce.matches,raw=still?0:cl(pj.scrollTop/view.range),e=raw*raw*(3-2*raw),k=1-e,t=still?0:k*from.tilt;
 mock.style.transform=`translate(-50%,-50%) translate(${from.x*k}px,${from.y*k}px) perspective(1600px) rotateX(${9*t}deg) rotateY(${-22*t}deg) rotateZ(${5*t}deg) scale(${from.s+(1-from.s)*e})`;
 const o=cl(1-raw*2.2);for(const el of[title,lead,cue]){el.style.opacity=o;el.style.transform=`translateY(${-60*(1-o)}px)`}
 /* chapter menu highlight */
 const line=pj.clientHeight*.4;let on=0;secs.forEach((s,n)=>{if(s.getBoundingClientRect().top<line)on=n});
 if(pj.scrollTop+pj.clientHeight>=pj.scrollHeight-4)on=secs.length-1;
 menu.forEach((b,n)=>{b.classList.toggle('on',n===on);n===on?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current')});
 const a=menu[on],bar=a.parentNode;if(bar.scrollWidth>bar.clientWidth)bar.scrollLeft=a.offsetLeft-(bar.clientWidth-a.offsetWidth)/2}

/* annotated screen */
function zoom(n){const{pins,zoomEl,pinEls,note,full}=view;view.pin=n;const q=n<0?null:pins[n];
 let s=1,tx=0,ty=0;
 if(q){const[x,y,w,h]=q.area;s=Math.min(100/w,100/h,2.6);
  tx=cl(50-s*(x+w/2),100*(1-s),0);ty=cl(50-s*(y+h/2),100*(1-s),0)}
 zoomEl.style.transform=`translate(${tx}%,${ty}%) scale(${s})`;
 if(q){const[x,y,w,h]=q.area;Object.assign(view.spot.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%'})}
 pinEls.forEach((b,i)=>{const px=tx+s*pins[i].x,py=ty+s*pins[i].y,out=(n>=0&&i!==n)||px<0||px>100||py<0||py>100; /* only the open pin stays while zoomed */
  b.style.left=px+'%';b.style.top=py+'%';b.classList.toggle('on',i===n);b.classList.toggle('out',out);b.tabIndex=out?-1:0;b.setAttribute('aria-pressed',i===n)});
 note.innerHTML=q?`<small>Note ${n+1} of ${pins.length}</small><h5>${q.title}</h5><p>${q.t}</p>`
  :`<small>${pins.length} notes</small><h5>Explore the screen</h5><ol>${pins.map((x,i)=>`<li><button data-pin="${i}"><i></i>${x.title}</button></li>`).join('')}</ol>`;
 full.hidden=!q;view.screen.classList.toggle('zoomed',!!q)}

function mount(p,c){const{pins,markup}=html(p,c);pc.innerHTML=markup;const q=s=>pc.querySelector(s),all=s=>[...pc.querySelectorAll(s)];
 view={pins,hero:q('.cs-hero'),stick:q('.cs-stick'),mock:q('.cs-mock'),title:q('.cs-title'),lead:q('.cs-lead'),cue:q('.cs-cue'),menu:all('.cs-menu button'),secs:all('.cs-ch'),
  screen:q('.cs-screen'),zoomEl:q('.cs-zoom'),spot:q('.cs-spot'),pinEls:all('.cs-pin'),note:q('.cs-notebody'),full:q('.cs-full'),pin:-1};
 const cmp=q('.cs-compare');if(cmp)cmp.querySelector('input').oninput=e=>cmp.style.setProperty('--v',e.target.value+'%');
 if(view.screen)zoom(-1);layout();
 q('.cs-mock img').addEventListener('load',layout);if(document.fonts)document.fonts.ready.then(layout)}

pc.addEventListener('click',e=>{if(!view||!pj.classList.contains('cs-open'))return;
 const ch=e.target.closest('[data-ch]');if(ch){const s=pc.querySelector(`.cs-ch[data-id="${ch.dataset.ch}"]`);
  const m=pc.querySelector('.cs-menu'),gap=innerWidth<=860?m.offsetHeight-48:90; /* clear the sticky menu on phones */
  pj.scrollTo({top:pj.scrollTop+s.getBoundingClientRect().top-gap,behavior:reduce.matches?'auto':'smooth'});return}
 const th=e.target.closest('[data-th]');if(th){const g=th.closest('.cs-gal'),a=g.querySelector('.cs-main');a.href=th.dataset.th;a.querySelector('img').src=th.dataset.th;g.querySelectorAll('[data-th]').forEach(x=>x.classList.toggle('on',x===th));return}
 const pin=e.target.closest('[data-pin]');if(pin){const n=+pin.dataset.pin;zoom(n===view.pin?-1:n);return}
 const st=e.target.closest('[data-step]');if(st){const d=+st.dataset.step,L=view.pins.length;zoom(view.pin<0?(d>0?0:L-1):(view.pin+d+L)%L);return}
 if(e.target.closest('[data-full]')||(e.target.closest('.cs-screen')&&view.pin>=0))zoom(-1)});
/* Esc first leaves the zoomed view, a second Esc closes the project */
addEventListener('keydown',e=>{if(e.key==='Escape'&&view&&view.pin>=0&&pj.style.display==='block'){e.stopImmediatePropagation();zoom(-1)}},true);
pj.addEventListener('scroll',frame,{passive:true});addEventListener('resize',layout);
/* helper to show or hide the star cursor */
const star=v=>{const s=$('#c-star');if(s)s.style.visibility=v};
$('#back').addEventListener('click',()=>pc.querySelectorAll('video').forEach(v=>v.pause()));

/* use this layout for projects listed in CASES; every other project opens as before */
const basic=openP;
openP=function(i,card){basic(i,card);const p=PROJECTS[i],c=CASES[p.t];pj.classList.toggle('cs-open',!!c);view=null;star('');if(c){mount(p,c);pj.scrollTop=0}};
})();
