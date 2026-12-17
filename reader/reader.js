
const  $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],pad=n=>String(n).padStart(2,'0'),safe=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const small=matchMedia('(max-width:620px)'),reduce=matchMedia('(prefers-reduced-motion:reduce)')
function type(s,w=600,h=175){return `<svg class="big" viewBox="0 0 ${w} ${h}" role="img" aria-label="${s}"><text x="0" y="${h*.97}" font-size="${h*1.17}" textLength="${w}" lengthAdjust="spacingAndGlyphs">${s}</text></svg>`}
function title(){$('h1').innerHTML=type('CAGED BIRD',1350,small.matches?635:385)}
title();small.onchange=title;$$('[data-title]').forEach(a=>a.innerHTML=type(a.dataset.title,a.dataset.title==='LATEST'?430:660))
$('.heroBird').innerHTML='<svg viewBox="0 0 1536 1024"><defs><clipPath id="fluff"><path d="M0 1024V539H228L243 469 296 419 345 347 385 320 424 264 486 239 553 224 574 196 661 211 682 225 Q635 42 790 7L822 20Q663 42 698 239 L704 239Q741 91 881 65Q968 45 990 103Q955 66 888 79Q767 100 733 230L764 212 925 209 1016 277 1096 362 1185 456 1234 540H1536V1024Z"/></clipPath></defs><g class="birdbody"><image width="1536" height="1024" href="/bird/bird.webp" clip-path="url(#fluff)"/><path fill="white" d="M429 543C432 354 745 260 770 490L737 606 505 583Z M768 399Q830 200 994 320L1040 449 820 427Z"/><g fill="#fff" class="eyes"><path stroke="#0d0c0a" stroke-width="12" d="M453 533C459 448 553 366 648 378C720 384 770 479 746 552C711 654 620 683 531 654C472 635 442 582 453 533Z M779 411C771 330 843 274 919 300C1003 321 1061 441 1022 501C974 590 791 536 779 411Z"/><g class="pupil" fill="#080806"><ellipse cx="604" cy="521" rx="45" ry="39" transform="rotate(42 604 521)"/><ellipse cx="907" cy="421" rx="42" ry="35" transform="rotate(42 907 421)"/></g></g><path fill="#111" d="M839 662h5v5h-5z"/></g></svg>'
const hero=$('.heroBird')
let hopTimer
hero.onclick=()=>{hero.classList.add('happy');clearTimeout(hopTimer);hopTimer=setTimeout(()=>hero.classList.remove('happy'),800);let a=document.createElement('i');a.className='heart';a.innerText='♥';hero.append(a);setTimeout(()=>a.remove(),1100)}
function look(x,y){if(reduce.matches)return;let b=hero.getBoundingClientRect(),dx=x-(b.left+b.width*.5),dy=y-(b.top+b.width*.3),m=Math.max(105,Math.hypot(dx,dy));$('.pupil').style.transform='translate('+dx/m*74+'px,'+dy/m*68+'px)'}
document.addEventListener('pointermove',e=>look(e.clientX,e.clientY));document.addEventListener('pointerdown',e=>look(e.clientX,e.clientY));look(innerWidth*.75,0)
let rope=$('.hero .rope'),cord=$('#cord'),beak=$('.heroBird path[fill="#111"]')
function draw(ts){
if(dialog.open){requestAnimationFrame(draw);return}let mob=small.matches,b=beak.getBoundingClientRect(),a=rope.getBoundingClientRect(),x=(b.left+b.width*.68-a.left)*1440/a.width,y=(b.bottom-a.top-4)*821/a.height,d=reduce.matches?0:Math.sin(ts/620)*13
if(a.bottom>0)cord.setAttribute('d',mob?`M${x} ${y}q-18 18 0 37M${x} ${y}C${x+160} ${y+4} 700 710 942 615S595 565 745 680Q870 748 768 832`:`M${x} ${y}q-27 42 -7 72M${x} ${y}C${x+90} ${y+8} 723 ${790+d} 855 681C951 ${600+d} 720 675 838 743S1265 ${654+d} 1370 855`)
requestAnimationFrame(draw)}
rope.classList.remove('desktop');requestAnimationFrame(draw)
function chick(i){i=i===8?7:i<0?1:i;return '<span aria-hidden="true" class="mascot" style="--x:'+(i%4*100/3)+'%;--y:'+(i<4?5:89)+'%"></span>'}
$('.peek').innerHTML=chick(-1);$('.fly').innerHTML=chick(8)
const topics=[['ACM 竞赛','acm-index'],['Linux','linux-index'],['计算机网络','network-index'],['动态规划',/动态规划/],['数据结构',/数据结构/],['C++ 与 STL',/C\+\+基础|STL与/],['图论',/图论/],['数学与数论',/数学/]]
function topic(i){return `<button class="topic" data-topic="${i}">${chick(i)}<span class="tag">${topics[i][0]} ↗</span></button>`}
const track=$('.track'),strip=$('.strip'),N=topics.length
let pos=0,busy=false,start=null,drag=0,block=false
function render(){track.innerHTML=Array.from({length:5},(_,j)=>topic((pos+j+N-1)%N)).join('');track.style.transition='none';track.style.transform='translateX(calc(-100% / var(--n)))';$('.actions strong').innerText=pad(pos+1)+' / '+pad(N);$('.meter i').style.cssText='width:'+100/N+'%;transform:translateX('+pos*100+'%)';tabOrder()}
function tabOrder(){let n=Number(getComputedStyle(document.body).getPropertyValue('--n'));[...track.children].forEach((v,i)=>v.inert=!i||i>n)}
function step(v){if(busy)return;busy=true;track.style.transition=reduce.matches?'none':'transform .46s cubic-bezier(.24,.8,.24,1)';track.style.transform='translateX(calc('+(-100*(1+v))+'% / var(--n)))';pos=(pos+N+v)%N;setTimeout(()=>{render();busy=false},reduce.matches?5:480)}
render();window.addEventListener('resize',tabOrder);$$('.round').forEach((b,i)=>b.onclick=()=>step(i?1:-1))
strip.onpointerdown=e=>{if(busy)return;start=e.clientX;drag=0;block=false}
strip.onpointermove=e=>{if(start===null)return;drag=e.clientX-start;if(Math.abs(drag)>8){strip.setPointerCapture(e.pointerId);block=true;track.style.transform='translateX(calc(-100% / var(--n) + '+drag*.65+'px))'}}
strip.onpointerup=strip.onpointercancel=e=>{if(start!==null&&block)step(Math.abs(drag)>42?-Math.sign(drag):0);start=null;setTimeout(()=>block=false,80)}
const posts=notes.filter(r=>!/-index$|-keywords$/.test(r[0]))
const url=id=>'#read/'+id
function row(a,i){return `<a class="row" href="${url(a[0])}"><b>${pad(i+1)}</b><strong>${safe(a[1])}</strong><small>${a[3].replaceAll('-','.')}</small><em>↗</em></a>`}
$('#recent').innerHTML=posts.slice(0,4).map(row).join('')
const dialog=$('dialog'),pane=$('#pane')
function panel(key){
if(!dialog.open)dialog.showModal()
dialog.scrollTop=0
$('#back').textContent=key==='menu'?'← HOME':'← MENU'
$('#back').onclick=()=>key==='menu'?dialog.close():panel('menu')
if(key==='menu'){pane.innerHTML='<div class="navlist"><button data-open="topics">全部专题 <small>ALL TOPICS</small><span>↗</span></button><button data-open="search">搜索笔记 <small>SEARCH</small><span>↗</span></button><button data-open="latest">最新笔记 <small>LATEST</small><span>↓</span></button><a href="https://github.com/CagedBird404" target="_blank" rel="noopener">GitHub <small>@CagedBird404</small><span>↗</span></a></div>';return}
if(key==='latest'){dialog.close();$('.latest').scrollIntoView();return}
let all=key==='topics',q=typeof key==='number',base=q?posts.filter(a=>topics[key][1].test(a[4])):notes
if(q){$('#back').innerText='← 全部专题';$('#back').onclick=()=>panel('topics')}
pane.innerHTML='<div class="tools"><h2>'+(q?safe(topics[key][0]):type(all?'ALL TOPICS':'SEARCH',all?570:460))+'</h2><input type="search" placeholder="'+(all?'搜索专题':'搜索标题、分类或关键词')+'" aria-label="搜索"></div><div id="result"></div>'
let box=$('input'),res=$('#result')
function update(){let s=box.value.trim().toLowerCase(),data=all?topics.map((a,i)=>a[0].toLowerCase().includes(s)?topic(i):'').filter(Boolean):base.filter(a=>a.join(' ').toLowerCase().includes(s));res.className=all?'grid':'';res.innerHTML=!data.length?'<p class="hint">没有找到，换个关键词试试。</p>':all?data.join(''):'<p class="hint">'+data.length+' 篇笔记</p>'+data.map(row).join('')}
box.oninput=update;update();if(!all&&!q)box.focus()
}
const sectionName=['ACM 竞赛','Linux','计算机网络'],keys=['acm','linux','network']
const getGroup=id=>{const cat=notes.find(a=>a[0]===id)?.[2];return cat==='Linux'?1:cat==='计算机网络'?2:0}
let current='',historyStack=[]
const prevState=()=>({id:current,scroll:dialog.scrollTop,s:$('#pane input')?.value||''})
function bookmark(){history.replaceState({...history.state,view:prevState()},'')}
function show(route){
bookmark();let [,id,anchor]=route.split('/');const dest=route.startsWith('#read/')?'/posts/'+id+'/'+(anchor?'#'+anchor:''):'/'+route;history.pushState({own:true},'',dest);routeTo()
}
function routeTo(){
let h=location.hash.slice(1),v=history.state?.view
const post=location.pathname.split('/')[2];if(post&&pages[post]&&!/^(read\/|menu$|topics$|group\/|search$|latest$)/.test(h))h='read/'+post+'/'+h;
if(!h||['study','top','latest'].includes(h)){if(dialog.open)dialog.close();current='';document.title='Caged Bird — CagedBird404 的学习笔记';if(h==='latest')$('.latest').scrollIntoView();return}
let [mode,id,anchor]=h.split('/')
if(mode==='read'&&pages[id]) read(id,anchor)
else if(['topics','search','menu','group'].includes(mode)){document.title="Caged Bird · "+(mode==="search"?"搜索":mode==="menu"?"菜单":"全部专题");panel(mode==='group' && Number(id)>=3 && topics[Number(id)]?Number(id):mode==='group'?'topics':mode);current=h;if(v?.s&&$('#pane input')){$('#pane input').value=v.s;$('#pane input').oninput()}}
else return
if(v)dialog.scrollTop=v.scroll
$('#back').textContent=history.state?.own?'← 返回':'← HOME'
$('#back').onclick=()=>history.state?.own?history.back():leave()
}
function leave(){history.replaceState({},'','/');routeTo()}
$('#close').onclick=leave;dialog.oncancel=e=>{e.preventDefault();leave()}
dialog.onscroll=()=>{let r=dialog.scrollTop/Math.max(1,dialog.scrollHeight-dialog.clientHeight);dialog.style.setProperty('--progress',Math.round(r*100)+'%');let a=$$('.book aside a'),n=$$('article h2,article h3').filter(el=>el.getBoundingClientRect().top<130).length-1;a.forEach((el,i)=>el.classList.toggle('here',i===Math.max(n,0)))}
function read(id,anchor){
current='read/'+id
if(!dialog.open)dialog.showModal()
let g=getGroup(id),prefix=keys[g],index=prefix+'-index',list=id===index,entry=notes.find(a=>a[0]===id),title=entry?.[1]||sectionName[g],category=entry?.[4]||sectionName[g]
document.title=title+' · Caged Bird'
let body=pages[id].replace(/<p>\s*<a [^>]+>返回[^<]*<\/a>(?: · <a [^>]+>[^<]+<\/a>)*<\/p>/,'')
let sequence=[...new Set(Array.from(pages[index].matchAll(/href="#read\/([\w-]+)"/g),m=>m[1]).filter(x=>!x.endsWith('keywords')))]
let at=sequence.indexOf(id)
function neighbor(i,prev){let next=notes.find(a=>a[0]===sequence[i]);return next?'<a href="'+url(next[0])+'">'+(prev?'← ':'')+safe(next[1])+(prev?'':' →')+'</a>':'<a href="'+url(index)+'">专题目录</a>'}
pane.innerHTML='<div class="chapter"><div class="titleblock"><div><div class="eyebrow">'+(list?'STUDY NOTES &nbsp; / &nbsp; '+pad(g+1):'<a href="'+url(index)+'">'+sectionName[g]+'</a> &nbsp; / &nbsp; '+safe(entry?.[4]||'学习笔记'))+'</div><h2>'+safe(title)+'</h2><small>'+(list?sequence.length+' 篇笔记':(entry?.[3]||'').replaceAll('-','.'))+'　·　<a href="'+url(prefix+'-keywords')+'">关键词速查 ↗</a></small></div>'+chick(g)+'</div><div class="book"><aside><h3>CONTENTS</h3></aside><article class="'+(list?'directory':'')+'">'+body+(at>=0?'<div class="readnav">'+neighbor(at-1,true)+neighbor(at+1,false)+'</div>':'')+'</article></div></div>'
let aside=$('.book aside');$$('article h2,article h3').forEach((el,i)=>{el.id='s'+i;let a=document.createElement('a');a.href=url(id)+'/'+el.id;a.innerHTML='<b>'+pad(i+1)+'</b>'+safe(el.innerText);aside.append(a)})
if(!aside.querySelector('a'))aside.innerHTML='<h3>NOTES</h3><a href="'+url(index)+'">← 返回专题</a>'
dialog.scrollTop=0;dialog.onscroll()
if(anchor){let target=document.getElementById(decodeURIComponent(anchor));if(target&&pane.contains(target))dialog.scrollTop=target.getBoundingClientRect().top-$('.sub').offsetHeight-22}
}
document.addEventListener('click',async e=>{
let a=e.target.closest('a[href^="#read/"]')
if(a&&!e.ctrlKey&&!e.metaKey){e.preventDefault();show(a.getAttribute('href'));return}
let b=e.target.closest('button');if(!b)return
if(b.classList.contains('copy')){let code=b.closest('.snippet').querySelector('code');try{await navigator.clipboard.writeText(code.textContent);b.textContent='已复制 ✓'}catch{let r=document.createRange();r.selectNodeContents(code);getSelection().removeAllRanges();getSelection().addRange(r);b.textContent='按 Ctrl+C 复制'}setTimeout(()=>b.textContent='复制代码',1600);return}
if(b.dataset.open){show('#'+b.dataset.open);return}
if(b.dataset.topic!==undefined&&!block){let i=Number(b.dataset.topic);show(i<3?url(topics[i][1]):'#group/'+i)}
})
window.addEventListener('popstate',routeTo)
document.addEventListener('keydown',e=>{if(e.key==='/'&&!dialog.open){e.preventDefault();show('#search')}})
routeTo()

