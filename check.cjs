const fs = require('node:fs')
const vm = require('node:vm')
const path = require('node:path')
const assert = require('node:assert/strict')
function listAssets(dir){
 const out=[]
 for(const e of fs.readdirSync(dir,{withFileTypes:true})){
  const p=path.posix.join(dir,e.name)
  if(e.isDirectory())out.push(...listAssets(p))
  else out.push(p)
 }
 return out
}
const assetFiles=new Set(listAssets('assets'))
const src=['assets/icons.js','data.js','pages.js','app.js'].map(name=>fs.readFileSync(name,'utf8')).join('\n')
const classes=new Set()
const sandbox = {URLSearchParams,console,localStorage:{getItem:()=>null},window:{addEventListener(){},scrollTo(){},scrollY:0},location:{hash:''},document:{addEventListener(){},body:{classList:{remove(){},toggle(k,on){if(on)classes.add(k);else classes.delete(k)}}},querySelector(k){return k==='#booking'?null:{close(){},focus(){},textContent:''}}}}
vm.createContext(sandbox)
vm.runInContext(src,sandbox)
function page(path){
 sandbox.location.hash='#/'+path
 return vm.runInContext('render(); utility()+header()+renderPage()+footer()',sandbox)
}
for(const y of [0,80,400,0]){
 sandbox.window.scrollY=y
 vm.runInContext('updateScroll()',sandbox)
 assert.equal(classes.has('pinned'),y>36)
 assert.equal(classes.has('show-top'),y>260)
}
assert(page('').includes('aria-label="Lên đầu trang"'))
const paths=new Set(['','tra-cuu',...vm.runInContext('[...bookById.keys()].map(i=>"sach/"+i)',sandbox)])
const routes=new Set()
for(const path of paths){
 const html=page(path)
 assert.equal((html.match(/<h1>/g)||[]).length,1,path)
 assert(!/Không tìm thấy trang|undefined|NaN/.test(html),path)
 for(const [,url] of html.matchAll(/href="#\/([^"]*)"/g))paths.add(url.replaceAll('&amp;','&'))
 for(const [,img] of html.matchAll(/src="(assets\/[^"]+)"/g))assert(assetFiles.has(img),'missing/case: '+img)
 routes.add(path.split('?')[0])
}
assert(page('tra-cuu?q=logistics').includes('7 tài liệu'))
assert(page('tra-cuu?q=quan+tri+logistics&type=1').includes('sach/27290'))
assert(page('tra-cuu?q=khongcota ilieu').includes('Không tìm thấy tài liệu'))
assert(!page('tra-cuu?q=%3Cimg%3E').includes('<img>'))
assert(page('thu-vien-so').includes('16 tài liệu'))
assert(page('thu-vien-so?type=2').includes('8 tài liệu'))
for(const type of [3,4])assert(page('thu-vien-so?type='+type).includes('4 tài liệu'))
assert(page('thu-vien-so?field=2&q=le+van+quoc+anh').includes('sach/3869'))
assert(page('thu-vien-so?type=4&q=container').includes('sach/6217'))
assert(page('tra-cuu?year=2026&field=2&q=dinh+gia+huy').includes('sach/27291'))
assert(page('tra-cuu?field=4&q=27290').includes('1 tài liệu'))
assert(page('tra-cuu?available=on').includes('23 tài liệu'))
assert(page('sach/27265').includes('Hết sách'))
assert(page('sach-moi').includes('24 tài liệu'))
assert.equal(page('').match(/assets\/books\/opac-/g).length,4)
assert(vm.runInContext('new Set(featuredBooks).size===24 && books.every(b=>b.type!==1 || b.opac)',sandbox))
for(const b of vm.runInContext('printBooks',sandbox)){
 const detail=page('sach/'+b.id)
 assert(page('tra-cuu?field=4&q='+b.id).includes('1 tài liệu'))
 assert(detail.includes('ODetail.aspx?intItemId='+b.id+'&amp;searchWord='))
 assert(detail.includes('assets/books/opac-'+b.id+'.jpg'))
 assert(b.qty>=0 && b.qty<=b.total && b.pages>0 && b.author && b.publisher && b.ddc && b.stock)
}
assert(page('da-luu').includes('Chưa có tài liệu đã lưu'))
vm.runInContext('state.saved=[7,27291];state.holds=[27290]',sandbox)
assert(page('da-luu').includes('sach/27291?from=da-luu'))
assert(page('sach/27291?from=da-luu').includes('href="#/da-luu">Tài liệu đã lưu'))
assert(page('da-luu').includes('Introducing Python') && page('da-luu').includes('sach/27291'))
assert(page('tai-khoan').includes('cancel:27290'))
assert(vm.runInContext('books.every(b=>b.opac||b.source) && bookById.size===books.length+demoBooks.length',sandbox))
for(const b of vm.runInContext('digitalBooks',sandbox)){
 page('sach/'+b.id)
 const detail=vm.runInContext('renderPage()',sandbox)
 assert(b.source.startsWith('thuvienso.ut.edu.vn/items/'))
 assert(detail.includes('https://'+b.source) && detail.includes('assets/books/'+b.img+'.jpg'))
 assert(!/Đọc thử|minh họa|Đặt mượn sách/.test(detail))
 assert(page('thu-vien-so?field=4&q='+b.code).includes('1 tài liệu'))
}
for(const [path,list] of [['tin-tuc','stories'],['thong-bao','notices']]){
 const entries=vm.runInContext(list,sandbox)
 assert.equal(entries.length,path==='tin-tuc'?5:7)
 assert.equal(new Set(entries.map(e=>e.source)).size,entries.length)
 assert.equal(new Set(entries.map(e=>e.id)).size,entries.length)
 entries.forEach((entry,i)=>{
  assert.equal(entry.legacyId,i)
  const bySlug=page(path+'/'+entry.id)
  const byLegacy=page(path+'/'+entry.legacyId)
  assert.equal(bySlug,byLegacy,path+'/'+entry.id)
  assert(/^(lic\.)?ut\.edu\.vn\//.test(entry.source))
  assert(bySlug.includes('https://'+entry.source) && bySlug.includes(entry.date))
  if(entry.archive)assert(bySlug.includes('Tin lưu trữ'))
  if(entry.pdf){
   assert(/^lic\.ut\.edu\.vn\/wp-content\/uploads\/.+\.pdf$/.test(entry.pdf))
   assert(bySlug.includes('https://'+entry.pdf))
  }
  if(entry.img)assert(entry.alt && bySlug.includes('alt="'+entry.alt+'"'))
  const sidebar=bySlug.split('<aside class="related">')[1].split('</aside>')[0]
  assert(!sidebar.includes('#/'+path+'/'+entry.id+'"'))
  assert.equal((sidebar.match(/class="next-story"/g)||[]).length,3)
  assert(page(path).includes('#/'+path+'/'+entry.id))
  assert.equal(page('').includes('#/'+path+'/'+entry.id),i<3)
 })
}
const archive=page('thong-bao')
assert(archive.includes('<h2>Thư viện UTH</h2>') && archive.includes('<h2>Thông báo của trường</h2>'))
assert.equal((archive.match(/class="notice"/g)||[]).length,7)
assert.equal((page('tin-tuc').match(/class="notice"/g)||[]).length,3)
assert(page('thong-bao?year=2025').includes('2 thông báo phù hợp'))
assert(page('tin-tuc?q=olympic').includes('1 bài viết phù hợp'))
assert(page('thong-bao/5').includes('đã kết thúc') && page('thong-bao/4').includes('mượn liên thư viện'))
// Đợt 1: external catalogue links, preserved filters, 8 guides, Turnitin, shared campus/policy data
const emptyRes=page('tra-cuu?q=khongcotailieu')
assert(emptyRes.includes('opacthuvien.ut.edu.vn/opac/Oshow.aspx?rdSearchOption=0&amp;txtSearch=khongcotailieu'))
assert(emptyRes.includes('thuvienso.ut.edu.vn/search?query=khongcotailieu'))
for(const [query,book] of [['tra-cuu?q=logistics&type=1',27290],['thu-vien-so?type=2&q=kien+truc',3869]]){
 const dest='sach/'+book+'?from='+encodeURIComponent(query)
 assert(page(query).includes('#/'+dest))
 assert(page(dest).includes('#/'+query.replaceAll('&','&amp;')))
}
assert(!page('sach/27290').includes('Quay lại kết quả'))
assert(page('tra-cuu?type=3&q=27290').includes('Bỏ lọc Luận văn'))
assert(page('tra-cuu?type=3&q=27290').includes('#/tra-cuu?q=27290'))
const quickResult=page('tra-cuu?q=27290')
assert(quickResult.includes('data-op="save:27290"') && quickResult.includes('Còn 50 bản') && quickResult.includes('Sách in · 2026'))
assert(page('tra-cuu?q=27265').includes('Hết sách'))
assert(page('dat-phong?campus=1').includes('assets/cs2.jpg'))
const guidesHtml=page('huong-dan')
const servicesHtml=page('dich-vu')
assert(!servicesHtml.includes('2024.10.16_HD-khai-thac-tai-lieu-tren-OPAC.pdf'))
for(const d of vm.runInContext('guideDocs',sandbox)){
 assert(guidesHtml.includes('https://'+d.url),d.url)
}
const turnitin=page('kiem-tra')
assert(turnitin.includes('Turnitin') && turnitin.includes('https://courses.ut.edu.vn/') && turnitin.includes('https://support.ut.edu.vn/'))
for(const i of [0,1,2]){
 const bHtml=page('co-so/'+i)
 assert.equal((bHtml.match(/Lịch minh họa/g)||[]).length,1,'co-so/'+i)
 assert(bHtml.includes('Xem bản đồ') && bHtml.includes('Quầy và khu phục vụ'))
 const bText=bHtml.replace(/<svg[\s\S]*?<\/svg>/g,'')
 assert(!/\b(261|84|322)\b|40 máy|22 máy|27 máy/.test(bText),'unconfirmed seat/pc count in co-so/'+i)
}
// Đợt 2: 6 DSpace communities, grouped open resources, history, center units
const dsHtml=page('thu-vien-so')
for(const [,url] of vm.runInContext('dspaceCommunities',sandbox)){
 assert(dsHtml.includes('https://'+url),url)
}
const openHtml=page('tai-nguyen-mo')
assert(openHtml.includes('<h2>Nguồn tiếng Việt</h2>') && openHtml.includes('<h2>Nguồn ngoại văn</h2>'))
for(const r of vm.runInContext('openResources',sandbox)){
 assert(openHtml.includes('https://'+r.url),r.url)
}
for(const bad of ['thuvienpdf.com','nhasachmienphi.com','sachvui.vn','tailieuxanh.com','voer.edu.vn','sachweb.com']){
 assert(!openHtml.includes(bad),bad)
}
const histHtml=page('lich-su')
assert(histHtml.includes('1991') && histHtml.includes('2021') && histHtml.includes('856/QĐ-ĐHGTVT'))
const aboutHtml=page('gioi-thieu')
assert(aboutHtml.includes('Bộ phận Thư viện & Học liệu') && aboutHtml.includes('Bộ phận Hạ tầng & Dịch vụ CNTT'))
assert(!/0359039034|0945 789 894|0355159459|0989\.720\.549/.test(aboutHtml))
assert(page('').includes('shortcut'))
assert.equal((page('').match(/class="notice"/g)||[]).length,3)
assert.equal((page('').match(/class="story"/g)||[]).length,3)
assert(page('ho-tro').includes('Mở tại Thư viện số'))
for(const r of ['','tra-cuu','gioi-thieu','cong-tac-vien']){
 const h=page(r)
 assert(h.includes('href="tel:02835126169"'),r)
 assert.equal((h.match(/class="fab-support"/g)||[]).length,1,r)
 assert(h.includes('class="fab-support" target="_blank" rel="noopener" href="https://support.ut.edu.vn/"'),r)
}
const homeHtml=page('')
assert(homeHtml.includes('assets/LOGOLIC.png') && !homeHtml.includes('uth-full.png'))
const top=vm.runInContext('utility()+header()',sandbox)
const bottom=vm.runInContext('footer()',sandbox)
assert(top.includes('(028) 35.126.169') && top.includes('mailto:lic@ut.edu.vn') && top.includes('Số 2, đường Võ Oanh'))
assert(!/Giờ mở cửa|Hỗ trợ bạn đọc|Cổng UTH/i.test(top))
assert.deepEqual([...top.matchAll(/class="navgroup [^"]*"><(?:button|a)[^>]*>([^<]+)/g)].map(m=>m[1]),[
 'Trang chủ','Tài nguyên','Dịch vụ','Tin tức','Giới thiệu','Liên hệ'
])
assert(top.includes('class="saved" href="#/da-luu"') && top.includes('class="account" href="#/tai-khoan"'))
assert(bottom.includes('Về chúng tôi') && bottom.includes('Copyright © 2022. Bản quyền thuộc về UTH'))
assert(bottom.includes('Bản thiết kế minh họa trang thư viện · Website chính thức của trường tại') && bottom.includes('href="https://lic.ut.edu.vn/"'))
assert(bottom.includes('112032271545859/') && !/youtube|Hỗ trợ bạn đọc|>Cổng hỗ trợ UTH|Bản thử nghiệm/i.test(bottom))
assert.equal((bottom.match(/Cơ sở \d:/g)||[]).length,3)
assert.equal((homeHtml.match(/class="campus-card"/g)||[]).length,3)
assert.equal((bottom.match(/class="social-btn"/g)||[]).length,3)
for(const [name,,logo] of vm.runInContext('partners',sandbox)){
 assert(fs.existsSync('assets/'+logo),'assets/'+logo)
 assert(homeHtml.includes('assets/'+logo) && page('gioi-thieu').includes('assets/'+logo),name)
}
for(const r of ['ho-tro-nghiep-vu','ho-tro-tu-van','lap-trinh-phan-mem','thu-vien-dien-tu','quan-tri-he-thong-thong-tin']){
 const h=page(r)
 assert.equal((h.match(/<h1>/g)||[]).length,1,r)
 assert(!/Không tìm thấy trang|undefined|NaN/.test(h),r)
}
const contactHtml=page('lien-he')
assert(contactHtml.includes('https://www.facebook.com/') && contactHtml.includes('https://www.youtube.com/'))
assert(contactHtml.includes('M13.5 21v-8.2') && contactHtml.includes('M21.6 7.2'))
const volHtml=page('cong-tac-vien')
for(const g of vm.runInContext('volunteerYears',sandbox)){
 assert(volHtml.includes('<h2>Năm '+g.year+'</h2>'),g.year)
 for(const [name] of g.members)assert(volHtml.includes(name),name)
}
assert.equal((volHtml.match(/class="volunteer-contacts"/g)||[]).length,12)
assert(!volHtml.split('<h2>Năm ')[1].includes('<img'))
for(const r of ['gioi-thieu','dich-vu','tai-nguyen','co-so-du-lieu','tai-nguyen-mo']){
 const h=page(r)
 assert(h.includes('class="icon-badge"') && !h.includes('undefined'),r)
}
// Linux case-sensitive asset check for index.html and font CSS, plus Vercel config and #main fallback
const indexHtml=fs.readFileSync('index.html','utf8')
for(const [,ref] of indexHtml.matchAll(/(?:href|src)="\.\/([^"]+)"/g)){
 assert(ref.startsWith('assets/')?assetFiles.has(ref):fs.existsSync(ref),'index ref: '+ref)
}
const fontCss=fs.readFileSync('assets/fonts/styles.css','utf8')
for(const [,file] of fontCss.matchAll(/url\(\.\/([^)]+)\)/g)){
 assert(assetFiles.has('assets/fonts/'+file),'font missing/case: '+file)
}
const vercelCfg=JSON.parse(fs.readFileSync('vercel.json','utf8'))
assert(vercelCfg.outputDirectory==='.')
assert(Array.isArray(vercelCfg.redirects) && !vercelCfg.redirects.some(r=>r.source==='/'||new RegExp('^'+r.source.replace(':path','')+'$').test('/')))
sandbox.location.hash='#main'
const mainFallback=vm.runInContext('render(); utility()+header()+renderPage()+footer()',sandbox)
assert(mainFallback.includes('<h1>Tra cứu tài liệu</h1>') && !mainFallback.includes('Không tìm thấy trang'))
console.log('Passed:',routes.size,'pages,',paths.size,'URLs. Local images and catalogue filters verified.')

