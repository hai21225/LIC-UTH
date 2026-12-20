import fs from 'node:fs'
const names = 'ArrowLeft ArrowRight ArrowUpRight ChevronLeft ChevronRight ChevronDown ChevronUp Sliders BookOpen Bookmark BookmarkCheck Search User UserCircle Menu Clock ClockCircle Location CalendarDays CalendarCheck Headphones Envelope Phone Laptop Monitor Database Library Teacher DocumentText Book Book2 BookSaved BookBookmark Building Users People Globe Filter Grid X Notebook Clipboard Eye Link Bell InfoCircle'.split(' ')
const glyphs = {}
for (const name of names) {
  const {default:icon} = await import('./node_modules/reicon/icons/'+name+'.js')
  glyphs[name]=icon.toSvg({attrs:{'aria-hidden':'true'}})
}
fs.writeFileSync('assets/icons.js','// Reicon (MIT)\nconst glyphs='+JSON.stringify(glyphs))
const styles=[]
for(const folder of ['@fontsource-variable/source-serif-4','@fontsource/be-vietnam-pro']){
 const src='node_modules/'+folder+'/'
 fs.copyFileSync(src+'LICENSE','assets/fonts/'+folder.split('/')[1]+'.txt')
 for(const weight of folder.includes('variable')?['wght','wght-italic']:[400,500,600,700]){
  const blocks=fs.readFileSync(src+weight+'.css','utf8').split('/* ').slice(1)
  for(const block of blocks.filter(b=>/-latin-|-vietnamese-/.test(b))){
   const file=block.match(/files\/([\w-]+\.woff2)/)[1]
   fs.copyFileSync(src+'files/'+file,'assets/fonts/'+file)
   styles.push('@font-face'+block.split('@font-face')[1].replace(/src:.*;/,'src:url(./'+file+') format("woff2");'))
  }
 }
}
fs.writeFileSync('assets/fonts/styles.css',styles.join('\n'))
