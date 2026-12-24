const libraryMotion=(()=>{
 const active=new Map()
 const media=typeof window.matchMedia==='function'?window.matchMedia('(prefers-reduced-motion: reduce)'):null
 const ease='cubic-bezier(.22,1,.36,1)'
 let resize,arrowObserver,entryObserver,harborObserver,harborCleanup
 const enabled=()=>media&&!media.matches
 function interrupt(root){
  for(const [el,animation] of active){
   if(!el.isConnected||root?.contains(el)){animation.cancel();active.delete(el)}
  }
 }
 function clear(){
  arrowObserver?.disconnect()
  entryObserver?.disconnect()
  resize?.disconnect()
  harborObserver?.disconnect()
  harborCleanup?.()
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
 function openBook(){
  if(!enabled())return
  const reader=document.querySelector('.subject-reader'),pages=reader?.querySelector('.subject-reader-pages')
  if(!pages)return
  reader.classList.add('is-opening')
  pages.inert=true
  const finish=()=>{reader.classList.remove('is-opening');pages.inert=false}
  const animation=reader.querySelector('.book-opening').getAnimations()[0]
  if(animation)animation.finished.then(finish,finish)
  else finish()
 }
 function harbor(){
  const scene=document.querySelector('.knowledge-harbor')
  if(!scene)return
  const control=scene.querySelector('[data-op=motion]')
  control.disabled=!enabled()
  control.textContent=enabled()?(scene.classList.contains('motion-paused')?'Tiếp tục chuyển động':'Tạm dừng chuyển động'):'Đã giảm chuyển động'
  if(!enabled())return
  harborObserver=new IntersectionObserver(([entry])=>scene.classList.toggle('motion-outside',!entry.isIntersecting))
  harborObserver.observe(scene)
  const world=scene.querySelector('.harbor-world')
  let frame
  const reset=()=>{
   cancelAnimationFrame(frame)
   world.style.removeProperty('--tilt-x')
   world.style.removeProperty('--tilt-y')
  }
  const move=e=>{
   if(e.pointerType!=='mouse'||scene.classList.contains('motion-paused'))return
   cancelAnimationFrame(frame)
   frame=requestAnimationFrame(()=>{
    if(!enabled()||!scene.isConnected||scene.classList.contains('motion-paused'))return
    const box=scene.getBoundingClientRect()
    world.style.setProperty('--tilt-x',((.5-(e.clientY-box.top)/box.height)*10).toFixed(2)+'deg')
    world.style.setProperty('--tilt-y',(((e.clientX-box.left)/box.width-.5)*14).toFixed(2)+'deg')
   })
  }
  scene.addEventListener('pointermove',move)
  scene.addEventListener('pointerleave',reset)
  scene.addEventListener('pointercancel',reset)
  harborCleanup=()=>{
   reset()
   scene.removeEventListener('pointermove',move)
   scene.removeEventListener('pointerleave',reset)
   scene.removeEventListener('pointercancel',reset)
  }
 }
 function toggleHarbor(){
  const scene=document.querySelector('.knowledge-harbor'),control=scene.querySelector('[data-op=motion]')
  const paused=scene.classList.toggle('motion-paused')
  control.setAttribute('aria-pressed',paused)
  control.textContent=paused?'Tiếp tục chuyển động':'Tạm dừng chuyển động'
  if(paused){
   const world=scene.querySelector('.harbor-world')
   world.style.removeProperty('--tilt-x')
   world.style.removeProperty('--tilt-y')
  }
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
  stagger(cards,shelf.querySelector('.digital-row')?'translateX(-24px)':'perspective(950px) rotateY(54deg)',0,52)
 }
 function stagger(items,transform,delay=0,step=36){
  const frames=[{opacity:.2,transform},{opacity:1,transform:'none'}]
  items.forEach((el,i)=>play(el,frames,{duration:520,easing:'cubic-bezier(.3,.55,.3,1)',delay:delay+i*step,fill:'backwards'}))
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
   const reveal=()=>play(image,[{opacity:.3,clipPath:'inset(0 8% 0 0 round 10px)'},{opacity:1,clipPath:'inset(0 0% 0 0 round 10px)'}],{duration:380})
   if(image.complete)reveal()
   else image.decode().then(reveal).catch(()=>{})
  }
 }
 function photo(html){
  const container=document.querySelector('#photo'),layer=document.createElement('div')
  layer.className='photo-layer'
  layer.innerHTML=html
  container.append(layer)
  const animation=play(layer,[{opacity:0},{opacity:1}],{duration:400})
  const settle=()=>{if(layer.isConnected&&container.lastElementChild===layer)for(const old of [...container.children])if(old!==layer)old.remove()}
  if(animation)animation.finished.then(settle).catch(()=>{})
  else settle()
 }
 function standBooks(el,observer,seen){
  // Different spine heights share a baseline, including on the two-row mobile shelf.
  const bottom=el.offsetTop+el.offsetHeight
  const row=[...el.parentElement.children].filter(book=>Math.abs(book.offsetTop+book.offsetHeight-bottom)<2)
  row.forEach((book,i)=>{
   seen.add(book)
   observer.unobserve(book)
   if(book.contains(document.activeElement))return
   play(book,[
    {opacity:.3,transform:'rotate(-10deg) scaleY(.9)'},
    {opacity:1,transform:'rotate(1.5deg)',offset:.7},
    {transform:'none'}
   ],{duration:490,delay:i*38,easing:'ease-out',fill:'backwards'})
  })
 }
 function revealSections(enter){
  entryObserver=new IntersectionObserver((entries,observer)=>{
   const seen=new Set()
   for(const {target,isIntersecting} of entries){
    if(!isIntersecting||seen.has(target))continue
    observer.unobserve(target)
    if(target.contains(document.activeElement))continue
    if(target.matches('.shelf'))books()
    else if(target.matches('.topic-tags a'))standBooks(target,observer,seen)
    else if(target.matches('.resource-copy')){
     stagger([target],'translateX(-42px) skewX(-5deg)')
    }else if(target.matches('.learning-links')){
     stagger([...target.children],'translateX(52px)',0,85)
    }else if(target.matches('#campus-panel')){
     const [photo,info]=target.children
     stagger([photo],'translateY(-18px) rotate(-4deg) scale(.91)')
     stagger([info],'translateX(-22px)',110)
    }else if(target.matches('.story')){
     stagger([target],'perspective(950px) rotateX(-18deg) translateY(24px)')
    }else if(target.matches('.notice')){
     stagger([target.querySelector('time')],'perspective(350px) rotateX(-85deg)')
    }else if(target.matches('.partners-grid')){
     stagger(target.querySelectorAll('img'),'scale(.68)',0,70)
    }else stagger([target],'translateY(16px)')
   }
  })
  const blocks='.discovery .heading,.shelf,.resource-copy,.learning-links,.topics .heading,.topics .topic-tags a,.hours .heading,.hours #campus-panel,.updates .story,.updates .notice,.partners-grid'
  document.querySelectorAll(blocks).forEach(el=>{
   if(enter||el.getBoundingClientRect().top>=innerHeight)entryObserver.observe(el)
  })
 }
 function init(enter=true){
  if(!document.querySelectorAll)return
  harbor()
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
  if(enter&&document.querySelector('.campus-detail'))campus()
  if(!tabs)return
  revealSections(enter)
  if(enter){
   play(document.querySelector('.hero-copy'),[{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none'}],{duration:540})
   stagger(document.querySelectorAll('.shortcut a'),'translateY(12px)',120)
  }
 }
 media?.addEventListener('change',()=>{clear();init(false)})
 document.addEventListener('focusin',e=>{
  for(const [el,animation] of active){
   if(el.contains(e.target)){animation.cancel();active.delete(el)}
  }
 })
 document.addEventListener('pointerover',e=>{
  const book=e.target.closest('.subject-shelf>a')
  if(book)interrupt(book)
 })
 return {init,clear,switchers,captureShelf,shelf,campus,photo,toggleHarbor,openBook}
})()
