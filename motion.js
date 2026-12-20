const libraryMotion=(()=>{
 const active=new Map()
 const media=typeof window.matchMedia==='function'?window.matchMedia('(prefers-reduced-motion: reduce)'):null
 const ease='cubic-bezier(.22,1,.36,1)'
 let observer,resize,arrowObserver,photoObserver,photoTimer
 const enabled=()=>media&&!media.matches
 function interrupt(root){
  for(const [el,animation] of active){
   if(!el.isConnected||root?.contains(el)){animation.cancel();active.delete(el)}
  }
 }
 function clear(){
  arrowObserver?.disconnect()
  photoObserver?.disconnect()
  if(photoTimer)clearInterval(photoTimer)
  observer?.disconnect()
  resize?.disconnect()
  for(const animation of active.values())animation.cancel()
  active.clear()
  const photo=document.querySelector?.('#photo')
  if(photo?.children)for(const layer of [...photo.children].slice(0,-1))layer.remove()
 }
 function play(el,frames,options={}){
  if(!el?.isConnected||!el.animate||!enabled())return
  interrupt()
  active.get(el)?.cancel()
  const animation=el.animate(frames,{duration:480,easing:ease,...options})
  active.set(el,animation)
  animation.finished.catch(()=>{}).finally(()=>{if(active.get(el)===animation)active.delete(el)})
  return animation
 }
 function switchers(){
  const group=document.querySelector('.discovery .switcher')
  const selected=group?.querySelector('[aria-pressed=true]')
  if(!selected)return
  group.style.setProperty('--tab-x',selected.offsetLeft+'px')
  group.style.setProperty('--tab-width',selected.offsetWidth+'px')
  group.classList.add('motion-ready')
 }
 function books(){
  const shelf=document.querySelector('.shelf')
  if(!shelf||!enabled())return
  const rect=shelf.getBoundingClientRect()
  if(rect.top>=innerHeight||rect.bottom<=0)return
  const cards=[...shelf.children].filter(el=>{
   const box=el.getBoundingClientRect()
   return box.right>rect.left+12&&box.left<rect.right-12
  })
  cards.forEach((el,i)=>play(el,[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:220,delay:Math.min(i,5)*24,fill:'backwards'}))
 }
 function captureShelf(){
  const shelf=document.querySelector('.shelf')
  const height=shelf.getBoundingClientRect().height
  interrupt(shelf)
  return height
 }
 function shelf(previousHeight){
  const el=document.querySelector('.shelf')
  const height=el.getBoundingClientRect().height
  if(Math.abs(height-previousHeight)>2)play(el,[{height:previousHeight+'px'},{height:height+'px'}],{duration:240})
  books()
 }
 function campus(){
  const panel=document.querySelector('#campus-panel')
  if(!panel||!enabled())return
  const rect=panel.getBoundingClientRect()
  if(rect.top>=innerHeight||rect.bottom<=0)return
  interrupt(panel)
  const image=panel.querySelector('img'),text=panel.querySelector('div')
  play(text,[{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:280})
  if(image){
   image.loading='eager'
   const reveal=()=>play(image,[{opacity:.3,clipPath:'inset(0 8% 0 0 round 14px)'},{opacity:1,clipPath:'inset(0 0% 0 0 round 14px)'}],{duration:380})
   if(image.complete)reveal()
   else image.decode().then(reveal).catch(()=>{})
  }
 }
 function photo(html){
  const container=document.querySelector('#photo'),layer=document.createElement('div')
  layer.className='photo-layer'
  layer.innerHTML=html
  container.append(layer)
  const animation=play(layer,[{opacity:0},{opacity:1}],{duration:1250,easing:'ease-in-out'})
  const settle=()=>{if(layer.isConnected&&container.lastElementChild===layer)for(const old of [...container.children])if(old!==layer)old.remove()}
  if(animation)animation.finished.then(settle).catch(()=>{})
  else settle()
 }
 function startSlideshow(){
  const hero=document.querySelector('.hero')
  if(!hero)return
  photoObserver=new IntersectionObserver(([entry])=>{
   clearInterval(photoTimer)
   if(entry.intersectionRatio<.2)return
   photoTimer=setInterval(()=>{
    if(document.hidden||hero.matches(':focus-within')||hero.querySelector('.photo-caption:hover'))return
    if(document.querySelector('dialog[open]')||document.body.classList.contains('expanded'))return
    showPhoto((slide+1)%campuses.length,true)
   },4500)
  },{threshold:.2})
  photoObserver.observe(hero)
 }

 function init(enter=true){
  if(!document.querySelectorAll)return
  const tabs=document.querySelector('.discovery .switcher')
  if(tabs){
   switchers()
   resize=new ResizeObserver(switchers)
   resize.observe(tabs)
   arrowObserver=new IntersectionObserver(([entry])=>{
    entry.target.classList.toggle('below-view',!entry.isIntersecting)
   },{rootMargin:'0px 0px -128px'})
   arrowObserver.observe(document.querySelector('.arrows'))
   document.fonts?.ready.then(switchers)
  }
  if(!enabled())return
  startSlideshow()
  if(enter&&document.querySelector('.campus-detail'))campus()
  if(enter){
   play(document.querySelector('.hero-copy'),[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],{duration:300})
  }
  observer=new IntersectionObserver(entries=>{
   for(const entry of entries){
    if(!entry.isIntersecting)continue
    const el=entry.target
    observer.unobserve(el)
    el.dataset.motionSeen='true'
    if(el.contains(document.activeElement))continue
    if(el.matches('.discovery')){
     play(el.querySelector('.heading'),[{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'translateY(0)'}])
     books()
    }else if(el.matches('.hours')){
     play(el.querySelector('.heading'),[{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}])
     campus()
    }else play(el,[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],{duration:320})
   }
  },{threshold:.1,rootMargin:'0px 0px -20px 0px'})
  document.querySelectorAll('.discovery,.resources,.topics,.hours,.updates,.homepage .partners-grid').forEach(el=>{
   if(!el.dataset.motionSeen)observer.observe(el)
  })
 }
 media?.addEventListener('change',()=>{clear();init(false)})
 document.addEventListener('focusin',e=>{
  for(const [el,animation] of active){
   if(el.contains(e.target)){animation.cancel();active.delete(el)}
  }
 })
 return {init,clear,switchers,captureShelf,shelf,campus,photo}
})()
