/* Main screen slides. Public read only; all content inserted as plain text. */
(()=>{
 const hero=document.querySelector('.union-hero');if(!hero)return;
 const root=document.documentElement,copy=hero.querySelector('.union-copy'),h=hero.querySelector('h1'),intro=copy.querySelector('p'),primary=copy.querySelector('.union-primary'),secondary=copy.querySelector('.union-secondary'),img=hero.querySelector('.union-complete img');
 const originalImage=img.getAttribute('src'),motion=matchMedia('(prefers-reduced-motion: reduce)');
 const enabled=()=>!motion.matches&&root.dataset.a11yMotion!=='off';
 const make=(tag,cls)=>{const n=document.createElement(tag);if(cls)n.className=cls;return n};
 const control=make('div','hero-slide-controls');control.hidden=true;
 const prev=make('button'),next=make('button'),pause=make('button'),count=make('span','hero-slide-count');
 for(const b of [prev,next,pause])b.type='button';prev.textContent='‹';next.textContent='›';control.append(prev,count,next,pause);copy.append(control);
 let slides=[],index=0,timer,paused=false,hover=false,focus=false,activeImage='',imageToken=0;
 const kk=()=>root.lang==='kk';
 function words(){return kk()?{prev:'Алдыңғы слайд',next:'Келесі слайд',pause:'Кідірту',play:'Жалғастыру',of:' / '}:{prev:'Предыдущий слайд',next:'Следующий слайд',pause:'Пауза',play:'Продолжить',of:' / '}}
 function localized(row,key,fallback){return String((kk()?row[key+'_kz']:row[key+'_ru'])||row[key+'_ru']||fallback||'').trim()}
 function syncControls(){const w=words();prev.setAttribute('aria-label',w.prev);next.setAttribute('aria-label',w.next);count.textContent=`${index+1}${w.of}${slides.length}`;pause.hidden=!enabled();pause.textContent=paused?w.play:w.pause;pause.setAttribute('aria-label',pause.textContent);control.hidden=slides.length<2}
 function schedule(){clearTimeout(timer);if(slides.length<2||paused||hover||focus||document.hidden||!enabled())return;const n=Number(slides[index].duration_seconds)||8;timer=setTimeout(()=>show(index+1,true),Math.max(5,Math.min(60,n))*1000)}
 function updatePhoto(url){const target=safeUrl(url)||originalImage;if(target===activeImage)return;activeImage=target;const token=++imageToken;const preload=new Image();preload.onload=()=>{if(token!==imageToken)return;img.src=target};preload.onerror=()=>{if(token!==imageToken)return;img.src=originalImage};preload.src=target}
 function show(i,animate=false){if(!slides.length)return;index=(i+slides.length)%slides.length;const row=slides[index],t=strings[kk()?'kk':'ru'];
  const title=localized(row,'title',[t.heroFirst,t.heroAccent,t.heroLast].join(' '));
  const match=title.match(/(?:права|құқықтарын)/iu);h.replaceChildren();if(match){h.append(document.createTextNode(title.slice(0,match.index)));const accent=make('span','union-accent');accent.textContent=match[0];h.append(accent,document.createTextNode(title.slice(match.index+match[0].length)))}else h.textContent=title;
  intro.textContent=localized(row,'subtitle',t.heroIntro);primary.querySelector('span').textContent=localized(row,'button',t.heroJoin);secondary.textContent=localized(row,'second_button',t.heroMore);
  primary.href=safeHeroLink(row.link_url)||'membership.html';secondary.href=safeHeroLink(row.second_link_url)||'about.html';
  updatePhoto(row.image_url);syncControls();if(animate&&enabled()){hero.classList.remove('hero-slide-change');void hero.offsetWidth;hero.classList.add('hero-slide-change')}schedule();
 }
 prev.onclick=()=>show(index-1,true);next.onclick=()=>show(index+1,true);pause.onclick=()=>{paused=!paused;syncControls();schedule()};
 hero.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hover=true;schedule()}});hero.addEventListener('pointerleave',()=>{hover=false;schedule()});hero.addEventListener('focusin',()=>{focus=true;schedule()});hero.addEventListener('focusout',()=>{queueMicrotask(()=>{focus=hero.contains(document.activeElement);schedule()})});document.addEventListener('visibilitychange',schedule);
 new MutationObserver(entries=>{if(!slides.length)return;if(entries.some(e=>e.attributeName==='lang'))show(index);else{syncControls();schedule()}}).observe(root,{attributes:true,attributeFilter:['lang','data-a11y-motion']});motion.addEventListener?.('change',()=>{syncControls();schedule()});
 // Fetch current published slides, not drafts. A failed/empty query leaves the original hero intact.
 async function init(){try{const r=await db.from('banners').select('id,title_ru,title_kz,subtitle_ru,subtitle_kz,image_url,link_url,button_ru,button_kz,second_link_url,second_button_ru,second_button_kz,duration_seconds,sort_order').eq('published',true).order('sort_order',{ascending:true}).order('id',{ascending:true}).limit(30);if(r.error)throw r.error;slides=(r.data||[]).filter(x=>String(x.title_ru||x.title_kz||'').trim());if(slides.length)show(0)}catch(e){console.warn('Главный экран: используются исходные настройки.',e.message)}}
 init();
})();
