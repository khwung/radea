(() => {
'use strict'
const owns=(o,k)=>Object.prototype.hasOwnProperty.call(o,k)
const {people,roles,regions,departments,crests,arms,names,factions,groups,routes,chronicle}=R
const $=(s,o=document)=>o.querySelector(s),$$=(s,o=document)=>[...o.querySelectorAll(s)]
const main=$('#main'),bar=$('#topbar'),foot=$('#foot')
const all=Object.keys(people),school=['K','L','O'],parties=['P','Q','R','S'],nations=['C','B','D','E','H','F','G','I','J'],lands=['A','N','M','W']
const areaSchool={C:'K',F:'L',G:'O'},schoolArea={K:'C',L:'F',O:'G'}
const titles={...names,home:'라데아 대륙',atlas:'세계 지도',V:'세력과 국가',U:'대륙 4대 모험단',T:'대륙의 세 학교',Duet:'동방의 두 봄',Routes:'모험단 활동권',X:'라데아 문장록',book:'인물 도감',bestiary:'영물 도감',gallery:'이미지 도감',special:'19금 이미지',Hero:'아야메',history:'대륙 연대기'}
const owners=Object.fromEntries(factions.flatMap(f=>f.people.map(c=>[c,f])))
const pics={...Object.fromEntries(Object.entries(regions).map(([k,v])=>[k,v.photo])),L:'F8',K:'C14',O:'G8',P:'J2',Q:'B1',R:'F16',S:'G2',Duet:'F7',U:'T22',V:'C11',T:'C14',Routes:'T18',X:'A1',Hero:'G8',book:'A2',atlas:'A1',history:'C11'}
const icons={book:'M12 6Q7 3 2 4V19Q8 18 12 21Q16 18 22 19V4Q17 3 12 6V21M5 8L9 9M15 9L19 8',menu:'M3 5h18M3 12h18M3 19h18',close:'M4 4l16 16M4 20L20 4',location:'M12 22s7-7 7-13a7 7 0 1 0-14 0c0 6 7 13 7 13ZM15 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0',music:'M3 10v4M7.5 6v12M12 2v20m4.5-15v10m4.5-7v4',find:'M16 16l5 5M18 10a8 8 0 1 0-16 0 8 8 0 0 0 16 0',zoom:'M16 16l5 5M18 10a8 8 0 1 0-16 0 8 8 0 0 0 16 0M6 10h8m-4-4v8',shrink:'M16 16l5 5M18 10a8 8 0 1 0-16 0 8 8 0 0 0 16 0M6 10h8'}
const icon=k=>`<svg class="svgicon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[k]}"/></svg>`
const seal=k=>crests[k]||icon(k==='book'?'book':'location')
const act=(a,title,cl='')=>`<button class="${cl}" type="button" data-action="${a}">${title}</button>`
const link=(k,title=titles[k],cl='')=>`<a class="${cl}" href="#${k}" data-go="${k}">${title}</a>`
const section=(id,title,html,extra='')=>`<section class="chapter ${extra}" id="${id}"><h2>${title}</h2>${html}</section>`
const label=(k)=>titles[k]||k
const homeLogo=link('home',seal('A')+'라데아 대륙','brandlink')
const primary=[['home','대륙 이야기'],['atlas','세계 지도'],['V','세력과 국가'],['T','아카데미'],['U','모험단']]
const secondary=[['history','연대기'],['book','인물 도감'],['bestiary','영물 도감'],['gallery','이미지 도감'],['special','19금 이미지'],['X','문장록']]
const navHTML=links=>links.map(([k,t])=>link(k,t)).join('')
let active='',cursor='',atlasOff,stageResize,cardCodes=[],chapterKey='',currentPath='',sidebarOpen=false
const desktop=matchMedia('(min-width:951px)')
const bgm=(compact=false)=>window.RadeaMusic.controls(icon('music'),compact)
bar.innerHTML=homeLogo+'<nav aria-label="주 메뉴">'+navHTML(primary)+'</nav><div class="auxlinks">'+link('history','연대기')+'<i class="vline"></i>'+link('book','인물 도감','quick')+link('bestiary','영물 도감','quick beastNav')+link('gallery','이미지 도감','quick galleryNav')+bgm(true)+'<button type="button" class="navMenu" data-action="menu" aria-label="전체 메뉴">'+icon('menu')+'</button></div>'
foot.innerHTML=`<div class="footrow">${homeLogo}<nav aria-label="하단 메뉴">${navHTML([...primary,...secondary])}</nav>${bgm()}</div>`
function mark(key){
 const sel=school.includes(key)?'T':parties.includes(key)||key==='Routes'?'U':nations.includes(key)||key==='Duet'?'V':lands.includes(key)?'atlas':key==='Hero'?'book':key==='special'?'gallery':key
 $$('a',bar).forEach(a=>a.dataset.go===sel&&!a.classList.contains('brandlink')?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
 bar.dataset.tone=['G','D','E','H','T','V','X','Hero'].includes(key)?'light':key==='C'||key==='K'?'blue':key==='atlas'||['L','N','M','W','A'].includes(key)?'jade':['O','I','S'].includes(key)?'wine':'night'
}
function home(){
 let sparks=''
 for(let i=1;i<=68;i++){let x=(i*43.33)%100,y=i<=45?((i*7.79)%38)+49:(i*11.17)%34;if(i<=45)x=57+.3*x;const d=(i%3)*.65+.72;sparks+=`<i style="top:${y}%;left:${x}%;height:${d}px;width:${d}px;animation-delay:-${i*.88}s"></i>`}
 return `<section class="intro"><div class="introArt"></div><div class="embers" aria-hidden="true">${sparks}</div>
 <div class="introcopy"><div class="eyebrow">THE CHRONICLES OF RADEA</div><h1>라데아 대륙</h1><div class="intro-tagline">아직 쓰이지 않은 나의 이야기</div><p><span>라데아력 426년, 카르데온 왕국의 왕좌는 여전히 비어 있다.</span> <span>세 왕녀가 왕관을 두고 맞서는 사이, 국경에서 전령이 도착했다.</span></p>
 ${link('C',icon('book')+'이야기 시작','startBtn')}</div>
 ${link('A',icon('location')+'중앙 내해　·　현자의 탑','locator')}
 <a href="#atlas" data-go="atlas" class="downSeal" aria-label="세계 지도 보기"><i></i></a></section>
 <section id="atlasSlot" aria-label="라데아 대륙 지도"></section>
 <div class="bound">${section('continue','대륙 더 둘러보기',tiles(['V','T','U']))}</div>`
}
function tiles(keys,cl=''){
 return `<div class="placegrid ${cl}">${keys.map(k=>link(k,`<img alt="" loading="lazy" src="bg/${pics[k]}.webp"><span>${seal(({V:'C',T:'K',U:'P',Routes:'Q',X:'A',Duet:'G'})[k]||k)}<b>${label(k)}</b></span>`,'tile')).join('')}</div>`
}
function modal(cls,title,body,crest=''){
 const d=document.createElement('dialog')
 d.className='window '+cls;d.setAttribute('aria-label',title)
 d.innerHTML=`<header class="dialogTitle">${crest?seal(crest):''}<h2>${title}</h2><button class="iconbtn" aria-label="닫기" data-action="close" autofocus>${icon('close')}</button></header>${body}`
 d.onclick=e=>{if(e.target===d){const b=d.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close()}}
 d.onclose=()=>d.remove()
 document.body.append(d);d.showModal();return d
}
function menu(){
 const rows=[['라데아 대륙',['home','atlas','A','history','book','bestiary','gallery','special','X']],['세력과 국가',['V',...nations,'Duet']],['탐사 지역',lands.slice(1)],['아카데미',['T',...school]],['모험단',['U','Routes',...parties]]]
 modal('drawer','전체 메뉴',`<div class="scrollpane">${rows.map(([t,arr])=>`<div class="menuGroup"><h3>${t}</h3><div>${arr.map(k=>link(k,k==='home'?'대륙 이야기':label(k))).join('')}</div></div>`).join('')}${bgm()}</div>`,'A')
}
const customFit={BL:[107,229,-2],BM:[99,192,7],BN:[102,188,-1],BO:[100,192,3],BP:[90,209,3],BQ:[104,271,-11],BR:[105,239,1],BS:[107,185,4],BT:[102,227,3]}
function portrait(c){
 let [x,eye,chin]=FRAMES[c]
 const height=Math.min(270,Math.max(124,(chin-eye)*3.65,chin*1.24))
 const [pivot,h,dy]=customFit[c]||[Math.max(.38*height,Math.min(208-.38*height,x)),height,Math.min(0,height*.48-eye)]
 const [,,accent]=arms[owners[c]?.key]||arms.L
 return `<span class="portraitbox" style="--anchor:${-100*pivot/208}%;--size:${30400/h}%;--top:${100*dy/h}%;--tint:${accent}"><i></i><img loading="lazy" alt="" src="art/${c}.webp"></span>`
}
const iconsOf=codes=>codes.map(c=>`<button class="who" data-card="${c}" aria-label="${people[c][0]} · ${roles[c]} · ${R.roleDetails[c]} 명함">${portrait(c)}<b>${people[c][0]}</b><small class="who-role">${roles[c]}</small><small class="who-detail">${R.roleDetails[c]}</small></button>`).join('')
function listPeople(codes,style=''){
 return `<div class="cast ${style}" data-set="${codes.join(' ')}">${iconsOf(codes)}</div>`
}
function roster(k,tab=0){
 const depts=departments[k],title={L:'화랑 명부',O:'학관 명부',K:'아카데미 명부'}[k]
 if(!depts)return
 const d=modal('register school'+k,title,`<nav class="subTabs" role="tablist" aria-label="${title} 부서"></nav><div class="scrollpane rosters" role="tabpanel"></div>`,k)
 const row=$('.subTabs',d),pane=$('.rosters',d)
 row.innerHTML=depts.map(t=>`<button role="tab">${t.name}</button>`).join('')
 function render(i){
  const dep=depts[i];row.querySelectorAll('button').forEach((b,j)=>{b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1})
  pane.dataset.set=dep.people.join(' ');pane.setAttribute('aria-label',dep.name)
  pane.innerHTML=dep.people.map(c=>{const [name,job,meta,bio]=people[c];return `<button class="student" data-card="${c}" aria-label="${name} · ${roles[c]} 명함">${portrait(c)}<b>${name}</b><small><span class="student-role">${roles[c]}</span>${meta.replace(' ｜ 여성','')}</small><p>${bio}</p></button>`}).join('')
  d.style.setProperty('--roster-accent',k==='L'?['#91bc97','#91bac9','#c6a5b0'][i]:k==='K'?'#8cabc5':'#c598ae')
  pane.scrollTop=0
 }
 ;[...row.children].forEach((t,i)=>{t.onclick=()=>render(i);t.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();const j=(i+(e.key==='ArrowLeft'?-1:1)+depts.length)%depts.length;render(j);row.children[j].focus()}}})
 render(+tab||0)
}
// A person may lead to a species record without becoming its owner.
const relatedBeasts={
 AC:['124','유니콘'],CW:['124','유니콘'],DP:['125','은빛 올빼미'],
 BH:['077','해태'],BI:['077','해태'],BJ:['077','해태'],
 BW:['094','영호'],BY:['094','영호'],CB:['094','청운의 영호'],
 BG:['092','와이번'],CC:['123','하야테'],CR:['122','그리폰'],
 DD:['060','아이스 울프']
}
function card(code,sequence){
 if(!people[code])return
 const seq=[...new Set(sequence?.includes(code)?sequence:owners[code].people)]
 let idx=seq.indexOf(code),zoom=false,sx=0,sy=0
 const d=modal('cardviewer',people[code][0]+' 명함',`<div class="cardimage"><img alt=""></div><div class="cardfoot"><button class="prevCard">이전</button><span aria-live="polite"></span><button class="nextCard">다음</button></div>`)
 const top=$('header',d),box=$('.cardimage',d),img=$('img',d),caption=$('.cardfoot span',d)
 top.insertBefore(document.createElement('button'),$('.iconbtn',d));const enlarge=top.querySelector('button');const galleryLink=document.createElement('a');galleryLink.className='cardGalleryLink';galleryLink.textContent='이미지 도감';top.insertBefore(galleryLink,enlarge)
 enlarge.className='enlarge';enlarge.setAttribute('aria-label','명함 확대')
 function setZoom(on){
  zoom=on;d.classList.toggle('zoomed',on);enlarge.innerHTML=icon(on?'shrink':'zoom')+(on?'맞춤':'확대');enlarge.setAttribute('aria-label',on?'명함 맞춤':'명함 확대')
  box.scrollTo(0,0)
 }
 function draw(){
  const c=seq[idx];setZoom(false)
  const [n,fullJob]=people[c],job=fullJob+(roles[c].includes('가문의 가주')?' · 가주':c==='BF'?' · 라디엔 본점':'');d.setAttribute('aria-label',n+' 명함')
  $('h2',d).textContent=n
  caption.textContent=seq.length>1?(idx+1)+' / '+seq.length+'　'+job:job
  const related=relatedBeasts[c]
  if(related){
   const [id,name]=related
   caption.insertAdjacentHTML('beforeend',link('bestiary/'+id,(c==='CB'?'비교 기록 · ':'관련 영물 · ')+name+' →','cardBeastLink'))
  }
  img.alt=n+' · '+job+' 인물 명함';img.src='cards/'+c+'.webp';galleryLink.href='#gallery/'+c;galleryLink.dataset.go='gallery/'+c
  $$('.cardfoot button',d).forEach(b=>b.hidden=seq.length<2)
 }
 const move=step=>{idx=(idx+step+seq.length)%seq.length;draw()}
 $('.prevCard',d).onclick=()=>move(-1);$('.nextCard',d).onclick=()=>move(1)
 enlarge.onclick=()=>setZoom(!zoom)
 img.onclick=e=>{if(zoom){setZoom(false);return}const r=img.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;setZoom(true);box.scrollLeft=x*img.clientWidth-box.clientWidth/2;box.scrollTop=y*img.clientHeight-box.clientHeight/2}
 d.onkeydown=e=>{if(!zoom&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}else if(zoom&&e.key==='Escape'){e.preventDefault();setZoom(false)}}
 box.ontouchstart=e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY}
 box.ontouchend=e=>{const t=e.changedTouches[0];if(!zoom&&Math.abs(t.clientX-sx)>55&&Math.abs(t.clientY-sy)<45)move(t.clientX<sx?1:-1)}
 draw()
}
function place(k,i){
 const s=regions[k]?.spots[i];if(!s)return
 const d=modal('scene',s.name,`<div class="scrollpane"><img src="bg/${s.bg}.webp" alt="${s.name}"><div class="sceneInfo"><small>${names[k]}</small><p>${s.desc}</p><div class="smallrow">${link('atlas/'+k,'지도에서 보기')}${link(k,names[k])}</div></div></div>`,k)
}
function legend(k,i){
 const a=regions[k]?.legends[i];if(!a)return
 if(a.bestiary)return go('bestiary/'+a.bestiary)
 if(a.code)return card(a.code,regions[k].legends.map(x=>x.code).filter(Boolean))
 modal('scene myth',a.name,`<div class="scrollpane"><div class="sceneInfo"><small>${names[k]}　·　마물과 전설</small><p>${a.desc}</p><div class="smallrow">${link(k,names[k]+' 둘러보기')}${link('atlas/'+k,'지도에서 보기')}</div></div></div>`,k)
}
Object.assign(window,{card,place,legend})

function contents(k){
 const reg=regions[k],schoolKey=areaSchool[k],isAcad=school.includes(k),isParty=parties.includes(k),story=TALES[k]
 const related=Object.entries(routes).filter(([,a])=>a.includes(k)).map(([p])=>p)
 const isFestival=k==='Duet'
 let ids=groups[k]||[],destination=isParty?routes[k][0]:schoolArea[k]||k
 const sections=[]
 const add=(sec,title,html)=>sections.push([sec,title,html])
 if(story){
  const links=story.links.map(([c,t])=>`<button class="narrator" data-card="${c}"><img src="faces/${c}.webp" loading="lazy" alt=""><span><b>${people[c][0]}</b><small>${roles[c]}</small>${t.replace(/\s/g,"")===roles[c].replace(/\s/g,"")?"":`<small class="tale-context">${t}</small>`}</span></button>`).join('')
  add('story','이야기',`<article class="tale" id="story"><div><small>라데아력 426년　·　${label(k)}</small><h2>${story.title}</h2>${story.paragraphs.map(p=>'<p>'+p+'</p>').join('')}</div>
  <aside data-set="${story.links.map(([c])=>c).join(' ')}">${links||'<img class="taleart" alt="" src="bg/'+reg?.spots[1]?.bg+'.webp">'}</aside></article>`)
 }
 if(isAcad){
  add('roster','명부',section('roster',k==='L'?'화랑 명부':k==='K'?'학과별 명부':'학관 명부',`<div class="deptlist">${departments[k].map((d,i)=>act('roster/'+k+'/'+i,`<span class="deeptitle">${d.name}<small>${d.people.length}명</small></span><span class="samplefaces">${d.people.slice(0,3).map(c=>'<img src="faces/'+c+'.webp" alt="'+people[c][0]+'">').join('')}</span>명부 열기`)).join('')}</div>`))
  const times=[['1~2월','겨울방학'],['2월 10일','입학시험'],['2월 25일','졸업식'],['3월 1일','입학식 · 개학 · 진급'],['4월 26~30일','1학기 중간시험'],['5월 24~28일','전공 합동 전술훈련'],['6월 14~18일','던전 실습'],['7월 12~16일','1학기 기말시험'],['7월 30일','1학기 종강'],['8월','여름방학'],['9월 1일','2학기 개학'],['9월 25~26일','아카데미 축제'],['10월 11~15일','2학기 중간시험'],['11월 15~21일','아카데미 종합전투제 · 대륙 초청단 방문'],['12월 13~17일','2학기 기말시험'],['12월 31일','2학기 종강']]
  add('schedule','학사 일정',section('schedule','학사 일정',`<div class="term">${[times.slice(0,9),times.slice(9)].map((rows,i)=>`<details ${i?'':'open'}><summary>${i?'여름방학과 2학기':'겨울방학과 1학기'}<small>${i?'8월 ~ 12월':'1월 ~ 7월'}</small></summary>${rows.map(([t,e])=>'<div><time>'+t+'</time>'+e+'</div>').join('')}</details>`).join('')}</div>`))
  const campus=({K:['C14','C15','C16'],L:['F8','F9'],O:['G8','G9']})[k]
  const campusNames={K:['라디엔 왕립 아카데미','강의실','도서관'],L:['왕립 화랑원','연무장'],O:['천검학관','검술 도장']}[k]
  add('spots','교정',section('spots','교정 풍경',`<div class="placegrid">${campus.map((x,i)=>`<button class="tile" data-action="campus/${k}/${x}"><img src="bg/${x}.webp" loading="lazy" alt=""><span><b>${campusNames[i]}</b></span></button>`).join('')}</div>`))
 }
 if(ids.length&&!isAcad){
  const count=ids.length,limit=isParty?3:6
  const filters=Array.from(new Set(ids.map(c=>owners[c].id)))
  const opts=filters.map(id=>factions.find(f=>f.id===id))
  const tabs=count>6?`<div class="filters">${['전체',...opts.map(f=>f.name)].map((n,i)=>`<button data-cast="${i?opts[i-1].id:'all'}" aria-pressed="${!i}">${n}</button>`).join('')}</div>`:''
  add('people',isParty?'단원':'인물',section('people',`${isParty?'모험단원':names[k]+' 인물'} <small>${count}명</small>`,tabs+'<div class="castshow">'+listPeople(ids.slice(0,limit),isParty?'trio':'')+'</div>'+(count>limit?act('more','전체 '+count+'명 보기','moreBtn'):'') ))
 }
 if(reg){
  add('spots','명소',section('spots','도시와 명소',`<div class="placegrid">${reg.spots.map((s,i)=>`<button class="tile" data-place="${k}/${i}"><img alt="" src="bg/${s.bg}.webp" loading="lazy"><span><b>${s.name}</b></span></button>`).join('')}</div>`))
  const lore=reg.legends.map((s,i)=>{
   const body=`${s.code?'<img src="faces/'+s.code+'.webp" loading="lazy" alt="">':s.bestiary?window.RadeaBestiary.mark(s.bestiary):icon('book')}<span><b>${s.name}</b>${s.bestiary?'<em>영물 도감 →</em>':''}<small>${s.desc}</small></span>`
   return s.bestiary?link('bestiary/'+s.bestiary,body,'loreBeast'):`<button data-legend="${k}/${i}">${body}</button>`
  }).join('')
  add('legends','마물·전설',section('legends',k==='A'?'탑의 전승':'마물과 전설',`<div class="lorelist">${lore}</div><div class="smallrow">${link('bestiary','영물 도감 전체 보기 →')}</div>`))
 }
 if(isParty)add('routes','활동권',section('routes','주요 활동권',tiles(routes[k])+'<div class="smallrow">'+link('Routes','네 모험단 활동권 지도')+'</div>'))
 const next=isFestival?['F','G']:isAcad?[destination,...school.filter(x=>x!==k)]:isParty?parties.filter(x=>x!==k):[schoolKey,...related,...(['F','G'].includes(k)?['Duet']:[])].filter(Boolean)
 if(next.length)add('connect','함께 보기',section('connect',isParty?'다른 모험단':isFestival?'동방의 두 나라':'이어지는 이야기',tiles(next)))
 const links=`<nav class="chapterlinks" aria-label="본문 목차">${sections.map(([id,n])=>act(id==='roster'?id:id+'/'+k,n)).join('')}${link('atlas/'+(isFestival?'F':destination),icon('location')+' 지도에서 보기','loclink')}</nav>`
 return `<div class="bound">${links}${sections.map(a=>a[2]).join('')}</div>`
}
function renderCast(k,id='all',more=false){
 const container=$('#people');if(!container)return
 const ids=groups[k].filter(c=>id==='all'||id===owners[c].id)
 $$('.filters button',container).forEach(b=>b.setAttribute('aria-pressed',id===b.dataset.cast))
 $('.castshow',container).innerHTML=listPeople(more?ids:ids.slice(0,6))
 $('.cast',container).dataset.set=ids.join(' ')
 const btn=$('.moreBtn',container)
 if(btn){btn.hidden=ids.length<=6;btn.textContent=more?'접기':'전체 '+ids.length+'명 보기';btn.dataset.more=more?'yes':'no'}
}
function heading(k,latin,sub=''){
 return `<div class="headline"><span class="eyebrow">${latin}</span><h1>${label(k)}</h1>${sub?'<p>'+sub+'</p>':''}</div>`
}
function historyPage(){
 return `<div class="historyHead">${heading('history','CHRONICLES OF RADEA','현자의 탑　·　세계기록저장소')}</div><div class="timeline">${chronicle.map(({year,title,desc,key,bg})=>link(key,`<time>${year}</time><div><small>${label(key)}</small><h2>${title}</h2><p>${desc}</p></div><img alt="" src="bg/${bg||pics[key]}.webp" loading="lazy">`)).join('')}</div>`
}
function bookPage(id){
 const options=[['all','전체 세력'],['royal','왕실과 귀족'],['legend','전설 속 존재'],...factions.map(f=>[f.id,f.name])]
 return `<div class="bound directorybook">${heading('book','PERSONAE','19개 분류　·　115명의 인물 기록')}
 <div class="booktools"><label>${icon('find')}<input type="search" id="bookquery" placeholder="이름이나 소속, 직책 검색" aria-label="인물 검색" autocomplete="off"></label>
 <select id="group" aria-label="인물 분류">${options.map(([k,t])=>'<option value="'+k+'" '+(k===id?'selected':'')+'>'+t+'</option>').join('')}</select></div>
 <div class="booktotal"><span aria-live="polite"></span><div class="bookArchiveLinks">${link('bestiary','영물 도감 →')}${link('gallery','이미지 도감 →')}${link('Hero','아야메의 기록')}</div></div>
 <div id="results"></div></div>`
}
function bookResults(){
 let f=$('#group').value,q=$('#bookquery').value.replace(/\s/g,'').toLowerCase()
 const legends='BZ CA CB CQ EI EJ EK'.split(' '),royal='AA AB AC AE AF AG AH AI AJ AK AR AS AX BA BH BI CC CD CE CF DB DE'.split(' ')
 const filtered=all.filter(c=>{if(f!=='all'&&!(f==='royal'?royal.includes(c):f==='legend'?legends.includes(c):owners[c].id===f))return false;return [c,...people[c].slice(0,3),R.roleSearch[c],owners[c].name].join('').replace(/\s/g,'').toLowerCase().includes(q)})
 $('.booktotal span').textContent='인물 '+filtered.length+'명'
 $('#results').innerHTML=filtered.length?listPeople(filtered):'<p class="empty">일치하는 인물이 없습니다.</p>'+act('reset','전체 명부 보기','paperBtn')
}
function panel(k){return `<div class="desktop" aria-label="${label(k)}"><div></div></div>`}
function menuPage(k){
 const desktopArt=panel(k)
 if(k==='Routes'){
  return desktopArt+`<div class="pocket index-mobile">${heading(k,'ADVENTURING COMPANIES')}<img class="routeMap" alt="라데아 대륙" src="map.webp"></div><div class="bound">${section('paths','모험단별 활동 지역',`<div class="routelist">${parties.map(p=>`<div>${link(p,seal(p)+label(p))}<div>${routes[p].map(t=>link('atlas/'+t,label(t))).join('')}</div></div>`).join('')}</div>`)}</div>`
 }
 if(k==='X')return desktopArt+`<div class="pocket index-mobile">${heading(k,'HERALDRY')}<div class="armgrid">${Object.entries(arms).map(([t,[m,b,g]])=>link(t,`<span style="color:${g};background:${b}">${seal(t)}</span><b>${names[t]}</b><small>${m}</small>`)).join('')}</div></div>`
 const keys=k==='V'?nations:k==='U'?parties:school
 const next=k==='V'?['Duet','X','atlas']:k==='U'?['Routes','X','book']:['V','U','book']
 return desktopArt+`<div class="pocket index-mobile pg-${k}">${heading(k,({V:'THE REALMS',U:'THE FOUR COMPANIES',T:'THE ACADEMIES'})[k])}${k==='U'?'<div class="leadergrid">'+parties.map(p=>link(p,portrait(groups[p][0])+'<b>'+names[p]+'</b><small>단장 '+people[groups[p][0]][0]+'</small><small>'+routes[p].map(k=>names[k]).join(' · ')+'</small>')).join('')+'</div>':tiles(keys,'indexgrid')}</div>
 <div class="bound">${k==='V'?section('explore','대륙의 경계',tiles(lands)):''}
 <div class="subnav">${next.map(t=>link(t,label(t))).join('')}</div></div>`
}
function detail(k){
 const r=regions[k]
 let hero=k==='L'?'<div id="hwarang"></div>':k==='A'?`<div class="towerHead">${heading(k,'THE SAGE’S TOWER',r.intro)}</div>`:panel(k)+`<div class="pocket">${mobileHero(k)}</div>`
 if(k==='Hero')return hero+`<div class="bound">${section('portrait','아야메',`<button class="fullcard" data-card="EC"><img alt="아야메 명함" src="cards/EC.webp"></button>`)}${section('party','월영 모험단',listPeople(groups.S,'trio')+'<div class="smallrow">'+link('S','월영 모험단 보기')+link('book','전체 인물 도감')+'</div>')}</div>`
 return hero+contents(k)
}
function paintStage(k){
 const outer=$('.desktop')
 if(outer){
  const el=$('div',outer),root=el.attachShadow({mode:'open'})
  function fit(){
   if(!desktop.matches){root.textContent='';return}
   if(!root.childNodes.length)root.innerHTML=PANELS[k]
   let scale=outer.clientWidth/1920
   el.style.transform='scale('+scale+') translateY(-92px)'
  }
  stageResize=new ResizeObserver(fit);stageResize.observe(outer);fit()
 }
 if(k==='L')$('#hwarang').attachShadow({mode:'open'}).innerHTML=HWARANG
}
function jump(id,animate=true){
 const section=document.getElementById(id);if(!section)return
 window.scrollTo({top:scrollY+section.getBoundingClientRect().top-bar.offsetHeight-(id==='atlasSlot'?0:18),behavior:animate&&!matchMedia('(prefers-reduced-motion:reduce)').matches?'smooth':'instant'})
}
function go(path){
 if(!path)return
 closeAll()
 const addr='#'+path
 if(location.hash===addr){route(true);return}
 const leaving={...history.state,y:scrollY,atlas:$('#atlasSlot')?atlasOff?.snapshot():null}
 if(active==='book')leaving.directory={q:$('#bookquery').value,group:$('#group').value}
 if(active==='gallery')leaving.gallery=$('#galleryMount')?.archiveState?.()
 history.replaceState(leaving,'',location.href)
 history.pushState(/^#special(?:\/|$)/.test(addr)?{fromRadea:true}:null,'',addr)
 route(true)
}
function closeAll(){$$('dialog[open]').reverse().forEach(d=>d.close())}
window.go=go
function declineSpecial(code){
 if(history.state?.fromRadea){history.back();return}
 const safe=owns(people,code)?code:'AA'
 history.replaceState(null,'','#gallery/'+safe)
 route(true)
}
function route(intent=false){
 closeAll()
 let [k,arg]=(location.hash.slice(1)||'home').split('/')
 if(k==='beasts'){
  const ids={"A": "092", "B": "060", "C": "122", "D": "094", "E": "123", "F": "124", "G": "125", "H": "077"}
  k='bestiary';arg=owns(ids,arg)?ids[arg]:''
  history.replaceState(history.state,'','#bestiary'+(arg?'/'+arg:''))
 }
 if(!owns(titles,k))k='home'
 if(k==='bestiary'&&arg&&!Object.values(regions).some(r=>r.legends.some(a=>a.bestiary===arg))){
  arg='';history.replaceState(null,'','#bestiary')
 }
 if(!owns(regions,arg)&&k==='atlas')arg=''
 const mapPage=k==='atlas'||k==='home'
 const same=mapPage&&$('#atlasSlot')
 if(!same){
  if(atlasOff)atlasOff();atlasOff=null;stageResize?.disconnect()
  main.innerHTML=mapPage?home():['X','T','V','U','Routes'].includes(k)?menuPage(k):k==='book'?bookPage(arg):k==='bestiary'?'<div id="bestiaryMount"></div>':['gallery','special'].includes(k)?'<div id="galleryMount"></div>':k==='history'?historyPage():detail(k)
  if(mapPage)atlasOff=renderAtlas($('#atlasSlot'),arg)
  if(['gallery','special'].includes(k))window.RadeaGallery.mount($('#galleryMount'),{mode:k,code:arg,go,declineSpecial,onSelect:(code,state)=>{
    const next='#'+k+'/'+code;
    const snapshot={...history.state};
    if(k==='gallery')snapshot.gallery=state;
    try { history.replaceState(snapshot,'',next);currentPath=location.hash } catch {}
  },saved:k==='gallery'&&!intent?history.state?.gallery:null})
  if(k==='bestiary')window.RadeaBestiary.mount($('#bestiaryMount'),{code:arg,go})
  if(k==='book'){
   const state=!intent&&history.state?.directory
   if(state){$('#bookquery').value=state.q;$('#group').value=state.group}
   $('#bookquery').oninput=bookResults;$('#group').onchange=bookResults;bookResults()
  }
  if($('#people .moreBtn'))renderCast(k)
  if(k!=='bestiary')paintStage(k)
 }
 if(mapPage&&!intent&&history.state?.atlas)atlasOff.restore(history.state.atlas)
 else if(same&&k==='atlas'&&arg)atlasOff?.select(arg)
 active=k;currentPath=location.hash;mark(k)
 document.title=(k==='home'?'라데아 대륙 | 아직 쓰이지 않은 나의 이야기':label(k)+' | 라데아 대륙')
 const y=!intent?history.state?.y:undefined
 if(typeof y==='number')scrollTo({top:y,behavior:'instant'})
 else if(k==='atlas')jump('atlasSlot',!!same&&intent)
 else scrollTo({top:0,behavior:'instant'})
}
function clicked(e){
 const b=e.composedPath().find(n=>n.dataset&&['go','card','place','legend','action','cast'].some(a=>n.dataset[a]!=null))
 if(!b||e.defaultPrevented)return
 if(b.tagName==='A'&&(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey))return
 e.preventDefault()
 const x=b.dataset
 if(x.go)return go(x.go)
 if(x.card)return card(x.card,b.closest('[data-set]')?.dataset.set.split(' ')||(groups[active]?.includes(x.card)?groups[active]:owners[x.card].people))
 if(x.place)return place(...x.place.split('/'))
 if(x.legend)return legend(...x.legend.split('/'))
 if(x.cast)return renderCast(active,x.cast)
 let [a,k,i]=x.action.split('/')
 if(a==='close')return b.closest('dialog')?.close()
 if(a==='menu')return menu()
 if(a==='sound')return window.RadeaMusic.toggle()
 if(a==='roster'&&k)return roster(k,i)
 if(a==='reset'){$('#group').value='all';$('#bookquery').value='';return bookResults()}
 if(a==='more'){let more=b.dataset.more!=='yes';renderCast(active,$('.filters [aria-pressed=true]')?.dataset.cast||'all',more);if(!more)jump('people');return}
 if(a==='campus'){modal('scene',b.innerText.trim(),'<div class="scrollpane"><img alt="'+names[k]+'" src="bg/'+i+'.webp"></div>',k);return}
 jump(a==='realm'?'story':a)
}
$('.skip').onclick=e=>{e.preventDefault();main.focus()}
document.addEventListener('click',clicked)
let queued=false
addEventListener('scroll',()=>{
 if(queued||!['atlas','home'].includes(active))return
 queued=true;requestAnimationFrame(()=>{queued=false;const m=$('#atlasSlot');if(!m)return;mark(m.getBoundingClientRect().top<innerHeight*.45?'atlas':'home')})
},{passive:true})
history.scrollRestoration='manual'
addEventListener('popstate',()=>route())
addEventListener('hashchange',()=>{if(currentPath!==location.hash)route()})
route()
window.RadeaMusic.init()
})()
