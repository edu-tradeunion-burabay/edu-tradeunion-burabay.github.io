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
