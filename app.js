const storageKey='uth-library-demo-v1'
const iso=(d=0,start=new Date())=>{
 const t=new Date(start);t.setDate(t.getDate()+d)
 return [t.getFullYear(),String(t.getMonth()+1).padStart(2,'0'),String(t.getDate()).padStart(2,'0')].join('-')
}
const dateText=s=>s.split('-').reverse().join('/')
const nextOpen=()=>new Date(iso(1)+'T12:00').getDay()?iso(1):iso(2)
const initial=()=>({loans:[{id:27286,due:iso(6)},{id:27280,due:iso(12)}],saved:[],holds:[],rooms:[],messages:[]})
let route,id,p,offset=0,slide=1,state=initial(),timer
try{const previous=JSON.parse(localStorage.getItem(storageKey));if(previous)state=previous}catch{}
function toast(text){
 $('#toast').textContent=text
 clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',3400)
}
function persist(){
 try{localStorage.setItem(storageKey,JSON.stringify(state));return true}
 catch{toast('Không thể lưu trên trình duyệt. Dữ liệu chỉ tồn tại đến khi tải lại.');return false}
}
function withParams(to,obj,base=p){
 const params=new URLSearchParams(base)
 params.delete('page')
 for(const [k,v] of Object.entries(obj))if(v&&v!=='0')params.set(k,v);else params.delete(k)
 return to+(params.size?'?'+params:'')
}
function go(to){
 if(location.hash==='#/'+to)render()
 else location.hash='/'+to
}
function render(keepScroll=false){
 const raw=location.hash.startsWith('#/')?location.hash.slice(2):''
 const [path,query]=raw.split('?')
 ;[route,id]=path.split('/')
 id=id===undefined?null:(/^\d+$/.test(id)?Number(id):id)
 p=new URLSearchParams(query)
 $('#modal').close()
 document.body.classList.remove('expanded')
 $('#header').innerHTML=header()
 slide=1
 offset=0
 $('#main').innerHTML=renderPage()
 $('#footer').innerHTML=footer()
 document.title=$('h1').textContent+' · Thư viện UTH'
 if($('#booking'))updateSlots()
 if(!keepScroll){window.scrollTo(0,0);$('#main').focus({preventScroll:true})}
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
 dialog('Tìm kiếm nâng cao',`<form class="form" id="advanced">${input('q','Từ khóa',values.get('q'),'autofocus maxlength="150"')}<div class="pair">${choice('field',fields,values.get('field'),'Tìm theo')}${choice('type',types,values.get('type')||p.get('type'),'Loại tài liệu')}</div>${choice('campus',locations,p.get('campus'),'Điểm nhận (mẫu)')}<div class="pair">${choice('subject',subjects,p.get('subject'),'Chủ đề')}${input('year','Năm xuất bản',p.get('year'),'type="number" min="1800" max="2100"')}</div><button class="primary">${ic('Search')} Tìm kiếm</button></form>`)
}
function updateSlots(){
 const form=$('#booking'), data=new FormData(form),date=data.get('date'),c=+data.get('campus'),day=new Date(date+'T12:00').getDay()
 const photo=$('#room-photo')
 photo.alt='Phòng đọc tại cơ sở '+campuses[c].name
 if(photo.getAttribute('src')!=='assets/cs'+(c+1)+'.jpg')photo.src='assets/cs'+(c+1)+'.jpg'
 const end=campuses[c][day===6?'sat':'end']
 const slots=['08:00','10:00','13:00','15:00','17:00'].filter(t=>day&&end&&parseInt(t)+2<=parseInt(end))
 let available=false
 $('#slots').innerHTML=slots.map((s,i)=>{
  const slot=s+' – '+String(+s.slice(0,2)+2).padStart(2,'0')+':00'
  const busy=new Date(date+'T'+s)<=new Date()||state.rooms.some(r=>r.date===date&&r.slot===slot)||(i===1&&data.get('room')==='0')
  if(!busy)available=true
  return `<label><input type="radio" name="slot" value="${slot}" required ${busy?'disabled':''}><span>${slot}</span></label>`
 }).join('')
 form.querySelector('[role=alert]').textContent=available?'':'Không có khung giờ trống. Vui lòng chọn ngày hoặc cơ sở khác.'
 form.querySelector('.primary').disabled=!available
}
function closeMenus(except){
 document.querySelectorAll('.navgroup.open').forEach(el=>{
  if(except!==el){el.classList.remove('open');el.firstElementChild.setAttribute('aria-expanded','false')}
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
  if(innerWidth<=1023)$('.mobile').focus()
  else $('.brand').focus()
 }
}
function selectCategory(n){
 document.querySelectorAll('.categories button').forEach((el,i)=>el.setAttribute('aria-pressed',i===n))
 $('#search input[type=search]').placeholder=['Tên sách, tác giả…','Tên sách, mã sách…','Tên tài liệu số…','Tên luận văn…','Tên tạp chí…'][n]
}
function finish(message,to){
 const ok=persist()
 if(to)go(to);else render(true)
 if(ok)toast(message)
}
document.addEventListener('click',e=>{
 const target=e.target
 const control=target.closest('[data-op]'), group=target.closest('.navgroup')
 const [op,value]=control?.dataset.op.split(':')||[],n=Number(value),b=bookById.get(n)
 closeMenus(group)
 if(document.body.classList.contains('expanded')&&!target.closest('#nav,.mobile'))mobile(false)
 document.querySelectorAll('.picker[open]').forEach(el=>{if(!el.contains(target))el.open=false})
 if(target.closest('.skip')){e.preventDefault();$('#main').focus();return}
 const anchor=target.closest('a[href^="#/"]')
 if(anchor && anchor.hash===location.hash&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){e.preventDefault();render();return}
 if(!op)return
 switch(op){
 case 'top':
  $('#main').focus({preventScroll:true})
  window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
  break
 case 'filters':control.setAttribute('aria-expanded',$('#filters').classList.toggle('visible'));break
 case 'mobile':mobile(!document.body.classList.contains('expanded'));break
 case 'menu':control.setAttribute('aria-expanded',group.classList.toggle('open'));break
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
  if(hidden.name==='type'&&!route)selectCategory(n)
  if(hidden.name==='sort')go(withParams(route,{sort:n}))
  if(hidden.name==='year'&&['tin-tuc','thong-bao'].includes(route))go(withParams(route,{year:n?control.textContent:''}))
  if($('#booking'))updateSlots()
  break
 }
 case 'advanced':advanced();break
 case 'close':$('#modal').close();break
 case 'prev':case 'next':
  slide=(slide+(op==='next'?1:-1)+campuses.length)%campuses.length
  $('#photo').innerHTML=campusPhoto(slide);break
 case 'back':case 'forth':
  offset=(offset+(op==='back'?-1:1))%books.filter(x=>x.type===1).length
  $('.shelf').innerHTML=shelf();break
 case 'save':{
  const added=!state.saved.includes(n)
  if(added)state.saved.unshift(n);else state.saved=state.saved.filter(i=>i!==n)
  finish(added?'Đã thêm vào tài liệu đã lưu':'Đã bỏ lưu tài liệu')
  $('[data-op="save:'+n+'"]').focus({preventScroll:true})
  break
 }
 case 'hold':confirmAction('Đặt mượn sách',`<strong>${esc(b.title)}</strong><br>Nhận tại ${locations[b.campus+1]}, ${campuses[b.campus].room}.<br><br>Phiếu thử nghiệm chỉ lưu trên thiết bị này.`,'reserve:'+n,'Xác nhận đặt mượn');break
 case 'reserve':if(b.qty&&!state.holds.includes(n))state.holds.unshift(n);finish('Đã lưu phiếu đặt mượn','tai-khoan');break
 case 'cancel':confirmAction('Hủy đặt mượn?',esc(b.title),'unhold:'+n,'Hủy đặt mượn');break
 case 'unhold':state.holds=state.holds.filter(i=>i!==n);finish('Đã hủy phiếu đặt');break
 case 'renew':confirmAction('Gia hạn thử thêm 7 ngày?',esc(b.title)+' chỉ được gia hạn thử một lần trong bản trình bày.', 'extend:'+n,'Xác nhận gia hạn');break
 case 'extend':{
  const loan=state.loans.find(l=>l.id===n)
  if(!loan.renewed){loan.renewed=true;loan.due=iso(7,loan.due+'T12:00')}
  finish('Đã gia hạn đến '+dateText(loan.due));break
 }
 case 'remove':confirmAction('Hủy lịch phòng học?',state.rooms[n].room+' · '+dateText(state.rooms[n].date),'delete:'+n,'Hủy lịch');break
 case 'delete':state.rooms.splice(n,1);finish('Đã hủy lịch phòng');break
 case 'reset':confirmAction('Đặt lại bản thử?','Các lịch, phiếu đặt, yêu cầu và tài liệu bạn đã lưu trên trình duyệt này sẽ bị xóa.','clear','Đặt lại');break
 case 'clear':state=initial();finish('Đã khôi phục bản mẫu');break
 case 'read':dialog('Đọc thử',`<article class="prose"><small>Trích đoạn minh họa · ${b.author}</small><h3>${esc(b.title)}</h3><p>${b.summary}</p><p>${excerpts[n]}</p>${ext('thuvienso.ut.edu.vn/home','Đến kho tài liệu chính thức')}</article>`);break
 }
})
document.addEventListener('change',e=>{if(e.target.name==='date'&&$('#booking'))updateSlots()})
document.addEventListener('submit',e=>{
 e.preventDefault()
 const form=e.target,v=Object.fromEntries(new FormData(form)),err=form.querySelector('[role=alert]')
 if(form.id==='search'){
  go(withParams(route||'tra-cuu',v))
 }
 if(form.id==='advanced'){
  const digital=route==='thu-vien-so'&&+v.type!==1
  const print=route==='sach-moi'&&+v.type<=1
  go(withParams(digital||print?route:'tra-cuu',v,new URLSearchParams()))
 }
 if(form.id==='filters'){
  if(route==='thu-vien-so'&&+v.type)v.type=+v.type+1
  if(!v.available)v.available=''
  go(withParams(route,v))
 }
 if(form.id==='news-filter'){
  const years=[...new Set((route==='tin-tuc'?stories:notices).map(x=>x.date.slice(-4)))].sort((a,b)=>b.localeCompare(a))
  go(withParams(route,{q:v.q,year:+v.year?years[+v.year-1]:''},new URLSearchParams()))
 }
 if(form.id==='booking'){
  if(v.room==='0'&&v.size>6){err.textContent='Phòng A tối đa 6 người. Vui lòng chọn phòng B.';return}
  if(!v.slot||state.rooms.some(r=>r.date===v.date&&r.slot===v.slot)){updateSlots();return}
  state.rooms.unshift({...v,campus:+v.campus,room:v.room==='0'?'Phòng A':'Phòng B'})
  finish('Đã đặt phòng học nhóm','tai-khoan')
 }
 if(form.id==='contact'){
  if(!v.name.trim()||v.body.trim().length<5){err.textContent='Nhập họ tên và nội dung có ít nhất 5 ký tự.';return}
  state.messages.unshift({topic:form.querySelector('.picker summary').textContent})
  finish('Đã lưu yêu cầu mẫu, không gửi ra ngoài.','tai-khoan')
 }
})
document.addEventListener('keydown',e=>{
 if($('#modal').open)return
 if(e.key==='Tab'&&document.body.classList.contains('expanded')){
  const items=[...document.querySelectorAll('#nav a,#nav button,.mobile')].filter(el=>el.getClientRects().length)
  const i=items.indexOf(document.activeElement)
  e.preventDefault()
  items[(i+(e.shiftKey?-1:1)+items.length)%items.length].focus()
  return
 }
 if(e.key!=='Escape')return
 const picker=$('.picker[open]')
 if(picker){picker.open=false;picker.querySelector('summary').focus();return}
 const menu=$('.navgroup.open button')
 if(menu){menu.focus();closeMenus()}else if(document.body.classList.contains('expanded'))mobile(false)
})
document.addEventListener('focusin',e=>{closeMenus(e.target.closest('.navgroup'))})
function updateScroll(){
 document.body.classList.toggle('pinned',window.scrollY>36)
 document.body.classList.toggle('show-top',window.scrollY>260)
}
$('.utility').innerHTML=utility()
window.addEventListener('scroll',updateScroll,{passive:true})
updateScroll()
window.addEventListener('hashchange',()=>render())
window.addEventListener('resize',()=>{if(innerWidth>1023&&document.body.classList.contains('expanded'))mobile(false)})
render()

