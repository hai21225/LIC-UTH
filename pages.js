const $=s=>document.querySelector(s)
const esc=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))
const ic=(n,w=20)=>`<span class="icon" style="--size:${w}px">${glyphs[n]}</span>`
const link=(url,t,cls='')=>`<a class="${cls}" href="#/${esc(url)}">${t}</a>`
const more=(url,t=({'tin-tuc':'Kho tin thư viện','thong-bao':'Kho thông báo','co-so':'Tất cả cơ sở','tra-cuu':'Tra cứu tất cả','sach-moi':'Tất cả sách in'}[url]||'Xem tất cả'))=>link(url,t+ic('ArrowRight',18),'more')
const ext=(url,t)=>`<a rel="noopener" target="_blank" href="https://${esc(url)}">${t} ${ic('ArrowUpRight',16)}</a>`
const btn=(op,label,cls='primary',extra='')=>`<button type="button" class="${cls}" data-op="${op}" ${extra}>${label}</button>`
const ib=(op,n,t,cls='square')=>btn(op,ic(n),cls,`aria-label="${t}" title="${t}"`)
const brand=()=>link('','<img src="assets/LOGOLIC.png" width="456" height="251" alt="LIC – Trung tâm Thông tin – Thư viện UTH, trang chủ">','brand')
const row=(label,value)=>`<div class="meta"><dt>${label}</dt><dd>${value}</dd></div>`
const heading=(title,url,extra='')=>`<div class="heading"><h2>${title}</h2>${extra}${url?more(url):''}</div>`
const grid=(items,cls='tiles')=>`<div class="${cls}">${items.join('')}</div>`
const empty=(label,to='tra-cuu',action='Tra cứu tài liệu',symbol='Search')=>`<div class="empty">${ic(symbol,28)}<div><p>${label}</p>${more(to,action)}</div></div>`
const input=(name,label,value='',options='')=>`<label>${label}<input name="${name}" value="${esc(value)}" ${options}></label>`
function choice(name,opts,value=0,label=''){
 const idx=Math.max(0,opts.findIndex((_,i)=>i===Number(value)))
 return `<div class="choice">${label?`<span>${label}</span>`:''}<details class="picker"><summary aria-label="${label||(name==='type'?'Loại tài liệu':'Chọn trường tìm kiếm')}: ${esc(opts[idx])}">${esc(opts[idx])}${ic('ChevronDown',16)}</summary><div class="options">${opts.map((t,i)=>btn('choose:'+i,esc(t),i===idx?'chosen':'')).join('')}</div><input type="hidden" name="${name}" value="${idx}"></details></div>`
}
function contactLinks(){
 return `<div class="contact-links"><a href="tel:${siteInfo.phoneHref}">${ic('Phone',17)}${siteInfo.phone}</a><a href="mailto:${siteInfo.email}">${ic('Envelope',17)}${siteInfo.email}</a></div>`
}
const savedLabel=()=>ic('Bookmark',24)+(state.saved.length?`<small>${state.saved.length}</small>`:'' )+'<span class="sr">Tài liệu đã lưu</span>'
const menuIcons={
 'tra-cuu':'Search','thu-vien-so':'Laptop','co-so-du-lieu':'Database','tai-nguyen-mo':'Globe','sach-moi':'Book',
 'muon-tra':'BookBookmark','dat-phong':'CalendarCheck','co-so':'ClockCircle',cntt:'Monitor','kiem-tra':'DocumentText','ho-tro':'Headphones',
 'tra-cuu-sach':'Search','tai-nguyen-so':'BookOpen',uth:'Building','lich-su':'CalendarDays','cong-tac-vien':'Users','noi-quy':'Clipboard',
 'tin-tuc':'Notebook','thong-bao':'Bell','lien-he':'Envelope'
}
const menuLinks=items=>items.map(([title,path])=>link(path,ic(menuIcons[path],20)+title)).join('')
function header(){
 const extra=menuLinks(extraNav)
 const current=nav.find(([,url,sub])=>url===route||sub?.some(([,path])=>path===route))
 const primary=nav.map(([title,url,sub])=>{
  const dropdown=sub?`<button data-op="menu" aria-label="Menu ${title}" aria-expanded="false">${ic('ChevronDown',15)}</button><div class="submenu">${menuLinks(sub)}</div>`:''
  return `<div class="navgroup ${current?.[1]===url?'active':''}">${link(url,title)}${dropdown}</div>`
 }).join('')
 return `<div class="wrap bar">${brand()}<nav id="nav" aria-label="Điều hướng chính">${primary}<div class="mobile-links">${extra}${contactLinks()}</div></nav><div class="nav-shade"></div>
 <div class="actions">${ib('top','ChevronUp','Lên đầu trang','back-top')}${ib('find','Search','Tra cứu tài liệu','find')}${link('da-luu',savedLabel(),'saved')}${link('tai-khoan',ic('User',19)+'<span class="account-label">Tài khoản</span>','account')}<div class="navgroup extra-menu">${btn('menu',ic('Menu',25),'','aria-label="Mở rộng điều hướng" aria-expanded="false"')}<div class="submenu">${extra}${contactLinks()}</div></div>
 ${btn('mobile',ic('Menu',26),'mobile','aria-label="Menu" aria-controls="nav" aria-expanded="false"')}</div></div>
 <a class="fab-support" target="_blank" rel="noopener" href="https://${siteInfo.supportUrl}" aria-label="Mở Cổng hỗ trợ UTH trong tab mới" title="Cổng hỗ trợ UTH">${ic('Headphones',24)}</a>`
}
const brandIcons={
 facebook:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8V21h3.4z"/></svg>',
 youtube:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8A26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3L10 15z"/></svg>',
}
const bi=(n,w=18)=>`<span class="icon" style="--size:${w}px">${brandIcons[n]}</span>`
const socialBtn=(href,iconHtml,label,external=true)=>`<a class="social-btn" href="${href}"${external?' target="_blank" rel="noopener"':''} aria-label="${esc(label)}" title="${esc(label)}">${iconHtml}</a>`
function footer(){
 const expanded=window.matchMedia?.('(min-width: 768px)').matches?' open':''
 return `<div class="wrap bottom footer-focus"><div><h2>Trung tâm Thông tin - Thư viện</h2><p>Trường Đại học Giao thông vận tải TP.HCM</p>${contactLinks()}<div class="social-row">${socialBtn('https://'+siteInfo.licFacebook,bi('facebook',18),'Theo dõi trên Facebook')}</div></div>
 <div class="footer-addresses"><h2>Địa chỉ liên hệ</h2>${campuses.map((c,i)=>link('co-so/'+i,`Cơ sở ${i+1}: ${c.address}`)).join('')}</div>
 <details class="footer-links"${expanded}><summary>Về chúng tôi${ic('ChevronDown',16)}</summary>${link('gioi-thieu','Giới thiệu LIC')}${link('lien-he','Liên hệ')}${link('ho-tro','Hỗ trợ bạn đọc')}${link('ho-tro-nghiep-vu','Hỗ trợ nghiệp vụ')}${link('ho-tro-tu-van','Hỗ trợ tư vấn')}</details>
 <details class="footer-links"${expanded}><summary>Dịch vụ CNTT${ic('ChevronDown',16)}</summary>${link('lap-trinh-phan-mem','Lập trình phần mềm')}${link('thu-vien-dien-tu','Thư viện điện tử')}${link('quan-tri-he-thong-thong-tin','Quản trị hệ thống thông tin')}</details></div>
 <div class="copyright-bar footer-focus"><div class="wrap copyright">Copyright © 2022. Bản quyền thuộc về UTH
 <span>Bản thiết kế minh họa trang thư viện · Website chính thức của trường tại <a href="https://lic.ut.edu.vn/" target="_blank" rel="noopener">https://lic.ut.edu.vn/</a></span></div></div>`
}
function searchSuggestions(raw=''){
 const q=norm(raw)
 if(!q)return [['Logistics','tra-cuu?q=logistics'],['Giờ mở cửa','co-so/'+selectedCampus],['Mượn, trả và gia hạn','muon-tra'],['Kiểm tra Turnitin','kiem-tra']].map(([t,u])=>link(u,t+ic('ArrowUpRight',16))).join('')
 const services=serviceMatches(q,false)
 const list=books.filter(b=>norm(b.title+' '+b.author+' '+b.code).includes(q)).slice(0,3)
 return services+list.map(b=>link('sach/'+b.id,`<span>${esc(b.title)}<small>${types[b.type]} · ${b.year}</small></span>`+ic('ArrowUpRight',16))).join('')+link('tra-cuu?q='+encodeURIComponent(raw),'Xem kết quả cho “'+esc(raw)+'”'+ic('ArrowRight',16))
}
function searchBox(){
 return `<form class="searchbar" id="search" role="search">${!route?choice('type',['Mọi loại',...types.slice(1)]):''}${choice('field',fields,p.get('field'))}<input type="search" aria-label="Từ khóa" name="q" value="${esc(p.get('q'))}" placeholder="Tên sách, tác giả, mã…" maxlength="150" autocomplete="off" aria-controls="search-suggestions"><kbd class="kbd-hint" aria-hidden="true">/</kbd><button class="primary">${ic('Search',22)}Tìm kiếm</button><div id="search-suggestions" class="search-suggestions" role="region" aria-label="Gợi ý tìm kiếm">${searchSuggestions(p.get('q')||'')}</div></form>`
}
function cover(b){
 const img=`<img loading="lazy" src="assets/books/${b.img}.jpg" alt="">`
 if(!b.design)return `<div class="cover${b.opac?' original':b.source?' digital-cover':''}">${img}</div>`
 const [a,t,c]=b.design.split('|')
 return `<div aria-hidden="true" class="cover made style${({6:4,12:5,15:4,18:2,21:5})[b.id]??b.id%6}">${img}<span>${b.author}</span><div><small>${a}</small><b>${t}</b>${c}</div><em>${b.year}</em></div>`
}
const origins={'tra-cuu':'Tra cứu tài liệu','thu-vien-so':'Thư viện số','sach-moi':'Sách in','da-luu':'Tài liệu đã lưu','tai-khoan':'Tài khoản'}
function bookUrl(b){
 const from=route==='sach'?p.get('from'):route+(p.size?'?'+p:'')
 return 'sach/'+b.id+(origins[route]||route==='sach'&&from?'?from='+encodeURIComponent(from):'')
}
function quickSave(b){
 const saved=state.saved.includes(b.id)
 return btn('save:'+b.id,ic(saved?'BookmarkCheck':'Bookmark',21),'quick-save',`aria-label="${saved?'Bỏ lưu':'Lưu tài liệu'} ${esc(b.title)}" aria-pressed="${saved}" title="${saved?'Bỏ lưu':'Lưu tài liệu'}"`)
}
function bookAnchor(b,body,onShelf){
 return onShelf?`<a href="#/${esc(bookUrl(b))}" data-op="open-book:${b.id}" aria-haspopup="dialog" aria-expanded="false">${body}</a>`:link(bookUrl(b),body)
}
function bookCard(b){
 const title=b.title.split(/ : | = /)[0]
 const author=b.lead||b.author
 const format=b.opac||b.source?types[b.type]+' · '+b.year:types[b.type]+' · Minh họa'
 const body=cover(b)+`<h3>${esc(title)}</h3><small>${esc(author)}</small>`
 const stock=b.opac?`<small class="stock${b.qty?'':' depleted'}">${b.qty?'Còn '+b.qty+' bản':'Hết sách'}</small>`:''
 return `<div class="book">${bookAnchor(b,body,!route)}<div class="book-meta"><div><small class="format">${format}</small>${stock}</div>${quickSave(b)}</div></div>`
}
const sourceName=entry=>entry.source.startsWith('lic.')?'Thư viện UTH':'Cổng thông tin UTH'
const archivePath=key=>key===route&&p.size?'?'+p:''
const noticeList=(items=notices)=>items.map(item=>{
 const {date,title}=item
 return link('thong-bao/'+item.id+archivePath('thong-bao'),`<time datetime="${date.split('/').reverse().join('-')}"><b>${date.slice(0,2)}</b>${date.slice(3)}</time><span>${esc(title)}</span>`,'notice')
}).join('')
function storyList(items=stories){
 const tag=route?'h2':'h3'
 return grid(items.map(({id:slug,date,title,img,lead},i)=>link('tin-tuc/'+slug+archivePath('tin-tuc'),
  `<img loading="lazy" src="assets/${img}-preview.jpg" alt=""><div><small>${date} · ${sourceName(items[i])}</small><${tag} class="story-title">${esc(title)}</${tag}>${i===0?`<p>${esc(lead)}</p>`:''}</div>`,'story')),route?'news-list':'featured-story')
}
function campusStatus(c){
 const now=new Date(),day=now.getDay()
 const hhmm=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0')
 const end=day===0?'':day===6?c.sat:c.end
 if(end&&hhmm>=c.start&&hhmm<end)return `<span class="live-badge open">Đang mở cửa · đến ${end}</span>`
 return `<span class="live-badge closed">${end&&hhmm<c.start?'Sắp mở cửa · '+c.start:'Đang đóng cửa · Mở lại '+c.start}</span>`
}
const branchList=()=>grid(campuses.map((c,i)=>link('co-so/'+i,`<img loading="lazy" src="assets/cs${i+1}-preview.jpg" alt=""><h2 class="story-title">Cơ sở ${i+1} · ${c.name} ${ic('ArrowUpRight')}</h2><p>${c.address}<br>${c.room}</p><span class="branch-hours">${hours(c)}</span>${campusStatus(c)}`,'story')))
function campusPhoto(i){
 if(i===-1)return '<img fetchpriority="high" src="assets/library.jpg" alt="">'
 return `<picture class="campus-${i}"><source media="(max-width:767px)" srcset="assets/cs${i+1}-preview.jpg"><img fetchpriority="high" src="assets/cs${i+1}.jpg" alt=""></picture>`
}
const photoLabel=i=>i===-1?'':link('co-so/'+i,ic('Location',17)+'<span><span class="photo-prefix">Phòng đọc · </span>'+campuses[i].name+'</span>','photo-caption')
function campusPanel(i){
 const c=campuses[i],tag=route?'h2':'h3'
 return `<img loading="lazy" src="assets/cs${i+1}.jpg" alt="Phòng đọc ${c.name}"><div>
 ${campusStatus(c)}<${tag} class="room-title">${c.room}</${tag}><p>${c.address} · ${ext('www.google.com/maps/search/?api=1&query='+encodeURIComponent(c.address),'Xem bản đồ')}</p>
 <p class="hint">${siteInfo.hoursNote}</p>
 <dl>${row('Thứ 2 – Thứ 6',c.start+' – '+c.end)}${row('Thứ 7',c.sat?c.start+' – '+c.sat:'Nghỉ')}${row('Chủ nhật, lễ','Nghỉ')}</dl>
 <div class="buttons">${link('dat-phong?campus='+i,'Đặt phòng học','primary')}${more('co-so/'+i,'Xem cơ sở')}</div></div>`
}
function groupButtons(labels,op,selected,label){
 return `<div class="switcher" role="group" aria-label="${label}">${labels.map((name,i)=>btn(op+':'+i,name,'',`aria-pressed="${i===selected}"`)).join('')}</div>`
}
const learningLinks=[
 ['Search','Tìm bài báo khoa học','co-so-du-lieu','Tra cứu chuyên ngành trong các cơ sở dữ liệu'],
 ['BookOpen','Đọc tài liệu từ xa','tai-nguyen-so','Hướng dẫn truy cập DSpace và tài nguyên điện tử'],
 ['Globe','Tìm nguồn truy cập mở','tai-nguyen-mo','Kho học liệu và tạp chí được đọc tự do']
]
const shelfPath=i=>i?'thu-vien-so?type='+(i+1):'sach-moi'
function shelf(i){
 const list=i?digitalBooks.filter(b=>b.type===i+1):featuredBooks
 return list.map(i>=2?b=>digitalRow(b,true):bookCard).join('')
}
function shelfNote(i){
 return i?'Nguồn DSpace UTH':'Số bản theo OPAC ngày '+catalogueDate
}
function partnersBand(){
 return `<section class="band">${heading('Các đối tác')}<div class="partners-grid">${partners.map(([name,url,logo])=>`<a class="partner-card" target="_blank" rel="noopener" href="https://${esc(url)}" title="${esc(name)}" aria-label="${esc(name)}"><img loading="lazy" src="assets/${logo}" alt="${esc(name)}"></a>`).join('')}</div></section>`
}
function topicIndex(){
 const entries=subjects.slice(1).map((s,i)=>{
  const body=`<span>${s}</span><small>${books.filter(b=>b.subject===s).length}<span class="sr"> tài liệu</span></small>`
  return route?link('tra-cuu?subject='+(i+1),body):`<a href="#/tra-cuu?subject=${i+1}" data-op="subject:${i+1}" aria-haspopup="dialog" aria-expanded="false">${body}</a>`
 })
 return `<div class="topic-tags">${route?entries.join(''):`<div class="subject-shelf">${entries.slice(0,6).join('')}</div><div class="subject-shelf">${entries.slice(6).join('')}</div>`}</div>`
}
function readerSpread(title,left,content,jacket=''){
 return `<div class="subject-reader"><div class="subject-reader-cover" aria-hidden="true">${left}</div><div class="subject-reader-pages">${content}<span class="reader-page-number" aria-hidden="true">02</span></div><div class="book-opening" aria-hidden="true"><div class="book-turn book-turn-cover"><div class="turn-face turn-front${jacket?' reader-real-cover':''}">${jacket||`<span>THƯ VIỆN UTH</span><strong>${esc(title)}</strong><span>DANH MỤC TÀI LIỆU</span>`}</div><div class="turn-face turn-back"><div class="paper-lines"></div></div></div>${[1,2].map(i=>`<div class="book-turn book-leaf leaf-${i}"><div class="turn-face turn-front"><div class="paper-lines"></div><span>${String(i).padStart(2,'0')}</span></div><div class="turn-face turn-back"><div class="paper-lines"></div></div><div class="book-leaf-fold"><div class="turn-face turn-front"></div><div class="turn-face turn-back"></div></div></div>`).join('')}<div class="book-turn-shadow"></div></div></div>`
}
function subjectReader(index){
 const name=subjects[index],list=books.filter(b=>b.subject===name)
 return readerSpread(name,`<span>THƯ VIỆN UTH · CHỦ ĐỀ ${String(index).padStart(2,'0')}</span><div><strong>${esc(name)}</strong><p>Danh mục tài liệu</p><div class="reader-title-rule"></div></div><span>01</span>`,`<p class="reader-summary">${list.length} tài liệu · Chọn tài liệu để xem chi tiết.</p><div class="subject-reading-list">${list.map(b=>digitalRow(b)).join('')||empty('Chưa có tài liệu trong danh mục.')}</div><div class="buttons">${link('tra-cuu?subject='+index,'Xem tất cả tài liệu '+ic('ArrowRight',18),'primary')}</div>`)
}
function bookReader(b){
 const saved=state.saved.includes(b.id)
 return readerSpread(b.title,`<span>THƯ VIỆN UTH</span><div class="reader-jacket">${cover(b)}</div><span>01</span>`,`<article class="reader-record"><small>${types[b.type]} · ${b.year}</small><h3>${esc(b.title)}</h3><p class="book-author">${esc(b.author)}</p><p>${esc(b.summary)}</p><dl>${row('Chủ đề',esc(b.subject))}${b.publisher?row('Nhà xuất bản',esc(b.publisher)):''}</dl></article><div class="buttons">${link(bookUrl(b),'Xem chi tiết '+ic('ArrowRight',18),'primary')}${btn('save:'+b.id,ic(saved?'BookmarkCheck':'Bookmark')+(saved?'Bỏ lưu':'Lưu tài liệu'),'outline',`aria-pressed="${saved}"`)}</div>`,cover(b))
}
function transportArt(kind){
 const body=kind==='ship'?`<path fill="var(--night)" d="M28 126h212l-29 40H66z"/><path fill="var(--brand)" d="M28 126h212l-10 14H43z"/><path fill="var(--white)" d="M54 83h39v43H54z"/><path fill="var(--sun)" d="M61 69h26v14H61z"/><path stroke="var(--night)" stroke-width="5" d="M73 69V47"/><path fill="var(--night)" d="M61 91h8v10h-8zm14 0h8v10h-8z"/><path fill="var(--bronze)" d="M100 91h39v32h-39zM144 91h39v32h-39z"/><path fill="var(--sun)" d="M122 55h39v32h-39z"/><path fill="var(--brand)" d="M166 55h39v32h-39zM188 91h39v32h-39z"/><path stroke="var(--vellum)" opacity=".45" stroke-width="2" d="M108 96v23m9-23v23m9-23v23m27-23v23m10-23v23m10-23v23m-42-59v24m10-24v24m10-24v24m25-24v24m10-24v24m10-24v24m1 12v23m10-23v23m10-23v23"/><text x="105" y="150" fill="var(--white)" font-size="12" letter-spacing="4">UTH · LIC</text><path d="M24 177q17-9 34 0t34 0t34 0t34 0t34 0t34 0" fill="none" stroke="var(--brand)" stroke-width="3"/>`
 :kind==='car'?`<ellipse cx="135" cy="164" rx="103" ry="9" fill="var(--night)" opacity=".12"/><path fill="var(--brand)" d="m35 117 31-11 28-36h65l39 39 32 12v25H30z"/><path fill="var(--night)" d="m78 106 23-28h26v28zm58-28h19l29 28h-48z"/><path fill="var(--sun)" d="M33 122h23v11H33zm176 0h19v11h-19z"/><path stroke="var(--vellum)" stroke-width="2" d="M135 113v27m8-23h12"/><circle cx="77" cy="146" r="21" fill="var(--night)"/><circle cx="184" cy="146" r="21" fill="var(--night)"/><g fill="var(--vellum)"><circle cx="77" cy="146" r="10"/><circle cx="184" cy="146" r="10"/></g><path stroke="var(--bronze)" stroke-width="2" stroke-dasharray="15 10" d="M12 182h246"/>`
 :`<ellipse cx="135" cy="164" rx="112" ry="8" fill="var(--night)" opacity=".12"/><path fill="var(--bronze)" d="M28 64h139v78H28z"/><path stroke="var(--sun)" stroke-width="3" opacity=".5" d="M40 73v60m14-60v60m14-60v60m14-60v60m14-60v60m14-60v60m14-60v60m14-60v60m14-60v60"/><path fill="var(--brand)" d="M174 93h39l25 31v23h-64z"/><path fill="var(--night)" d="M183 101h25l15 21h-40zM22 140h218v9H22z"/><path fill="var(--sun)" d="M227 129h11v9h-11z"/><g fill="var(--night)"><circle cx="61" cy="149" r="18"/><circle cx="138" cy="149" r="18"/><circle cx="206" cy="149" r="18"/></g><g fill="var(--vellum)"><circle cx="61" cy="149" r="8"/><circle cx="138" cy="149" r="8"/><circle cx="206" cy="149" r="8"/></g><text x="59" y="111" fill="var(--vellum)" font-size="20" font-weight="700" letter-spacing="5">UTH</text>`
 return `<svg class="transport-art ${kind}-art" viewBox="0 0 270 200" aria-hidden="true">${body}</svg>`
}
function knowledgeHarbor(){
 return `<div class="knowledge-harbor" role="group" aria-label="Mô hình sách và phương tiện vận tải UTH">
 <div class="harbor-topline"><span>THƯ VIỆN UTH</span><span>LIC</span></div>
 <div class="harbor-scene"><div class="harbor-orbit" aria-hidden="true"></div><span class="harbor-coordinate" aria-hidden="true">UTH / LIC<br>TP. HỒ CHÍ MINH</span>
 <div class="harbor-world"><div class="harbor-platform" aria-hidden="true"><span>THƯ VIỆN UTH</span></div>
 <div class="harbor-pages" aria-hidden="true"></div>
 <a class="harbor-book-link" href="#/sach/27281" aria-label="Đọc chi tiết Bài giảng quản lý Khai thác hệ động lực tàu thủy"><div class="harbor-book">${cover(bookById.get(27281))}<span class="harbor-book-spine" aria-hidden="true">HÀNG HẢI · UTH</span></div></a>
 ${link('sach/27290',`<div class="harbor-book">${cover(bookById.get(27290))}</div><span class="sr">Xem Giáo trình Quản trị Logistics</span>`,'harbor-companion companion-logistics')}
 ${link('sach/27289',`<div class="harbor-book">${cover(bookById.get(27289))}</div><span class="sr">Xem Giáo trình mạng máy tính</span>`,'harbor-companion companion-technology')}
 <div class="harbor-ship">${transportArt('ship')}</div>
 <div class="harbor-road" aria-hidden="true"><span></span></div><div class="harbor-car">${transportArt('car')}</div>
 <span class="harbor-beacon" aria-hidden="true"></span></div>
 ${link('tra-cuu?q=hang%20hai','01 / Hàng hải '+ic('ArrowUpRight',16),'harbor-tag sea-tag')}
 ${link('tra-cuu?q=logistics','02 / Logistics '+ic('ArrowUpRight',16),'harbor-tag road-tag')}
 </div>
 <div class="harbor-bottomline"><span><span class="harbor-mouse-hint">Di chuột để đổi góc nhìn · </span>Chọn sách để đọc</span>${btn('motion','Tạm dừng chuyển động','motion-toggle','aria-pressed="false"')}</div></div>`
}
function subjectJourneys(){
 return `<section class="journeys"><div class="wrap"><div class="journey-intro"><h2>Học liệu <em>chuyên ngành</em></h2><p>Tài liệu về hàng hải, logistics và kỹ thuật ô tô.</p></div><div class="journey-grid">${[
 ['ship','Hàng hải','Tàu thủy, cảng biển và vận tải biển','hang hai'],
 ['truck','Logistics','Chuỗi cung ứng, kho vận và giao nhận','logistics'],
 ['car','Kỹ thuật ô tô','Cơ khí, động lực và công nghệ ô tô','o to']
 ].map(([kind,title,desc,q],i)=>link('tra-cuu?q='+encodeURIComponent(q),`<div class="journey-label"><span>0${i+1}</span>${ic('ArrowUpRight',22)}</div><div class="journey-illustration">${transportArt(kind)}</div><h3>${title}</h3><p>${desc}</p>`,'journey journey-'+kind)).join('')}</div></div></section>`
}
function home(){
 const scenes=['Bìa thư viện',...campuses.map(c=>'Phòng đọc '+c.name)]
 return `<section class="hero hero-visual">
 <div id="photo">${campusPhoto(slide)}</div>
 <div class="wrap hero-stage">
 <div class="finder">
 <div class="hero-copy"><div class="eyebrow">Trường Đại học Giao thông vận tải TP.HCM</div>
 <h1>Thư viện <em>UTH</em></h1><p class="hero-intro">Tra cứu sách, giáo trình, luận văn và tài nguyên số.</p>
 </div></div>
 ${knowledgeHarbor()}
 <div class="hero-controls">
 ${btn('explore',ic('ArrowRight',18)+'Khám phá học liệu','explore')}
 <div id="photo-label" aria-live="polite">${photoLabel(slide)}</div>
 <span class="photo-switch-label">Góc thư viện</span><div class="hero-dots" role="group" aria-label="Chọn ảnh thư viện">${scenes.map((name,i)=>btn('slide:'+(i-1),'0'+(i+1),'hero-dot',`aria-pressed="${i-1===slide}" aria-label="${name}" title="${name}"`)).join('')}</div>
 ${ib('slide-prev','ChevronLeft','Ảnh trước','hero-nav prev')}${ib('slide-next','ChevronRight','Ảnh tiếp theo','hero-nav next')}
 </div></div>
 </section>
 <section class="catalogue-search" aria-labelledby="catalogue-search-title"><div class="wrap search-layout">
 <div class="search-heading"><h2 id="catalogue-search-title">Tra cứu <em>tài liệu</em></h2></div>
 <div class="catalogue-search-body"><div class="search-refinements"><div class="categories" role="group" aria-label="Loại tài liệu">${types.map((t,i)=>btn('type:'+i,t,'',`aria-pressed="${i===0}"`)).join('')}</div>
 ${btn('advanced',ic('Sliders',18)+'<span>Nâng cao</span>','advanced')}</div>
 ${searchBox()}
 <div class="search-prompts"><span>Gợi ý</span>${link('tra-cuu?q=logistics','Logistics')}${link('tra-cuu?q=cong%20nghe%20thong%20tin','Công nghệ thông tin')}${link('kiem-tra','Kiểm tra Turnitin')}</div>
 <div class="search-options">${ext('opacthuvien.ut.edu.vn/opac/','Mục lục OPAC')}${ext('thuvienso.ut.edu.vn/home','Kho số DSpace')}</div></div></div></section>
 <div class="shortcut"><div class="wrap">${quick.map(([n,t,u])=>link(u,ic(n,30)+t)).join('')}${link('huong-dan',ic('BookBookmark',26)+'Hướng dẫn','guide-shortcut')}</div></div>
 <section class="discovery" tabindex="-1"><div class="wrap">
 <div class="shelf-editorial"><span class="section-kicker">TÀI LIỆU THƯ VIỆN</span><span>DANH MỤC / ${new Date().getFullYear()}</span></div>
 <div class="heading"><h2>Khám phá <em>học liệu</em></h2>${groupButtons(types.slice(1).map((t,i)=>t+' <small>'+books.filter(b=>b.type===i+1).length+'</small>'),'shelf',0,'Duyệt học liệu theo nhóm')}${more(shelfPath(0))}</div>
 <div class="shelf-frame">
 <div class="cabinet-top" aria-hidden="true"><span>THƯ VIỆN UTH</span><span>SÁCH IN VÀ TÀI LIỆU SỐ</span></div>
  <div class="shelf" id="book-shelf" role="region" aria-label="Kệ học liệu" tabindex="0">${shelf(0)}</div>
  <div class="arrows">${ib('back','ChevronLeft','Học liệu trước')}${ib('forth','ChevronRight','Học liệu tiếp theo')}</div>
 </div>
 <div class="shelf-status"><small id="shelf-position" aria-live="off"></small><small id="shelf-note">${shelfNote(0)}</small></div></div></section>
 ${subjectJourneys()}
 <section class="resources"><div class="wrap"><div class="resource-copy"><h2>Tài nguyên <em>nghiên cứu</em></h2><p>Tìm nguồn cho bài tập, đồ án và luận văn, ngay cả khi bạn ở ngoài trường.</p></div>
 <div class="learning-links">${learningLinks.map(([n,t,u,desc])=>link(u,ic(n,28)+`<span>${t}<small>${desc}</small></span>`+ic('ArrowRight',17))).join('')}</div>
 </div></section>
 <section class="topics"><div class="wrap"><div class="subject-intro">${heading('Duyệt theo <em>chủ đề</em>','tra-cuu')}<p>Rê chuột để rút sách. Bấm hoặc chạm vào gáy sách để mở danh sách tài liệu.</p></div><div class="subject-cabinet"><div class="subject-cabinet-label" aria-hidden="true">THƯ VIỆN UTH <span>DANH MỤC CHỦ ĐỀ</span></div>${topicIndex()}<div class="subject-cabinet-base" aria-hidden="true"></div></div></div></section>
 <section class="hours"><div class="wrap">${heading('Cơ sở & <em>giờ mở cửa</em>','co-so',groupButtons(campuses.map(c=>c.name),'campus',selectedCampus,'Chọn cơ sở'))}
 <div id="campus-panel" aria-live="polite">${campusPanel(selectedCampus)}</div></div></section>
 <section class="updates"><div class="wrap updates-grid"><section>${heading('Tin <em>thư viện</em>','tin-tuc')}${storyList(stories.filter(x=>x.id==='hop-tac-thu-vien-bach-khoa-2025'))}</section>
 <section>${heading('Thông báo lưu trữ','thong-bao')}${noticeList(notices.filter(x=>['ngay-sach-van-hoa-doc-2026','muon-lien-thu-vien-bach-khoa','khai-thac-co-so-du-lieu-2022'].includes(x.id)))}</section></div></section>
 <div class="partners-band"><div class="wrap">${partnersBand()}</div></div>`
}
function page(title,html,crumb='',parent=''){
 return `<div class="wrap inside"><div class="crumb">${link('','Trang chủ')} ${ic('ChevronRight',14)} ${parent?link(parent,crumb)+ic('ChevronRight',14):''} <span>${title}</span></div><h1>${title}</h1>${html}</div>`
}
const subjects=['Mọi chủ đề','Quản trị','Logistics','Công nghệ thông tin','Ô tô','Đường sắt','Điện – Điện tử','Hàng hải','Cơ khí','Kỹ năng sống','Xây dựng','Kế toán','Kinh tế']
const locations=['Tất cả cơ sở',...campuses.map((c,i)=>`Cơ sở ${i+1} · ${c.name}`)]
const norm=v=>String(v).toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replaceAll('đ','d').trim()
function backTarget(fallback){
 const from=p.get('from')||'', base=from.split('?')[0]
 if(Object.hasOwn(origins,base))return [from,origins[base],from.includes('?')]
 return [fallback,origins[fallback],false]
}
function externalCatalogue(rawQ,isDigital,printOnly){
 const term=(rawQ||'').trim()
 const opacUrl=term?'opacthuvien.ut.edu.vn/opac/Oshow.aspx?rdSearchOption=0&txtSearch='+encodeURIComponent(term):'opacthuvien.ut.edu.vn/opac/'
 const dsUrl=term?'thuvienso.ut.edu.vn/search?query='+encodeURIComponent(term):'thuvienso.ut.edu.vn/home'
 const scope=isDigital?'16 tài liệu số':printOnly?'24 sách in':'24 sách in và 16 tài liệu số'
 return `<div class="external-search"><span>Danh mục mẫu · ${scope}${isDigital?'':' · Tồn kho ngày '+catalogueDate}</span>
 <div class="buttons">${isDigital?'':ext(opacUrl,term?'Tìm trên OPAC UTH':'OPAC UTH')}${printOnly?'':ext(dsUrl,term?'Tìm trên DSpace':'DSpace UTH')}</div></div>`
}
function serviceMatches(q,empty){
 const links=[
  [/turnitin|trung lap|dao van/,'Kiểm tra Turnitin','kiem-tra'],
  [/gio mo|mo cua|gio lam|lich phuc vu|dia chi|co so/,'Giờ mở cửa','co-so'],
  [/gia han|muon|tra sach/,'Mượn, trả và gia hạn','muon-tra'],
  [/phong hoc|dat phong|hoc nhom/,'Đặt phòng học','dat-phong'],
  [/ho tro|lien he/,'Hỗ trợ bạn đọc','ho-tro'],
  [/huong dan/,'Hướng dẫn','huong-dan']
 ].filter(([re])=>re.test(q)).map(([,t,u])=>more(u,t))
 if(empty&&!links.length)links.push(more('huong-dan','Hướng dẫn'),more('dich-vu','Dịch vụ'),more('co-so','Giờ mở cửa'))
 return links.length?`<div class="buttons suggestions"><strong>Dịch vụ liên quan</strong>${links.join('')}</div>`:''
}
function communityList(){
 return `<section class="band">${heading('Các bộ sưu tập khác trên Thư viện số UTH')}<p class="hint">6 nhóm chưa có bản ghi mẫu trong bản thử. Liên kết mở trực tiếp hệ thống Thư viện số DSpace UTH. Quyền xem tệp do trường quản lý.</p>${grid(dspaceCommunities.map(([title,url])=>ext(url,title)),'collections')}</section>`
}
function digitalRow(b,onShelf=false){
 const label=onShelf?b.subject:types[b.type]
 return `<div class="digital-row${onShelf?' book':''}">${bookAnchor(b,cover(b)+`<div><small>${esc(label)} · ${b.year}</small>
  <h3>${esc(b.title)}</h3><p>${esc(b.author)}</p></div>`,onShelf)}${quickSave(b)}</div>`
}
function resultList(items){
 return items.every(b=>b.source)?grid(items.map(b=>digitalRow(b)),'digital-list'):grid(items.map(bookCard),'catalogue')
}
function pagination(num,count){
 if(count<2)return ''
 const href=n=>'#/'+esc(withParams(route,{page:n}))
 function step(n,prev){
  const label=prev?'Trang trước':'Trang sau'
  const arrow=ic(prev?'ArrowLeft':'ArrowRight',18)
  const content=prev?arrow+'<span>Trước</span>':'<span>Sau</span>'+arrow
  return n<1||n>count?`<span class="page-step" aria-hidden="true">${content}</span>`:
   `<a class="page-step" href="${href(n)}" aria-label="${label}">${content}</a>`
 }
 const numbers=Array.from({length:count},(_,i)=>`<a href="${href(i+1)}" aria-label="Trang ${i+1}"${i+1===num?' aria-current="page"':''}>${i+1}</a>`)
 return `<div class="pages" role="navigation" aria-label="Phân trang">${step(num-1,true)}<div>${numbers.join('')}</div>${step(num+1,false)}</div>`
}
function results(){
 const field=+p.get('field'),q=norm(p.get('q')||''),branch=+p.get('campus'),type=+p.get('type'),subject=+p.get('subject'),sort=+p.get('sort')
 const services=serviceMatches(q,false)
 const isDigital=route==='thu-vien-so',printOnly=route==='sach-moi'
 let list=books.filter(b=>{
  const values=[b.title,b.author,b.subject,b.code]
  const hay=norm(values[field-1]||[...values,b.summary,b.publisher,b.ddc,b.stock,b.advisor,b.collection,types[b.type],b.type===2?'Tài liệu số':'',b.design?'Giáo trình':''].join(' '))
  return (!services||hay.includes(q))&&q.split(/\s+/).every(w=>hay.includes(w))&&(!type||b.type===type)&&(!isDigital||b.type!==1)&&(!printOnly||b.type===1)&&(!branch||b.campus===branch-1)&&(!subject||b.subject===subjects[subject])&&(!p.get('year')||b.year===+p.get('year'))&&(!p.has('available')||b.qty>0)
 })
 if(sort===1)list.sort((a,b)=>b.year-a.year)
 if(sort===2)list.sort((a,b)=>a.title.localeCompare(b.title,'vi'))
 let count=Math.ceil(list.length/8),num=Math.max(1,Math.min(+p.get('page')||1,count))
 const title=isDigital?'Thư viện số':printOnly?'Sách in':'Tra cứu tài liệu'
 const active=[['type',types[type]],['subject',subjects[subject]],['campus',locations[branch]],['year',p.get('year')],['available','Còn sách']].filter(([key,value])=>p.get(key)&&p.get(key)!=='0'&&value)
 const clear=withParams(route,{q:p.get('q'),field:p.get('field'),sort},new URLSearchParams())
 return page(title,`<div class="panel">${searchBox()}${btn('advanced',ic('Sliders',16)+'Tìm kiếm nâng cao','advanced')}</div>
 ${externalCatalogue(p.get('q'),isDigital,printOnly)}
 ${!list.length&&books.some(b=>norm(b.code)===q||String(b.id)===q)?`<div class="scope-recovery"><strong>Có học liệu trùng mã ${esc(p.get('q'))} ngoài nhóm đang chọn.</strong>${link('tra-cuu?q='+encodeURIComponent(p.get('q')),'Tìm trong tất cả học liệu','primary')}</div>`:''}
 <div class="listing"><div class="filter-box">
 ${btn('filters',ic('Filter')+' Bộ lọc'+(active.length?' ('+active.length+')':'')+ic('ChevronDown',16),'filter-toggle','aria-expanded="false" aria-controls="filters"')}
 <form id="filters"><h2>${ic('Filter')} Bộ lọc</h2>
 ${printOnly?'':choice('type',isDigital?['Toàn bộ kho số',...types.slice(2)]:types,isDigital?Math.max(0,type-1):type,'Loại tài liệu')}
 ${choice('subject',subjects,subject,'Chủ đề')}${isDigital?'':choice('campus',locations,branch,'Điểm nhận (mẫu)')}
 ${input('year','Năm xuất bản',p.get('year'),'type="number" min="1800" max="2100" placeholder="Ví dụ 2026"')}
 ${isDigital?'':`<label class="flex"><input type="checkbox" name="available" ${p.has('available')?'checked':''}> Còn sách ngày ${catalogueDate}</label>`}
 <button class="primary">Áp dụng</button>${link(clear,'Xóa bộ lọc','more')}</form></div>
 <section><div class="result-head"><h2><strong>${list.length} tài liệu ${q?'cho “'+esc(p.get('q'))+'”':''}</strong></h2>${list.length?choice('sort',['Mặc định','Năm mới nhất','Nhan đề A–Z'],sort,'Sắp xếp'):''}</div>
 ${active.length?`<div class="applied">${active.map(([key,value])=>link(withParams(route,{[key]:''}),'<span class="sr">Bỏ lọc '+esc(value)+'</span><span aria-hidden="true">'+esc(value)+'</span>'+ic('X',16))).join('')}${link(clear,'Xóa bộ lọc','more')}</div>`:''}
 ${services}
 ${list.length?resultList(list.slice((num-1)*8,num*8)):empty('Không tìm thấy tài liệu phù hợp. Thử từ khóa ngắn hơn hoặc xóa bộ lọc.',route,'Xóa tìm kiếm')}
 ${!list.length&&!services&&!active.length?serviceMatches('',true):''}
 ${pagination(num,count)}
 </section></div>${isDigital?communityList():''}`)
}
function digitalDetail(b,saved){
 const related=digitalBooks.filter(other=>other.id!==b.id && (other.subject===b.subject||other.type===b.type)).slice(0,3)
 const [backUrl,backLabel,hasQuery]=backTarget('thu-vien-so')
 return page(esc(b.title),`${hasQuery?link(backUrl,ic('ArrowLeft',16)+'Quay lại kết quả tìm kiếm','back-link'):''}<div class="detail digital-detail"><div>${cover(b)}</div><article>
 <p class="book-author">${esc(b.author)}</p><p>${esc(b.summary)}</p>
 <dl>${row('Loại tài liệu',types[b.type])}${row('Năm xuất bản',b.year)}${b.advisor?row('Hướng dẫn',esc(b.advisor)):''}
 ${row('Nhà xuất bản',esc(b.publisher))}${row('Bộ sưu tập',esc(b.collection))}
 ${row('Chủ đề',link('thu-vien-so?subject='+subjects.indexOf(b.subject),esc(b.subject),'more'))}${row('Mã tài liệu',b.code)}</dl>
 <div class="buttons"><a class="primary" target="_blank" rel="noopener" href="https://${esc(b.source)}">Mở tại Thư viện số ${ic('ArrowUpRight',18)}</a>
 ${btn('save:'+b.id,ic(saved?'BookmarkCheck':'Bookmark')+(saved?'Bỏ lưu':'Lưu tài liệu'),'outline',`aria-pressed="${saved}"`)}</div>
 <p class="hint">Một số tệp yêu cầu đăng nhập bằng tài khoản UTH.</p></article></div>
 <section class="readable">${heading('Tài liệu liên quan','thu-vien-so')}${resultList(related)}</section>`,backLabel,backUrl)
}
function detail(b){
 const saved=state.saved.includes(b.id),held=state.holds.includes(b.id),borrowed=state.loans.some(l=>l.id===b.id)
 if(b.source)return digitalDetail(b,saved)
 const [title,subtitle]=b.title.split(/ : | = /)
 const subject=subjects.indexOf(b.subject),related=books.filter(x=>x.subject===b.subject&&x!==b).slice(0,4)
 const [backUrl,backLabel,hasQuery]=backTarget('tra-cuu')
 return page(esc(title),`${hasQuery?link(backUrl,ic('ArrowLeft',16)+'Quay lại kết quả tìm kiếm','back-link'):''}<div class="detail print-detail"><div class="jacket">${cover(b)}</div><article>
 ${subtitle?`<div class="subtitle">${esc(subtitle)}</div>`:''}
 <p class="book-author">${esc(b.author)}</p><p>${esc(b.summary)}</p>
 <p class="status">${b.type!==1?'Có bản đọc thử':borrowed?'Đang mượn · Phiếu mẫu':held?'Đã giữ sách · Phiếu mẫu':b.opac?`Còn ${b.qty}/${b.total} bản <small>· OPAC ngày ${catalogueDate}</small>`:b.qty?'Còn '+b.qty+' bản':'Đã được mượn hết'}</p>
 <div class="buttons">${b.type!==1?btn('read:'+b.id,ic('BookOpen')+'Đọc thử'):held||borrowed?link('tai-khoan','Xem phiếu mượn','primary'):b.qty?btn('hold:'+b.id,'Đặt mượn thử'):btn('','Hết sách','primary','disabled')}
 ${btn('save:'+b.id,ic(saved?'BookmarkCheck':'Bookmark')+(saved?'Bỏ lưu':'Lưu tài liệu'),'outline',`aria-pressed="${saved}"`)}</div>
 <p class="hint">${b.opac?'Điểm nhận và phiếu mượn chỉ để thử. '+siteInfo.policyNote+' Xem tình trạng hiện tại trên OPAC.':'Tài liệu minh họa. Thao tác chỉ lưu trên trình duyệt này.'}</p></article>
 <aside><h2>Thông tin ấn bản</h2>
 <dl>${row('Loại tài liệu',types[b.type])}${row('Năm xuất bản',b.year)}${b.opac?row('Nhà xuất bản',esc(b.publisher))+row('Số trang',b.pages):''}
 ${row('Chủ đề',subject>0?link('tra-cuu?subject='+subject,esc(b.subject),'more'):esc(b.subject))}
 ${b.opac?row('Phân loại DDC',esc(b.ddc))+row('Kho sách',esc(b.stock))+row('Biểu ghi',ext('opacthuvien.ut.edu.vn/opac/ODetail.aspx?intItemId='+b.id+'&searchWord=','OPAC UTH · '+b.id)):row('Mã minh họa',b.code)}</dl>
 </aside></div>
 ${related.length?`<section class="band">${heading('Cùng chủ đề','tra-cuu?subject='+subject)}${grid(related.map(bookCard),'catalogue')}</section>`:more('tra-cuu','Xem danh mục tài liệu')}`,backLabel,backUrl)
}

function linksList(items){
 return grid(items.map(([t,u,sub])=>link(u,`<div class="line-body"><span>${t}</span>${sub?`<small>${sub}</small>`:''}</div>${ic('ArrowRight',18)}`,'line')),'lines')
}
function guideDocList(items){
 return grid(items.map(d=>`<div class="db">${ext(d.url,d.title+'<span class="sr"> (mở trong thẻ mới)</span>')}<p class="doc-meta"><b>${d.format}</b> · ${d.date}</p></div>`),'dbs documents')
}
function guide(key){
 const [title,a,b,u,t]=guides[key],it=guideGroups.it.includes(key),about=guideGroups.about.includes(key)
 const docs=guideDocs.filter(d=>d.guide===key)
 let extra=''
 if(key==='phong-doc'||key==='may-tinh'){
  const slug=key==='may-tinh'?'su-dung-may-tinh-internet':'phuc-vu-phong-doc'
  extra+=`<p>${ext('lic.ut.edu.vn/dich-vu-thu-vien/'+slug+'/','Hướng dẫn tại LIC')}</p>`
 }
 if(key==='muon-tra'){
  extra+=`<p class="hint">${siteInfo.policyNote}</p><div class="links-inline">${ext(siteInfo.sources.borrowing,'Trang mượn – trả trên LIC')}${ext(siteInfo.sources.rules,'Nội quy đăng năm 2023')}</div><p>${link('thong-bao/muon-lien-thu-vien-bach-khoa','Xem thông báo mượn liên thư viện với ĐH Bách khoa TP.HCM','more')}</p><h2>Điểm nhận và trả</h2>${linksList(campuses.map((c,i)=>[c.name,'co-so/'+i,c.room]))}`
 }
 if(key==='noi-quy'){
  extra+=`<p class="hint">${siteInfo.policyNote}</p><div class="links-inline">${ext(siteInfo.sources.rules,'Nội quy đăng năm 2023')}${ext(siteInfo.sources.borrowingOld,'Quy định đăng năm 2022')}</div>`
 }
 if(key==='kiem-tra'){
  extra+=`<h2>Kênh truy cập theo nhóm người dùng</h2><div class="unit-list"><div><h3>Sinh viên, giảng viên, viên chức UTH</h3><p>Sử dụng Turnitin tích hợp trên Hệ thống đào tạo trực tuyến của trường.</p>${ext(siteInfo.coursesUrl,'Mở hệ thống đào tạo trực tuyến')}</div><div><h3>Bạn đọc ngoài trường</h3><p>Liên hệ trực tiếp văn phòng Trung tâm tại các cơ sở hoặc gửi yêu cầu qua cổng hỗ trợ.</p>${ext(siteInfo.supportUrl,'Cổng hỗ trợ UTH')}</div></div><p class="hint">Nguồn đối chiếu: ${ext(siteInfo.sources.turnitin,'Dịch vụ quét trùng lặp trên LIC')}</p>`
 }
 if(key==='lich-su'){
  extra+=`<dl class="timeline">${centerHistory.map(([year,text])=>`<div><dt>${year}</dt><dd>${text}</dd></div>`).join('')}</dl><p class="hint">Nguồn đối chiếu: ${ext(siteInfo.sources.history,'Lịch sử hình thành trên LIC')}</p>`
 }
 if(docs.length){
  extra+=`<h2>Tài liệu hướng dẫn chính thức</h2>${guideDocList(docs)}`
 }
 return page(title,`<div class="columns"><article class="prose"><p class="intro">${a}</p><p>${b}</p>${u?link(u,t,'primary'):ext(siteInfo.supportUrl,'Cổng hỗ trợ UTH')}${extra}</article><aside><h2>${about?'Giới thiệu':it?'Dịch vụ CNTT':'Hướng dẫn khác'}</h2>${linksList((about?guideGroups.about:it?guideGroups.it:guideGroups.library).filter(x=>x!==key).map(k=>[guides[k][0],k]))}</aside></div>`,about?'Giới thiệu':it?'Dịch vụ CNTT':'Hướng dẫn',about?'gioi-thieu':it?'cntt':'huong-dan')
}
function sourceGroup(title,items,symbol=''){
 const rows=items.map(({title,url,sub,access})=>`<div class="db">${ext(url,title)}<p>${sub}</p>${access?`<span class="access-note">${access}</span>`:''}</div>`)
 return `<section class="source-group"><h2>${symbol?ic(symbol,24):''}${title}</h2>${grid(rows,'dbs')}</section>`
}
function resources(){
 if(route==='tai-nguyen-mo'){
  const group=(title,lang)=>sourceGroup(title,openResources.filter(r=>r.lang===lang))
  return page('Tài nguyên mở',`<p class="source-note">Quyền đọc và tải toàn văn tùy từng nguồn. Liên kết được kiểm tra ngày ${catalogueDate}.</p>${group('Nguồn tiếng Việt','vi')}${group('Nguồn ngoại văn','en')}`,'Tài nguyên','tai-nguyen')
 }
 const groups=databaseGroups.map(([title,icon,items])=>sourceGroup(title,items.map(([title,sub,url])=>({title,sub,url})),icon))
 return page('Cơ sở dữ liệu','<p class="source-note">Chọn một nguồn để mở trang tra cứu chính thức trong thẻ mới.</p>'+groups.join(''),'Tài nguyên','tai-nguyen')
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
 if(!entry&&id!==null)return page('Không tìm thấy bài viết',more(route,'Về danh sách'))
 if(!entry){
  const q=norm(p.get('q')||''),year=p.get('year')||''
  const filtered=items.filter(x=>(!q||norm(x.title).includes(q))&&(!year||x.date.endsWith(year)))
  const hasFilter=!!(q||year)
  if(isNews){
   const size=6,count=Math.ceil(filtered.length/size),num=Math.max(1,Math.min(+p.get('page')||1,count))
   const listHtml=filtered.length?storyList(filtered.slice((num-1)*size,num*size)):empty('Không tìm thấy tin phù hợp với bộ lọc.',route,'Xem tất cả tin')
   return page('Tin tức & sự kiện',newsArchiveBar(items)+(hasFilter?`<p class="hint">${filtered.length} bài viết phù hợp</p>`:'')+listHtml+pagination(num,count)+(!hasFilter?`<section class="band">${heading('Thông báo','thong-bao')}${noticeList(notices.slice(0,3))}</section>`:''))
  }
  if(!hasFilter&&notices.length<=8){
   return page('Thông báo',newsArchiveBar(items)+`<div class="readable">${heading('Thư viện UTH')}${noticeList(notices.filter(n=>n.source.startsWith('lic.')))}${heading('Thông báo của trường')}${noticeList(notices.filter(n=>!n.source.startsWith('lic.')))}</div>`)
  }
  const size=8,count=Math.ceil(filtered.length/size),num=Math.max(1,Math.min(+p.get('page')||1,count))
  return page('Thông báo',newsArchiveBar(items)+`<p class="hint">${filtered.length} thông báo phù hợp</p><div class="readable">${filtered.length?noticeList(filtered.slice((num-1)*size,num*size)):empty('Không tìm thấy thông báo phù hợp.',route,'Xem tất cả thông báo')}</div>`+pagination(num,count))
 }
 const {date,title,img,lead,body,source}=entry
 const section=isNews?'Tin tức':'Thông báo'
 const others=items.filter(item=>item!==entry).slice(0,3).map(item=>link(route+'/'+item.id+archivePath(route),
  `${item.img?`<img loading="lazy" src="assets/${item.img}-preview.jpg" alt="">`:''}<div><h3>${esc(item.title)}</h3><small>${item.date}</small></div>`,'next-story')).join('')
 return `<div class="wrap inside publication">
 <div class="crumb">${link('','Trang chủ')}${ic('ChevronRight',14)}${link(route+archivePath(route),section)}</div>
 <div class="reading"><article class="report">
 <h1>${esc(title)}</h1>
 <div class="byline"><time datetime="${date.split('/').reverse().join('-')}">${date}</time> · ${sourceName(entry)}${entry.archive?' · Tin lưu trữ':''}</div>
 <p class="lead">${esc(lead)}</p>
 ${img?`<img class="report-photo" src="assets/${img}.jpg" alt="${esc(entry.alt)}">`:''}
 <p>${esc(body)}</p>
 ${entry.pdf?ext(entry.pdf,'Xem văn bản (PDF)'):''}
 ${ext(source,isNews?'Đọc bài gốc':'Xem thông báo gốc')}
 </article>
 <aside class="related">${heading(isNews?'Tin khác':'Thông báo khác',route+archivePath(route))}${others}</aside>
 </div></div>`
}
function branch(){
 if(id!==null&&(!Number.isInteger(id)||!campuses[id]))return page('Không tìm thấy cơ sở',more('co-so','Xem các cơ sở'))
 if(id===null)return page('Cơ sở & giờ mở cửa',`<p class="hint">${siteInfo.hoursNote}</p>`+branchList())
 const c=campuses[id]
 return page(locations[id+1],`<div class="campus-detail">${groupButtons(campuses.map(c=>c.name),'branch',id,'Chọn cơ sở')}<div id="campus-panel">${campusPanel(id)}</div><p>${c.desc}</p><h2>Quầy và khu phục vụ</h2>${linksList(c.counters.map(t=>[t,'ho-tro']))}</div>`,'Cơ sở & giờ mở cửa','co-so')
}
const hours=c=>`Thứ 2 – Thứ 6 từ ${c.start} đến ${c.end} · Thứ 7 ${c.sat?'đến '+c.sat:'nghỉ'}`
const readerName='Nguyễn Thanh Hải'
function account(){
 const record=(b,status,action)=>`<div class="record">${link(bookUrl(b),cover(b)+'<span class="sr">'+esc(b.title)+'</span>')}<div>${link(bookUrl(b),esc(b.title))}<small>${status}</small></div>${action}</div>`
 return page('Tài khoản bạn đọc',`<div class="columns profile"><aside><h2>${readerName}</h2><p>MSSV: 123456789<br>Khoa Công nghệ thông tin</p>${more('da-luu',`Tài liệu đã lưu (${state.saved.length})`)}<p class="hint">Tài khoản mẫu. Dữ liệu được lưu cục bộ trên trình duyệt.</p>${btn('reset','Đặt lại dữ liệu mẫu','outline')}</aside><section>
 <div id="loans">${heading('Sách đang mượn')}</div>${state.loans.map(l=>record(bookById.get(l.id),'<strong class="due-date">Hạn trả '+dateText(l.due)+'</strong>',l.renewed?'<small>Đã gia hạn thử</small>':btn('renew:'+l.id,'Gia hạn thử','outline'))).join('')}
 <div id="holds">${heading('Sách đã đặt')}</div>${state.holds.map(n=>record(bookById.get(n),locations[bookById.get(n).campus+1]+' · Phiếu mẫu chờ nhận',btn('cancel:'+n,'Hủy đặt','outline'))).join('')||more('tra-cuu','Chưa đặt sách · Tra cứu ngay')}
 <div id="rooms">${heading('Lịch phòng học mẫu')}</div>${state.rooms.map((r,i)=>`<div class="record"><div><b>${locations[r.campus+1]} · ${r.room}</b><small>${dateText(r.date)} · ${r.slot} · ${esc(r.size)} người</small></div>${btn('remove:'+i,'Hủy lịch','outline')}</div>`).join('')||more('dat-phong','Chưa có lịch · Đặt phòng')}
 ${state.messages.length?heading('Yêu cầu hỗ trợ')+state.messages.map(m=>`<p>${esc(m.topic)} · Đã lưu bản thử</p>`).join(''):''}</section></div>`)
}
function booking(){
 const campus=campuses[+p.get('campus')]?+p.get('campus'):0
 return page('Đặt phòng học nhóm',`<div class="columns"><form class="paper form" id="booking">
 ${choice('campus',locations.slice(1),campus,'Cơ sở')}
 <div class="pair">${input('date','Ngày sử dụng',nextOpen(),`required type="date" min="${iso()}" max="${iso(30)}"`)}${input('size','Số thành viên',4,'type="number" min="2" max="10" required')}</div>
 ${choice('room',['Phòng A · 2–6 người','Phòng B · 2–10 người'],0,'Phòng học')}
 <fieldset><legend>Chọn khung giờ</legend><div id="slots"></div></fieldset>
 <p class="hint" id="booking-note">Lịch thử chỉ lưu trên trình duyệt này. Trường sẽ không nhận yêu cầu.</p><div role="alert"></div><button class="primary" aria-describedby="booking-note">Lưu lịch phòng mẫu</button></form>
 <aside><img class="wide" id="room-photo" src="assets/cs${campus+1}.jpg" alt="Phòng đọc tại cơ sở ${campuses[campus].name}"><h2>Trước khi đặt phòng</h2><p>Chọn lịch trong 30 ngày tới. Các phòng nghỉ Chủ nhật. Mỗi tài khoản mẫu chỉ có một lịch tại cùng khung giờ, kể cả khi đổi cơ sở. Giờ đã qua sẽ bị khóa.</p><p class="hint">${siteInfo.hoursNote}</p>${more('tai-khoan','Xem lịch đã đặt')}</aside></div>`)
}
function volunteersPage(){
 const years=volunteerYears.map(({year,members})=>`<section class="roster"><h2>Năm ${year}</h2><ul>${members.map(([name,,role,campus])=>`<li><h3>${esc(name)}</h3><span>${esc(role)}</span><small>${esc(campus)}</small></li>`).join('')}</ul></section>`)
 return page('Cộng tác viên thư viện',`<div class="volunteer-intro"><div><p class="intro">Cùng thủ thư sắp xếp học liệu, hướng dẫn tân sinh viên và tổ chức các hoạt động khuyến đọc tại ba cơ sở.</p>
 ${more('lien-he','Liên hệ đăng ký')}${contactLinks()}</div><img src="assets/cs1.jpg" alt="Không gian phòng đọc ở cơ sở Võ Oanh"></div>
 <p class="hint">Danh sách minh họa dùng tên ẩn danh. Thông tin liên hệ chung của thư viện được dùng cho cả ba cơ sở.</p>${years.join('')}`,'Giới thiệu','gioi-thieu')
}
function bookDisplay(items){
 return `<div class="book-display" aria-hidden="true">${items.map(cover).join('')}</div>`
}
function libraryResources(){
 const formats=[['Sách in','sach-moi',featuredBooks[0],1],['Giáo trình số','thu-vien-so?type=2',digitalBooks.find(b=>b.type===2),2],['Luận văn','tra-cuu?type=3',digitalBooks.find(b=>b.type===3),3],['Tạp chí','tra-cuu?type=4',digitalBooks.find(b=>b.type===4),4]]
 const descriptions={'tra-cuu':'Tìm nhanh sách in, giáo trình và luận văn','thu-vien-so':'Đọc giáo trình, luận văn và tạp chí trực tuyến','co-so-du-lieu':'Tra cứu bài báo và cơ sở dữ liệu học thuật','tai-nguyen-mo':'Kho học liệu và tạp chí truy cập tự do'}
 return page('Tài nguyên thư viện',`<div class="resource-index"><div class="book-display format-cards">${formats.map(([name,path,book,type])=>link(path,`${cover(book)}<strong>${name}</strong><small>${books.filter(b=>b.type===type).length} tài liệu</small>`,'format-card')).join('')}</div>
 <div class="source-links">${resourceLinks.filter(([,path])=>path!=='sach-moi').map(([name,path])=>link(path,`${ic(menuIcons[path],22)}<span><strong>${name}</strong><small>${descriptions[path]}</small></span>${ic('ArrowRight',18)}`,'source-card')).join('')}</div></div>
 <section class="band">${heading('Tra cứu theo chủ đề')}${topicIndex()}</section>${communityList()}`)
}
function savedIntro(){
 const picks=featuredBooks.slice(0,3).map(b=>link(bookUrl(b),cover(b)+`<span>${esc(b.title.split(' : ')[0])}</span>`))
 return empty('Chưa có tài liệu đã lưu. Chọn dấu trang cạnh tên sách hoặc “Lưu tài liệu” khi xem chi tiết.','tra-cuu','Tra cứu tài liệu','Bookmark')+
  `<section class="saved-picks"><h2>Gợi ý từ thư viện</h2><div>${picks.join('')}</div></section>`
}
function placeholderPage(title,parentTitle,parentRoute,intro,links){
 return page(title,`<div class="pending-box"><span class="icon-badge">${ic('InfoCircle',20)}</span><div><p class="intro">${intro}</p><p class="hint">Trang này đang chờ cập nhật nội dung từ Trung tâm Thông tin – Thư viện (giữ nguyên cấu trúc mục từ trang gốc LIC).</p></div></div>${linksList(links)}`,parentTitle,parentRoute)
}
function contact(){
 return page('Liên hệ thư viện',`<div class="columns"><section><h2>Trung tâm Thông tin – Thư viện</h2><p>Trường Đại học Giao thông vận tải TP.HCM</p><p>${ic('Phone')} <a href="tel:${siteInfo.phoneHref}">${siteInfo.phone}</a> <small>(Liên hệ chung)</small><br>${ic('Phone')} <a href="tel:${siteInfo.supportPhoneHref}">${siteInfo.supportPhone}</a> <small>(Hỗ trợ nghiệp vụ · chờ xác nhận)</small><br>${ic('Envelope')} <a href="mailto:${siteInfo.email}">${siteInfo.email}</a></p><div class="contact-networks">${ext(siteInfo.supportUrl,'Cổng hỗ trợ trực tuyến UTH')}<a target="_blank" rel="noopener" href="https://${siteInfo.facebookUrl}">${bi('facebook',17)}<span>Facebook UTH</span></a><a target="_blank" rel="noopener" href="https://${siteInfo.youtubeUrl}">${bi('youtube',18)}<span>YouTube UTH</span></a></div>${linksList(campuses.map((c,i)=>[c.name,'co-so/'+i,c.address]))}</section>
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
 if(route==='da-luu')return page('Tài liệu đã lưu',state.saved.length?'<h2 class="sr">Danh sách tài liệu</h2>'+grid(state.saved.map(i=>bookCard(bookById.get(i))),'catalogue'):savedIntro())
 if(route==='tai-nguyen')return libraryResources()
 if(route==='dich-vu'){
  const service=k=>[guides[k][0],k,guides[k][1]]
  const items=guideGroups.services.map(service)
  items.splice(1,0,['Đặt phòng học','dat-phong','Chọn cơ sở, ngày và khung giờ học nhóm (mô phỏng).'])
  items.push(['Dịch vụ CNTT','cntt','Tài khoản, đào tạo trực tuyến, Turnitin và phòng lab.'],['Hướng dẫn sử dụng','huong-dan','Tìm nhanh hướng dẫn bằng PDF và video.'])
  return page('Dịch vụ thư viện',heading('Dành cho bạn đọc')+linksList(items)+`<section class="band"><h2>Nghiệp vụ thư viện và xuất bản</h2>${linksList(guideGroups.professional.map(service))}</section>`)
 }
 if(route==='huong-dan'){
  const groups=[...new Set(guideDocs.map(d=>d.group))]
  return page('Hướng dẫn sử dụng',`<div class="guide-start">${guideLinks.map(([title,url])=>more(url,title)).join('')}</div>`+groups.map(g=>`<section class="band guide-group"><h2>${g}</h2>${guideDocList(guideDocs.filter(d=>d.group===g))}</section>`).join('')+`<section class="band"><h2>Hướng dẫn thao tác theo dịch vụ</h2>${linksList(guideGroups.library.map(k=>[guides[k][0],k,guides[k][1]]))}</section>`)
 }
 if(route==='cntt'){
  const items=guideGroups.it.map(k=>[guides[k][0],k,guides[k][1]])
  return page('Dịch vụ CNTT',`<p class="intro">Chọn dịch vụ công nghệ thông tin để xem hướng dẫn theo nhóm người dùng.</p>`+linksList(items))
 }
 if(route==='cong-tac-vien')return volunteersPage()
 if(route==='ho-tro-nghiep-vu')return placeholderPage('Hỗ trợ nghiệp vụ','Hỗ trợ bạn đọc','ho-tro','Kênh tiếp nhận câu hỏi nghiệp vụ thư viện, biên mục và phát triển tài nguyên.',[['Hỗ trợ bạn đọc','ho-tro'],['Nghiệp vụ thư viện','nghiep-vu'],['Liên hệ thư viện','lien-he']])
 if(route==='ho-tro-tu-van')return placeholderPage('Hỗ trợ tư vấn','Hỗ trợ bạn đọc','ho-tro','Kênh tư vấn tra cứu tài liệu, trích dẫn và sử dụng cơ sở dữ liệu cho bạn đọc.',[['Hỗ trợ bạn đọc','ho-tro'],['Hướng dẫn sử dụng','huong-dan'],['Liên hệ thư viện','lien-he']])
 if(route==='quan-tri-he-thong-thong-tin')return placeholderPage('Quản trị hệ thống thông tin','Dịch vụ CNTT','cntt','Quản trị hệ thống website thông tin, quản lý và đào tạo trực tuyến của nhà trường.',[['Dịch vụ CNTT','cntt'],['Quản trị tài khoản','quan-tri'],['Quản trị website và cơ sở dữ liệu','du-lieu']])
 if(route==='lap-trinh-phan-mem')return page('Lập trình phần mềm',`<p class="intro">Phát triển và nâng cấp các hệ thống phần mềm phục vụ đào tạo, quản lý và người học tại UTH.</p><div class="unit-list"><div><h3>Thiết kế website</h3><p>Cập nhật cổng thông tin khoa, viện, phòng ban theo nhận diện và chuẩn truy cập hiện đại.</p></div><div><h3>Ứng dụng quản lý</h3><p>Xây dựng các công cụ nội bộ hỗ trợ công tác quản trị và đào tạo của trường.</p></div><div><h3>Ứng dụng di động</h3><p>Mở rộng tiện ích tra cứu và thông báo trên thiết bị di động cho sinh viên và giảng viên.</p></div></div><div class="links-inline">${ext(siteInfo.supportUrl,'Gửi yêu cầu qua Cổng hỗ trợ UTH')}${link('cntt','Xem tất cả dịch vụ CNTT','more')}</div>`,'Dịch vụ CNTT','cntt')
 if(route==='thu-vien-dien-tu')return page('Thư viện điện tử',`<div class="digital-sources"><div class="source-links">
 ${ext('opacthuvien.ut.edu.vn/opac/','OPAC UTH')}<p>Tra cứu sách in và số bản hiện có.</p>
 ${ext('thuvienso.ut.edu.vn/home','Thư viện số DSpace')}<p>Giáo trình, luận văn và tạp chí của UTH.</p>
 ${ext('stinet.gov.vn/','STINET')}<p>Thông tin khoa học và công nghệ TP.HCM.</p></div>
 ${bookDisplay(digitalBooks.filter(b=>b.type===2).slice(0,3))}</div><section class="band"><h2>Các bước mượn – trả sách</h2><dl class="timeline"><div><dt>01</dt><dd>Đăng ký hoặc xuất trình thẻ thư viện / thẻ sinh viên.</dd></div><div><dt>02</dt><dd>Tra cứu sách và tài liệu trên OPAC UTH.</dd></div><div><dt>03</dt><dd>Đăng ký mượn trực tuyến hoặc tại quầy thủ thư các cơ sở.</dd></div><div><dt>04</dt><dd>Trả sách tại quầy thư viện trước hạn quy định.</dd></div></dl><p class="hint">${siteInfo.policyNote}</p>${linksList([['Nội quy thư viện','noi-quy'],['Cơ sở & giờ mở cửa','co-so']])}</section>`,'Dịch vụ CNTT','cntt')
 if(Object.hasOwn(guides,route))return guide(route)
 if(route==='gioi-thieu')return page('Trung tâm Thông tin – Thư viện',`<div class="columns"><article class="prose"><p class="intro">Trung tâm Thông tin – Thư viện được thành lập năm 2021 theo Quyết định 856/QĐ-ĐHGTVT trên cơ sở sáp nhập Thư viện và Trung tâm Dữ liệu và CNTT.</p><p>Đơn vị phục vụ sinh viên, giảng viên và nhà nghiên cứu tại ba cơ sở của Trường Đại học Giao thông vận tải TP.HCM.</p><div class="links-inline">${ext('ut.edu.vn','Trang chủ UTH')}${ext(siteInfo.sources.center,'Trang giới thiệu trên LIC')}</div></article><img class="wide" src="assets/cs2.jpg" alt="Phòng đọc UTH"></div><section class="band"><h2>Chức năng các bộ phận</h2><div class="unit-list">${centerUnits.map(([t,d])=>`<div><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></section><section class="band"><h2>Liên hệ công vụ</h2><p>${ic('Phone')} <a href="tel:${siteInfo.phoneHref}">${siteInfo.phone}</a> · ${ic('Envelope')} <a href="mailto:${siteInfo.email}">${siteInfo.email}</a> · ${ext(siteInfo.supportUrl,'Cổng hỗ trợ UTH')}</p><p class="hint">Danh sách nhân sự cá nhân và cộng tác viên thật chỉ công bố sau khi được nhà trường phê duyệt.</p></section>${partnersBand()}<section class="band">${linksList(aboutLinks.concat([['Liên hệ','lien-he']]))}</section>`)
 if(route==='ho-tro')return page('Hỗ trợ bạn đọc',`<section class="support-desk"><h2>Tra cứu & mượn trả</h2>
 <p>Hỏi thủ thư tại quầy hoặc gọi</p><a class="desk-number" href="tel:${siteInfo.supportPhoneHref}">${siteInfo.supportPhone}</a>
 <div><a href="mailto:${siteInfo.email}">${ic('Envelope',18)}${siteInfo.email}</a><span>Số chung <a href="tel:${siteInfo.phoneHref}">${siteInfo.phone}</a></span></div></section>
 <div class="columns support-channels"><section><h2>Sinh viên, giảng viên, viên chức</h2><p>Hỗ trợ tài khoản, đào tạo trực tuyến và Turnitin.</p><div class="links-inline">${ext(siteInfo.supportUrl,'Cổng hỗ trợ UTH')}${ext(siteInfo.coursesUrl,'Hệ thống đào tạo trực tuyến')}</div></section>
 <section><h2>Bạn đọc ngoài trường</h2><p>Liên hệ văn phòng Trung tâm tại cơ sở gần bạn.</p>${more('co-so','Xem địa chỉ các cơ sở')}</section></div>
 <div class="columns support-faq"><section><h2>Câu hỏi thường gặp</h2>${[['Tìm sách theo tên tác giả như thế nào?','Chọn “Tác giả” ở đầu thanh tìm kiếm rồi nhập họ tên. Bạn có thể gõ không dấu.'],['Tôi có thể gia hạn sách ở đâu?','Mở Tài khoản, tìm sách đang mượn và chọn Gia hạn. '+siteInfo.policyNote],['Làm sao để xem tài liệu số?','Chọn tài liệu rồi nhấn “Mở tại Thư viện số”. Một số tệp yêu cầu đăng nhập bằng tài khoản UTH.'],['Tôi muốn thay đổi lịch đặt phòng?','Vào mục Lịch phòng học trong Tài khoản, hủy khung giờ cũ rồi chọn lịch mới.']].map(([t,a])=>`<details class="faq"><summary>${t}${ic('ChevronDown')}</summary><p>${a}</p></details>`).join('')}</section><aside><h2>Cần hỗ trợ thêm?</h2>${linksList([['Liên hệ thư viện','lien-he'],['Hướng dẫn sử dụng','huong-dan'],['Dịch vụ CNTT','cntt'],['Dịch vụ quét trùng lặp','kiem-tra']])}</aside></div>`)
 return page('Không tìm thấy trang',more('','Trở về trang chủ'))
}



