const $=s=>document.querySelector(s)
const esc=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))
const ic=(n,w=20)=>`<span class="icon" style="--size:${w}px">${glyphs[n]}</span>`
const link=(url,t,cls='')=>`<a class="${cls}" href="#/${esc(url)}">${t}</a>`
const more=(url,t='Xem tất cả')=>link(url,t+ic('ArrowRight',18),'more')
const ext=(url,t)=>`<a rel="noopener" target="_blank" href="https://${esc(url)}">${t} ${ic('ArrowUpRight',16)}</a>`
const btn=(op,label,cls='primary',extra='')=>`<button type="button" class="${cls}" data-op="${op}" ${extra}>${label}</button>`
const ib=(op,n,t,cls='square')=>btn(op,ic(n),cls,`aria-label="${t}" title="${t}"`)
const brand=()=>link('','<img src="assets/LOGOLIC.png" width="456" height="251" alt="LIC – Trung tâm Thông tin – Thư viện UTH, trang chủ">','brand')
const row=(label,value)=>`<div class="meta"><dt>${label}</dt><dd>${value}</dd></div>`
const heading=(title,url,extra='')=>`<div class="heading"><h2>${title}</h2>${extra}${url?more(url):''}</div>`
const grid=(items,cls='tiles')=>`<div class="${cls}">${items.join('')}</div>`
const empty=(label,to='tra-cuu',action='Tra cứu tài liệu')=>`<div class="empty">${ic('Search',36)}<p>${label}</p>${link(to,action,'outline')}</div>`
const input=(name,label,value='',options='')=>`<label>${label}<input name="${name}" value="${esc(value)}" ${options}></label>`
function choice(name,opts,value=0,label=''){
 const idx=Math.max(0,opts.findIndex((_,i)=>i===Number(value)))
 return `<div class="choice">${label?`<span>${label}</span>`:''}<details class="picker"><summary aria-label="${label||(name==='type'?'Loại tài liệu':'Chọn trường tìm kiếm')}: ${esc(opts[idx])}">${esc(opts[idx])}${ic('ChevronDown',16)}</summary><div class="options">${opts.map((t,i)=>btn('choose:'+i,esc(t),i===idx?'chosen':'')).join('')}</div><input type="hidden" name="${name}" value="${idx}"></details></div>`
}
function utility(){
 const address=campuses[0].address
 return `<div class="wrap flex">
 <div><a href="tel:${siteInfo.phoneHref}">${ic('Phone',14)}${siteInfo.phone}</a> - <a href="mailto:${siteInfo.email}">${ic('Envelope',14)}${siteInfo.email}</a></div>
 <a class="location" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(address)}">${address}</a></div>`
}
function header(){
 return `<div class="wrap bar">${brand()}<nav id="nav" aria-label="Điều hướng chính">${nav.map(([t,u,sub])=>`<div class="navgroup ${route===u||sub?.some(a=>a[1]===route)?'active':''}">${sub?`<button data-op="menu" aria-expanded="false">${t}${ic('ChevronDown',15)}</button><div class="submenu">${[[t,u],...sub].map(([s,a])=>link(a,s)).join('')}</div>`:link(u,t)}</div>`).join('')}</nav><div class="nav-shade"></div>
 <div class="actions">${ib('top','ChevronUp','Lên đầu trang','back-top')}${link('da-luu',ic('Bookmark',24)+(state.saved.length?`<small>${state.saved.length}</small>`:'' )+'<span class="sr">Tài liệu đã lưu</span>','saved')}${link('tai-khoan',ic('User',19)+'<span class="account-label">Tài khoản</span>','account')}${btn('mobile',ic('Menu',26),'mobile','aria-label="Menu" aria-controls="nav" aria-expanded="false"')}</div></div>`
}
const brandIcons={
 facebook:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8V21h3.4z"/></svg>',
 youtube:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8A26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3L10 15z"/></svg>',
}
const bi=(n,w=18)=>`<span class="icon" style="--size:${w}px">${brandIcons[n]}</span>`
const socialBtn=(href,iconHtml,label,external=true)=>`<a class="social-btn" href="${href}"${external?' target="_blank" rel="noopener"':''} aria-label="${esc(label)}" title="${esc(label)}">${iconHtml}</a>`
function footer(){
 return `<div class="wrap bottom footer-focus"><div><h3>Trung tâm Thông tin - Thư viện</h3><p>Trung tâm Thông tin - Thư viện được thành lập với sứ mạng công nghệ thông tin hóa trong toàn bộ máy của nhà trường. Tạo ra môi trường Thư viện học tập hiện đại và tiện nghi cho Sinh viên và Giảng viên.</p><div class="social-row">${socialBtn('https://'+siteInfo.licFacebook,bi('facebook',18),'Theo dõi trên Facebook')}${socialBtn('mailto:'+siteInfo.email,ic('Envelope',18),'Email: '+siteInfo.email,false)}${socialBtn('tel:'+siteInfo.phoneHref,ic('Phone',18),'Điện thoại: '+siteInfo.phone,false)}</div></div>
 <div class="footer-addresses"><h3>Địa chỉ liên hệ</h3>${campuses.map((c,i)=>link('co-so/'+i,`Cơ sở ${i+1}: ${c.address}`)).join('')}</div>
 <div class="footer-links"><h3>Về chúng tôi</h3>${link('ho-tro-nghiep-vu','Hỗ Trợ Nghiệp Vụ')}${link('ho-tro-tu-van','Hỗ Trợ Tư Vấn')}</div>
 <div class="footer-links"><h3>Dịch vụ CNTT</h3>${link('lap-trinh-phan-mem','Lập trình phần mềm')}${link('thu-vien-dien-tu','Thư viện điện tử')}${link('quan-tri-he-thong-thong-tin','Quản trị hệ thống thông tin')}</div></div>
 <div class="copyright-bar footer-focus"><div class="wrap copyright">Copyright © 2022. Bản quyền thuộc về UTH
 <span>Bản thiết kế minh họa trang thư viện · Website chính thức của trường tại <a href="https://lic.ut.edu.vn/" target="_blank" rel="noopener">https://lic.ut.edu.vn/</a></span></div></div>
 <a class="fab-support" target="_blank" rel="noopener" href="https://${siteInfo.supportUrl}" aria-label="Mở Cổng hỗ trợ UTH trong tab mới" title="Cổng hỗ trợ UTH">${ic('Headphones',22)}</a>`
}
function searchBox(){
 return `<form class="searchbar" id="search">${!route?choice('type',['Mọi loại',...types.slice(1)]):''}${choice('field',fields,p.get('field'))}<input type="search" aria-label="Từ khóa" name="q" value="${esc(p.get('q'))}" placeholder="Tên sách, tác giả…" maxlength="150"><button class="primary">${ic('Search',22)}Tìm kiếm</button></form>`
}
function cover(b){
 const img=`<img src="assets/books/${b.img}.jpg" alt="">`
 if(!b.design)return `<div class="cover${b.opac?' original':b.source?' digital-cover':''}">${img}</div>`
 const [a,t,c]=b.design.split('|')
 return `<div aria-hidden="true" class="cover made style${({6:4,12:5,15:4,18:2,21:5})[b.id]??b.id%6}">${img}<span>${b.author}</span><div><small>${a}</small><b>${t}</b>${c}</div><em>${b.year}</em></div>`
}
const origins={'tra-cuu':'Tra cứu tài liệu','thu-vien-so':'Thư viện số','sach-moi':'Sách mới','da-luu':'Tài liệu đã lưu','tai-khoan':'Tài khoản'}
function bookUrl(b){
 const from=route+(p.size?'?'+p:'')
 return 'sach/'+b.id+(origins[route]?'?from='+encodeURIComponent(from):'')
}
function quickSave(b){
 if(!['tra-cuu','sach-moi','thu-vien-so'].includes(route))return ''
 const saved=state.saved.includes(b.id)
 return btn('save:'+b.id,ic(saved?'BookmarkCheck':'Bookmark',21),'quick-save',`aria-label="Lưu tài liệu ${esc(b.title)}" aria-pressed="${saved}" title="${saved?'Bỏ lưu':'Lưu tài liệu'}"`)
}
function bookCard(b){
 const title=b.title.split(/ : | = /)[0]
 const author=b.lead||b.author
 const format=b.opac||b.source?types[b.type]+' · '+b.year:types[b.type]+' · Minh họa'
 const body=cover(b)+`<h3>${esc(title)}</h3><small>${esc(author)}</small>`
 if(!route)return link(bookUrl(b),body,'book')
 const stock=b.opac?`<small class="stock">${b.qty?'Còn '+b.qty+' bản':'Hết sách'}</small>`:''
 return `<div class="book">${link(bookUrl(b),body)}<div class="book-meta"><div><small class="format">${format}</small>${stock}</div>${quickSave(b)}</div></div>`
}
const sourceName=entry=>entry.source.startsWith('lic.')?'Thư viện UTH':'Cổng thông tin UTH'
const noticeList=(items=notices)=>items.map(item=>{
 const {date,title}=item
 return link('thong-bao/'+item.id,`<time datetime="${date.split('/').reverse().join('-')}"><b>${date.slice(0,2)}</b>${date.slice(3)}</time><span>${esc(title)}</span>`,'notice')
}).join('')
function storyList(items=stories){
 return grid(items.map(({id:slug,date,title,img,lead},i)=>link('tin-tuc/'+slug,
  `<img loading="lazy" src="assets/${img}-preview.jpg" alt=""><div><small>${date} · ${sourceName(items[i])}</small><h3>${esc(title)}</h3>${i===0?`<p>${esc(lead)}</p>`:''}</div>`,'story')),'news-list')
}
const branchList=()=>grid(campuses.map((c,i)=>link('co-so/'+i,`<img loading="lazy" src="assets/cs${i+1}-preview.jpg" alt=""><h3>Cơ sở ${i+1} · ${c.name} ${ic('ArrowUpRight')}</h3><p>${c.address}<br>${c.room}</p>`,'story')))
function campusPhoto(i){
 const {name}=campuses[i]
 return `<picture><source media="(max-width:767px)" srcset="assets/cs${i+1}-preview.jpg"><img fetchpriority="high" src="assets/cs${i+1}.jpg" alt="Sinh viên tại phòng đọc ${name}"></picture>`+
  link('co-so/'+i,ic('Location',17)+'<span class="caption-prefix">Phòng đọc ·</span>Cơ sở '+(i+1)+' · '+name,'photo-caption')
}
function schedule(){
 return '<div class="campus-cards">'+campuses.map((c,i)=>
  link('co-so/'+i,`<img loading="lazy" src="assets/cs${i+1}-preview.jpg" alt="Phòng đọc ${c.name}"><div class="campus-card-body"><h3>Cơ sở ${i+1} · ${c.name}</h3><p class="campus-meta">${ic('Location',16)}<span>${c.room}<br>${c.address}</span></p><div class="campus-hours">${ic('Clock',16)}<div><strong>Thứ 2 – Thứ 6:</strong> ${c.start} – ${c.end}<small>Thứ 7: ${c.sat?c.start+' – '+c.sat:'Nghỉ'}</small></div></div><span class="campus-more">Xem chi tiết ${ic('ArrowRight',16)}</span></div>`,'campus-card')
 ).join('')+'</div><small>'+siteInfo.hoursNote+'</small>'
}
function partnersBand(){
 return `<section class="band">${heading('Các đối tác')}<div class="partners-grid">${partners.map(([name,url,logo])=>`<a class="partner-card" target="_blank" rel="noopener" href="https://${esc(url)}" title="${esc(name)}" aria-label="${esc(name)}"><img loading="lazy" src="assets/${logo}" alt="${esc(name)}"></a>`).join('')}</div></section>`
}
function home(){
 return `<section class="hero"><div class="wrap"><div class="finder"><h1>Tra cứu tài liệu</h1>
 <div class="categories">${types.map((t,i)=>btn('type:'+i,t,'',`aria-pressed="${i===0}"`)).join('')}</div>
 ${searchBox()}${btn('advanced',ic('Sliders',18)+'Tìm kiếm nâng cao','advanced')}
 </div><div class="campus-photo"><div id="photo" aria-live="polite">${campusPhoto(slide)}</div>
 <div class="slides">${ib('prev','ChevronLeft','Cơ sở trước')}${ib('next','ChevronRight','Cơ sở tiếp theo')}</div></div></div></section>
 <div class="shortcut"><div class="wrap">${quick.map(([n,t,u])=>link(u,ic(n,34)+t)).join('')}${link('huong-dan',ic('BookBookmark',26)+'Hướng dẫn','guide-shortcut')}</div></div>
 <div class="wrap"><div class="feature"><section>${heading('Sách mới','sach-moi',`<div class="arrows">${ib('back','ChevronLeft','Sách trước')}${ib('forth','ChevronRight','Sách tiếp theo')}</div>`)}<div class="shelf">${shelf()}</div></section>
 <section>${heading('Thông báo','thong-bao')}${noticeList(notices.slice(0,3))}</section></div>
 <section class="band">${heading('Tin tức & sự kiện','tin-tuc')}${storyList(stories.slice(0,3))}</section>
 <section class="band">${heading('Giờ mở cửa','co-so')}${schedule()}</section>
 ${partnersBand()}</div>`
}
function shelf(){
 const print=featuredBooks
 return Array.from({length:4},(_,i)=>bookCard(print[(i+offset+print.length)%print.length])).join('')
}
function page(title,html,crumb='',parent=''){
 return `<div class="wrap inside"><div class="crumb">${link('','Trang chủ')} ${ic('ChevronRight',14)} ${parent?link(parent,crumb)+ic('ChevronRight',14):''} <span>${title}</span></div><h1>${title}</h1>${html}</div>`
}
const subjects=['Mọi chủ đề',...new Set(books.map(b=>b.subject))]
const locations=['Tất cả cơ sở',...campuses.map((c,i)=>`Cơ sở ${i+1} · ${c.name}`)]
const norm=v=>String(v).toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replaceAll('đ','d').trim()
function backTarget(fallback){
 const from=p.get('from')||'', base=from.split('?')[0]
 if(Object.hasOwn(origins,base))return [from,origins[base],from.includes('?')]
 return [fallback,origins[fallback],false]
}
function externalCatalogue(rawQ,isDigital,newBooks,emptyView=false){
 const term=(rawQ||'').trim()
 const opacUrl=term?'opacthuvien.ut.edu.vn/opac/Oshow.aspx?rdSearchOption=0&txtSearch='+encodeURIComponent(term):'opacthuvien.ut.edu.vn/opac/'
 const dsUrl=term?'thuvienso.ut.edu.vn/search?query='+encodeURIComponent(term):'thuvienso.ut.edu.vn/home'
 const links=[]
 if(!isDigital)links.push(ext(opacUrl,term?'Tìm “'+esc(term)+'” trên OPAC UTH':'Mở danh mục OPAC UTH'))
 if(!newBooks)links.push(ext(dsUrl,term?'Tìm “'+esc(term)+'” trên Thư viện số UTH':'Mở Thư viện số DSpace'))
 const desc=emptyView
  ?'Danh mục mẫu gồm 24 sách in và 16 tài liệu số. Thử từ khóa khác hoặc tìm trên toàn bộ hệ thống của trường.'
  :'Bản thử chỉ lưu một phần danh mục. Bạn có thể mở hệ thống chính thức để tra cứu toàn bộ tài liệu và tình trạng hiện tại.'
 return `<div class="external-search"><strong>${emptyView?'Tìm trên hệ thống đầy đủ của trường':'Không thấy tài liệu bạn cần?'}</strong><p>${desc}</p><div class="buttons">${links.join('')}</div></div>`
}
function communityList(){
 return `<section class="band">${heading('Các bộ sưu tập khác trên Thư viện số UTH')}<p class="hint">6 nhóm chưa có bản ghi mẫu trong bản thử. Liên kết mở trực tiếp hệ thống Thư viện số DSpace UTH; quyền xem tệp do trường quản lý.</p><div class="dbs">${dspaceCommunities.map(([title,url])=>`<div class="db"><div class="db-row"><span class="icon-badge">${ic('Library',18)}</span><div class="db-body">${ext(url,title)}<p>Bộ sưu tập trên DSpace UTH</p></div></div></div>`).join('')}</div></section>`
}
function digitalRow(b){
 return `<div class="digital-row">${link(bookUrl(b),cover(b)+`<div><small>${types[b.type]} · ${b.year}</small>
  <h3>${esc(b.title)}</h3><p>${esc(b.author)}</p></div>`)}${quickSave(b)}</div>`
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
 const active=[['type',types[type]],['subject',subjects[subject]],['campus',locations[branch]],['year',p.get('year')],['available','Còn sách']].filter(([key,value])=>p.get(key)&&p.get(key)!=='0'&&value)
 const clear=withParams(route,{q:p.get('q'),field:p.get('field'),sort},new URLSearchParams())
 return page(title,`<div class="panel">${searchBox()}${btn('advanced',ic('Sliders',16)+'Tìm kiếm nâng cao','advanced')}</div>
 <div class="listing"><div class="filter-box">
 ${btn('filters',ic('Filter')+' Bộ lọc'+(active.length?' ('+active.length+')':'')+ic('ChevronDown',16),'filter-toggle','aria-expanded="false" aria-controls="filters"')}
 <form id="filters"><h2>${ic('Filter')} Bộ lọc</h2>
 ${newBooks?'':choice('type',isDigital?types.filter((_,i)=>i!==1):types,isDigital?Math.max(0,type-1):type,'Loại tài liệu')}
 ${choice('subject',subjects,subject,'Chủ đề')}${isDigital?'':choice('campus',locations,branch,'Điểm nhận (mẫu)')}
 ${input('year','Năm xuất bản',p.get('year'),'type="number" min="1800" max="2100" placeholder="Ví dụ 2026"')}
 ${isDigital?'':`<label class="flex"><input type="checkbox" name="available" ${p.has('available')?'checked':''}> Còn sách ngày ${catalogueDate}</label>`}
 <button class="primary">Áp dụng</button>${link(clear,'Xóa bộ lọc','more')}</form></div>
 <section><div class="result-head"><strong>${list.length} tài liệu ${q?'cho “'+esc(p.get('q'))+'”':''}</strong>${choice('sort',['Mới bổ sung','Năm mới nhất','Nhan đề A–Z'],sort,'Sắp xếp')}</div>
 ${active.length?`<div class="applied">${active.map(([key,value])=>link(withParams(route,{[key]:''}),'<span class="sr">Bỏ lọc '+esc(value)+'</span><span aria-hidden="true">'+esc(value)+'</span>'+ic('X',16))).join('')}${link(clear,'Xóa bộ lọc','more')}</div>`:''}
 ${list.length?resultList(list.slice((num-1)*8,num*8)):empty('Không tìm thấy tài liệu phù hợp. Thử từ khóa ngắn hơn hoặc xóa bộ lọc.',route,'Xóa tìm kiếm')}
 ${count>1?`<div class="pages">${Array.from({length:count},(_,i)=>link(withParams(route,{page:i+1}),i+1,i+1===num?'primary':'outline')).join('')}</div>`:''}
 ${externalCatalogue(p.get('q'),isDigital,newBooks,!list.length)}
 </section></div>${isDigital?communityList():''}`)
}
function digitalDetail(b,saved){
 const related=digitalBooks.filter(other=>other.id!==b.id && (other.subject===b.subject||other.type===b.type)).slice(0,3)
 const [backUrl,backLabel,hasQuery]=backTarget('thu-vien-so')
 return page(esc(b.title),`${hasQuery?link(backUrl,ic('ArrowLeft',16)+'Quay lại kết quả tìm kiếm','back-link'):''}<div class="detail digital-detail"><div>${cover(b)}</div><article>
 <h2>${esc(b.author)}</h2><p>${esc(b.summary)}</p>
 <dl>${row('Loại tài liệu',types[b.type])}${row('Năm xuất bản',b.year)}${b.advisor?row('Hướng dẫn',esc(b.advisor)):''}
 ${row('Nhà xuất bản',esc(b.publisher))}${row('Bộ sưu tập',esc(b.collection))}
 ${row('Chủ đề',link('thu-vien-so?subject='+subjects.indexOf(b.subject),esc(b.subject),'more'))}${row('Mã tài liệu',b.code)}</dl>
 <div class="buttons"><a class="primary" target="_blank" rel="noopener" href="https://${esc(b.source)}">Mở tại Thư viện số ${ic('ArrowUpRight',18)}</a>
 ${btn('save:'+b.id,ic(saved?'BookmarkCheck':'Bookmark')+(saved?'Đã lưu':'Lưu tài liệu'),'outline')}</div>
 <p class="hint">Một số tệp yêu cầu đăng nhập bằng tài khoản UTH.</p></article></div>
 <section class="readable">${heading('Tài liệu liên quan','thu-vien-so')}${resultList(related)}</section>`,backLabel,backUrl)
}
function detail(b){
 const saved=state.saved.includes(b.id),held=state.holds.includes(b.id),borrowed=state.loans.some(l=>l.id===b.id)
 if(b.source)return digitalDetail(b,saved)
 const [title,subtitle]=b.title.split(/ : | = /)
 const [backUrl,backLabel,hasQuery]=backTarget('tra-cuu')
 return page(esc(title),`${hasQuery?link(backUrl,ic('ArrowLeft',16)+'Quay lại kết quả tìm kiếm','back-link'):''}<div class="detail"><div>${cover(b)}</div><article>
 ${subtitle?`<div class="subtitle">${esc(subtitle)}</div>`:''}
 <h2>${esc(b.author)}</h2><p>${esc(b.summary)}</p>
 <p class="status">${b.type!==1?'Có bản đọc thử':borrowed?'Bạn đang mượn sách này':held?'Đã giữ sách cho bạn':b.opac?`Còn ${b.qty}/${b.total} bản <small>· OPAC ngày ${catalogueDate}</small>`:b.qty?'Còn '+b.qty+' bản':'Đã được mượn hết'}</p>
 <div class="buttons">${b.type!==1?btn('read:'+b.id,ic('BookOpen')+'Đọc thử'):held||borrowed?link('tai-khoan','Xem phiếu mượn','primary'):b.qty?btn('hold:'+b.id,'Đặt mượn sách'):btn('','Hết sách','primary','disabled')}
 ${btn('save:'+b.id,ic(saved?'BookmarkCheck':'Bookmark')+(saved?'Đã lưu':'Lưu tài liệu'),'outline')}</div>
 <dl>${row('Loại tài liệu',types[b.type])}${row('Năm xuất bản',b.year)}${b.opac?row('Nhà xuất bản',esc(b.publisher))+row('Số trang',b.pages):''}
 ${row('Chủ đề',link('tra-cuu?subject='+subjects.indexOf(b.subject),b.subject,'more'))}
 ${b.opac?row('Phân loại DDC',esc(b.ddc))+row('Kho sách',esc(b.stock))+row('Biểu ghi',ext('opacthuvien.ut.edu.vn/opac/ODetail.aspx?intItemId='+b.id+'&searchWord=','OPAC UTH · '+b.id)):row('Mã minh họa',b.code)}</dl>
 <p class="hint">${b.opac?'Điểm nhận và phiếu mượn chỉ để thử. '+siteInfo.policyNote+' Xem tình trạng hiện tại trên OPAC.':'Tài liệu minh họa. Thao tác chỉ lưu trên trình duyệt này.'}</p></article></div>
 <section class="band">${heading('Cùng chủ đề','tra-cuu?subject='+subjects.indexOf(b.subject))}${grid(books.filter(x=>x.subject===b.subject&&x!==b).slice(0,4).map(bookCard),'catalogue')||''}${books.filter(x=>x.subject===b.subject).length===1?more('tra-cuu?type='+b.type,'Xem thêm '+types[b.type].toLowerCase()):''}</section>`,backLabel,backUrl)
}

const iconFor=u=>routeIcons[u]||(u.startsWith('tra-cuu?subject=')?'BookBookmark':routeIcons[u.split('?')[0]]||routeIcons[u.split('/')[0]]||'DocumentText')
function linksList(items){
 return grid(items.map(([t,u,sub,icon])=>link(u,`<span class="icon-badge">${ic(icon||iconFor(u),20)}</span><div class="line-body"><span>${t}</span>${sub?`<small>${sub}</small>`:''}</div>${ic('ArrowRight',18)}`,'line')),'lines')
}
function guideDocList(items){
 return `<div class="dbs">${items.map(d=>`<div class="db"><div class="db-row"><span class="icon-badge">${ic(d.format==='Video'?'Eye':'DocumentText',18)}</span><div class="db-body">${ext(d.url,d.title)}<p class="doc-meta"><span class="access-tag">${d.format}</span><span>${d.date} · Mở trong thẻ mới</span></p></div></div></div>`).join('')}</div>`
}
function guide(key){
 const [title,a,b,u,t]=guides[key],it=guideGroups.it.includes(key),about=guideGroups.about.includes(key)
 const docs=guideDocs.filter(d=>d.guide===key)
 let extra=''
 if(key==='muon-tra'){
  extra+=`<p class="hint">${siteInfo.policyNote}</p><div class="links-inline">${ext(siteInfo.sources.borrowing,'Trang mượn – trả trên LIC')}${ext(siteInfo.sources.rules,'Nội quy đăng năm 2023')}</div><p>${link('thong-bao/muon-lien-thu-vien-bach-khoa','Xem thông báo mượn liên thư viện với ĐH Bách khoa TP.HCM','more')}</p><h2>Điểm nhận và trả</h2>${linksList(campuses.map((c,i)=>[c.name,'co-so/'+i,c.room]))}`
 }
 if(key==='noi-quy'){
  extra+=`<p class="hint">${siteInfo.policyNote}</p><div class="links-inline">${ext(siteInfo.sources.rules,'Nội quy đăng năm 2023')}${ext(siteInfo.sources.borrowingOld,'Quy định đăng năm 2022')}</div>`
 }
 if(key==='kiem-tra'){
  extra+=`<h2>Kênh truy cập theo nhóm người dùng</h2><div class="group-grid"><div class="paper"><div class="card-head"><span class="icon-badge">${ic('Teacher',20)}</span><h3>Sinh viên, giảng viên, viên chức UTH</h3></div><p>Sử dụng Turnitin tích hợp trên Hệ thống đào tạo trực tuyến của trường.</p>${ext(siteInfo.coursesUrl,'Mở hệ thống đào tạo trực tuyến')}</div><div class="paper"><div class="card-head"><span class="icon-badge">${ic('Users',20)}</span><h3>Bạn đọc ngoài trường</h3></div><p>Liên hệ trực tiếp văn phòng Trung tâm tại các cơ sở hoặc gửi yêu cầu qua cổng hỗ trợ.</p>${ext(siteInfo.supportUrl,'Cổng hỗ trợ UTH')}</div></div><p class="hint">Nguồn đối chiếu: ${ext(siteInfo.sources.turnitin,'Dịch vụ quét trùng lặp trên LIC')}</p>`
 }
 if(key==='lich-su'){
  extra+=`<dl class="timeline">${centerHistory.map(([year,text])=>`<div><dt>${year}</dt><dd>${text}</dd></div>`).join('')}</dl><p class="hint">Nguồn đối chiếu: ${ext(siteInfo.sources.history,'Lịch sử hình thành trên LIC')}</p>`
 }
 if(docs.length){
  extra+=`<h2>Tài liệu hướng dẫn chính thức</h2>${guideDocList(docs)}`
 }
 return page(title,`<div class="columns"><article class="prose"><p class="intro">${a}</p><p>${b}</p>${u?link(u,t,'primary'):ext(siteInfo.supportUrl,'Cổng hỗ trợ UTH')}${extra}</article><aside><h2>${about?'Giới thiệu':it?'Dịch vụ CNTT':'Hướng dẫn khác'}</h2>${linksList((about?guideGroups.about:it?guideGroups.it:guideGroups.library).filter(x=>x!==key).map(k=>[guides[k][0],k]))}</aside></div>`,about?'Giới thiệu':it?'Dịch vụ CNTT':'Hướng dẫn',about?'gioi-thieu':it?'cntt':'huong-dan')
}
function resources(){
 const open=route==='tai-nguyen-mo'
 if(!open)return page('Cơ sở dữ liệu',`<p class="intro">Chọn một nguồn để mở trang tra cứu chính thức trong thẻ mới.</p>${grid(databases.map(([title,sub,url])=>`<div class="db"><div class="db-row"><span class="icon-badge">${ic('Database',18)}</span><div class="db-body">${ext(url,title)}<p>${sub}</p></div></div></div>`),'dbs')}`,'Tài nguyên','tai-nguyen')
 const group=lang=>grid(openResources.filter(r=>r.lang===lang).map(r=>`<div class="db"><div class="db-row"><span class="icon-badge">${ic('Globe',18)}</span><div class="db-body">${ext(r.url,r.title)}<p>${r.sub}</p><span class="access-tag">${r.access}</span></div></div></div>`),'dbs')
 return page('Tài nguyên mở',`<p class="intro">Các nguồn học liệu mở và truy cập miễn phí đã kiểm tra đường dẫn ngày ${catalogueDate}. Không mặc định mọi nguồn đều cho tải toàn văn.</p><section class="band"><h2>Nguồn tiếng Việt</h2>${group('vi')}</section><section class="band"><h2>Nguồn ngoại văn</h2>${group('en')}</section>`,'Tài nguyên','tai-nguyen')
}
function newsArchiveBar(items){
 const years=['Tất cả năm',...[...new Set(items.map(x=>x.date.slice(-4)))].sort((a,b)=>b.localeCompare(a))]
 const yearVal=p.get('year')||''
 const yearIdx=Math.max(0,years.indexOf(yearVal))
 return `<form class="archive-bar" id="news-filter">${input('q','Tìm tiêu đề',p.get('q'),'type="search" placeholder="Nhập từ khóa tiêu đề…" maxlength="120"')}${choice('year',years,yearIdx,'Năm đăng')}<button class="primary">Lọc</button>${p.get('q')||yearVal?link(route,'Xóa lọc','more'):''}</form>`
}
function news(){
 const isNews=route==='tin-tuc',items=isNews?stories:notices
 const entry=items.find(item=>item.id===id||item.legacyId===id)
 if(!entry){
  const q=norm(p.get('q')||''),year=p.get('year')||''
  const filtered=items.filter(x=>(!q||norm(x.title).includes(q))&&(!year||x.date.endsWith(year)))
  const hasFilter=!!(q||year)
  if(isNews){
   const size=6,count=Math.ceil(filtered.length/size),num=Math.max(1,Math.min(+p.get('page')||1,count))
   const listHtml=filtered.length?storyList(filtered.slice((num-1)*size,num*size)):empty('Không tìm thấy tin phù hợp với bộ lọc.',route,'Xem tất cả tin')
   return page('Tin tức & sự kiện',newsArchiveBar(items)+(hasFilter?`<p class="hint">${filtered.length} bài viết phù hợp</p>`:'')+listHtml+(count>1?`<div class="pages">${Array.from({length:count},(_,i)=>link(withParams(route,{page:i+1}),i+1,i+1===num?'primary':'outline')).join('')}</div>`:'')+(!hasFilter?`<section class="band">${heading('Thông báo','thong-bao')}${noticeList(notices.slice(0,3))}</section>`:''))
  }
  if(!hasFilter&&notices.length<=8){
   return page('Thông báo',newsArchiveBar(items)+`<div class="readable">${heading('Thư viện UTH')}${noticeList(notices.filter(n=>n.source.startsWith('lic.')))}${heading('Thông báo của trường')}${noticeList(notices.filter(n=>!n.source.startsWith('lic.')))}</div>`)
  }
  const size=8,count=Math.ceil(filtered.length/size),num=Math.max(1,Math.min(+p.get('page')||1,count))
  return page('Thông báo',newsArchiveBar(items)+`<p class="hint">${filtered.length} thông báo phù hợp</p><div class="readable">${filtered.length?noticeList(filtered.slice((num-1)*size,num*size)):empty('Không tìm thấy thông báo phù hợp.',route,'Xem tất cả thông báo')}</div>`+(count>1?`<div class="pages">${Array.from({length:count},(_,i)=>link(withParams(route,{page:i+1}),i+1,i+1===num?'primary':'outline')).join('')}</div>`:''))
 }
 const {date,title,img,lead,body,source}=entry
 const section=isNews?'Tin tức':'Thông báo'
 const others=items.filter(item=>item!==entry).slice(0,3).map(item=>link(route+'/'+item.id,
  `${item.img?`<img loading="lazy" src="assets/${item.img}-preview.jpg" alt="">`:''}<div><h3>${esc(item.title)}</h3><small>${item.date}</small></div>`,'next-story')).join('')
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
 if(!campuses[id])return page('Cơ sở & giờ mở cửa',branchList()+`<section class="band"><h2>Lịch phục vụ</h2><p>${siteInfo.hoursNote}</p>${linksList(campuses.map((c,i)=>[locations[i+1],'co-so/'+i,hours(c)]))}</section>`)
 const c=campuses[id]
 return page(locations[id+1],`<div class="columns"><img class="wide" src="assets/cs${id+1}.jpg" alt="Phòng đọc ${c.name}"><article><h2>${c.room}</h2><p>${c.address}</p>${ext('www.google.com/maps/search/?api=1&query='+encodeURIComponent(c.address),'Xem bản đồ')}<p>${c.desc}</p><h2>Quầy và khu phục vụ</h2><ul class="clean-list">${c.counters.map(x=>`<li>${x}</li>`).join('')}</ul><h2>Tiện ích</h2><p class="tags">${c.facilities.map(x=>`<span class="access-tag">${x}</span>`).join('')}</p><h2>Giờ mở cửa</h2><dl>${row('Thứ 2 – Thứ 6',c.start+' – '+c.end)}${row('Thứ 7',c.sat?c.start+' – '+c.sat:'Nghỉ')}${row('Chủ nhật, lễ','Nghỉ')}</dl><p class="hint">${siteInfo.hoursNote}</p><p class="hint">${c.note}</p>${link('dat-phong?campus='+id,'Đặt phòng học','primary')}</article></div>`,'Cơ sở & giờ mở cửa','co-so')
}
const hours=c=>`Thứ 2 – Thứ 6 từ ${c.start} đến ${c.end} · Thứ 7 ${c.sat?'đến '+c.sat:'nghỉ'}`
const readerName='Nguyễn Thanh Hải'
function account(){
 const record=(b,status,action)=>`<div class="record">${link(bookUrl(b),cover(b)+'<span class="sr">'+esc(b.title)+'</span>')}<div>${link(bookUrl(b),esc(b.title))}<small>${status}</small></div>${action}</div>`
 return page('Tài khoản bạn đọc',`<div class="columns profile"><aside><h2>${readerName}</h2><p>MSSV: 123456789<br>Khoa Công nghệ thông tin</p>${more('da-luu',`Tài liệu đã lưu (${state.saved.length})`)}<p class="hint">Tài khoản mẫu. Dữ liệu được lưu cục bộ trên trình duyệt.</p>${btn('reset','Đặt lại dữ liệu mẫu','outline')}</aside><section>
 ${heading('Sách đang mượn')}${state.loans.map(l=>record(bookById.get(l.id),'Hạn trả '+dateText(l.due),l.renewed?'<small>Đã gia hạn</small>':btn('renew:'+l.id,'Gia hạn','outline'))).join('')}
 ${heading('Sách đã đặt')}${state.holds.map(n=>record(bookById.get(n),locations[bookById.get(n).campus+1]+' · Chờ nhận sách',btn('cancel:'+n,'Hủy đặt','outline'))).join('')||more('tra-cuu','Chưa đặt sách · Tra cứu ngay')}
 ${heading('Lịch phòng học')}${state.rooms.map((r,i)=>`<div class="record"><div><b>${locations[r.campus+1]} · ${r.room}</b><small>${dateText(r.date)} · ${r.slot} · ${r.size} người</small></div>${btn('remove:'+i,'Hủy lịch','outline')}</div>`).join('')||more('dat-phong','Chưa có lịch · Đặt phòng')}
 ${state.messages.length?heading('Yêu cầu hỗ trợ')+state.messages.map(m=>`<p>${esc(m.topic)} · Đã lưu bản thử</p>`).join(''):''}</section></div>`)
}
function booking(){
 const campus=campuses[+p.get('campus')]?+p.get('campus'):0
 return page('Đặt phòng học nhóm',`<div class="columns"><form class="paper form" id="booking">
 ${choice('campus',locations.slice(1),campus,'Cơ sở')}
 <div class="pair">${input('date','Ngày sử dụng',nextOpen(),`required type="date" min="${iso()}" max="${iso(30)}"`)}${input('size','Số thành viên',4,'type="number" min="2" max="10" required')}</div>
 ${choice('room',['Phòng A · 2–6 người','Phòng B · 2–10 người'],0,'Phòng học')}
 <fieldset><legend>Chọn khung giờ</legend><div id="slots"></div></fieldset>
 <div role="alert"></div><button class="primary">Xác nhận đặt phòng</button></form>
 <aside><img class="wide" id="room-photo" src="assets/cs${campus+1}.jpg" alt="Phòng đọc tại cơ sở ${campuses[campus].name}"><h2>Trước khi đặt phòng</h2><p>Chọn lịch trong 30 ngày tới. Các phòng nghỉ Chủ nhật. Khung giờ đã qua hoặc đã có người đặt sẽ bị khóa.</p><p class="hint">${siteInfo.hoursNote}</p><p>Lịch mô phỏng cho tài khoản ${readerName}, không gửi yêu cầu đến trường.</p>${more('tai-khoan','Xem lịch đã đặt')}</aside></div>`)
}
function volunteersPage(){
 return page('Cộng tác viên thư viện',`<div class="support-cta"><div><p class="intro">Cộng tác viên hỗ trợ sắp xếp tài liệu, hướng dẫn tân sinh viên và tổ chức các hoạt động khuyến đọc tại ba cơ sở.</p><p class="hint">Danh sách chia theo năm bằng tên ẩn danh và liên hệ mẫu để minh họa bố cục mở rộng (không dùng tên và ảnh thật).</p></div><div class="buttons">${link('lien-he','Liên hệ đăng ký','primary')}</div></div>`+volunteerYears.map(({year,members})=>`<section class="band"><h2>Năm ${year}</h2><div class="volunteer-grid">${members.map(([name,initials,role,campus])=>`<div class="volunteer-card"><div class="avatar-initials" aria-hidden="true">${esc(initials)}</div><h3>${esc(name)}</h3><p>${esc(role)}</p><small>${esc(campus)}</small><div class="volunteer-contacts">${socialBtn('mailto:'+siteInfo.email,ic('Envelope',16),'Email liên hệ '+name,false)}${socialBtn('tel:'+siteInfo.phoneHref,ic('Phone',16),'Điện thoại liên hệ '+name,false)}</div></div>`).join('')}</div></section>`).join(''),'Giới thiệu','gioi-thieu')
}
function placeholderPage(title,parentTitle,parentRoute,intro,links){
 return page(title,`<div class="pending-box"><span class="icon-badge">${ic('InfoCircle',20)}</span><div><p class="intro">${intro}</p><p class="hint">Trang này đang chờ cập nhật nội dung từ Trung tâm Thông tin – Thư viện (giữ nguyên cấu trúc mục từ trang gốc LIC).</p></div></div>${linksList(links)}`,parentTitle,parentRoute)
}
function contact(){
 return page('Liên hệ thư viện',`<div class="columns"><section><h2>Trung tâm Thông tin – Thư viện</h2><p>Trường Đại học Giao thông vận tải TP.HCM</p><p>${ic('Phone')} <a href="tel:${siteInfo.phoneHref}">${siteInfo.phone}</a> <small>(Liên hệ chung)</small><br>${ic('Phone')} <a href="tel:${siteInfo.supportPhoneHref}">${siteInfo.supportPhone}</a> <small>(Hỗ trợ nghiệp vụ · chờ xác nhận)</small><br>${ic('Envelope')} <a href="mailto:${siteInfo.email}">${siteInfo.email}</a></p><div class="social-pills">${ext(siteInfo.supportUrl,'Cổng hỗ trợ trực tuyến UTH')}<a class="social-pill" target="_blank" rel="noopener" href="https://${siteInfo.facebookUrl}">${bi('facebook',17)}<span>Facebook UTH</span></a><a class="social-pill" target="_blank" rel="noopener" href="https://${siteInfo.youtubeUrl}">${bi('youtube',18)}<span>YouTube UTH</span></a></div>${linksList(campuses.map((c,i)=>[c.name,'co-so/'+i,c.address]))}</section>
 <form class="form paper" id="contact"><h2>Gửi yêu cầu hỗ trợ</h2>${input('name','Họ và tên',readerName,'required maxlength="90"')}${input('email','Email','thanhhai@example.com','type="email" required')}${choice('topic',['Tra cứu tài liệu','Mượn liên thư viện','Tài khoản & CNTT','Góp ý','Yêu cầu khác'],0,'Chủ đề')}<label>Nội dung<textarea name="body" required minlength="5" maxlength="1000"></textarea></label><div role="alert"></div><small>Chỉ lưu bản thử trên thiết bị, không gửi email.</small><button class="primary">Gửi thử yêu cầu</button></form></div>`)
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
 if(route==='tai-nguyen')return page('Tài nguyên thư viện',linksList(resourceLinks.concat([['Sách in','tra-cuu?type=1'],['Luận văn','tra-cuu?type=3'],['Tạp chí','tra-cuu?type=4']]))+`<section class="band">${heading('Tra cứu theo chủ đề')}${linksList(subjects.slice(1).map((s,i)=>[s,'tra-cuu?subject='+(i+1)]))}</section>`+communityList())
 if(route==='dich-vu'){
  const items=guideGroups.services.map(k=>[guides[k][0],k,guides[k][1]])
  items.push(['Đặt phòng học','dat-phong','Chọn cơ sở, ngày và khung giờ học nhóm (mô phỏng).'],['Dịch vụ CNTT','cntt','Tài khoản, đào tạo trực tuyến, Turnitin và phòng lab.'],['Hướng dẫn sử dụng','huong-dan','Tập hợp PDF, video và quy trình thao tác theo việc cần làm.'])
  return page('Dịch vụ thư viện',`<p class="intro">Chọn dịch vụ bạn cần để xem quy trình, biểu mẫu và kênh hỗ trợ.</p>`+linksList(items))
 }
 if(route==='huong-dan'){
  const groups=[...new Set(guideDocs.map(d=>d.group))]
  return page('Hướng dẫn sử dụng',`<p class="intro">Tài liệu PDF và video chính thức từ Trung tâm Thông tin – Thư viện, nhóm theo việc bạn cần làm.</p>`+groups.map(g=>`<section class="band guide-group"><h2>${g}</h2>${guideDocList(guideDocs.filter(d=>d.group===g))}</section>`).join('')+`<section class="band"><h2>Hướng dẫn thao tác theo dịch vụ</h2>${linksList(guideGroups.library.map(k=>[guides[k][0],k,guides[k][1]]))}</section>`)
 }
 if(route==='cntt'){
  const items=guideGroups.it.map(k=>[guides[k][0],k,guides[k][1]])
  return page('Dịch vụ CNTT',`<p class="intro">Chọn dịch vụ công nghệ thông tin để xem hướng dẫn theo nhóm người dùng.</p>`+linksList(items))
 }
 if(route==='cong-tac-vien')return volunteersPage()
 if(route==='ho-tro-nghiep-vu')return placeholderPage('Hỗ trợ nghiệp vụ','Hỗ trợ bạn đọc','ho-tro','Kênh tiếp nhận câu hỏi nghiệp vụ thư viện, biên mục và phát triển tài nguyên.',[['Hỗ trợ bạn đọc','ho-tro'],['Nghiệp vụ thư viện','nghiep-vu'],['Liên hệ thư viện','lien-he']])
 if(route==='ho-tro-tu-van')return placeholderPage('Hỗ trợ tư vấn','Hỗ trợ bạn đọc','ho-tro','Kênh tư vấn tra cứu tài liệu, trích dẫn và sử dụng cơ sở dữ liệu cho bạn đọc.',[['Hỗ trợ bạn đọc','ho-tro'],['Hướng dẫn sử dụng','huong-dan'],['Liên hệ thư viện','lien-he']])
 if(route==='quan-tri-he-thong-thong-tin')return placeholderPage('Quản trị hệ thống thông tin','Dịch vụ CNTT','cntt','Quản trị hệ thống website thông tin, quản lý và đào tạo trực tuyến của nhà trường.',[['Dịch vụ CNTT','cntt'],['Quản trị tài khoản','quan-tri'],['Quản trị website và cơ sở dữ liệu','du-lieu']])
 if(route==='lap-trinh-phan-mem')return page('Lập trình phần mềm',`<p class="intro">Phát triển và nâng cấp các hệ thống phần mềm phục vụ đào tạo, quản lý và người học tại UTH.</p><div class="group-grid"><div class="paper"><div class="card-head"><span class="icon-badge">${ic('Globe',20)}</span><h3>Thiết kế website</h3></div><p>Cập nhật cổng thông tin khoa, viện, phòng ban theo nhận diện và chuẩn truy cập hiện đại.</p></div><div class="paper"><div class="card-head"><span class="icon-badge">${ic('Monitor',20)}</span><h3>Ứng dụng quản lý</h3></div><p>Xây dựng các công cụ nội bộ hỗ trợ công tác quản trị và đào tạo của trường.</p></div><div class="paper"><div class="card-head"><span class="icon-badge">${ic('Laptop',20)}</span><h3>Ứng dụng di động</h3></div><p>Mở rộng tiện ích tra cứu và thông báo trên thiết bị di động cho sinh viên và giảng viên.</p></div></div><div class="links-inline">${ext(siteInfo.supportUrl,'Gửi yêu cầu qua Cổng hỗ trợ UTH')}${link('cntt','Xem tất cả dịch vụ CNTT','more')}</div>`,'Dịch vụ CNTT','cntt')
 if(route==='thu-vien-dien-tu')return page('Thư viện điện tử',`<p class="intro">Cổng truy cập nhanh tới mục lục OPAC, thư viện số DSpace, STINET và các bước mượn trả cơ bản.</p><div class="group-grid"><div class="paper"><div class="card-head"><span class="icon-badge">${ic('Search',20)}</span><h3>OPAC UTH</h3></div><p>Tra cứu biểu ghi sách in và tình trạng bản sao.</p>${ext('opacthuvien.ut.edu.vn/opac/','Mở OPAC UTH')}</div><div class="paper"><div class="card-head"><span class="icon-badge">${ic('Laptop',20)}</span><h3>Thư viện số DSpace</h3></div><p>Giáo trình, luận văn, tạp chí và các bộ sưu tập nội sinh.</p>${ext('thuvienso.ut.edu.vn/home','Mở Thư viện số')}</div><div class="paper"><div class="card-head"><span class="icon-badge">${ic('Database',20)}</span><h3>STINET</h3></div><p>Liên kết thông tin khoa học và công nghệ TP.HCM.</p>${ext('stinet.gov.vn/','Mở STINET')}</div></div><section class="band"><h2>Các bước mượn – trả sách</h2><dl class="timeline"><div><dt>01</dt><dd>Đăng ký hoặc xuất trình thẻ thư viện / thẻ sinh viên.</dd></div><div><dt>02</dt><dd>Tra cứu sách và tài liệu trên OPAC UTH.</dd></div><div><dt>03</dt><dd>Đăng ký mượn trực tuyến hoặc tại quầy thủ thư các cơ sở.</dd></div><div><dt>04</dt><dd>Trả sách tại quầy thư viện trước hạn quy định.</dd></div></dl><p class="hint">${siteInfo.policyNote}</p>${linksList([['Nội quy thư viện','noi-quy'],['Cơ sở & giờ mở cửa','co-so']])}</section>`,'Dịch vụ CNTT','cntt')
 if(Object.hasOwn(guides,route))return guide(route)
 if(route==='gioi-thieu')return page('Trung tâm Thông tin – Thư viện',`<div class="columns"><article class="prose"><p class="intro">Trung tâm Thông tin – Thư viện được thành lập năm 2021 theo Quyết định 856/QĐ-ĐHGTVT trên cơ sở sáp nhập Thư viện và Trung tâm Dữ liệu và CNTT.</p><p>Đơn vị phục vụ sinh viên, giảng viên và nhà nghiên cứu tại ba cơ sở của Trường Đại học Giao thông vận tải TP.HCM.</p><div class="links-inline">${ext('ut.edu.vn','Trang chủ UTH')}${ext(siteInfo.sources.center,'Trang giới thiệu trên LIC')}</div></article><img class="wide" src="assets/cs2.jpg" alt="Phòng đọc UTH"></div><section class="band"><h2>Chức năng các bộ phận</h2><div class="group-grid">${centerUnits.map(([t,d],i)=>`<div class="paper"><div class="card-head"><span class="icon-badge">${ic(i?'Monitor':'Library',20)}</span><h3>${t}</h3></div><p>${d}</p></div>`).join('')}</div></section><section class="band"><h2>Liên hệ công vụ</h2><p>${ic('Phone')} <a href="tel:${siteInfo.phoneHref}">${siteInfo.phone}</a> · ${ic('Envelope')} <a href="mailto:${siteInfo.email}">${siteInfo.email}</a> · ${ext(siteInfo.supportUrl,'Cổng hỗ trợ UTH')}</p><p class="hint">Danh sách nhân sự cá nhân và cộng tác viên thật chỉ công bố sau khi được nhà trường phê duyệt.</p></section>${partnersBand()}<section class="band">${linksList(aboutLinks.concat([['Liên hệ','lien-he']]))}</section>`)
 if(route==='ho-tro')return page('Hỗ trợ bạn đọc',`<section class="group-grid"><div class="paper"><div class="card-head"><span class="icon-badge">${ic('UserCircle',20)}</span><h3>Sinh viên, giảng viên, viên chức</h3></div><p>Xử lý tài khoản, đào tạo trực tuyến và Turnitin qua hệ thống của trường.</p>${ext(siteInfo.supportUrl,'Cổng hỗ trợ UTH')}<br>${ext(siteInfo.coursesUrl,'Hệ thống đào tạo trực tuyến')}</div><div class="paper"><div class="card-head"><span class="icon-badge">${ic('BookOpen',20)}</span><h3>Tra cứu & mượn trả</h3></div><p>Liên hệ quầy thủ thư tại từng cơ sở hoặc gửi email nghiệp vụ.</p><a href="mailto:${siteInfo.email}">${siteInfo.email}</a> · <a href="tel:${siteInfo.phoneHref}">${siteInfo.phone}</a></div><div class="paper"><div class="card-head"><span class="icon-badge">${ic('Building',20)}</span><h3>Bạn đọc ngoài trường</h3></div><p>Liên hệ trực tiếp văn phòng Trung tâm tại các cơ sở để được hướng dẫn dịch vụ phù hợp.</p>${link('co-so','Xem địa chỉ các cơ sở','more')}</div></section><div class="columns support-faq"><section><h2>Câu hỏi thường gặp</h2>${[['Tìm sách theo tên tác giả như thế nào?','Chọn “Tác giả” ở đầu thanh tìm kiếm rồi nhập họ tên. Bạn có thể gõ không dấu.'],['Tôi có thể gia hạn sách ở đâu?','Mở Tài khoản, tìm sách đang mượn và chọn Gia hạn. '+siteInfo.policyNote],['Làm sao để xem tài liệu số?','Chọn tài liệu rồi nhấn “Mở tại Thư viện số”. Một số tệp yêu cầu đăng nhập bằng tài khoản UTH.'],['Tôi muốn thay đổi lịch đặt phòng?','Vào mục Lịch phòng học trong Tài khoản, hủy khung giờ cũ rồi chọn lịch mới.']].map(([t,a])=>`<details class="faq"><summary>${t}${ic('ChevronDown')}</summary><p>${a}</p></details>`).join('')}</section><aside><h2>Cần hỗ trợ thêm?</h2>${linksList([['Liên hệ thư viện','lien-he'],['Hướng dẫn sử dụng','huong-dan'],['Dịch vụ CNTT','cntt'],['Dịch vụ quét trùng lặp','kiem-tra']])}</aside></div>`)
 return page('Không tìm thấy trang',more('','Trở về trang chủ'))
}



