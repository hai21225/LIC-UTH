const libraryMotion=(()=>{
 const active=new Map()
 const media=typeof window.matchMedia==='function'?window.matchMedia('(prefers-reduced-motion: reduce)'):null
 const ease='cubic-bezier(.22,1,.36,1)'
 let observer,resize,autoObserver,autoEvents,glideFrame=0
 const autoplay=new Map()
 const enabled=()=>media&&!media.matches
 function interrupt(root){
  for(const [el,animation] of active){
   if(!el.isConnected||root?.contains(el)){animation.cancel();active.delete(el)}
  }
 }
 function clear(){
  autoObserver?.disconnect()
  autoEvents?.abort()
  for(const state of autoplay.values())clearTimeout(state.timer)
  autoplay.clear()
  cancelGlide()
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
 function syncPill(group){
  const selected=group.querySelector('[aria-pressed=true]')
  if(!selected)return
  group.style.setProperty('--pill-x',selected.offsetLeft+'px')
  group.style.setProperty('--pill-y',selected.offsetTop+'px')
  group.style.setProperty('--pill-width',selected.offsetWidth+'px')
  group.style.setProperty('--pill-height',selected.offsetHeight+'px')
  group.classList.add('motion-ready')
 }
 function switchers(){
  document.querySelectorAll('.switcher').forEach(syncPill)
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
  cards.forEach((el,i)=>play(el,[{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'translateY(0)'}],{duration:460,delay:Math.min(i,5)*45,fill:'backwards'}))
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
  if(Math.abs(height-previousHeight)>2)play(el,[{height:previousHeight+'px'},{height:height+'px'}],{duration:320})
  books()
 }
 function campus(){
  const panel=document.querySelector('#campus-panel')
  if(!panel||!enabled())return
  const rect=panel.getBoundingClientRect()
  if(rect.top>=innerHeight||rect.bottom<=0)return
  interrupt(panel)
  const image=panel.querySelector('img'),text=panel.querySelector('div')
  play(text,[{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:420})
  if(image){
   image.loading='eager'
   const reveal=()=>play(image,[{opacity:.3,clipPath:'inset(0 8% 0 0 round 14px)'},{opacity:1,clipPath:'inset(0 0% 0 0 round 14px)'}],{duration:620})
   if(image.complete)reveal()
   else image.decode().then(reveal).catch(()=>{})
  }
 }
 function photo(html){
  const container=document.querySelector('#photo'),layer=document.createElement('div')
  layer.className='photo-layer'
  layer.innerHTML=html
  container.append(layer)
  const animation=play(layer,[{opacity:0},{opacity:1}],{duration:1200})
  const settle=()=>{if(layer.isConnected&&container.lastElementChild===layer)for(const old of [...container.children])if(old!==layer)old.remove()}
  if(animation)animation.finished.then(settle).catch(()=>{})
  else settle()
 }
 function glide(target,duration=1050){
  const el=document.querySelector('.shelf')
  if(!el)return
  cancelGlide()
  const from=el.scrollLeft,to=Math.max(0,Math.min(target,el.scrollWidth-el.clientWidth))
  if(!enabled()){el.scrollLeft=to;return}
  const started=performance.now()
  const step=now=>{
   if(!el.isConnected){glideFrame=0;return}
   const t=Math.min(1,(now-started)/duration),e=t*t*t*(t*(t*6-15)+10)
   el.scrollLeft=from+(to-from)*e
   if(t<1)glideFrame=requestAnimationFrame(step)
   else glideFrame=0
  }
  glideFrame=requestAnimationFrame(step)
 }
 function cancelGlide(){
  if(glideFrame)cancelAnimationFrame(glideFrame)
  glideFrame=0
 }
 function updateAuto(state){
  const button=state.root.querySelector('[data-auto]')
  const paused=state.paused||!enabled()
  button.setAttribute('aria-pressed',String(paused))
  button.setAttribute('aria-label',(paused?'Phát tự động ':'Tạm dừng ')+state.label)
  button.title=button.getAttribute('aria-label')
  button.classList.toggle('paused',paused)
 }
 function scheduleAuto(state){
  clearTimeout(state.timer)
  if(state.paused||state.hover||!state.visible||document.hidden||!enabled())return
  state.timer=setTimeout(()=>{
   if(document.querySelector('dialog[open]')||document.body.classList.contains('expanded')){scheduleAuto(state);return}
   state.advance()
   scheduleAuto(state)
  },state.delay)
 }
 function pause(kind){
  const state=autoplay.get(kind)
  if(!state)return
  state.paused=true
  state.root.querySelector('[data-auto]').dataset.paused='true'
  clearTimeout(state.timer)
  if(kind==='shelf')cancelGlide()
  updateAuto(state)
 }
 function startAuto(){
  autoEvents=new AbortController()
  const signal=autoEvents.signal
  autoObserver=new IntersectionObserver(entries=>{
   for(const entry of entries){
    const state=[...autoplay.values()].find(s=>s.root===entry.target)
    if(!state)continue
    state.visible=entry.isIntersecting&&entry.intersectionRatio>=.2
    scheduleAuto(state)
   }
  },{threshold:.2})
  const configurations=[
   ['hero','.hero','trình chiếu ảnh',6800,()=>{
    document.querySelector('[data-op="next"]').dispatchEvent(new CustomEvent('click',{bubbles:true,detail:{autoplay:true}}))
   }],
   ['shelf','.discovery','kệ học liệu',4200,state=>{
    const el=document.querySelector('.shelf'),end=el.scrollWidth-el.clientWidth
    if(end<=2)return
    const step=el.children[1].offsetLeft-el.children[0].offsetLeft
    if(el.scrollLeft>=end-2)state.direction=-1
    if(el.scrollLeft<=2)state.direction=1
    glide(el.scrollLeft+step*state.direction)
   }]
  ]
  for(const [kind,selector,label,delay,advance] of configurations){
   const root=document.querySelector(selector),button=root?.querySelector('[data-auto]')
   if(!button)continue
   const state={root,label,delay,advance:()=>advance(state),paused:button.dataset.paused==='true',hover:root.matches(':hover'),visible:false,direction:1}
   autoplay.set(kind,state)
   if(kind==='shelf')root.querySelector('.shelf').classList.add('auto-carousel')
   button.addEventListener('click',()=>{
    state.paused=!state.paused
    button.dataset.paused=String(state.paused)
    updateAuto(state)
    scheduleAuto(state)
   },{signal})
   root.addEventListener('pointerenter',()=>{state.hover=true;clearTimeout(state.timer)},{signal,passive:true})
   root.addEventListener('pointerleave',()=>{state.hover=false;scheduleAuto(state)},{signal,passive:true})
   root.addEventListener('focusin',e=>{if(!e.target.closest('[data-auto]'))pause(kind)},{signal})
   root.addEventListener('pointerdown',e=>{if(!e.target.closest('[data-auto]'))pause(kind)},{signal,passive:true})
   if(kind==='shelf')root.addEventListener('wheel',()=>pause(kind),{signal,passive:true})
   updateAuto(state)
   autoObserver.observe(root)
  }
  document.addEventListener('visibilitychange',()=>{
   if(document.hidden)cancelGlide()
   for(const state of autoplay.values())scheduleAuto(state)
  },{signal})
 }

 function init(enter=true){
  if(!document.querySelectorAll)return
  switchers()
  resize=new ResizeObserver(switchers)
  document.querySelectorAll('.switcher').forEach(el=>resize.observe(el))
  document.fonts?.ready.then(()=>{if(document.querySelector('.switcher'))switchers()})
  startAuto()
  if(!enabled())return
  if(enter&&document.querySelector('.campus-detail'))campus()
  if(enter){
   play(document.querySelector('.hero-copy'),[{opacity:0,transform:'translateY(22px)'},{opacity:1,transform:'translateY(0)'}],{duration:700})
   play(document.querySelector('.hero-search'),[{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'translateY(0)'}],{duration:600,delay:100,fill:'backwards'})
   play(document.querySelector('.hero .slides'),[{opacity:0},{opacity:1}],{duration:500,delay:180,fill:'backwards'})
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
    }else play(el,[{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'translateY(0)'}],{duration:560})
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
 return {init,clear,switchers,captureShelf,shelf,campus,photo,glide,pause}
})()
