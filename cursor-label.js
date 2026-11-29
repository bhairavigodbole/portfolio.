/* ===== CURSOR 2: Context-aware label cursor ===== */
(()=>{if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
document.documentElement.classList.add('has-cursor');
const c=document.createElement('div');c.id='c-label';c.innerHTML='<span></span>';document.body.append(c);const tx=c.firstChild;
let mx=innerWidth/2,my=innerHeight/2,x=mx,y=my,vis=false,cur='';
const rules=[ // [selector, label] — first match wins. Edit the words here.
 ['#theme','Mode'],['.frame','View'],['#back','Back'],['#nav .pill,.end a','Talk'],['#nav a','Go'],['.cards','Hi 👋'],
 ['#project','Scroll'],['#intro','Scroll'],['#museum','Walk']];
const pick=t=>{for(const [s,l] of rules)if(t.closest&&t.closest(s))return l;return''};
addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;if(!vis){vis=true;x=mx;y=my;c.style.opacity=1}});
document.addEventListener('mouseleave',()=>{vis=false;c.style.opacity=0});
document.addEventListener('mouseover',e=>{const l=pick(e.target);if(l===cur)return;cur=l;
 c.classList.toggle('big',!!l);if(l){tx.textContent=l;tx.style.opacity=1}else tx.style.opacity=0;
 c.classList.toggle('view',l==='View')});
addEventListener('mousedown',()=>c.classList.add('down'));addEventListener('mouseup',()=>c.classList.remove('down'));
(function loop(){x+=(mx-x)*.2;y+=(my-y)*.2;c.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`;requestAnimationFrame(loop)})();
})();
