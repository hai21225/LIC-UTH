const fs = require('node:fs')
const vm = require('node:vm')
const assert = require('node:assert/strict')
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
 for(const [,img] of html.matchAll(/src="(assets\/[^"]+)"/g))assert(fs.existsSync(img),img)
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
vm.runInContext('state.saved=[7,27291];state.holds=[27290]',sandbox)
assert(page('da-luu').includes('Introducing Python') && page('da-luu').includes('sach/27291'))
assert(page('tai-khoan').includes('cancel:27290'))
assert(vm.runInContext('books.every(b=>b.opac||b.source) && bookById.size===books.length+demoBooks.length',sandbox))
for(const b of vm.runInContext('digitalBooks',sandbox)){
 const detail=page('sach/'+b.id)
 assert(b.source.startsWith('thuvienso.ut.edu.vn/items/'))
 assert(detail.includes('https://'+b.source) && detail.includes('assets/books/'+b.img+'.jpg'))
 assert(!/Đọc thử|minh họa|Đặt mượn sách/.test(detail))
 assert(page('thu-vien-so?field=4&q='+b.code).includes('1 tài liệu'))
}
for(const [path,list] of [['tin-tuc','stories'],['thong-bao','notices']]){
 const entries=vm.runInContext(list,sandbox)
 assert.equal(entries.length,path==='tin-tuc'?5:7)
 assert.equal(new Set(entries.map(e=>e.source)).size,entries.length)
 entries.forEach((entry,i)=>{
  const detail=page(path+'/'+i)
  assert(/^(lic\.)?ut\.edu\.vn\//.test(entry.source))
  assert(detail.includes('https://'+entry.source) && detail.includes(entry.date))
  if(entry.archive)assert(detail.includes('Tin lưu trữ'))
  if(entry.pdf){
   assert(/^lic\.ut\.edu\.vn\/wp-content\/uploads\/.+\.pdf$/.test(entry.pdf))
   assert(detail.includes('https://'+entry.pdf))
  }
  if(entry.img)assert(entry.alt && detail.includes('alt="'+entry.alt+'"'))
  const sidebar=detail.split('<aside class="related">')[1].split('</aside>')[0]
  assert(!sidebar.includes('#/'+path+'/'+i+'"'))
  assert.equal((sidebar.match(/class="next-story"/g)||[]).length,3)
  assert(page(path).includes('#/'+path+'/'+i))
  assert.equal(page('').includes('#/'+path+'/'+i),i<3)
 })
}
const archive=page('thong-bao')
assert(archive.includes('<h2>Thư viện UTH</h2>') && archive.includes('<h2>Thông báo của trường</h2>'))
assert.equal((archive.match(/class="notice"/g)||[]).length,7)
assert.equal((page('tin-tuc').match(/class="notice"/g)||[]).length,3)
assert(page('ho-tro').includes('Mở tại Thư viện số'))
console.log('Passed:',routes.size,'pages,',paths.size,'URLs. Local images and catalogue filters verified.')

