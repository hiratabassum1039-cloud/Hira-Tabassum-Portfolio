const head=document.querySelector('header'), burger=document.querySelector('.burger'), menu=document.getElementById('menu'), totop=document.querySelector('.totop');
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
// Opening the folder directly (file://) needs explicit index.html links
if(location.protocol==='file:') document.querySelectorAll('a[href^="../"]').forEach(a=>{ const [p,h]=a.getAttribute('href').split('#'); a.href=p.replace(/\/?$/,'/')+'index.html'+(h?'#'+h:''); });
function setMenu(open){ menu.classList.toggle('open',open); burger.setAttribute('aria-expanded',open); }
burger.addEventListener('click',()=>setMenu(!menu.classList.contains('open')));
addEventListener('keydown',e=>{ if(e.key==='Escape') setMenu(false); });
const links=[...document.querySelectorAll('.toc a')], toc=document.querySelector('.toc');
let current;
function onScroll(){
  head.classList.toggle('scrolled',scrollY>8); totop.classList.toggle('show',scrollY>500);
  document.documentElement.style.setProperty('--hh',head.offsetHeight+'px');
  const on=links.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<200).pop();
  if(on!==current){ current=on; links.forEach(a=>a.classList.toggle('on',a===on)); if(on) toc.scrollTo({left:on.offsetLeft-toc.clientWidth/3}); }
}
addEventListener('scroll',onScroll,{passive:true}); addEventListener('resize',onScroll); onScroll();
totop.addEventListener('click',()=>scrollTo({top:0,behavior:still?'auto':'smooth'}));
if(!still && 'IntersectionObserver' in window){
  document.documentElement.classList.add('js');
  const io=new IntersectionObserver(l=>l.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }));
  document.querySelectorAll('.rv').forEach(el=>io.observe(el));
}
