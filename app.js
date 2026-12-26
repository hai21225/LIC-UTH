const storageKey='uth-library-demo-v1'
const iso=(d=0,start=new Date())=>{
 const t=new Date(start);t.setDate(t.getDate()+d)
 return [t.getFullYear(),String(t.getMonth()+1).padStart(2,'0'),String(t.getDate()).padStart(2,'0')].join('-')
}
const dateText=s=>s.split('-').reverse().join('/')
const nextOpen=()=>new Date(iso(1)+'T12:00').getDay()?iso(1):iso(2)
const initial=()=>({loans:[{id:27286,due:iso(6)},{id:27280,due:iso(12)}],saved:[],holds:[],rooms:[],messages:[]})
let route,id,p,slide=-1,selectedCampus=0,state=initial(),timer,memoryOnly=false
const validDate=s=>typeof s==='string'&&/^\d{4}-\d\d-\d\d$/.test(s)&&iso(0,s+'T12:00')===s
const validRecords={
 saved:id=>bookById.has(id),
 holds:id=>bookById.get(id)?.type===1,
 loans:l=>bookById.has(l?.id)&&validDate(l.due),
 rooms:r=>validDate(r?.date)&&Number.isInteger(r.campus)&&campuses[r.campus]&&
  ['Phòng A','Phòng B'].includes(r.room)&&/^\d\d:\d\d – \d\d:\d\d$/.test(r.slot)&&/^([2-9]|10)$/.test(r.size),
 messages:m=>typeof m?.topic==='string'
}
function loadState(){
 if(memoryOnly)return
 let raw
 try{
  raw=localStorage.getItem(storageKey)
  if(raw===null){state=initial();return}
  const data=JSON.parse(raw)
  const next=initial()
  let damaged=!data||typeof data!=='object'||Array.isArray(data)
  for(const [key,valid] of Object.entries(validRecords)){
   const list=data?.[key]
   if(!Array.isArray(list)){damaged=true;continue}
   next[key]=list.filter(valid)
   if(next[key].length!==list.length)damaged=true
  }
  state=next
  if(damaged)backup(raw)
 }catch{
  if(typeof raw==='string')backup(raw)
  else memoryOnly=true
 }
}
function backup(raw){
 try{
  if(localStorage.getItem(storageKey+'-backup')!==raw)localStorage.setItem(storageKey+'-backup',raw)
 }catch{memoryOnly=true}
}
function changeState(change){
 const run=()=>{
  loadState()
  change()
 }
 if(globalThis.navigator?.locks)return navigator.locks.request(storageKey,run)
 run()
}
loadState()
function toast(text){
 $('#toast').textContent=text
 clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',3400)
}
function persist(){
 try{if(memoryOnly)throw Error();localStorage.setItem(storageKey,JSON.stringify(state));return true}
 catch{memoryOnly=true;toast('Không thể lưu trên trình duyệt. Dữ liệu chỉ tồn tại đến khi tải lại.');return false}
}
function withParams(to,obj,base=p){
 const params=new URLSearchParams(base)
 params.delete('page')
 for(const [k,v] of Object.entries(obj))if(v&&(k==='q'||v!=='0'))params.set(k,v);else params.delete(k)
 return to+(params.size?'?'+params:'')
}
const views=new Map()
let viewKey='',shelfGroup=0,photoRequest=0,shelfObserver,restoring=false
function rememberView(){
 if(restoring||!$('#main')?.querySelectorAll)return
 const focused=$('.subject-shelf .is-open,.discovery .book a.is-open')||document.activeElement?.closest('a')
 const focus=focused?.getAttribute('href'),focusOp=focused?.dataset.op
 resetOpenBooks()
 views.set(viewKey,{
  html:$('#main').innerHTML,
  fields:[...$('#main').querySelectorAll('input,textarea')].map(el=>[el.value,el.checked]),
  y:window.scrollY,x:$('.shelf')?.scrollLeft,slide,selectedCampus,shelfGroup,
  focus,focusOp
 })
}
function restoreView(view){
 restoring=true
 $('#main').innerHTML=view.html
 $('#main').querySelectorAll('input,textarea').forEach((el,i)=>{if(view.fields[i]){el.value=view.fields[i][0];el.checked=view.fields[i][1]}})
 slide=view.slide
 if(!route){
  selectedCampus=view.selectedCampus
  if($('#photo')){$('#photo').innerHTML=campusPhoto(slide);syncSlideDots()}
  $('.hero-banner')?.classList.remove('motion-outside')
  if(view.y<=120)$('#hero-book-stage')?.classList.remove('is-book-departed')
 }
 shelfGroup=view.shelfGroup
 requestAnimationFrame(()=>{
  restoring=false
  refreshSaved()
  if($('#booking'))updateSlots()
  if($('.shelf')){$('.shelf').scrollLeft=view.x;bindShelf()}
  window.scrollTo(0,view.y)
  libraryMotion.init(false)
  const focus=[...$('#main').querySelectorAll('a')].find(el=>el.getAttribute('href')===view.focus&&(!view.focusOp||el.dataset.op===view.focusOp))
  focus?.focus({preventScroll:true})
 })
}
function bindShelf(){
 shelfObserver?.disconnect()
 shelfObserver=new ResizeObserver(updateArrows)
 shelfObserver.observe($('.shelf'))
 $('.shelf').addEventListener('scroll',updateArrows,{passive:true})
 updateArrows()
}
function updateArrows(){
 const el=$('.shelf')
 if(!el)return
 const cards=[...el.children],bounds=el.getBoundingClientRect()
 const first=cards.findIndex(c=>c.getBoundingClientRect().right>bounds.left+12)
 const last=cards.findLastIndex(c=>c.getBoundingClientRect().left<bounds.right-12)
 const atStart=first===0,atEnd=last===cards.length-1
 $('.arrows').hidden=atStart&&atEnd
 for(const [op,off] of [['back',atStart],['forth',atEnd]]){
  const button=$('[data-op="'+op+'"]')
  button.setAttribute('aria-disabled',off)
 }
 const label=first===last?`${first+1} / ${cards.length} tài liệu`:`${first+1}–${last+1} / ${cards.length} tài liệu`
 if($('#shelf-position').textContent!==label)$('#shelf-position').textContent=label
}
function press(op,index){
 document.querySelectorAll(`[data-op^="${op}:"]`).forEach((el,i)=>el.setAttribute('aria-pressed',i===index))
 libraryMotion.switchers()
}
function go(to){
 if(location.hash==='#/'+to)render()
 else location.hash='/'+to
}
function render(keepScroll=false){
 restoring=false
 libraryMotion.clear()
 shelfObserver?.disconnect()
 photoRequest++
 const raw=location.hash.startsWith('#/')?location.hash.slice(2):''
 const [rawPath,query]=raw.split(/\?(.*)/s)
 const key=rawPath.replace(/\/+$/,'')
 const path=Object.hasOwn(legacyRoutes,key)?legacyRoutes[key]:key
 ;[route,id]=path.split('/')
 if(path.split('/').length>2||id&&!['sach','co-so','tin-tuc','thong-bao'].includes(route))route='404'
 id=id===undefined?null:(/^\d+$/.test(id)?Number(id):id)
 p=new URLSearchParams(query)
 for(const [key,max] of Object.entries({field:fields.length-1,type:types.length-1,subject:subjects.length-1,sort:2,campus:campuses.length,page:9999})){
  const n=Number(p.get(key))
  if(!Number.isInteger(n)||n<1||n>max)p.delete(key)
  else p.set(key,n)
 }
 if(p.has('year')&&!/^(18\d\d|19\d\d|20\d\d|2100)$/.test(p.get('year')))p.delete('year')
 if((route==='thu-vien-so'&&p.get('type')==='1')||route==='sach-moi')p.delete('type')
 if(route==='thu-vien-so'||+p.get('type')>=2){p.delete('campus');p.delete('available')}
 $('#modal').close()
 document.body.classList.remove('expanded','search-open')
 document.body.classList.toggle('homepage',!route)
 $('#header').innerHTML=header()
 document.querySelectorAll?.('#header .navgroup').forEach(bindMenuHover)
 slide=-1
 shelfGroup=0
 $('#main').innerHTML=renderPage()
 if(!route&&$('.shelf')?.addEventListener){
  bindShelf()
 }
 $('#footer').innerHTML=footer()
 document.title=route?$('h1').textContent+' · Thư viện UTH':'Thư viện UTH'
 if($('#booking'))updateSlots()
 if(['tra-cuu','thu-vien-so','sach-moi'].includes(route)&&$('#filters')?.elements)syncPrintFilters($('#filters'))
 const previous=['tai-khoan','da-luu','sach'].includes(route)?null:views.get(location.hash)
 viewKey=location.hash
 if(previous&&!keepScroll)restoreView(previous)
 else{
  if(!keepScroll){window.scrollTo(0,0);$('#main').focus({preventScroll:true})}
  libraryMotion.init(!keepScroll)
 }
}
function dialog(title,content){
 const modal=$('#modal')
 modal.innerHTML=`<div class="heading"><h2 id="dialog-title">${title}</h2>${ib('close','X','Đóng')}</div>${content}`
 modal.showModal()
}
function confirmAction(title,description,action,label){
 dialog(title,`<p>${description}</p><div class="buttons">${btn(action,label)}${btn('close','Quay lại','outline')}</div>`)
}
function advanced(){
 const values=new FormData($('#search'))
 const filters=$('#filters')
 const draft=filters?Object.fromEntries(new FormData(filters)):{}
 if(route==='thu-vien-so'&&draft.type)draft.type=+draft.type?+draft.type+1:0
 const value=key=>draft[key]??p.get(key)
 dialog('Tìm kiếm nâng cao',`<form class="form" id="advanced">${input('q','Từ khóa',values.get('q'),'autofocus maxlength="150"')}<div class="pair">${choice('field',fields,values.get('field'),'Tìm theo')}${choice('type',route==='thu-vien-so'?['Toàn bộ kho số',...types.slice(1)]:types,values.get('type')??value('type'),'Loại tài liệu')}</div>${choice('campus',locations,value('campus'),'Điểm nhận (mẫu)')}<div class="pair">${choice('subject',subjects,value('subject'),'Chủ đề')}${input('year','Năm xuất bản',value('year'),'type="number" min="1800" max="2100"')}</div><button class="primary">${ic('Search')} Tìm kiếm</button></form>`)
 syncPrintFilters($('#advanced'))
}
function syncPrintFilters(form){
 const digital=+form.elements.type?.value>=2||route==='thu-vien-so'&&(form.id==='filters'||!+form.elements.type?.value)
 for(const input of form.querySelectorAll('[name=campus],[name=available]')){
  input.disabled=digital
  input.closest('.choice,label').hidden=digital
 }
}
function updateSlots(){
 const form=$('#booking'), data=new FormData(form),date=data.get('date'),c=+data.get('campus'),day=new Date(date+'T12:00').getDay()
 const photo=$('#room-photo')
 photo.alt='Phòng đọc tại cơ sở '+campuses[c].name
 if(photo.getAttribute('src')!=='assets/cs'+(c+1)+'.jpg')photo.src='assets/cs'+(c+1)+'.jpg'
 const end=campuses[c][day===6?'sat':'end']
 const slots=['08:00','10:00','13:00','15:00','17:00'].filter(t=>day&&end&&parseInt(t)+2<=parseInt(end))
 let available=false
 $('#slots').innerHTML=slots.map(s=>{
  const slot=s+' – '+String(+s.slice(0,2)+2).padStart(2,'0')+':00'
  const busy=new Date(date+'T'+s)<=new Date()||state.rooms.some(r=>r.date===date&&r.slot===slot)
  if(!busy)available=true
  return `<label><input type="radio" name="slot" value="${slot}" required ${busy?'disabled':data.get('slot')===slot?'checked':''}><span>${slot}</span></label>`
 }).join('')
 form.querySelector('[role=alert]').textContent=available?'':'Không có khung giờ trống. Vui lòng chọn ngày hoặc cơ sở khác.'
 form.querySelector('.primary').disabled=!available
}
function setMenu(group,open){
 if(!open)group.classList.remove('shifting')
 group.classList.toggle('open',open)
 group.querySelector('button').setAttribute('aria-expanded',open)
}
function hoverMenu(group){
 if(group.classList.contains('open'))return
 const previous=$('.navgroup.open>.submenu')
 const from=previous&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches?previous.getBoundingClientRect():null
 closeMenus(group)
 setMenu(group,true)
 if(!from?.width)return
 const panel=group.querySelector('.submenu')
 group.classList.add('shifting')
 panel.getAnimations().forEach(animation=>animation.cancel())
 const to=panel.getBoundingClientRect()
 panel.animate([
  {translate:`${from.left-to.left}px`,scale:`${from.width/to.width} ${from.height/to.height}`},
  {translate:'none',scale:'none'}
 ],{duration:260,easing:'cubic-bezier(.22,1,.36,1)'})
}
function bindMenuHover(group){
 let timer
 group.addEventListener('pointerenter',e=>{
  if(e.pointerType!=='mouse'||document.body.classList.contains('expanded'))return
  clearTimeout(timer)
  hoverMenu(group)
 })
 group.addEventListener('pointerleave',e=>{
  if(e.pointerType!=='mouse'||document.body.classList.contains('expanded'))return
  timer=setTimeout(()=>{
   if(!group.matches(':hover')&&!group.querySelector(':focus-visible'))setMenu(group,false)
  },90)
 })
}
let searchSettleTimer
function setHeaderSearch(open){
 const panel=$('#header-search-panel')
 const trigger=$('[data-op="toggle-search"]')
 if(!panel)return
 clearTimeout(searchSettleTimer)
 document.body.classList.toggle('search-open',open)
 trigger?.setAttribute('aria-expanded',String(open))
 panel.setAttribute('aria-hidden',String(!open))
 panel.inert=!open
 if(open){
  libraryMotion.cancelFlight?.(true)
  panel.classList.add('is-open')
  if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){
   panel.classList.add('is-settled')
  }else{
   searchSettleTimer=setTimeout(()=>{
    if(panel.classList.contains('is-open'))panel.classList.add('is-settled')
   },330)
  }
  panel.querySelector('input[type=search]')?.focus({preventScroll:true})
 }else{
  panel.classList.remove('is-settled')
  void panel.offsetHeight
  panel.classList.remove('is-open')
 }
}
function closeMenus(except){
 document.querySelectorAll('.navgroup.open').forEach(el=>{
  if(except!==el)setMenu(el,false)
 })
}
function mobile(on){
 document.body.classList.toggle('expanded',on)
 $('.mobile').setAttribute('aria-expanded',on)
 $('.mobile').innerHTML=ic(on?'X':'Menu',26)
 $('.mobile').setAttribute('aria-label',on?'Đóng menu':'Menu')
 if(on)$('#nav button, #nav a').focus()
 else{
  closeMenus()
  if(innerWidth<768)$('.mobile').focus()
  else $('.brand').focus()
 }
}
function searchHint(){
 const form=$('#search')
 if(!form||!form.elements.field)return
 const field=+form.elements.field.value,type=+form.elements.type?.value
 form.elements.q.placeholder=field?['','Nhập nhan đề…','Nhập tên tác giả…','Nhập chủ đề…','Nhập mã tài liệu…'][field]:['Tên sách, tác giả, mã…','Tên sách, tác giả, mã…','Tên giáo trình, tác giả, mã…','Tên luận văn, tác giả, mã…','Tên tạp chí, tác giả, mã…'][type||0]
}
function selectCategory(n){
 document.querySelectorAll('.categories button').forEach((el,i)=>el.setAttribute('aria-pressed',i===n))
 searchHint()
}
function finish(message,to,focus='#main'){
 const ok=persist()
 if(to)go(to)
 else{
  render(true)
  const el=$(focus)||$('#main')
  el.tabIndex=-1
  el.focus()
 }
 if(ok)toast(message)
}
function refreshSaved(){
 $('.saved').innerHTML=savedLabel()
 document.querySelectorAll('[data-op^="save:"]').forEach(el=>{
  const b=bookById.get(+el.dataset.op.split(':')[1]),saved=state.saved.includes(b.id)
  const label=saved?'Bỏ lưu':'Lưu tài liệu'
  const quick=el.classList.contains('quick-save')
  el.innerHTML=ic(saved?'BookmarkCheck':'Bookmark',21)+(quick?'':label)
  el.setAttribute('aria-pressed',saved)
  el.setAttribute('aria-label',label+' '+b.title)
  el.title=label
 })
}
window.addEventListener('storage',e=>{
 if(memoryOnly||e.key!==storageKey&&e.key!==null)return
 loadState()
 if($('#modal').open){refreshSaved();return}
 if(['da-luu','tai-khoan'].includes(route))render(true)
 else refreshSaved()
 if($('#booking'))updateSlots()
})
function syncSlideDots(){
 document.querySelectorAll('[data-op^="slide:"]').forEach((el,i)=>el.setAttribute('aria-pressed',i-1===slide))
}
function showPhoto(index){
 if(index===campuses.length)index=-1
 if(index< -1)index=campuses.length-1
 slide=index
 syncSlideDots()
 const request=++photoRequest,img=new Image()
 img.onload=()=>{if(request===photoRequest&&$('#photo'))libraryMotion.photo(campusPhoto(index))}
 img.src=index===-1?'assets/library.jpg':'assets/cs'+(index+1)+(innerWidth<=767?'-preview':'')+'.jpg'
 $('#photo-label').innerHTML=photoLabel(index)
}
let touchStartX=null,touchStartY=null
document.addEventListener('touchstart',e=>{
 if(!e.target.closest('.hero-visual')||e.target.closest('form,a,button')||e.touches.length!==1){touchStartX=null;return}
 touchStartX=e.touches[0].clientX;touchStartY=e.touches[0].clientY
},{passive:true})
document.addEventListener('touchend',e=>{
 if(touchStartX===null||!e.changedTouches.length)return
 const dx=e.changedTouches[0].clientX-touchStartX,dy=e.changedTouches[0].clientY-touchStartY
 touchStartX=null
 if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy))showPhoto(slide+(dx<0?1:-1))
},{passive:true})
document.addEventListener('click',e=>{
 const target=e.target
 const control=target.closest('[data-op]'), group=target.closest('.navgroup')
 const [op,value]=control?.dataset.op.split(':')||[],n=Number(value),b=bookById.get(n)
 closeMenus(group)
 if(document.body.classList.contains('expanded')&&!target.closest('#nav,.mobile'))mobile(false)
 if(document.body.classList.contains('search-open')&&!target.closest('#header-search-panel,[data-op="toggle-search"]'))setHeaderSearch(false)
 document.querySelectorAll('.picker[open]').forEach(el=>{if(!el.contains(target))el.open=false})
 if(target.closest('.skip')){e.preventDefault();$('#main').focus();return}
 const anchor=target.closest('a[href^="#/"]')
 if(['subject','open-book'].includes(op)&&(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey))return
 if(anchor&&target.closest('.subject-reader'))$('#modal').close()
 // Clicking the LIC home logo should always scroll cleanly to top without restoring stale scrolled views or killing hero animations.
 if(anchor&&anchor.classList.contains('brand')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
  views.delete('')
  views.delete('#/')
  if(!route){
   e.preventDefault()
   libraryMotion.cancelFlight?.(true)
   $('.hero-banner')?.classList.remove('motion-outside')
   $('#main').focus({preventScroll:true})
   window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
   return
  }
 }
 if(anchor)rememberView()
 if(anchor && anchor.hash===location.hash&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
  e.preventDefault()
  views.delete(location.hash)
  render()
  return
 }
 if(!op||control.getAttribute('aria-disabled')==='true')return
 switch(op){
 case 'top':
  $('#main').focus({preventScroll:true})
  window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
  break
 case 'filters':control.setAttribute('aria-expanded',$('#filters').classList.toggle('visible'));break
 case 'mobile':mobile(!document.body.classList.contains('expanded'));break
 case 'menu':setMenu(group,!group.classList.contains('open'));break
 case 'type':case 'choose':{
  const option=op==='type'?$('#search .choice:first-child [data-op="choose:'+n+'"]'):control
  const picker=option.closest('details'),hidden=picker.querySelector('input')
  hidden.value=n
  picker.open=false
  picker.querySelector('summary').firstChild.textContent=option.textContent
  picker.querySelector('summary').setAttribute('aria-label',picker.querySelector('summary').getAttribute('aria-label').split(':')[0]+': '+option.textContent)
  picker.querySelector('.chosen')?.classList.remove('chosen')
  option.classList.add('chosen')
  if(op==='choose')picker.querySelector('summary').focus()
  if(hidden.name==='field')searchHint()
  if(hidden.name==='type'){
   if(hidden.form.id==='search')selectCategory(n)
   else syncPrintFilters(hidden.form)
  }
  searchHint()
  if(hidden.name==='sort'){
   const draft=Object.fromEntries(new FormData($('#search')))
   go(withParams(route,{...draft,sort:n}))
  }
  if($('#booking'))updateSlots()
  break
 }
 case 'toggle-search':{
  const panel=$('#header-search-panel')
  if(panel)setHeaderSearch(!panel.classList.contains('is-open'))
  break
 }
 case 'find':
  if($('#header-search-panel')){
   setHeaderSearch(true)
  }else if(!$('#search')){
   window.addEventListener('hashchange',()=>$('#search input[type=search]')?.focus(),{once:true})
   go('tra-cuu')
  }else{
   $('#search').scrollIntoView({block:'center'})
   $('#search input[type=search]').focus()
  }
  break
 case 'advanced':advanced();break
 case 'subject':case 'open-book':{
  e.preventDefault()
  libraryMotion.cancelFlight?.(false)
  const isSubject=op==='subject'
  if(isSubject?!subjects[n]:!b)break
  control.classList.add('is-open')
  control.setAttribute('aria-expanded','true')
  dialog(isSubject?esc(subjects[n]):'Thông tin tài liệu',isSubject?subjectReader(n):bookReader(b))
  libraryMotion.openBook()
  break
 }
 case 'close':$('#modal').close();break
 case 'branch':go('co-so/'+n);break
 case 'campus':
  selectedCampus=n
  if(!route){
   $('#campus-panel').innerHTML=homeCampusShowcase(n)
   libraryMotion.campus()
  }else{
   press('campus',n)
   $('#campus-panel').innerHTML=campusPanel(n)
   libraryMotion.campus()
  }
  break
 case 'shelf':{
  const previousHeight=libraryMotion.captureShelf()
  shelfGroup=n
  press(op,n)
  $('.shelf').innerHTML=shelf(n)
  $('.shelf').scrollLeft=0
  const tab=homeShelves[n]||homeShelves[0]
  if($('#shelf-topic-label'))$('#shelf-topic-label').textContent=tab.label
  const moreLink=$('.discovery .more')
  if(moreLink)moreLink.href='#/'+shelfPath(n)
  if($('#shelf-note'))$('#shelf-note').textContent=shelfNote(n)
  updateArrows()
  libraryMotion.shelf(previousHeight)
  break
 }
 case 'back':case 'forth':{
  const el=$('.shelf')
  if(!el||el.children.length<2)break
  libraryMotion.cancelFlight?.(false)
  const step=el.children[1].offsetLeft-el.children[0].offsetLeft
  el.scrollBy({left:(op==='back'?-1:1)*step*Math.max(1,Math.floor(el.clientWidth/step)),behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
  break
 }
 case 'save':{
  const added=!state.saved.includes(n)
  const index=state.saved.indexOf(n)
  changeState(()=>{
   state.saved=state.saved.filter(i=>i!==n)
   if(added)state.saved.unshift(n)
   const ok=persist()
   if(route==='da-luu'){
    render(true)
    const next=state.saved[Math.min(index,state.saved.length-1)]
    const target=$('[data-op="save:'+next+'"]')||$('.empty a')
    target.focus()
   }else refreshSaved()
   if(ok)toast(added?'Đã thêm vào tài liệu đã lưu':'Đã bỏ lưu tài liệu')
  })
  break
 }
 case 'hold':confirmAction('Đặt mượn sách',`<strong>${esc(b.title)}</strong><br>Nhận tại ${locations[b.campus+1]}, ${campuses[b.campus].room}.<br><br>Phiếu thử nghiệm chỉ lưu trên thiết bị này.`,'reserve:'+n,'Xác nhận đặt mượn');break
 case 'reserve':changeState(()=>{
  if(b.qty&&!state.holds.includes(n))state.holds.unshift(n)
  finish('Đã lưu phiếu đặt mượn mẫu','tai-khoan')
 });break
 case 'cancel':confirmAction('Hủy đặt mượn?',esc(b.title),'unhold:'+n,'Hủy đặt mượn');break
 case 'unhold':changeState(()=>{state.holds=state.holds.filter(i=>i!==n);finish('Đã hủy phiếu đặt',null,'#holds')});break
 case 'renew':confirmAction('Gia hạn thử thêm 7 ngày?',esc(b.title)+' chỉ được gia hạn thử một lần trong bản trình bày.', 'extend:'+n,'Xác nhận gia hạn');break
 case 'extend':changeState(()=>{
  const loan=state.loans.find(l=>l.id===n)
  if(!loan){render(true);return}
  if(!loan.renewed){loan.renewed=true;loan.due=iso(7,loan.due+'T12:00')}
  finish('Đã gia hạn mẫu đến '+dateText(loan.due),null,'#loans')
 });break
 case 'remove':confirmAction('Hủy lịch phòng học?',state.rooms[n].room+' · '+dateText(state.rooms[n].date),'delete:'+n,'Hủy lịch');break
 case 'delete':{
  const selected=state.rooms[n]
  changeState(()=>{
   state.rooms=state.rooms.filter(r=>r.date!==selected.date||r.slot!==selected.slot||r.room!==selected.room||r.campus!==selected.campus)
   finish('Đã hủy lịch phòng',null,'#rooms')
  })
  break
 }
 case 'reset':confirmAction('Đặt lại bản thử?','Các lịch, phiếu đặt, yêu cầu và tài liệu bạn đã lưu trên trình duyệt này sẽ bị xóa.','clear','Đặt lại');break
 case 'clear':changeState(()=>{state=initial();finish('Đã khôi phục bản mẫu')});break
 case 'read':dialog('Đọc thử',`<article class="prose"><small>Trích đoạn minh họa · ${b.author}</small><h3>${esc(b.title)}</h3><p>${b.summary}</p><p>${excerpts[n]}</p>${ext('thuvienso.ut.edu.vn/home','Đến kho tài liệu chính thức')}</article>`);break
 }
})
document.addEventListener('change',e=>{if(e.target.name==='date'&&$('#booking'))updateSlots()})
document.addEventListener('submit',e=>{
 e.preventDefault()
 const form=e.target,v=Object.fromEntries(new FormData(form)),err=form.querySelector('[role=alert]')
 if(form.id==='search'){
  const draft=$('#filters')?Object.fromEntries(new FormData($('#filters'))):{}
  if(route==='thu-vien-so'&&draft.type)draft.type=+draft.type?+draft.type+1:0
  const to=withParams(route||'tra-cuu',{...draft,...v})
  views.delete('#/'+to)
  go(to)
 }
 if(form.id==='advanced'){
  const digital=route==='thu-vien-so'&&+v.type!==1
  const print=route==='sach-moi'&&+v.type<=1
  go(withParams(digital||print?route:'tra-cuu',v))
 }
 if(form.id==='filters'){
  if(route==='thu-vien-so'&&+v.type)v.type=+v.type+1
  if(!v.available)v.available=''
  if(!v.campus)v.campus=''
  go(withParams(route,v))
 }
 if(form.id==='news-filter'){
  const years=[...new Set((route==='tin-tuc'?stories:notices).map(x=>x.date.slice(-4)))].sort((a,b)=>b.localeCompare(a))
  go(withParams(route,{q:v.q,year:+v.year?years[+v.year-1]:''},new URLSearchParams()))
 }
 if(form.id==='booking'){
  if(v.room==='0'&&v.size>6){err.textContent='Phòng A tối đa 6 người. Vui lòng chọn phòng B.';return}
  changeState(()=>{
   updateSlots()
   if(!v.slot||![...form.querySelectorAll('#slots input:enabled')].some(el=>el.value===v.slot)){
    err.textContent='Giờ đã hết hoặc bạn có lịch trùng. Vui lòng chọn giờ khác.'
    return
   }
   state.rooms.unshift({...v,campus:+v.campus,room:v.room==='0'?'Phòng A':'Phòng B'})
   finish('Đã lưu lịch phòng mẫu','tai-khoan')
  })
 }
 if(form.id==='contact'){
  if(!v.name.trim()||v.body.trim().length<5){err.textContent='Nhập họ tên và nội dung có ít nhất 5 ký tự.';return}
  const topic=form.querySelector('.picker summary').textContent
  changeState(()=>{
   state.messages.unshift({topic})
   finish('Đã lưu yêu cầu mẫu, không gửi ra ngoài.','tai-khoan')
  })
 }
})
document.addEventListener('keydown',e=>{
 if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!$('#modal').open&&!e.target.closest('input,textarea,select,[contenteditable]')){
  e.preventDefault()
  if($('#header-search-panel')){
   setHeaderSearch(true)
  }else{
   const box=$('#search input[type=search]')
   if(box){box.scrollIntoView({block:'center'});box.focus()}
   else{
    window.addEventListener('hashchange',()=>$('#search input[type=search]')?.focus(),{once:true})
    go('tra-cuu')
   }
  }
  return
 }
 if(e.key==='Escape'&&document.body.classList.contains('search-open')){
  e.preventDefault()
  setHeaderSearch(false)
  $('[data-op="toggle-search"]')?.focus()
  return
 }
 if(e.key==='Escape'&&e.target.closest('#search'))e.target.blur()
 if(e.key==='Escape'){
  const picker=$('.picker[open]')
  if(picker){e.preventDefault();picker.open=false;picker.querySelector('summary').focus();return}
 }
 if($('#modal').open)return
 if(e.key==='Tab'&&document.body.classList.contains('expanded')){
  const items=[...document.querySelectorAll('#nav a,#nav button,.mobile')].filter(el=>el.getClientRects().length)
  const i=items.indexOf(document.activeElement)
  e.preventDefault()
  items[(i+(e.shiftKey?-1:1)+items.length)%items.length].focus()
  return
 }
 if(e.key!=='Escape')return
 const menu=$('.navgroup.open button')
 if(menu){menu.focus();closeMenus()}else if(document.body.classList.contains('expanded'))mobile(false)
})
document.addEventListener('input',e=>{
 if(e.target.matches('#search [name=q]'))$('#search-suggestions').innerHTML=searchSuggestions(e.target.value)
})
document.addEventListener('focusin',e=>{
 // Restoring window focus can refocus the page while the mouse is still on a menu.
 if(e.relatedTarget||!$('.navgroup.open:hover'))closeMenus(e.target.closest('.navgroup'))
 document.querySelectorAll('.picker[open]').forEach(el=>{if(!el.contains(e.target))el.open=false})
})
function resetOpenBooks(){
 document.querySelectorAll('.subject-shelf .is-open,.discovery .book a.is-open').forEach(el=>{
  el.classList.remove('is-open')
  el.setAttribute('aria-expanded','false')
 })
}
document.addEventListener('close',e=>{
 if(e.target.id==='modal'&&!e.target.open)resetOpenBooks()
},true)
function updateScroll(){
 document.body.classList.toggle('pinned',window.scrollY>36)
 document.body.classList.toggle('show-top',window.scrollY>260)
}
window.addEventListener('scroll',updateScroll,{passive:true})
updateScroll()
window.addEventListener('hashchange',()=>{rememberView();render()})
window.addEventListener('resize',updateArrows)
window.matchMedia?.('(min-width: 768px)').addEventListener('change',e=>{
 closeMenus()
 if(e.matches&&document.body.classList.contains('expanded'))mobile(false)
 document.querySelectorAll('.footer-links').forEach(group=>group.open=e.matches)
})
render()

