import fs from 'node:fs'
import {createHash} from 'node:crypto'
import {createRequire} from 'node:module'
import {pathToFileURL} from 'node:url'
import MarkdownIt from 'markdown-it'
import {parse} from 'yaml'

const read = f => fs.readFileSync(f,'utf8')
const out = 'dist/bird/'
const root = 'src/content/posts/'
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const astroRequire = createRequire(import.meta.resolve('@astrojs/markdown-remark'))
const {createHighlighter} = await import(pathToFileURL(astroRequire.resolve('shiki')))
const hi = await createHighlighter({themes:['github-dark'],langs:['cpp','c','bash','makefile']})
const md = new MarkdownIt({html:false})
md.renderer.rules.fence = (tokens,i) => {
  const {info,content} = tokens[i]
  const name = info.trim().split(/\s+/)[0].toLowerCase()
  const lang = hi.getLoadedLanguages().includes(name) ? name : 'text'
  return '<div class="snippet"><div><span>'+esc(name.toUpperCase())+'</span><button class="copy">复制代码</button></div>'+hi.codeToHtml(content,{lang,theme:'github-dark'})+'</div>'
}
const groups = {}, notes = [], pages = {}
for (const section of read(root+'acm-index.md').split(/^## /m).slice(1)) {
  for(const [,slug] of section.matchAll(/\/posts\/([\w-]+)\//g)) groups[slug]=section.split('\n')[0].trim()
}
for (const f of fs.readdirSync(root).filter(f=>f.endsWith('.md'))) {
  const id = f.slice(0,-3)
  const [,meta,raw] = read(root+f).match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/)
  const post = parse(meta)
  if(post.draft) continue
  if(id!=='learning-index') notes.push([id,post.title,post.category,String(post.published).slice(0,10),groups[id]||'',(post.tags||[]).join(' ')])
  pages[id] = md.render(raw.replace(/<!--[\s\S]*?-->/g,''))
    .replace(/&lt;a id=&quot;([\p{L}\d_-]+)&quot;&gt;&lt;\/a&gt;/gu,'<i id="$1"></i>')
    .replace(/href="#([^"]+)"/g,'href="#read/'+id+'/$1"')
    .replace(/href="\/posts\/([\w-]+)\/?(?:#([^"]+))?"/g,(_,slug,anchor)=>'href="#read/'+slug+(anchor?'/'+anchor:'')+'"')
    .replace(/href="https:/g,'target="_blank" rel="noopener" href="https:')
    .replaceAll('<table>','<div class="tablebox"><table>').replaceAll('</table>','</table></div>')
  if(!fs.existsSync('public/images/notes-first-purple.png')) pages[id]=pages[id].replace(/<img src="\/images\/notes-first-purple.png"[^>]+>/g,'<span class="emptyshot">原题截图暂缺</span>')
}
const preferred = ['linux-permissions','linux-debug','linux-make','linux-process']
const priority = id => preferred.includes(id)?preferred.indexOf(id):100
notes.sort((a,b)=>b[3].localeCompare(a[3])||priority(a[0])-priority(b[0]))
const categories = {'Linux':'linux-index','计算机网络':'network-index','ACM竞赛模板':'acm-index'}
for (const [category,index] of Object.entries(categories)) {
  const extra = notes.filter(([id,,cat])=>cat===category && !/-(keywords|index)$/.test(id) && !pages[index].includes('href="#read/'+id+'"'))
  if(extra.length) pages[index]+='<h2>更多笔记</h2><ul>'+extra.map(([id,title])=>'<li><a href="#read/'+id+'">'+esc(title)+'</a></li>').join('')+'</ul>'
}
let links=0
for(const [id,html] of Object.entries(pages))for(const [,slug,a] of html.matchAll(/href="#read\/([^"/]+)(?:\/([^"]+))?"/g)){
  links++
  if(!pages[slug]||a&&!pages[slug].includes('id="'+decodeURIComponent(a)+'"'))throw Error(id+' → '+slug+' #'+a)
}
const payload='const notes='+JSON.stringify(notes)+',pages='+JSON.stringify(pages)+';'
const template=read('reader/template.html')
const version=createHash('sha256').update(payload+template+read('reader/reader.js')+read('reader/reader.css')).digest('hex').slice(0,12)
fs.mkdirSync(out,{recursive:true})
for(const file of ['bird.webp','flock.webp','reader.js','reader.css'])fs.copyFileSync('reader/'+file,out+file)
fs.writeFileSync(out+'notes-'+version+'.js',payload)
const feed='<div id="post-list">'+Object.entries(categories).map(([name,id])=>'<a href="/posts/'+id+'/">'+name+'</a> ').join('')+'</div>'
function write(dir,title,body){
  fs.mkdirSync(dir,{recursive:true})
  fs.writeFileSync(dir+'index.html',template.replaceAll('VERSION',version).replace('TITLE_HERE',()=>esc(title)).replace('FALLBACK_HERE',()=>'<style>header,main,footer{display:none}article{margin:5% auto;padding:15px}</style><article><h1>'+esc(title)+'</h1>'+body+'</article>'))
}
write('dist/','Caged Bird — CagedBird404 的学习笔记',feed)
for(const [id,title] of notes)write('dist/posts/'+id+'/',title+' · Caged Bird',pages[id].replace(/href="#read\/([^"/]+)(?:\/([^"]+))?"/g,(_,slug,a)=>'href="/posts/'+slug+'/'+(a?'#'+a:'')+'"'))
console.log('Caged Bird',version,notes.length,'pages',links,'internal links')

