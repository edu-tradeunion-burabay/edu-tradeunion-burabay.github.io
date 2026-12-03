/* Small, read-only preview of the latest published district photos. */
(()=>{
 const root=document.getElementById('aboutGalleryPreview');
 if(!root||typeof db==='undefined')return;
 let rows=[];
 function render(){
  root.replaceChildren();
  const kk=document.documentElement.lang==='kk';
  for(const row of rows){
   const url=safeUrl(row.image_url);if(!url)continue;
   const a=document.createElement('a');a.href='gallery.html';a.className='about-gallery-photo';
   const title=(kk?row.title_kz:row.title_ru)||row.title_ru||row.title_kz||row.album||(kk?'Фотогалерея':'Фотогалерея');
   const image=document.createElement('img');image.src=url;image.alt=title;image.loading='lazy';image.decoding='async';
   image.addEventListener('error',()=>{a.remove();root.hidden=!root.childElementCount},{once:true});
   const label=document.createElement('span');label.textContent=title;a.append(image,label);root.append(a);
  }
  root.hidden=!root.childElementCount;
 }
 new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 (async()=>{try{const r=await db.from('gallery').select('title_ru,title_kz,image_url,album').eq('published',true).order('created_at',{ascending:false}).limit(3);if(!r.error&&Array.isArray(r.data)){rows=r.data;render()}}catch{}})();
})();
