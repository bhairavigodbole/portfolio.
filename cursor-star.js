/* ===== CURSOR 5: Four-point star that spins as you move ===== */
(()=>{if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
document.documentElement.classList.add('has-cursor');
const c=document.createElement('div');c.id='c-star';
c.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z"/></svg>';document.body.append(c);
let mx=innerWidth/2,my=innerHeight/2,x=mx,y=my,px=x,py=y,ang=0,vel=0,scale=1,ts=1,vis=false;
addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;if(!vis){vis=true;x=px=mx;y=py=my;c.style.opacity=1}});
document.addEventListener('mouseleave',()=>{vis=false;c.style.opacity=0});
document.addEventListener('mouseover',e=>{const t=e.target;ts=t.closest('.frame')?2.4:t.closest('a,button,.cards,.pcard,.tool,.chip')?1.8:1});
addEventListener('mousedown',()=>ts*=.6);addEventListener('mouseup',()=>{ts=ts<1?1:ts/.6});
(function loop(){x+=(mx-x)*.28;y+=(my-y)*.28;
 const sp=Math.hypot(x-px,y-py);px=x;py=y;
 vel=(vel+Math.min(sp,40)*.12)*.93;       // speed adds spin, friction slows it
 ang+=vel+.25;scale+=(ts-scale)*.15;      // .25 = gentle idle rotation
 c.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%) rotate(${ang}deg) scale(${scale})`;
 requestAnimationFrame(loop)})();
})();
