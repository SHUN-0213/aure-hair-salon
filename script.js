document.documentElement.classList.add('js');
const toggle=document.querySelector('.nav-toggle'),nav=document.querySelector('#navigation');
function setNav(open){toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'メニューを閉じる':'メニューを開く');nav.classList.toggle('open',open)}
toggle.addEventListener('click',()=>setNav(toggle.getAttribute('aria-expanded')!=='true'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setNav(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape')setNav(false)});
const reserve=document.querySelector('#reserve-toggle'),info=document.querySelector('#reserve-info');
reserve.addEventListener('click',()=>{const expanded=reserve.getAttribute('aria-expanded')==='true';reserve.setAttribute('aria-expanded',String(!expanded));info.hidden=expanded});
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:0.08});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el))}else{document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'))}