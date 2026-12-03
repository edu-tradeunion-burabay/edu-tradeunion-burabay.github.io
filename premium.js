(()=>{
 const root=document.documentElement;
 function refresh(){
  const kk=root.lang==='kk';
  const portal=document.querySelector('[data-premium-portal]');if(portal)portal.textContent=kk?'Ақпараттық портал':'Информационный портал';
  const strip=document.querySelector('.premium-latest');if(!strip)return;
  const first=document.querySelector('#news .news-item h3');
  strip.hidden=!first;if(!first)return;
  strip.querySelector('.premium-latest-label').textContent=kk?'Соңғы жаңалық':'Последняя новость';
  strip.querySelector('.premium-latest-link').textContent=first.textContent;
 }
 document.addEventListener('union-data-ready',refresh);
 new MutationObserver(()=>queueMicrotask(refresh)).observe(root,{attributes:true,attributeFilter:['lang']});
 document.addEventListener('DOMContentLoaded',refresh);
 // Dynamic cards use the same restrained reveal, without hiding the content if JS fails.
})();

// Animate the footer emblem only when it first enters the viewport.
(()=>{function init(){const logo=document.querySelector('footer .footer-logo');if(!logo||!('IntersectionObserver' in window))return;const io=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&document.documentElement.dataset.a11yMotion!=='off')logo.classList.add('brand-logo-visible');io.disconnect()}}},{threshold:.2});io.observe(logo)}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init()})();
