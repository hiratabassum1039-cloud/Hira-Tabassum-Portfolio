const burger=document.querySelector('.burger'), menu=document.getElementById('menu');
const views=[...document.querySelectorAll('[data-view]')];

function setMenu(open){ menu.classList.toggle('open',open); burger.setAttribute('aria-expanded',open); }

function show(){
  const id=views.some(v=>v.dataset.view===location.hash.slice(1)) ? location.hash.slice(1) : 'about';
  views.forEach(v=>v.hidden=v.dataset.view!==id);
  menu.querySelectorAll('a').forEach(a=>a.hash==='#'+id ? a.setAttribute('aria-current','page') : a.removeAttribute('aria-current'));
  setMenu(false);
  scrollTo(0,0);
}

burger.addEventListener('click',()=>setMenu(!menu.classList.contains('open')));
menu.addEventListener('click',()=>setMenu(false));
addEventListener('keydown',e=>{ if(e.key==='Escape') setMenu(false); });
addEventListener('hashchange',show);

// Phone mockups: add one screenshot per project, e.g. faceblur:'data:image/png;base64,...'
const SHOTS={
  "faceblur": "assets/images/faceblur.webp",
  "careconnect": "assets/images/careconnect.png",
  "fintrack": "assets/images/fintrack.webp",
  "outfit": "assets/images/outfit.webp",
  "urdu": "assets/images/urdu.webp",
  "voice": "assets/images/voice.webp",
  "converter": "assets/images/converter.webp"
};
document.querySelectorAll('[data-shot]').forEach(card=>{
  const src=SHOTS[card.dataset.shot]; if(!src) return;
  const box=document.createElement('div'), img=new Image();
  box.className='shot'; img.src=src; img.alt=card.querySelector('h3').textContent+' app screen';
  box.append(img); card.prepend(box);
});


// Decorations (purely visual, hidden from screen readers)
const ICON={star:'<svg viewBox="0 0 24 24"><path d="M12 0C13 7.5 16.5 11 24 12C16.5 13 13 16.5 12 24C11 16.5 7.5 13 0 12C7.5 11 11 7.5 12 0Z"/></svg>',
  arrow:'<svg viewBox="0 0 48 48"><path d="M5 9C25 5 39 17 34 39M25 32L34 40L41 30"/></svg>',dot:''};
function deco(target,type,style='',abs=false){
  document.querySelectorAll(target).forEach(el=>{
    const d=document.createElement('span');
    d.className='deco '+type+(abs?' abs':''); d.style.cssText=style; d.innerHTML=ICON[type]||'';
    d.setAttribute('aria-hidden','true');
    if(abs) el.classList.add('host');
    el.append(d);
  });
}
const send=document.querySelector('.send'), wrap=document.createElement('div');
wrap.className='send-wrap'; send.before(wrap); wrap.append(send);
deco('.send-wrap','star','--s:22px;top:-12px;right:-6px',true);
deco('.send-wrap','star','--s:12px;top:-14px;right:28px;--d:1.2s',true);
deco('.send-wrap','star','--s:16px;bottom:-10px;left:-7px;--d:.6s',true);
deco('.send-wrap','dot','bottom:-10px;left:22px;--d:2s',true);
deco('.contact form h2','star','--s:22px');
deco('.contact form h2','arrow','--r:20deg');
deco('.hero .name','arrow','--r:8deg');
deco('.row:not(.faq)>h2','star','--s:18px');
deco('.why>h2','star','--s:14px');
deco('.page>h2','star','--s:24px');
deco('.group-title','arrow','');
deco('.services .label','arrow','--r:10deg');
deco('.faq>div>.muted','arrow','--r:-55deg');
deco('.services','star','--s:20px;top:30%;right:12%',true);
deco('.services','dot','top:18%;right:28%;--d:1.5s',true);
deco('.why','star','--s:26px;top:45%;right:4%;--d:.8s',true);
deco('.hero','star','--s:18px;top:16%;left:42%;--d:1s',true);
deco('.hero','dot','top:25%;left:36%',true);
deco('footer>div:first-child','star','--s:16px;top:-14px;right:8%;--d:1.4s',true);
deco('.card:nth-child(odd) .shot','star','--s:20px;top:16px;right:18px',true);
deco('.card:nth-child(even) .shot','star','--s:14px;bottom:20px;left:18px;--d:1.8s',true);

// Circles
[['.hero','ring float','--s:18px;top:9%;left:30%'],
 ['.hero','solid pulse','--s:7px;top:31%;left:45%;--d:1s'],
 ['.hero','grad float','--s:14px;top:6%;right:7%;--d:2s'],
 ['.row:not(.faq)','ring float','--s:14px;top:calc(var(--section) - 34px);right:8%'],
 ['.row:not(.faq)','solid fade','--s:6px;top:calc(var(--section) - 12px);right:5%;--d:.8s'],
 ['.why','ring pulse','--s:20px;top:30%;right:10%'],
 ['.why','grad float','--s:16px;bottom:12%;right:18%;--d:1.6s'],
 ['.services','ring float','--s:22px;top:16%;right:9%'],
 ['.services','glow fade','--s:5px;bottom:9%;right:24%;--d:2s'],
 ['.faq>div:first-child','ring float','--s:16px;top:190px;left:12%'],
 ['.faq>div:first-child','grad pulse','--s:11px;top:220px;left:24%;--d:1.2s'],
 ['.page','ring float','--s:24px;top:70px;right:9%'],
 ['.page','solid pulse','--s:8px;top:112px;right:14%;--d:1s'],
 ['.card:nth-child(odd) .shot','ring float','--s:12px;bottom:18%;right:10%'],
 ['.card:nth-child(even) .shot','grad float','--s:14px;top:14%;left:9%;--d:1.4s'],
 ['.contact form','ring pulse','--s:18px;top:28px;right:32px'],
 ['.contact form','solid float','--s:7px;top:56px;right:64px;--d:1s'],
 ['.send-wrap','ring float','--s:10px;top:-16px;left:18px;--d:.5s'],
 ['footer>div:first-child','grad float','--s:14px;bottom:-22px;right:14%'],
].forEach(([t,type,style])=>deco(t,type,style,true));
// A few tiny sparkles beside selected circles
deco('.why','star','--s:11px;top:27%;right:8%;--d:1.2s',true);
deco('.page','star','--s:12px;top:58px;right:7%;--d:.6s',true);
deco('.faq>div:first-child','star','--s:10px;top:178px;left:19%;--d:.4s',true);

// Pop decorations in when they scroll into view
if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
  const seen=new IntersectionObserver(list=>list.forEach(e=>{ if(e.isIntersecting){ e.target.classList.remove('wait'); seen.unobserve(e.target); } }));
  document.querySelectorAll('.deco:not(.dot)').forEach(d=>{ d.classList.add('wait'); seen.observe(d); });
}

// Click or tap a circle or sparkle: it bounces, spins and drifts to a nearby spot
const still=matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('.deco:not(.arrow)').forEach(d=>{
  let turns=0;
  d.addEventListener('click',()=>{
    if(still.matches) return;
    const near=()=>Math.round(Math.random()*24-12);
    d.style.translate=near()+'px '+near()+'px';
    d.style.rotate=(++turns*180)+'deg';
    d.animate([{scale:1},{scale:1.8},{scale:.8},{scale:1.15},{scale:1}],{duration:800,easing:'ease-out'});
  });
});

// Accordions: one open item per group
document.querySelectorAll('.q').forEach(btn=>btn.addEventListener('click',()=>{
  const item=btn.parentElement, open=!item.classList.contains('open');
  item.parentElement.querySelectorAll('.item').forEach(i=>{ i.classList.remove('open'); i.firstElementChild.setAttribute('aria-expanded','false'); });
  item.classList.toggle('open',open); btn.setAttribute('aria-expanded',open);
}));

// Email delivery through FormSubmit (no key needed; the inbox owner activates it once)
const ENDPOINT='https://formsubmit.co/ajax/hiratabassum1039@gmail.com';
const form=document.getElementById('form'), status=form.querySelector('.status'), submit=form.querySelector('.send');
form.addEventListener('submit',async e=>{
  e.preventDefault();
  const data=Object.fromEntries(new FormData(form));
  data._subject='Portfolio message from '+data.name;
  submit.disabled=true; submit.textContent='Sending…'; status.textContent='';
  const abort=new AbortController(), timer=setTimeout(()=>abort.abort(),15000);
  try{
    const res=await fetch(ENDPOINT,{method:'POST',signal:abort.signal,headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)});
    const reply=await res.json();
    if(!res.ok||String(reply.success)!=='true') throw new Error(reply.message);
    form.reset(); status.textContent='Thank you. Your message has been sent.';
  }catch(err){
    const a=document.createElement('a'); a.href='mailto:hiratabassum1039@gmail.com'; a.textContent='email me directly';
    status.replaceChildren('Your message was not sent. Please try again or ',a,'.');
  }finally{ clearTimeout(timer); submit.disabled=false; submit.textContent='Send Message'; }
});
show();

// Sticky header shade and back-to-top button
const head=document.querySelector('header'), totop=document.querySelector('.totop');
function onScroll(){
  head.classList.toggle('scrolled',scrollY>8);
  totop.classList.toggle('show',scrollY>500);
}
addEventListener('scroll',onScroll,{passive:true});
addEventListener('hashchange',onScroll);
totop.addEventListener('click',()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
onScroll();

// Opening the folder directly (file://) needs explicit index.html links
if(location.protocol==='file:') document.querySelectorAll('a[href^="projects/"]').forEach(a=>a.href=a.getAttribute('href')+'/index.html');
