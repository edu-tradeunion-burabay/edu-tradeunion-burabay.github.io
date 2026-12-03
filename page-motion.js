(()=>{
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const enabled=()=>!reduced.matches&&document.documentElement.dataset.a11yMotion!=='off';
  let pending=false,timer;
  function restore(event){clearTimeout(timer);pending=false;document.body.classList.remove('union-exiting');if(event?.persisted&&enabled()){const m=document.querySelector('main');if(m){m.style.animation='none';void m.offsetWidth;m.style.removeProperty('animation');}}}
  addEventListener('pageshow',restore);
  document.addEventListener('click',e=>{
    if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||!enabled())return;
    const a=e.target.closest('a[href]');if(!a||a.hasAttribute('download')||(a.target&&a.target!=='_self'))return;
    let u;try{u=new URL(a.href,location.href)}catch{return}
    if(u.origin!==location.origin||!/^https?:$/.test(u.protocol)||(!u.pathname.endsWith('/')&&!u.pathname.endsWith('.html'))||u.pathname===location.pathname&&u.search===location.search)return;
    e.preventDefault();if(pending)return;pending=true;
    document.body.classList.add('union-exiting');timer=setTimeout(()=>location.assign(u.href),230);
  });
})();
