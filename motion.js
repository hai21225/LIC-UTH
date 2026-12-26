const libraryMotion=(()=>{
 // Adjustable animation timing (ms).
 const FLIGHT_CONFIG={
  desktopDuration:900,
  mobileDuration:650,
  openDesktopDuration:850,
  openMobileDuration:600,
  targetBookId:27290,
  resetScrollY:24
 }

 const active=new Map()
 const media=typeof window.matchMedia==='function'?window.matchMedia('(prefers-reduced-motion: reduce)'):null
 const ease='cubic-bezier(.22,1,.36,1)'
 let resize,arrowObserver,entryObserver,flightCleanup,heroIdleCleanup

 const enabled=()=>media&&!media.matches
 const clamp=(v,min,max)=>v<min?min:v>max?max:v
 const lerp=(a,b,t)=>a+(b-a)*t
 const span=(t,a,b)=>clamp((t-a)/(b-a),0,1)
 const easeOutCubic=t=>1-Math.pow(1-t,3)
 const easeInOutCubic=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2
 const easeOutQuart=t=>1-Math.pow(1-t,4)

 // Two-way pop-up book fold (scroll down) & open (scroll up) FLIP state machine.
 const flight={
  state:'idle', // 'idle' | 'closing' | 'landed' | 'opening'
  raf:0,
  layer:null,
  targetCover:null,
  heroStage:null,
  startTime:0,
  duration:FLIGHT_CONFIG.desktopDuration,
  startRect:null,
  startScrollY:0,
  nodes:null,
  lastScrollY:0
 }

 function interrupt(root){
  for(const [el,animation] of active){
   if(!el.isConnected||root?.contains(el)){animation.cancel();active.delete(el)}
  }
 }

 function finishFlightCleanup(restoreHero=true){
  if(flight.raf){cancelAnimationFrame(flight.raf);flight.raf=0}
  if(flight.targetCover){
   flight.targetCover.classList.remove('is-flight-hidden')
   flight.targetCover=null
  }
  if(flight.layer){
   flight.layer.remove()
   flight.layer=null
  }
  if(restoreHero&&flight.heroStage){
   flight.heroStage.classList.remove('is-book-departed')
  }
  flight.nodes=null
  flight.startRect=null
 }

 function cancelFlight(restoreHero=true){
  finishFlightCleanup(restoreHero)
  flight.lastScrollY=window.scrollY
  if(restoreHero)flight.state='idle'
  else if(flight.state==='closing'||flight.state==='opening')flight.state='landed'
 }

 function getTargetCover(){
  return document.querySelector(`#book-shelf [data-target-cover="${FLIGHT_CONFIG.targetBookId}"]`)
 }

 function collectNodes(layer,mover){
  return {
   mover,
   pivot:layer.querySelector('.popup-book-pivot'),
   leftHalf:layer.querySelector('.book-left-half'),
   spine:layer.querySelector('.book-spine-hinge'),
   ribbon:layer.querySelector('.book-ribbon'),
   craneLeft:layer.querySelector('.piece-crane-left'),
   portLeft:layer.querySelector('.piece-port-left'),
   craneRight:layer.querySelector('.piece-crane-right'),
   portRight:layer.querySelector('.piece-port-right'),
   shipLane:layer.querySelector('.piece-ship-lane'),
   campus:layer.querySelector('.piece-campus'),
   skyline:layer.querySelector('.piece-skyline'),
   absLeft:layer.querySelector('.piece-abstract-left'),
   absRight:layer.querySelector('.piece-abstract-right'),
   shadow:layer.querySelector('.book-base-shadow')
  }
 }

 function applyBookPose(nodes,p){
  const {pivot,leftHalf,spine,ribbon,craneLeft,portLeft,craneRight,portRight,shipLane,campus,skyline,absLeft,absRight,shadow}=nodes

  // Phase 1 (0..22%): tilt between open 3D spread (24deg) and flat upright cover (0deg).
  const pTilt=easeOutCubic(span(p,0,.22))
  const rotX=lerp(24,0,pTilt)
  const rotZ=lerp(-1,0,pTilt)
  pivot.style.transform=`rotateX(${rotX.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg)`

  // Phase 2 (4..28%): all pop-up pieces (both ports, centered campus, cross-river ship) fold flat BEFORE cover closes.
  const foldPiece=(el,start,end,openDeg)=>{
   if(!el)return
   const t=easeInOutCubic(span(p,start,end))
   const deg=lerp(openDeg,0,t)
   const sy=lerp(1,.05,t)
   const op=t<.68?1:clamp(1-(t-.68)/.32,0,1)
   el.style.transform=`rotateX(${deg.toFixed(2)}deg) scaleY(${sy.toFixed(3)})`
   el.style.opacity=op.toFixed(3)
  }
  foldPiece(absLeft,.04,.20,-40)
  foldPiece(absRight,.04,.20,-40)
  foldPiece(craneLeft,.05,.25,-46)
  foldPiece(portLeft,.06,.23,-44)
  foldPiece(craneRight,.05,.25,-46)
  foldPiece(portRight,.06,.23,-44)
  foldPiece(shipLane,.07,.24,-36)
  foldPiece(skyline,.08,.26,-44)
  foldPiece(campus,.09,.28,-46)

  // Phase 3 (23..61%): left cover rotates cleanly around center spine (0deg <-> 180deg).
  const pClose=easeInOutCubic(span(p,.23,.61))
  const closeDeg=lerp(0,180,pClose)
  leftHalf.style.transform=`rotateY(${closeDeg.toFixed(2)}deg)`
  if(spine){
   spine.style.opacity=(Math.sin(pClose*Math.PI)*.92).toFixed(3)
  }

  if(shadow){
   shadow.style.opacity=lerp(1,.18,easeOutCubic(span(p,.18,.68))).toFixed(3)
  }

  if(ribbon){
   const pRib=easeInOutCubic(span(p,.56,.94))
   ribbon.style.transform=`translate3d(${lerp(0,4,pRib).toFixed(1)}px,${lerp(0,-24,pRib).toFixed(1)}px,0) scaleY(${lerp(1,.35,pRib).toFixed(3)})`
   ribbon.style.opacity=lerp(1,0,pRib).toFixed(3)
  }
 }

 function startCloseFlight(heroStage,targetCover){
  const heroRoot=heroStage.querySelector('.popup-book-root')
  if(!heroRoot||typeof uthArt==='undefined')return
  const startRect=heroRoot.getBoundingClientRect()
  const targetRect=targetCover.getBoundingClientRect()
  if(startRect.width<80||targetRect.width<40)return

  const isMobile=window.innerWidth<768
  if(isMobile&&Math.abs(targetRect.top-startRect.top)>window.innerHeight*1.4){
   flight.state='landed'
   return
  }

  flight.state='closing'
  flight.heroStage=heroStage
  flight.targetCover=targetCover
  flight.startRect=startRect
  flight.startScrollY=window.scrollY
  flight.duration=isMobile?FLIGHT_CONFIG.mobileDuration:FLIGHT_CONFIG.desktopDuration
  flight.startTime=performance.now()

  const layer=document.createElement('div')
  layer.className='book-flight-layer'
  layer.setAttribute('aria-hidden','true')
  layer.innerHTML=`<div class="book-flight-mover">${uthArt.heroPopupBook('flight',false)}</div>`
  document.body.append(layer)
  flight.layer=layer

  const mover=layer.querySelector('.book-flight-mover')
  mover.style.width=startRect.width+'px'
  mover.style.height=startRect.height+'px'
  mover.style.transform=`translate3d(${startRect.left.toFixed(2)}px,${startRect.top.toFixed(2)}px,0)`

  flight.nodes=collectNodes(layer,mover)
  heroStage.classList.add('is-book-departed')
  targetCover.classList.add('is-flight-hidden')

  const tick=now=>{
   if(flight.state!=='closing'||!flight.layer||!flight.targetCover?.isConnected){
    finishFlightCleanup(true)
    flight.state='idle'
    return
   }

   const liveTarget=flight.targetCover.getBoundingClientRect()
   const scrollY=window.scrollY
   const vw=window.innerWidth
   const vh=window.innerHeight
   const p=clamp((now-flight.startTime)/flight.duration,0,1)

   const targetOutOfView=liveTarget.width<30||liveTarget.bottom<36||liveTarget.top>vh+96||liveTarget.right<24||liveTarget.left>vw-24
   if(targetOutOfView){
    cancelFlight(scrollY<80)
    return
   }
   if(scrollY<FLIGHT_CONFIG.resetScrollY&&p>.18){
    cancelFlight(true)
    return
   }

   const W=flight.startRect.width
   const H=flight.startRect.height
   const halfW=W/2
   const scrollDelta=scrollY-flight.startScrollY

   const pGlide=easeOutQuart(span(p,.48,1))
   const pCenter=easeInOutCubic(span(p,.08,.52))
   const desiredMidX=isMobile?flight.startRect.left:clamp((vw-W)*.5,16,flight.startRect.left)
   const desiredMidY=clamp(flight.startRect.top-scrollDelta*.38,116,vh*.26)

   const foldX=lerp(flight.startRect.left,desiredMidX,pCenter)
   const foldY=lerp(flight.startRect.top,desiredMidY,pCenter)
   const foldScale=lerp(1,isMobile?.94:.84,pCenter)

   const endTx=liveTarget.left-halfW
   const endTy=liveTarget.top
   const endSx=liveTarget.width/halfW
   const endSy=liveTarget.height/H

   const arc=Math.sin(pGlide*Math.PI)
   const curX=lerp(foldX,endTx,pGlide)+(isMobile?0:-14)*arc
   const curY=lerp(foldY,endTy,pGlide)-18*arc
   const curSx=lerp(foldScale,endSx,pGlide)
   const curSy=lerp(foldScale,endSy,pGlide)

   applyBookPose(flight.nodes,p)
   flight.nodes.mover.style.transform=`translate3d(${curX.toFixed(2)}px,${curY.toFixed(2)}px,0) scale(${curSx.toFixed(4)},${curSy.toFixed(4)})`

   if(p>=1){
    flight.targetCover.classList.remove('is-flight-hidden')
    flight.layer.remove()
    flight.layer=null
    flight.targetCover=null
    flight.nodes=null
    flight.raf=0
    flight.state='landed'
    return
   }
   flight.raf=requestAnimationFrame(tick)
  }

  flight.raf=requestAnimationFrame(tick)
 }

 // Signature reverse book-opening animation when scrolling back UP from shelf to hero.
 function startOpenFlight(heroStage){
  const heroRoot=heroStage.querySelector('.popup-book-root')
  if(!heroRoot||typeof uthArt==='undefined')return
  const heroRect=heroRoot.getBoundingClientRect()
  if(heroRect.width<80)return

  const targetCover=getTargetCover()
  const shelfRect=targetCover?.getBoundingClientRect()
  const vw=window.innerWidth
  const vh=window.innerHeight
  const shelfUsable=!!(shelfRect&&shelfRect.width>40&&shelfRect.top<vh+120&&shelfRect.bottom>20&&shelfRect.left>=0&&shelfRect.right<=vw)

  const originRect=shelfUsable?shelfRect:{
   left:(vw-Math.min(220,heroRect.width*.38))*.5,
   top:Math.min(vh-140,heroRect.bottom+40),
   width:Math.min(220,heroRect.width*.38),
   height:Math.min(295,heroRect.height*.78)
  }

  const isMobile=vw<768
  flight.state='opening'
  flight.heroStage=heroStage
  flight.targetCover=shelfUsable?targetCover:null
  flight.startRect=originRect
  flight.duration=isMobile?FLIGHT_CONFIG.openMobileDuration:FLIGHT_CONFIG.openDesktopDuration
  flight.startTime=performance.now()

  const layer=document.createElement('div')
  layer.className='book-flight-layer'
  layer.setAttribute('aria-hidden','true')
  layer.innerHTML=`<div class="book-flight-mover">${uthArt.heroPopupBook('open',false)}</div>`
  document.body.append(layer)
  flight.layer=layer

  const mover=layer.querySelector('.book-flight-mover')
  mover.style.width=heroRect.width+'px'
  mover.style.height=heroRect.height+'px'
  flight.nodes=collectNodes(layer,mover)

  heroStage.classList.add('is-book-departed')
  if(flight.targetCover)flight.targetCover.classList.add('is-flight-hidden')

  const tick=now=>{
   if(flight.state!=='opening'||!flight.layer||!heroStage.isConnected){
    finishFlightCleanup(true)
    flight.state='idle'
    return
   }

   // READ phase: live hero spread coordinates & elapsed progress.
   const liveHero=heroRoot.getBoundingClientRect()
   const liveShelf=flight.targetCover?.isConnected?flight.targetCover.getBoundingClientRect():null
   const u=clamp((now-flight.startTime)/flight.duration,0,1)
   const p=1-u // Reverse pose from closed (1) -> open pop-up spread (0).

   // If user scrolls quickly back down away from hero while opening, cancel cleanly.
   if(liveHero.bottom<60&&u>.2){
    cancelFlight(false)
    return
   }

   const W=liveHero.width
   const H=liveHero.height
   const halfW=W/2
   const fromBox=liveShelf&&liveShelf.width>30?liveShelf:flight.startRect

   const startTx=fromBox.left-halfW
   const startTy=fromBox.top
   const startSx=fromBox.width/halfW
   const startSy=fromBox.height/H

   const endTx=liveHero.left
   const endTy=liveHero.top

   const pMove=easeOutQuart(span(u,0,.78))
   const arc=Math.sin(pMove*Math.PI)
   const curX=lerp(startTx,endTx,pMove)+(isMobile?0:16)*arc
   const curY=lerp(startTy,endTy,pMove)-20*arc
   const curSx=lerp(startSx,1,pMove)
   const curSy=lerp(startSy,1,pMove)

   // WRITE phase: lift, scale up, swing cover open, pop up architecture.
   mover.style.width=W+'px'
   mover.style.height=H+'px'
   applyBookPose(flight.nodes,p)
   mover.style.transform=`translate3d(${curX.toFixed(2)}px,${curY.toFixed(2)}px,0) scale(${curSx.toFixed(4)},${curSy.toFixed(4)})`

   // Reveal shelf cover once the opening book has clearly lifted off the shelf.
   if(u>.34&&flight.targetCover){
    flight.targetCover.classList.remove('is-flight-hidden')
    flight.targetCover=null
   }

   if(u>=1){
    // Atomic same-frame handoff back to the live interactive open book.
    heroStage.classList.remove('is-book-departed')
    heroStage.classList.add('is-just-opened')
    setTimeout(()=>heroStage.classList.remove('is-just-opened'),360)
    if(flight.targetCover){
     flight.targetCover.classList.remove('is-flight-hidden')
     flight.targetCover=null
    }
    flight.layer.remove()
    flight.layer=null
    flight.nodes=null
    flight.raf=0
    flight.state='idle'
    flight.lastScrollY=window.scrollY
    return
   }
   flight.raf=requestAnimationFrame(tick)
  }

  flight.raf=requestAnimationFrame(tick)
 }

 function bindBookFlight(enter){
  const heroStage=document.querySelector('#hero-book-stage')
  const shelfEl=document.querySelector('#book-shelf')
  if(!heroStage||!shelfEl)return

  flight.heroStage=heroStage
  flight.lastScrollY=window.scrollY

  if(!enabled()){
   flight.state=window.scrollY>120?'landed':'idle'
   heroStage.classList.remove('is-book-departed')
   return
  }

  // Always bind scroll handlers even when restoring a view so scroll-down fold & scroll-up open keep working.
  flight.state=(!enter||window.scrollY>120)?(window.scrollY>120?'landed':'idle'):'idle'
  if(window.scrollY<=120)heroStage.classList.remove('is-book-departed')
  let scrollRaf=0

  const evaluateScroll=()=>{
   scrollRaf=0
   if(!enabled()||!heroStage.isConnected)return
   const y=window.scrollY
   const goingDown=y>flight.lastScrollY
   const goingUp=y<flight.lastScrollY
   flight.lastScrollY=y

   if(document.body.classList.contains('search-open')||document.activeElement?.closest('#search,#modal'))return

   const heroRect=heroStage.getBoundingClientRect()
   const vh=window.innerHeight
   const vw=window.innerWidth

   // Scroll UP signature trigger: open the book smoothly as the hero re-enters view.
   if(flight.state==='landed'){
    if(goingUp&&heroRect.bottom>vh*.28&&heroRect.top>-vh*.45){
     startOpenFlight(heroStage)
    }else if(y<=FLIGHT_CONFIG.resetScrollY){
     heroStage.classList.remove('is-book-departed')
     flight.state='idle'
    }
    return
   }

   // Scroll DOWN trigger: fold & glide into shelf book 27290.
   if(flight.state!=='idle'||!goingDown||y<48)return
   const targetCover=getTargetCover()
   if(!targetCover)return
   const targetRect=targetCover.getBoundingClientRect()

   const targetReady=targetRect.top<vh*.94&&targetRect.bottom>88&&targetRect.left>=0&&targetRect.right<=vw
   const heroInRange=heroRect.bottom>-vh*.45
   if(targetReady&&heroInRange){
    startCloseFlight(heroStage,targetCover)
   }
  }

  const onScroll=()=>{
   if(!scrollRaf)scrollRaf=requestAnimationFrame(evaluateScroll)
  }
  const onResize=()=>cancelFlight(window.scrollY<120)
  const onShelfScroll=()=>{
   if(flight.state==='closing'||flight.state==='opening')cancelFlight(false)
  }
  const onSearchFocus=()=>{
   if(flight.state==='closing'||flight.state==='opening')cancelFlight(true)
  }

  const searchForm=document.querySelector('#search')
  const heroReturnObserver=new IntersectionObserver(([entry])=>{
   if(flight.state==='landed'&&entry.isIntersecting&&window.scrollY<=FLIGHT_CONFIG.resetScrollY){
    heroStage.classList.remove('is-book-departed')
    flight.state='idle'
    flight.lastScrollY=window.scrollY
   }
  },{threshold:.85})
  heroReturnObserver.observe(heroStage)

  window.addEventListener('scroll',onScroll,{passive:true})
  window.addEventListener('resize',onResize,{passive:true})
  window.addEventListener('orientationchange',onResize)
  shelfEl.addEventListener('scroll',onShelfScroll,{passive:true})
  searchForm?.addEventListener('focusin',onSearchFocus)

  flightCleanup=()=>{
   if(scrollRaf){cancelAnimationFrame(scrollRaf);scrollRaf=0}
   heroReturnObserver.disconnect()
   cancelFlight(true)
   window.removeEventListener('scroll',onScroll)
   window.removeEventListener('resize',onResize)
   window.removeEventListener('orientationchange',onResize)
   shelfEl.removeEventListener('scroll',onShelfScroll)
   searchForm?.removeEventListener('focusin',onSearchFocus)
  }
 }

 function bindHeroIdle(){
  const banner=document.querySelector('.hero-banner')
  const stage=document.querySelector('#hero-book-stage')
  if(!banner||!stage)return

  const setActivePart=part=>{
   stage.querySelectorAll('.popup-piece.is-highlighted').forEach(el=>el.classList.remove('is-highlighted'))
   if(part)stage.querySelector(`.popup-piece[data-part="${part}"]`)?.classList.add('is-highlighted')
  }
  const onPinOver=e=>{
   const pin=e.target.closest('.scene-pin')
   if(pin)setActivePart(pin.dataset.landmark)
  }
  const onPinOut=e=>{
   if(e.target.closest('.scene-pin'))setActivePart('')
  }
  stage.addEventListener('pointerover',onPinOver)
  stage.addEventListener('pointerout',onPinOut)
  stage.addEventListener('focusin',onPinOver)
  stage.addEventListener('focusout',onPinOut)

  if(!enabled()){
   heroIdleCleanup=()=>{
    stage.removeEventListener('pointerover',onPinOver)
    stage.removeEventListener('pointerout',onPinOut)
    stage.removeEventListener('focusin',onPinOver)
    stage.removeEventListener('focusout',onPinOut)
   }
   return
  }

  banner.classList.remove('motion-outside')
  const idleObserver=new IntersectionObserver(([entry])=>{
   banner.classList.toggle('motion-outside',!entry.isIntersecting)
  })
  idleObserver.observe(banner)

  let tiltRaf=0
  const root=stage.querySelector('.popup-book-root')
  const resetTilt=()=>{
   if(tiltRaf){cancelAnimationFrame(tiltRaf);tiltRaf=0}
   root?.style.removeProperty('--tilt-x')
   root?.style.removeProperty('--tilt-y')
  }
  const onMove=e=>{
   if(e.pointerType!=='mouse'||flight.state==='closing'||flight.state==='opening'||!root)return
   if(tiltRaf)cancelAnimationFrame(tiltRaf)
   tiltRaf=requestAnimationFrame(()=>{
    tiltRaf=0
    if(!enabled()||!banner.isConnected)return
    const box=banner.getBoundingClientRect()
    const rx=((.5-(e.clientY-box.top)/box.height)*5).toFixed(2)
    const ry=(((e.clientX-box.left)/box.width-.5)*8).toFixed(2)
    root.style.setProperty('--tilt-x',rx+'deg')
    root.style.setProperty('--tilt-y',ry+'deg')
   })
  }
  banner.addEventListener('pointermove',onMove,{passive:true})
  banner.addEventListener('pointerleave',resetTilt)
  banner.addEventListener('pointercancel',resetTilt)

  heroIdleCleanup=()=>{
   resetTilt()
   idleObserver.disconnect()
   stage.removeEventListener('pointerover',onPinOver)
   stage.removeEventListener('pointerout',onPinOut)
   stage.removeEventListener('focusin',onPinOver)
   stage.removeEventListener('focusout',onPinOut)
   banner.removeEventListener('pointermove',onMove)
   banner.removeEventListener('pointerleave',resetTilt)
   banner.removeEventListener('pointercancel',resetTilt)
  }
 }

 function clear(){
  arrowObserver?.disconnect()
  entryObserver?.disconnect()
  resize?.disconnect()
  flightCleanup?.()
  flightCleanup=null
  heroIdleCleanup?.()
  heroIdleCleanup=null
  for(const animation of active.values())animation.cancel()
  active.clear()
 }

 function play(el,frames,options={}){
  if(!el?.isConnected||!el.animate||!enabled())return
  interrupt()
  active.get(el)?.cancel()
  const animation=el.animate(frames,{duration:420,easing:ease,...options})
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
  const animation=reader.querySelector('.book-opening')?.getAnimations()[0]
  if(animation)animation.finished.then(finish,finish)
  else finish()
 }

 function switchers(){
  const group=document.querySelector('.discovery .switcher')
  const selected=group?.querySelector('[aria-pressed=true]')
  if(!selected)return
  group.style.setProperty('--tab-x',selected.offsetLeft+'px')
  group.style.setProperty('--tab-width',selected.offsetWidth+'px')
  group.classList.add('motion-ready')
 }

 function books(skipTarget=false){
  const shelf=document.querySelector('#book-shelf')
  if(!shelf||!enabled())return
  const rect=shelf.getBoundingClientRect()
  if(rect.top>=innerHeight||rect.bottom<=0)return
  const cards=[...shelf.children].filter(el=>{
   if(skipTarget&&el.querySelector(`[data-target-cover="${FLIGHT_CONFIG.targetBookId}"]`))return false
   const box=el.getBoundingClientRect()
   return box.right>rect.left+12&&box.left<rect.right-12
  })
  const frames=[{opacity:.25,transform:'translateY(12px)'},{opacity:1,transform:'none'}]
  cards.forEach((el,i)=>play(el,frames,{duration:320,easing:ease,delay:i*32,fill:'backwards'}))
 }

 function captureShelf(){
  cancelFlight(false)
  const shelf=document.querySelector('#book-shelf')
  if(!shelf)return 0
  const height=shelf.getBoundingClientRect().height
  interrupt(shelf)
  return height
 }

 function shelf(previousHeight){
  const el=document.querySelector('#book-shelf')
  if(!el)return
  const height=el.getBoundingClientRect().height
  if(previousHeight&&Math.abs(height-previousHeight)>2){
   play(el,[{height:previousHeight+'px'},{height:height+'px'}],{duration:220})
  }
  books(false)
 }

 function campus(){
  const img=document.querySelector('#campus-photo')||document.querySelector('#campus-panel img')
  if(!img||!enabled())return
  play(img,[{opacity:.35},{opacity:1}],{duration:280})
 }

 function revealSections(enter){
  entryObserver=new IntersectionObserver((entries,observer)=>{
   for(const {target,isIntersecting} of entries){
    if(!isIntersecting)continue
    observer.unobserve(target)
    if(target.contains(document.activeElement))continue
    play(target,[{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:360})
   }
  },{threshold:.12})
  document.querySelectorAll('.resources .wrap,.hours .wrap,.updates .wrap').forEach(el=>{
   if(enter||el.getBoundingClientRect().top>=innerHeight)entryObserver.observe(el)
  })
 }

 function init(enter=true){
  if(!document.querySelectorAll)return
  const tabs=document.querySelector('.discovery .switcher')
  if(tabs){
   switchers()
   resize=new ResizeObserver(switchers)
   resize.observe(tabs)
   document.fonts?.ready.then(switchers)
  }
  bindHeroIdle()
  bindBookFlight(enter)
  if(!enabled())return
  if(enter&&document.querySelector('.campus-detail'))campus()
  if(tabs)revealSections(enter)
 }

 media?.addEventListener('change',()=>{clear();init(false)})
 document.addEventListener('focusin',e=>{
  for(const [el,animation] of active){
   if(el.contains(e.target)){animation.cancel();active.delete(el)}
  }
 })

 return {init,clear,switchers,captureShelf,shelf,campus,openBook,cancelFlight,config:FLIGHT_CONFIG}
})()
