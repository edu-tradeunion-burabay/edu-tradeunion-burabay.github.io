(()=>{
 const b=document.getElementById('menuToggle'),n=document.getElementById('mainNav'),up=document.getElementById('scrollTop'),back=document.getElementById('pageBack');
 // One authoritative navigation vocabulary for every page and language.
 const vocabulary={home:['Главная','Басты бет'],about:['О профсоюзе','Кәсіподақ туралы'],history:['История профсоюза','Кәсіподақ тарихы'],news:['Новости','Жаңалықтар'],docs:['Документы','Құжаттар'],help:['Правовая помощь','Құқықтық көмек'],events:['Мероприятия','Іс-шаралар'],gallery:['Фотогалерея','Фотогалерея'],leadership:['Руководство','Басшылық'],organizations:['Первичные организации','Бастапқы ұйымдар'],membership:['Участники','Мүшелер'],membershipTitle:['Участники профсоюза','Кәсіподақ мүшелері'],contacts:['Контакты','Байланыс']};
 if(typeof strings!=='undefined')for(const [key,value] of Object.entries(vocabulary)){strings.ru[key]=value[0];strings.kk[key]=value[1]}
 function labels(){const kk=document.documentElement.lang==='kk',i=kk?1:0;
  for(const a of document.querySelectorAll('[data-nav-label],[data-t]')){const key=a.dataset.navLabel||a.dataset.t;if(vocabulary[key])a.textContent=vocabulary[key][i]}
  if(up){up.title=kk?'Жоғары':'Наверх';up.setAttribute('aria-label',up.title)}if(back)back.textContent=kk?'← Артқа':'← Назад';
 }
 if(typeof setLang==='function'){const previous=setLang;setLang=function(l){previous(l);labels()}}
 new MutationObserver(labels).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});addEventListener('pageshow',labels);labels();
 if(b&&n){function fit(){const h=window.visualViewport?.height||window.innerHeight;n.style.setProperty('--menu-space',Math.max(60,h-n.parentElement.getBoundingClientRect().bottom-8)+'px')}
 function toggle(v){fit();n.classList.toggle('open',v);b.setAttribute('aria-expanded',String(v));n.inert=!v}
 toggle(false);window.addEventListener('resize',fit);window.visualViewport?.addEventListener('resize',fit);window.addEventListener('scroll',fit,{passive:true});b.addEventListener('click',()=>toggle(!n.classList.contains('open')));n.addEventListener('click',e=>{if(e.target.closest('a'))toggle(false)});document.addEventListener('click',e=>{if(!n.contains(e.target)&&!b.contains(e.target))toggle(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&n.classList.contains('open')){toggle(false);b.focus()}});addEventListener('pageshow',()=>toggle(false));}
 if(back)back.addEventListener('click',e=>{try{const r=new URL(document.referrer);if(r.origin===location.origin&&r.pathname!==location.pathname&&history.length>1){e.preventDefault();history.back()}}catch{}});
 if(up){function scroll(){up.hidden=window.scrollY<180}window.addEventListener('scroll',scroll,{passive:true});scroll();up.addEventListener('click',()=>window.scrollTo({top:0,behavior:(matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.dataset.a11yMotion==='off')?'instant':'smooth'}))}
})();
