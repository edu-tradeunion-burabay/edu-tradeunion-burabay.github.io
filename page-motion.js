(()=>{
 const root=document.documentElement, reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const enabled=()=>!reduced.matches&&root.dataset.a11yMotion!=='off';
 let pending=false,timer;
 addEventListener('pageshow',()=>{clearTimeout(timer);pending=false;document.body.classList.remove('union-exiting')});
 document.addEventListener('click',e=>{
  if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||!enabled())return;
  const a=e.target.closest('a[href]');if(!a||a.hasAttribute('download')||(a.target&&a.target!=='_self'))return;
  let u;try{u=new URL(a.href,location.href)}catch{return}
  if(u.origin!==location.origin||!/^https?:$/.test(u.protocol)||(!u.pathname.endsWith('/')&&!u.pathname.endsWith('.html'))||(u.pathname===location.pathname&&u.search===location.search))return;
  e.preventDefault();if(pending)return;pending=true;document.body.classList.add('union-exiting');timer=setTimeout(()=>location.assign(u.href),150);
 });
 document.addEventListener('DOMContentLoaded',()=>{
  if(!document.body.dataset.page)return;
  const bar=document.createElement('div');bar.id='pageProgress';bar.setAttribute('aria-hidden','true');document.body.append(bar);
  function update(){const max=root.scrollHeight-innerHeight;bar.style.setProperty('--progress',Math.max(0,Math.min(1,max>0?scrollY/max:0)))}
  addEventListener('scroll',update,{passive:true});addEventListener('resize',update);document.addEventListener('union-data-ready',update);update();
  if(!('IntersectionObserver' in window))return;
  const seen=new WeakSet(),io=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){if(enabled())e.target.classList.add('premium-arrive');io.unobserve(e.target)}}},{threshold:.05});
  function scan(){document.querySelectorAll('main .card,main .document-item,main .gallery-tile,main .history-step,main .calendar-panel').forEach(n=>{if(!seen.has(n)&&!n.closest('[hidden]')){seen.add(n);io.observe(n)}})}
  scan();document.addEventListener('union-data-ready',scan);
 });
})();
