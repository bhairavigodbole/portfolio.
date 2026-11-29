/* ===== CURSOR 1: Lime dot + trailing ring ===== */
(()=>{if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
document.documentElement.classList.add('has-cursor');
const dot=document.createElement('div'),ring=document.createElement('div');dot.id='c-dot';ring.id='c-ring';document.body.append(dot,ring);
let mx=innerWidth/2,my=innerHeight/2,rx=mx,ry=my,vis=false;
addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;if(!vis){vis=true;rx=mx;ry=my;dot.style.opacity=ring.style.opacity=1}});
document.addEventListener('mouseleave',()=>{vis=false;dot.style.opacity=ring.style.opacity=0});
addEventListener('mousedown',()=>ring.classList.add('down'));addEventListener('mouseup',()=>ring.classList.remove('down'));
document.addEventListener('mouseover',e=>{const t=e.target;
 ring.classList.toggle('on-frame',!!t.closest('.frame'));
 ring.classList.toggle('on-link',!t.closest('.frame')&&!!t.closest('a,button,.cards'))});
(function loop(){rx+=(mx-rx)*.16;ry+=(my-ry)*.16;
 dot.style.transform=`translate(${mx}px,${my}px) translate(-50%,-50%)`;
 ring.style.transform=`translate(${rx}px,${ry}px) translate(-50%,-50%)`;requestAnimationFrame(loop)})();
})();
