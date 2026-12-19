const $=s=>document.querySelector(s)
const esc=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))
const ic=(n,w=20)=>`<span class="icon" style="--size:${w}px">${glyphs[n]}</span>`
const link=(url,t,cls='')=>`<a class="${cls}" href="#/${esc(url)}">${t}</a>`
const more=(url,t='Xem tất cả')=>link(url,t+ic('ArrowRight',18),'more')
const ext=(url,t)=>`<a rel="noopener" target="_blank" href="https://${esc(url)}">${t} ${ic('ArrowUpRight',16)}</a>`
const btn=(op,label,cls='primary',extra='')=>`<button type="button" class="${cls}" data-op="${op}" ${extra}>${label}</button>`
const ib=(op,n,t,cls='square')=>btn(op,ic(n),cls,`aria-label="${t}" title="${t}"`)
const brand=()=>link('','<img src="assets/uth-full.png" alt="UTH"><span>Thư viện</span>','brand')
const row=(label,value)=>`<div class="meta"><dt>${label}</dt><dd>${value}</dd></div>`
const heading=(title,url,extra='')=>`<div class="heading"><h2>${title}</h2>${extra}${url?more(url):''}</div>`
const grid=(items,cls='tiles')=>`<div class="${cls}">${items.join('')}</div>`
const empty=(label,to='tra-cuu',action='Tra cứu tài liệu')=>`<div class="empty">${ic('Search',36)}<p>${label}</p>${link(to,action,'outline')}</div>`
const input=(name,label,value='',options='')=>`<label>${label}<input name="${name}" value="${esc(value)}" ${options}></label>`
function choice(name,opts,value=0,label=''){
 const idx=Math.max(0,opts.findIndex((_,i)=>i===Number(value)))
 return `<div class="choice">${label?`<span>${label}</span>`:''}<details class="picker"><summary aria-label="${label||'Chọn trường tìm kiếm'}: ${esc(opts[idx])}">${esc(opts[idx])}${ic('ChevronDown',16)}</summary><div class="options">${opts.map((t,i)=>btn('choose:'+i,esc(t),i===idx?'chosen':'')).join('')}</div><input type="hidden" name="${name}" value="${idx}"></details></div>`
}
function utility(){
 return `<div class="wrap flex">
 <div>${link('co-so',ic('Clock',16)+'Giờ mở cửa')}<a href="mailto:lic@ut.edu.vn">${ic('Envelope',16)}lic@ut.edu.vn</a></div>
 <div>${link('ho-tro',ic('Headphones',16)+'Hỗ trợ bạn đọc')}${ext('ut.edu.vn','Cổng UTH')}</div></div>`
}
function header(){
 return `<div class="wrap bar">${brand()}<nav id="nav" aria-label="Điều hướng chính">${nav.map(([t,u,sub])=>`<div class="navgroup ${route===u||sub?.some(a=>a[1]===route)?'active':''}">${sub?`<button data-op="menu" aria-expanded="false">${t}${ic('ChevronDown',15)}</button><div class="submenu">${[[t,u],...sub].map(([s,a])=>link(a,s)).join('')}</div>`:link(u,t)}</div>`).join('')}</nav>
 <div class="actions">${link('da-luu',ic('Bookmark',24)+(state.saved.length?`<small>${state.saved.length}</small>`:'' )+'<span class="sr">Tài liệu đã lưu</span>','saved')}${link('tai-khoan',ic('User',19)+'<span class="account-label">Tài khoản</span>','account')}${btn('mobile',ic('Menu',26),'mobile','aria-label="Menu" aria-controls="nav" aria-expanded="false"')}</div></div>`
}
function footer(){
 return `<div class="wrap bottom"><div>${brand()}<p>Trung tâm Thông tin – Thư viện<br>Trường Đại học Giao thông vận tải TP.HCM</p><div class="contact-links"><a href="mailto:lic@ut.edu.vn">lic@ut.edu.vn</a><a href="tel:02835126169">(028) 35 126 169</a></div></div>
 ${[['Thư viện',['Giới thiệu','gioi-thieu'],['Cơ sở & giờ mở cửa','co-so'],['Tin tức, sự kiện','tin-tuc'],['Thông báo','thong-bao']],['Bạn đọc',['Tài khoản','tai-khoan'],['Hướng dẫn','huong-dan'],['Nội quy','noi-quy'],['Hỗ trợ','ho-tro']],['Liên kết',['Tài nguyên','tai-nguyen'],['Dịch vụ thư viện','dich-vu'],['Dịch vụ CNTT','cntt'],['Liên hệ','lien-he']]].map(([t,...arr])=>`<div><strong>${t}</strong>${arr.map(([title,u])=>link(u,title)).join('')}</div>`).join('')}</div>
 <div class="wrap copyright">© 2026 Thư viện UTH <span>Bản thử nghiệm · Dữ liệu ngày ${catalogueDate}</span></div>
 ${ib('top','ArrowRight','Lên đầu trang','back-top')}`
}
function searchBox(){
 return `<form class="searchbar" id="search">${choice('field',fields,p.get('field'))}<input type="search" aria-label="Từ khóa" name="q" value="${esc(p.get('q'))}" placeholder="Tên sách, tác giả…" maxlength="150"><button class="primary">${ic('Search',22)}Tìm kiếm</button></form>`
}
function cover(b){
 const img=`<img src="assets/books/${b.img}.jpg" alt="">`
 if(!b.design)return `<div class="cover${b.opac?' original':b.source?' digital-cover':''}">${img}</div>`
 const [a,t,c]=b.design.split('|')
 return `<div aria-hidden="true" class="cover made style${({6:4,12:5,15:4,18:2,21:5})[b.id]??b.id%6}">${img}<span>${b.author}</span><div><small>${a}</small><b>${t}</b>${c}</div><em>${b.year}</em></div>`
}
function bookCard(b){
 const title=b.title.split(/ : | = /)[0]
 const author=b.lead||b.author
 const format=b.opac||b.source?types[b.type]+' · '+b.year:types[b.type]+' · Minh họa'
 return link('sach/'+b.id,cover(b)+`<h3>${esc(title)}</h3><small>${esc(author)}</small>${route ? `<small class="format">${format}</small>`:''}`,'book')
}
const sourceName=entry=>entry.source.startsWith('lic.')?'Thư viện UTH':'Cổng thông tin UTH'
const noticeList=(items=notices)=>items.map(item=>{
 const {date,title}=item
 return link('thong-bao/'+notices.indexOf(item),`<time datetime="${date.split('/').reverse().join('-')}"><b>${date.slice(0,2)}</b>${date.slice(3)}</time><span>${esc(title)}</span>`,'notice')
}).join('')
function storyList(count=stories.length){
 return grid(stories.slice(0,count).map(({date,title,img,lead},i)=>link('tin-tuc/'+i,
  `<img loading="lazy" src="assets/${img}.jpg" alt=""><div><small>${date} · ${sourceName(stories[i])}</small><h3>${esc(title)}</h3>${i===0?`<p>${esc(lead)}</p>`:''}</div>`,'story')),'news-list')
}
const branchList=()=>grid(campuses.map(([name,address,room],i)=>link('co-so/'+i,`<img loading="lazy" src="assets/cs${i+1}.jpg" alt=""><h3>Cơ sở ${i+1} · ${name} ${ic('ArrowUpRight')}</h3><p>${address}<br>${room}</p>`,'story')))
function campusPhoto(i){
 const [name]=campuses[i]
 return '<img fetchpriority="high" src="assets/cs'+(i+1)+'.jpg" alt="Sinh viên tại phòng đọc '+name+'">'+
  link('co-so/'+i,ic('Location',17)+'<span class="caption-prefix">Phòng đọc ·</span>Cơ sở '+(i+1)+' · '+name,'photo-caption')
}
function schedule(){
 return '<div class="schedule">'+campuses.map(([name,address,room,start,end,sat],i)=>
  link('co-so/'+i,'<div><h3>Cơ sở '+(i+1)+' · '+name+'</h3><small>'+address+'</small></div><span>'+room+'</span><span>Thứ 2 – Thứ 6 &nbsp; '+start+' – '+end+'<small>Thứ 7 '+(sat?start+' – '+sat:'nghỉ')+'</small></span>'+ic('ArrowRight'),'campus-row')
 ).join('')+'</div><small>Lịch minh họa. Thư viện nghỉ Chủ nhật và ngày lễ.</small>'
}
function home(){
 return `<section class="hero"><div class="wrap"><div class="finder"><h1>Tra cứu tài liệu</h1>
 <div class="categories">${types.map((t,i)=>btn('type:'+i,t,'',`aria-pressed="${i===0}"`)).join('')}</div>
 ${searchBox()}${btn('advanced',ic('Sliders',18)+'Tìm kiếm nâng cao','advanced')}
 </div><div class="campus-photo"><div id="photo" aria-live="polite">${campusPhoto(slide)}</div>
 <div class="slides">${ib('prev','ChevronLeft','Cơ sở trước')}${ib('next','ChevronRight','Cơ sở tiếp theo')}</div></div></div></section>
 <div class="shortcut"><div class="wrap">${quick.map(([n,t,u])=>link(u,ic(n,34)+t)).join('')}</div></div>
 <div class="wrap"><div class="feature"><section>${heading('Sách mới','sach-moi',`<div class="arrows">${ib('back','ChevronLeft','Sách trước')}${ib('forth','ChevronRight','Sách tiếp theo')}</div>`)}<div class="shelf">${shelf()}</div></section>
 <section>${heading('Thông báo','thong-bao')}${noticeList(notices.slice(0,3))}</section></div>
 <section class="band">${heading('Tin tức & sự kiện','tin-tuc')}${storyList(3)}</section>
 <section class="band">${heading('Giờ mở cửa','co-so')}${schedule()}</section></div>`
}
function shelf(){
 const print=featuredBooks
 return Array.from({length:4},(_,i)=>bookCard(print[(i+offset+print.length)%print.length])).join('')
}
function page(title,html,crumb='',parent=''){
 return `<div class="wrap inside"><div class="crumb">${link('','Trang chủ')} ${ic('ChevronRight',14)} ${parent?link(parent,crumb)+ic('ChevronRight',14):''} <span>${title}</span></div><h1>${title}</h1>${html}</div>`
}
const subjects=['Mọi chủ đề',...new Set(books.map(b=>b.subject))]
const locations=['Tất cả cơ sở',...campuses.map(([name],i)=>`Cơ sở ${i+1} · ${name}`)]
const norm=v=>String(v).toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replaceAll('đ','d').trim()
function digitalRow(b){
 return link('sach/'+b.id,cover(b)+`<div><small>${types[b.type]} · ${b.year}</small>
  <h3>${esc(b.title)}</h3><p>${esc(b.author)}</p></div>`,'digital-row')
}
function resultList(items){
 return items.every(b=>b.source)?grid(items.map(digitalRow),'digital-list'):grid(items.map(bookCard),'catalogue')
}
function results(){
 const field=+p.get('field'),q=norm(p.get('q')||''),branch=+p.get('campus'),type=+p.get('type'),subject=+p.get('subject'),sort=+p.get('sort')
 const isDigital=route==='thu-vien-so',newBooks=route==='sach-moi'
 let list=books.filter(b=>{
  const values=[b.title,b.author,b.subject,b.code]
  const hay=norm(values[field-1]||[...values,b.summary,b.publisher,b.ddc,b.stock,b.advisor,b.collection,types[b.type],b.design?'Giáo trình':''].join(' '))
  return q.split(/\s+/).every(w=>hay.includes(w))&&(!type||b.type===type)&&(!isDigital||b.type!==1)&&(!newBooks||b.type===1)&&(!branch||b.campus===branch-1)&&(!subject||b.subject===subjects[subject])&&(!p.get('year')||b.year===+p.get('year'))&&(!p.has('available')||b.qty>0)
 })
 if(sort===1)list.sort((a,b)=>b.year-a.year)
 if(sort===2)list.sort((a,b)=>a.title.localeCompare(b.title,'vi'))
 let count=Math.ceil(list.length/8),num=Math.max(1,Math.min(+p.get('page')||1,count))
 const title=isDigital?'Thư viện số':newBooks?'Sách mới':'Tra cứu tài liệu'
 return page(title,`<div class="panel">${searchBox()}${btn('advanced',ic('Sliders',16)+'Tìm kiếm nâng cao','advanced')}</div>
 <div class="listing"><div class="filter-box">
 ${btn('filters',ic('Filter')+' Bộ lọc'+ic('ChevronDown',16),'filter-toggle','aria-expanded="false" aria-controls="filters"')}
 <form id="filters"><h2>${ic('Filter')} Bộ lọc</h2>
 ${newBooks?'':choice('type',isDigital?types.filter((_,i)=>i!==1):types,isDigital?Math.max(0,type-1):type,'Loại tài liệu')}
 ${choice('subject',subjects,subject,'Chủ đề')}${isDigital?'':choice('campus',locations,branch,'Điểm nhận (mẫu)')}
 ${input('year','Năm xuất bản',p.get('year'),'type="number" min="1800" max="2100" placeholder="Ví dụ 2026"')}
 ${isDigital?'':`<label class="flex"><input type="checkbox" name="available" ${p.has('available')?'checked':''}> Còn sách ngày ${catalogueDate}</label>`}
 <button class="primary">Áp dụng</button>${link(withParams(route,{q:p.get('q'),field:p.get('field')},new URLSearchParams()),'Xóa bộ lọc','more')}</form></div>
 <section><div class="result-head"><strong>${list.length} tài liệu ${q?'cho “'+esc(p.get('q'))+'”':''}</strong>${choice('sort',['Mới bổ sung','Năm mới nhất','Nhan đề A–Z'],sort,'Sắp xếp')}</div>
 ${list.length?resultList(list.slice((num-1)*8,num*8)):empty('Không tìm thấy tài liệu phù hợp. Thử từ khóa ngắn hơn hoặc xóa bộ lọc.',route,'Xóa tìm kiếm')}
 ${count>1?`<div class="pages">${Array.from({length:count},(_,i)=>link(withParams(route,{page:i+1}),i+1,i+1===num?'primary':'outline')).join('')}</div>`:''}
 </section></div>`)
}
function digitalDetail(b,saved){
 const related=digitalBooks.filter(other=>other.id!==b.id && (other.subject===b.subject||other.type===b.type)).slice(0,3)
 return page(esc(b.title),`<div class="detail digital-detail"><div>${cover(b)}</div><article>
 <h2>${esc(b.author)}</h2><p>${esc(b.summary)}</p>
 <dl>${row('Loại tài liệu',types[b.type])}${row('Năm xuất bản',b.year)}${b.advisor?row('Hướng dẫn',esc(b.advisor)):''}
 ${row('Nhà xuất bản',esc(b.publisher))}${row('Bộ sưu tập',esc(b.collection))}
 ${row('Chủ đề',link('thu-vien-so?subject='+subjects.indexOf(b.subject),esc(b.subject),'more'))}${row('Mã tài liệu',b.code)}</dl>
 <div class="buttons"><a class="primary" target="_blank" rel="noopener" href="https://${esc(b.source)}">Mở tại Thư viện số ${ic('ArrowUpRight',18)}</a>
 ${btn('save:'+b.id,ic(saved?'BookmarkCheck':'Bookmark')+(saved?'Đã lưu':'Lưu tài liệu'),'outline')}</div>
 <p class="hint">Một số tệp yêu cầu đăng nhập bằng tài khoản UTH.</p></article></div>
 <section class="readable">${heading('Tài liệu liên quan','thu-vien-so')}${resultList(related)}</section>`,'Thư viện số','thu-vien-so')
}
function detail(b){
 const saved=state.saved.includes(b.id),held=state.holds.includes(b.id),borrowed=state.loans.some(l=>l.id===b.id)
 if(b.source)return digitalDetail(b,saved)
 const [title,subtitle]=b.title.split(/ : | = /)
 return page(esc(title),`<div class="detail"><div>${cover(b)}</div><article>
 ${subtitle?`<div class="subtitle">${esc(subtitle)}</div>`:''}
 <h2>${esc(b.author)}</h2><p>${esc(b.summary)}</p>
 <dl>${row('Loại tài liệu',types[b.type])}${row('Năm xuất bản',b.year)}${b.opac?row('Nhà xuất bản',esc(b.publisher))+row('Số trang',b.pages):''}
 ${row('Chủ đề',link('tra-cuu?subject='+subjects.indexOf(b.subject),b.subject,'more'))}
 ${b.opac?row('Phân loại DDC',esc(b.ddc))+row('Kho sách',esc(b.stock))+row('Biểu ghi',ext('opacthuvien.ut.edu.vn/opac/ODetail.aspx?intItemId='+b.id+'&searchWord=','OPAC UTH · '+b.id)):row('Mã minh họa',b.code)}</dl>
 <p class="status">${b.type!==1?'Có bản đọc thử':borrowed?'Bạn đang mượn sách này':held?'Đã giữ sách cho bạn':b.opac?`Còn ${b.qty}/${b.total} bản <small>· OPAC ngày ${catalogueDate}</small>`:b.qty?'Còn '+b.qty+' bản':'Đã được mượn hết'}</p>
 <div class="buttons">${b.type!==1?btn('read:'+b.id,ic('BookOpen')+'Đọc thử'):held||borrowed?link('tai-khoan','Xem phiếu mượn','primary'):b.qty?btn('hold:'+b.id,'Đặt mượn sách'):btn('','Hết sách','primary','disabled')}
 ${btn('save:'+b.id,ic(saved?'BookmarkCheck':'Bookmark')+(saved?'Đã lưu':'Lưu tài liệu'),'outline')}</div>
 <p class="hint">${b.opac?'Điểm nhận và phiếu mượn chỉ để thử. Xem tình trạng hiện tại trên OPAC.':'Tài liệu minh họa. Thao tác chỉ lưu trên trình duyệt này.'}</p></article></div>
 <section class="band">${heading('Cùng chủ đề','tra-cuu?subject='+subjects.indexOf(b.subject))}${grid(books.filter(x=>x.subject===b.subject&&x!==b).slice(0,4).map(bookCard),'catalogue')||''}${books.filter(x=>x.subject===b.subject).length===1?more('tra-cuu?type='+b.type,'Xem thêm '+types[b.type].toLowerCase()):''}</section>`,'Tra cứu tài liệu','tra-cuu')
}

function linksList(items){
 return grid(items.map(([t,u,sub])=>link(u,`<div>${t}${sub?`<small>${sub}</small>`:''}</div>${ic('ArrowRight')}`,'line')),'lines')
}
function guide(key){
 const [title,a,b,u,t]=guides[key],it=guideGroups.it.includes(key),about=guideGroups.about.includes(key)
 return page(title,`<div class="columns"><article class="prose"><p class="intro">${a}</p><p>${b}</p>${u?link(u,t,'primary'):ext('support.ut.edu.vn/','Cổng hỗ trợ UTH')}${key==='muon-tra'?`<h2>Điểm nhận và trả</h2>${linksList(campuses.map(([name,,room],i)=>[name,'co-so/'+i,room]))}`:''}</article><aside><h2>${about?'Giới thiệu':it?'Dịch vụ CNTT':'Hướng dẫn khác'}</h2>${linksList((about?guideGroups.about:it?guideGroups.it:guideGroups.library).filter(x=>x!==key).map(k=>[guides[k][0],k]))}</aside></div>`,about?'Giới thiệu':it?'Dịch vụ CNTT':'Hướng dẫn',about?'gioi-thieu':it?'cntt':'huong-dan')
}
function resources(){
 const open=route==='tai-nguyen-mo'
 return page(open?'Tài nguyên mở':'Cơ sở dữ liệu',`<p class="intro">${open?'Các nguồn tra cứu và tạp chí truy cập mở.':'Chọn một nguồn để mở trang tra cứu chính thức trong thẻ mới.'}</p>
 ${grid(databases.filter((_,i)=>!open||[3,4,5,8,9,10,11].includes(i)).map(([title,sub,url])=>`<div class="db">${ext(url,title)}<p>${sub}</p></div>`),'dbs')}`,'Tài nguyên','tai-nguyen')
}
function news(){
 const isNews=route==='tin-tuc',entry=(isNews?stories:notices)[id]
 if(!entry)return isNews?page('Tin tức & sự kiện',storyList()+`<section class="band">${heading('Thông báo','thong-bao')}${noticeList(notices.slice(0,3))}</section>`):page('Thông báo',`<div class="readable">
 ${heading('Thư viện UTH')}${noticeList(notices.filter(n=>n.source.startsWith('lic.')))}
 ${heading('Thông báo của trường')}${noticeList(notices.filter(n=>!n.source.startsWith('lic.')))}</div>`)
 const {date,title,img,lead,body,source}=entry
 const section=isNews?'Tin tức':'Thông báo'
 const items=isNews?stories:notices
 const others=items.filter(item=>item!==entry).slice(0,3).map(item=>link(route+'/'+items.indexOf(item),
  `${item.img?`<img loading="lazy" src="assets/${item.img}.jpg" alt="">`:''}<div><h3>${esc(item.title)}</h3><small>${item.date}</small></div>`,'next-story')).join('')
 return `<div class="wrap inside publication">
 <div class="crumb">${link('','Trang chủ')}${ic('ChevronRight',14)}${link(route,section)}</div>
 <div class="reading"><article class="report">
 <h1>${esc(title)}</h1>
 <div class="byline"><time datetime="${date.split('/').reverse().join('-')}">${date}</time> · ${sourceName(entry)}${entry.archive?' · Tin lưu trữ':''}</div>
 <p class="lead">${esc(lead)}</p>
 ${img?`<img class="report-photo" src="assets/${img}.jpg" alt="${esc(entry.alt)}">`:''}
 <p>${esc(body)}</p>
 ${entry.pdf?ext(entry.pdf,'Xem văn bản (PDF)'):''}
 ${ext(source,isNews?'Đọc bài gốc':'Xem thông báo gốc')}
 </article>
 <aside class="related">${heading(isNews?'Tin khác':'Thông báo khác',route)}${others}</aside>
 </div></div>`
}
function branch(){
 if(!campuses[id])return page('Cơ sở & giờ mở cửa',branchList()+`<section class="band"><h2>Lịch phục vụ</h2><p>Giờ mở cửa minh họa, nghỉ Chủ nhật và ngày lễ.</p>${linksList(campuses.map((c,i)=>[locations[i+1],'co-so/'+i,hours(c)]))}</section>`)
 const [name,address,room,start,end,sat,desc]=campuses[id]
 return page(locations[id+1],`<div class="columns"><img class="wide" src="assets/cs${id+1}.jpg" alt="Phòng đọc ${name}"><article><h2>${room}</h2><p>${address}</p>${ext('www.google.com/maps/search/?api=1&query='+encodeURIComponent(address),'Xem bản đồ')}<p>${desc}</p><h2>Giờ mở cửa</h2><small>Lịch minh họa trong bản thử nghiệm.</small><dl>${row('Thứ 2 – Thứ 6',start+' – '+end)}${row('Thứ 7',sat?start+' – '+sat:'Nghỉ')}${row('Chủ nhật, lễ','Nghỉ')}</dl><p class="hint">Lịch minh họa trong bản thử nghiệm.</p>${link('dat-phong?campus='+id,'Đặt phòng học','primary')}</article></div>`,'Cơ sở & giờ mở cửa','co-so')
}
const hours=c=>`Thứ 2 – Thứ 6 từ ${c[3]} đến ${c[4]} · Thứ 7 ${c[5]?'đến '+c[5]:'nghỉ'}`
function account(){
 const record=(b,status,action)=>`<div class="record">${link('sach/'+b.id,cover(b)+'<span class="sr">'+esc(b.title)+'</span>')}<div>${link('sach/'+b.id,esc(b.title))}<small>${status}</small></div>${action}</div>`
 return page('Tài khoản bạn đọc',`<div class="columns profile"><aside><h2>Nguyễn Minh Anh</h2><p>Sinh viên · 2251120001<br>Khoa Công nghệ thông tin</p>${more('da-luu',`Tài liệu đã lưu (${state.saved.length})`)}<p class="hint">Tài khoản mẫu. Dữ liệu được lưu cục bộ trên trình duyệt.</p>${btn('reset','Đặt lại dữ liệu mẫu','outline')}</aside><section>
 ${heading('Sách đang mượn')}${state.loans.map(l=>record(bookById.get(l.id),'Hạn trả '+dateText(l.due),l.renewed?'<small>Đã gia hạn</small>':btn('renew:'+l.id,'Gia hạn','outline'))).join('')}
 ${heading('Sách đã đặt')}${state.holds.map(n=>record(bookById.get(n),locations[bookById.get(n).campus+1]+' · Chờ nhận sách',btn('cancel:'+n,'Hủy đặt','outline'))).join('')||more('tra-cuu','Chưa đặt sách · Tra cứu ngay')}
 ${heading('Lịch phòng học')}${state.rooms.map((r,i)=>`<div class="record"><div><b>${locations[r.campus+1]} · ${r.room}</b><small>${dateText(r.date)} · ${r.slot} · ${r.size} người</small></div>${btn('remove:'+i,'Hủy lịch','outline')}</div>`).join('')||more('dat-phong','Chưa có lịch · Đặt phòng')}
 ${state.messages.length?heading('Yêu cầu hỗ trợ')+state.messages.map(m=>`<p>${esc(m.topic)} · Đã lưu bản thử</p>`).join(''):''}</section></div>`)
}
function booking(){
 return page('Đặt phòng học nhóm',`<div class="columns"><form class="paper form" id="booking">
 ${choice('campus',locations.slice(1),p.get('campus'),'Cơ sở')}
 <div class="pair">${input('date','Ngày sử dụng',nextOpen(),`required type="date" min="${iso()}" max="${iso(30)}"`)}${input('size','Số thành viên',4,'type="number" min="2" max="10" required')}</div>
 ${choice('room',['Phòng A · 2–6 người','Phòng B · 2–10 người'],0,'Phòng học')}
 <fieldset><legend>Chọn khung giờ</legend><div id="slots"></div></fieldset>
 <div role="alert"></div><button class="primary">Xác nhận đặt phòng</button></form>
 <aside><img class="wide" src="assets/group.jpg" alt="Nhóm sinh viên đang trao đổi"><h2>Trước khi đặt phòng</h2><p>Chọn lịch trong 30 ngày tới. Các phòng nghỉ Chủ nhật. Khung giờ đã qua hoặc đã có người đặt sẽ bị khóa.</p><p>Lịch mô phỏng cho tài khoản Nguyễn Minh Anh, không gửi yêu cầu đến trường.</p>${more('tai-khoan','Xem lịch đã đặt')}</aside></div>`)
}
function contact(){
 return page('Liên hệ thư viện',`<div class="columns"><section><h2>Trung tâm Thông tin – Thư viện</h2><p>Trường Đại học Giao thông vận tải TP.HCM</p><p>${ic('Phone')} <a href="tel:02835126169">(028) 35 126 169</a><br>${ic('Envelope')} <a href="mailto:lic@ut.edu.vn">lic@ut.edu.vn</a></p>${linksList(campuses.map(([n,a],i)=>[n,'co-so/'+i,a]))}</section>
 <form class="form paper" id="contact"><h2>Gửi yêu cầu hỗ trợ</h2>${input('name','Họ và tên','Nguyễn Minh Anh','required maxlength="90"')}${input('email','Email','minhanh@example.com','type="email" required')}${choice('topic',['Tra cứu tài liệu','Mượn liên thư viện','Tài khoản & CNTT','Góp ý','Yêu cầu khác'],0,'Chủ đề')}<label>Nội dung<textarea name="body" required minlength="5" maxlength="1000"></textarea></label><div role="alert"></div><small>Chỉ lưu bản thử trên thiết bị, không gửi email.</small><button class="primary">Gửi thử yêu cầu</button></form></div>`)
}
function renderPage(){
 if(!route)return home()
 if(route==='sach'&&bookById.get(id))return detail(bookById.get(id))
 if(['tra-cuu','sach-moi','thu-vien-so'].includes(route))return results()
 if(route==='tai-khoan')return account()
 if(route==='co-so')return branch()
 if(route==='dat-phong')return booking()
 if(route==='lien-he')return contact()
 if(['tin-tuc','thong-bao'].includes(route))return news()
 if(['co-so-du-lieu','tai-nguyen-mo'].includes(route))return resources()
 if(route==='da-luu')return page('Tài liệu đã lưu',state.saved.length?grid(state.saved.map(i=>bookCard(bookById.get(i))),'catalogue'):empty('Chưa có tài liệu đã lưu. Mở một đầu sách và chọn “Lưu tài liệu”.'))
 if(route==='tai-nguyen')return page('Tài nguyên thư viện',linksList(nav[1][2].concat([['Sách in','tra-cuu?type=1'],['Luận văn','tra-cuu?type=3'],['Tạp chí','tra-cuu?type=4']]))+`<section class="band">${heading('Tra cứu theo chủ đề')}${linksList(subjects.slice(1).map((s,i)=>[s,'tra-cuu?subject='+(i+1)]))}</section>`)
 if(['dich-vu','cntt','huong-dan'].includes(route)){
  const it=route==='cntt'
  const items=(it?guideGroups.it:guideGroups.library).map(k=>[guides[k][0],k,guides[k][1]])
  if(!it)items.push(['Hỗ trợ bạn đọc','ho-tro'],['Đặt phòng học','dat-phong'],['Dịch vụ CNTT','cntt'])
  return page(it?'Dịch vụ CNTT':route==='dich-vu'?'Dịch vụ thư viện':'Hướng dẫn sử dụng',linksList(items))
 }
 if(Object.hasOwn(guides,route))return guide(route)
 if(route==='gioi-thieu')return page('Trung tâm Thông tin – Thư viện',`<div class="columns"><article class="prose"><p class="intro">Thư viện UTH phục vụ sinh viên, giảng viên và nhà nghiên cứu tại ba cơ sở của Trường Đại học Giao thông vận tải TP.HCM.</p><p>Trung tâm quản lý kho học liệu in và số, tổ chức các hoạt động phát triển văn hóa đọc, đồng thời hỗ trợ hạ tầng và dịch vụ công nghệ thông tin của trường.</p>${ext('ut.edu.vn','Trang chủ UTH')}</article><img class="wide" src="assets/cs2.jpg" alt="Phòng đọc UTH"></div>${linksList(nav[4][2].concat([['Lịch sử hình thành','lich-su'],['Liên hệ','lien-he']]))}`)
 if(route==='ho-tro')return page('Hỗ trợ bạn đọc',`<div class="columns"><section><h2>Câu hỏi thường gặp</h2>${[['Tìm sách theo tên tác giả như thế nào?','Chọn “Tác giả” ở đầu thanh tìm kiếm rồi nhập họ tên. Bạn có thể gõ không dấu.'],['Tôi có thể gia hạn sách ở đâu?','Mở Tài khoản, tìm sách đang mượn và chọn Gia hạn. Mỗi sách mẫu được gia hạn một lần.'],['Làm sao để xem tài liệu số?','Chọn tài liệu rồi nhấn “Mở tại Thư viện số”. Một số tệp yêu cầu đăng nhập bằng tài khoản UTH.'],['Tôi muốn thay đổi lịch đặt phòng?','Vào mục Lịch phòng học trong Tài khoản, hủy khung giờ cũ rồi chọn lịch mới.']].map(([t,a])=>`<details class="faq"><summary>${t}${ic('ChevronDown')}</summary><p>${a}</p></details>`).join('')}</section><aside><h2>Cần hỗ trợ thêm?</h2>${linksList([['Liên hệ thủ thư','lien-he'],['Hướng dẫn sử dụng','huong-dan'],['Dịch vụ CNTT','cntt']])}${ext('support.ut.edu.vn/','Cổng hỗ trợ UTH')}</aside></div>`)
 return page('Không tìm thấy trang',more('','Trở về trang chủ'))
}



