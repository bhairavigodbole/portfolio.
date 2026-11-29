/* ===== EDIT YOUR AAYU AND SVAYAA CASE STUDIES HERE =====
   Both use the same layout as Coniq and 3TFlow (casestudy.js). Card text is in board.js. */
(()=>{
const A='assets/aayu-',S='assets/svayaa-';
const pic=(src,alt,cls='')=>`<a class="cm-pic ${cls}" href="${src}" target="_blank" rel="noopener" title="Open full size"><img src="${src}" alt="${alt}"></a>`;
const cards=(a,cls='')=>`<ul class="cm-boxes ${cls}">${a.map(t=>`<li>${t}</li>`).join('')}</ul>`;
const screens=(base,list)=>`<div class="cm-screens">${list.map(([f,t])=>`<figure>${pic(base+'screen-'+f+'.jpg',t)}<figcaption>${t}</figcaption></figure>`).join('')}</div>`;
const persona=(o)=>`<article class="cm-persona">
 <div class="cm-who"><div class="cm-face"><img src="${A}persona-${o.img}.png" alt="${o.name}"><blockquote>“${o.quote}”</blockquote></div>
  <div><h5>${o.name}</h5><div class="cs-chips">${o.tags.map(t=>`<span>${t}</span>`).join('')}</div>
   <dl>${o.facts.map(f=>`<div><dt>${f[0]}:</dt> <dd>${f[1]}</dd></div>`).join('')}</dl></div></div>
 <div class="cm-box"><h6>Background</h6><p>${o.background}</p></div>
 <div class="cm-quad">${[['Goals',o.goals],['Pain Points',o.pains],['Behaviors &amp; Traits',o.traits],['Needs',o.needs]].map(b=>`<div class="cm-box"><h6>${b[0]}</h6>${lst(b[1])}</div>`).join('')}</div></article>`;
const journey=(name,img)=>`<h4>${name}</h4>${pic(A+'journey-'+img+'.jpg','User journey map for '+name,'cm-wide')}`;

const MORE={
 'Aayu':{
  color:'#001bc4',hero:A+'hero.png',
  result:{big:'Beyond basic care',small:'Deep emotional support and daily companionship, even when children are far away.'},
  meta:[['Category','UX Design · System Design'],['Duration','4 months'],['My role','UX Researcher · UI Designer'],['Industry','Healthcare'],['Year','2026']],
  ch:[['overview','Overview'],['problem','Problem'],['research','Research'],['personas','Personas'],['journey','User journey'],['ideation','Ideation'],['screens','Final screens']],
  chapters:{
   overview:'<b>Aayu</b> is a digital platform that helps families find the perfect caregiver for their elderly parents. It goes beyond basic physical assistance to provide deep emotional support and daily companionship, ensuring caregivers build meaningful, empathetic connections with seniors even when their children are far away.',
   problem:'The core issue is not simply that elderly people live alone. The deeper problem is the growing disconnect between elderly independence and caregiving reassurance.',
   research:'To validate these area of problems, I conducted both primary and secondary research.',
   personas:'Two people at the centre of this problem: the caregiver and the elderly parent.',
   journey:'A day in each of their lives, step by step: actions, touchpoints, pain points, emotional state and opportunities.',
   ideation:'Prioritising features with MoSCoW, then structuring the Family Portal and the Caregiver Portal.',
   screens:'One app with two portals: one for families and one for professional caregivers. Click a screen to open it full size.'},
  extra:{
   overview:`<h4>Imagine this scenario</h4><div class="cm-split"><div class="cm-text"><p>Imagine living in Pune while your elderly parents live alone in Kolhapur. Between jobs, responsibilities, and distance, the only way to check on them is through calls asking:</p>
     <p class="cm-quote">“Did you eat?”<br>“Are you okay?”</p><p>But the real challenge is that there’s no way to truly know if they are safe, active, or emotionally well without being physically present.</p></div>
     <img class="cm-cut" src="${A}overview.png" alt="Aayu care needs screen on a phone"></div>`,
   problem:`<div class="cm-text"><p>Elderly individuals want to maintain autonomy, dignity, familiarity, and control over their lives, while caregivers and adult children struggle with constant uncertainty, emotional stress, lack of visibility, and responsibility from a distance.</p></div>
     <h4>Problem statement</h4><p class="cm-statement">Adult children who live away from their elderly parents often struggle to balance their own work and personal responsibilities while ensuring their <em>parents are safe and well at home.</em> Current communication methods like phone calls are <em>inconsistent</em> and <em>emotionally insufficient,</em> while many existing solutions require active <em>technology interaction from elderly users.</em> This creates constant anxiety, uncertainty, and delayed awareness of unusual situations for caregivers, while elderly individuals continue trying to maintain their independence and dignity.</p>`,
   research:`<h4>Does this problem really exist?</h4><div class="cm-text"><p>Through secondary research, I explored existing studies, articles, and discussions around elderly independence, remote caregiving, loneliness, and caregiving stress to understand how people are currently addressing these challenges and where the existing gaps still remain.</p></div>
     <div class="cm-two">${pic(A+'research-1.jpg','Secondary research board')}${pic(A+'research-2.jpg','Research affinity board')}</div>
     <h4>Secondary research insights</h4>${cards(['Elderly individuals living independently often require combined emotional, social, healthcare, and caregiving support systems.','Ageing affects not only physical health, but also emotional and social wellbeing.','Caregiving responsibilities among elderly spouses increase significantly in cases of chronic illnesses such as dementia and Parkinson’s disease.','Many elderly individuals simultaneously manage multiple medications due to co-occurring chronic conditions (multi-morbidity).','Depression and dementia are among the most common mental health challenges in older adults.'])}
     <h4>Primary research insights</h4>${cards(['Loneliness is triggered more by silence, inactivity, and reduced engagement rather than simply living alone.','Emotional wellbeing declines during idle periods, especially afternoons and unstructured time.','Digital communication alone feels emotionally insufficient for maintaining meaningful connection.','Caregiver stress remains largely invisible because responsibilities extend beyond formal caregiving hours.','Caregivers often delay seeking help because they initially try to manage everything independently.'])}`,
   personas:persona({img:'ananya',name:'Ananya Kulkarni',tags:['Caregiver','Only child','Working'],quote:'I’m trying to do everything right, but I don’t even know what ‘right’ is sometimes.',
      facts:[['Age','45'],['Occupation','Senior Editor/Corporate Professional'],['Location','Mumbai'],['Family','Only child, parents (both elderly)'],['Living situation','Lives independently, previously relocated to support parents']],
      background:'Ananya had a well-established career when a sudden health emergency forced her to step into a caregiving role. Over time, her responsibilities expanded from temporary support to full life management for both parents. Being an only child, she handled everything alone.',
      goals:['Ensure parents are safe and well taken care of','Make the right long-term decisions (housing, care, health)','Balance career and caregiving without burnout','Stay emotionally connected despite responsibilities'],
      pains:['Caregiving started suddenly, without preparation','Feels responsible for every decision (financial, medical, lifestyle)','Constant exhaustion due to dual roles (career + caregiving)','Lack of guidance while making critical decisions','Feels isolated, with no one fully understanding her situation','Misses meaningful moments due to time constraints'],
      traits:['Initially tries to handle everything alone','Slowly becomes open to external support','Highly responsible and emotionally invested','Tends to suppress her own needs','Learns through experience rather than guidance'],
      needs:['Clear guidance for complex decisions','Support system to reduce sole responsibility','Emotional validation and reassurance','Structured way to manage caregiving tasks','Help in planning long-term care']})
     +persona({img:'shaila',name:'Shaila Patil',tags:['Elderly','Retired'],quote:'I’ve always taken care of myself, but now I need a little help.',
      facts:[['Age','75'],['Occupation','Retired Teacher'],['Location','Pune'],['Family','Lives with her husband'],['Living situation','They live in ancestral home']],
      background:'Shaila is a 74-year-old retired teacher living in Kolhapur with her husband, who depends on her for daily care. While her children live in another city, she continues managing the household independently, valuing dignity, routine, and emotional stability despite occasional loneliness and caregiving exhaustion.',
      goals:['Continue living independently in her own home','Maintain a stable and peaceful daily routine','Stay physically active and mentally occupied','Feel emotionally connected to her family without feeling dependent','Ensure her husband is cared for properly'],
      pains:['Experiences loneliness during long quiet periods of the day','Finds it emotionally exhausting to manage caregiving continuously','Hesitates to ask children for help due to fear of becoming a burden','Daily life feels repetitive and emotionally unstimulating','Digital communication feels functional but not emotionally fulfilling'],
      traits:['Self-reliant and emotionally resilient','Uses routine to structure her day and maintain stability','Prefers low-effort social interaction over long conversations','Quietly adapts to challenges instead of openly expressing distress','Finds comfort in small daily activities and familiar'],
      needs:['Consistent emotional connection without losing independence','Reassurance and support during emergencies','Simple, non-intrusive systems that fit naturally into daily life','Meaningful engagement and stimulation during idle hours','Shared caregiving support to reduce emotional exhaustion']}),
   journey:journey('Ananya Kulkarni','ananya')+journey('Shaila Patil','shaila')+'<p class="cm-hint">Click a map to open it full size.</p>',
   ideation:`<h4>MoSCoW</h4>${pic(A+'moscow.jpg','MoSCoW board: must have, should have, could have, won’t have','cm-wide')}
     <h4>Information architecture: Family Portal</h4>${pic(A+'ia-family.jpg','Information architecture of the Family Portal','cm-wide')}
     <h4>Information architecture: Caregiver Portal</h4>${pic(A+'ia-caregiver.jpg','Information architecture of the Caregiver Portal','cm-wide')}`,
   screens:`<h4>Choose a portal</h4>${screens(A,[['portal','Select your portal'],['family-start','Family: get started'],['care-start','Caregiver: get started']])}
     <h4>Family Portal</h4>${screens(A,[['parent','Tell us about your parent'],['portrait','The Living Portrait'],['support','Care needs'],['caregiver','Caregiver match'],['family-home','Family home']])}
     <h4>Caregiver Portal</h4>${screens(A,[['profile','Create your profile'],['care-home','Caregiver home']])}<p class="cm-thanks">Thank you.</p>`}},

 'Svayaa':{
  color:'#f44b5e',hero:S+'hero.png',
  result:{big:'Like a hug',small:'A space that gently nudges her every day, not with “fixes,” but with kindness.'},
  meta:[['Timeline','January 2025 - May 2025'],['Role','User Research · Insight Synthesis · Problem Framing · Concept Design'],['Tools','Figma · Adobe Illustrator'],['Industry','Healthcare']],
  ch:[['sam','Meet Sam'],['problem','The problem'],['idea','The idea'],['svayaa','Introducing Svayaa'],['day','A day with Svayaa']],
  chapters:{
   sam:'<b>Rethinking Emotional Care In Pregnancy &amp; Postpartum:</b> a study of the emotional and identity changes experienced by women across pregnancy and postpartum.',
   problem:'Motherhood doesn’t come with a “how-to” manual.',
   idea:'We want to help her, but HOW?',
   svayaa:'Find your स्व. Click a screen to open it full size.',
   day:'It’s 8 PM. Baby is finally asleep. You pick up your phone—not to scroll, but to open <b>Svayaa.</b>'},
  extra:{
   sam:`<div class="cm-split"><div class="cm-text"><h4>This is <em>Sam</em>!</h4><p>But most days, she answers to <em>Mom</em>, Mummy, Ma, Mother — names she cherishes deeply.</p><p>Somewhere between responsibilities and being everything for everyone, “Sam” has grown quieter — <em>not gone</em>, just softly tucked beneath her roles.</p><p>Because while she is someone’s mother, she is also someone of <em>her own</em> — still searching, still remembering, still finding her way back to herself, to her <em>Sva.</em></p></div>
     <img class="cm-art" src="${S}sam.jpg" alt="Illustration of Sam looking at her happier reflection"></div>`,
   problem:cards(['Silent battles with <em>postpartum anxiety</em>, <em>stress</em>, or the blues are common but often left unspoken.','Between <em>sleepless nights</em>, recovery, and endless advice (even from the neighbor’s cat), many women forget one person—<em>themselves.</em>'],'cm-big'),
   idea:`<p class="cm-statement">What if there was a space that gently nudges her every day—not with “fixes,” but with kindness?</p>${cards(['Let’s get to know you- gently.','This space is just for YOU.','Healing doesn’t need hours.'],'cm-three')}`,
   svayaa:screens(S,[['splash','Splash'],['welcome','Welcome'],['onboarding','Onboarding'],['home','My space'],['affirmations','Today’s affirmations'],['journal','My journal']]),
   day:`<div class="cm-split cm-rev"><img class="cm-art cm-sit" src="${S}sitting.jpg" alt="Illustration of Sam sitting and smiling"><div class="cm-text"><p>You spend 10 minutes:</p>${lst(['Writing 3 things you loved about yourself today','Listening to a 5-minute guided breathing','Or simply reading a small, uplifting reminder that you are still you'])}<p>And that, dear Sam, is how we want <em>Svayaa</em> to feel: like a hug.</p></div></div><p class="cm-thanks">Thank you.</p>`}}};
Object.assign(CASES,MORE);

/* these two are phone apps: swap the browser mockup for the phone artwork and show their own project facts */
const before=openP;
openP=function(i,card){before(i,card);const p=PROJECTS[i],c=MORE[p.t];if(!c)return;const pc=$('#pc'),mock=pc.querySelector('.cs-mock');
 pc.querySelector('.cs').classList.add('cm','cm-'+p.t.toLowerCase());
 mock.classList.add('cm-mock');mock.innerHTML=`<img src="${c.hero}" alt="${p.t} app shown on a phone">`;
 pc.querySelector('.cs-meta').innerHTML=c.meta.map(m=>`<div><small>${m[0]}</small>${m[1]}</div>`).join('');
 const refit=()=>dispatchEvent(new Event('resize'));mock.firstChild.addEventListener('load',refit);refit()};
})();
