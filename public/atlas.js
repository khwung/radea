// The interactive atlas uses the same 1536 × 1024 map and user-drawn boundaries on every screen.
(() => {
'use strict';
let nextAtlas=0;
const focusVisible=node=>{try{return node.matches(':focus-visible')}catch{return true}}
// All atlas portraits share the eye and chin measurements in frames.js.
const anchors=window.FRAMES
const art='map.webp'
const anchorsByRegion={A:[805,450,2.75],B:[1124,240,1.75],C:[469,498,1.85],D:[399,840,2],E:[615,715,2.2],F:[1181,530,1.73],G:[1160,830,1.65],H:[220,683,2.16],I:[380,245,1.54],J:[494,315,3.2],M:[672,240,2.85],N:[875,140,1.77],W:[800,668,1.08]};
const alsoHere={B:['Q','R'],C:['K','P'],F:['L','R','S'],G:['O','S'],J:['P'],M:['Q']};
const others={K:'라디엔 왕립 아카데미',L:'왕립 화랑원',O:'천검학관',P:'황금사자 모험단',Q:'은빛나침반 모험단',R:'청룡 모험단',S:'월영 모험단'};
const headlines={A:'현자의 탑 둘러보기',B:'도르가 왕국으로',C:'왕위 계승 이야기 보기',D:'세계수의 숲으로',E:'로베니아 항구로',F:'해동국으로',G:'야마토국으로',H:'루마니아 신성국으로',I:'마계로 들어가기',J:'마판의 밤시장으로',M:'북부 중립 가도로',N:'미개척지 탐사하기',W:'해룡 이야기 보기'};
const pic=(file)=>'bg/'+file+'.webp'
const order='ACBDEHFGIJNMW'.split('')
const vectors={
 compass:'<path fill="currentColor" stroke="none" d="M12 0l1.7 9.8L24 12l-10.3 2.2L12 24l-1.7-9.8L0 12l10.3-2.2z"/><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.15" fill="#082627"/><path d="m4 4 4.2 4.2m7.6 7.6L20 20M4 20l4.2-4.2m7.6-7.6L20 4"/>',
 list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.4M3 12h.4M3 19h.4" stroke-width="2.1"/>',
 back:'<path d="m14.5 5-7 7 7 7"/>',arrow:'<path d="m9 5 7 7-7 7"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',plus:'<path d="M3 12h18M12 3v18"/>',minus:'<path d="M3 12h18"/>',fit:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
 book:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
 N:'<path d="M1 19 10 4l5 8 3-5 5 12zM6 11l4 2 3-3"/>',W:'<path d="M2 7q3-3 6 0t6 0 7 0M2 13q3-3 6 0t6 0 7 0M2 19q3-3 6 0t6 0 7 0"/>'
}
function ico(k){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(k==='compass'?'.95':'1.7')+'" stroke-linecap="round" stroke-linejoin="round">'+vectors[k]+'</svg>'}

const tabs=['개요','인물','마물·전설','명소'];
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
// The three frames share hand-measured eye and chin anchors in a 208 × 304 source.
function face(c,frame='arch'){
 const [x,eye,chin]=anchors[c]
 const [h,target,eyeLine]=frame==='figure'?[1,.245,.455]:frame==='legend'?[1,.275,.465]:[1.2,.30,.443]
 // Sizes are fractions of the frame width. Fill the frame even with close-ups.
 const s=Math.max(1.004/208,(h+.004)/304,Math.min(target/(chin-eye),1.98/208))
 const left=clamp(.5-x*s,1-208*s+.001,-.001)
 const top=clamp(Math.min(h*eyeLine-eye*s,h*.756-chin*s),h-304*s+.001,-.001)
 return '<img class="at-face" alt="" draggable="false" src="art/'+c+'.webp" style="width:'+208*s*100+'%;left:'+left*100+'%;top:'+top/h*100+'%">'
}

window.renderAtlas=function renderAtlas(host,initial=''){
 const {regions:data,people,groups,roles,crests}=window.R
 const seal=(key)=>crests[key]||ico(key==='M'?'compass':key)
 const desktop=matchMedia('(min-width:900px), (min-width:700px) and (min-aspect-ratio:6/5)')
 const id='radeaAtlas'+(++nextAtlas)
 const root=document.createElement('section')
 const $=sel=>root.querySelector(sel), all=sel=>Array.from(root.querySelectorAll(sel))
 let k=data[initial]?initial:(desktop.matches?'A':'C')
 let listing=!!(desktop.matches&&!data[initial]),first=!data[initial],tab=0,z=1,dx=0,dy=0
 let search='',dirScroll=0,selected='',pending=null,peek='',freeze=0
 let personSet=[],legendSet=[]
 const pointers=new Map()
 const hit=(key)=>'class="at-hit" data-id="'+key+'" aria-label="'+data[key].name+'" role="button" tabindex="-1"'
 root.className='radea-atlas'
 root.setAttribute('aria-label','라데아 대륙 세계 지도')
 root.innerHTML='<div class="at-stage"><div class="at-frame">'+
  '<div class="at-plot"><img class="at-base" src="'+art+'" alt="라데아 대륙 전도" draggable="false">'+
   '<svg class="at-geo" viewBox="0 0 1536 1024" role="group" aria-label="지도에서 지역 선택">'+
   '<defs><clipPath id="'+id+'-clip"><path class="at-cut"/></clipPath><mask id="'+id+'-sea"><rect width="1536" height="1024" fill="white"/>'+
    Object.values(paths).map(d=>'<path fill="black" d="'+d+'"/>').join('')+'</mask></defs>'+
    '<g class="at-fx"></g><g class="at-hits"><rect width="1536" height="1024" '+hit('W')+'/>'+
    Object.entries(paths).map(([key,d])=>'<path d="'+d+'" '+hit(key)+'/>').join('')+
   '</g></svg></div>'+
   '<div class="at-zooms"><button type="button" aria-label="지도 확대" title="지도 확대">'+ico('plus')+'</button>'+
   '<button type="button" aria-label="지도 축소" title="지도 축소">'+ico('minus')+'</button>'+
   '<button type="button" aria-label="전체 지도" title="전체 지도">'+ico('fit')+'</button></div>'+
   '<div class="at-tip" hidden aria-hidden="true"></div></div></div>'+
   '<div class="at-side"></div><div class="at-sr" aria-live="polite"></div>'
 host.textContent='';host.appendChild(root)
 const frame=$('.at-frame'),plot=$('.at-plot'),fx=$('.at-fx'),side=$('.at-side'),zoom=all('.at-zooms button')
 const tip=$('.at-tip'),sr=$('.at-sr')
 const shapes=Object.fromEntries(all('.at-hit').map(e=>[e.dataset.id,e]))
 const titles=(t,p='')=>'<h3 class="at-heading">'+t+'</h3>'+(p?'<p class="at-copy">'+p+'</p>':'')
 const nameOf=c=>people[c][0]
 const normalize=t=>t.normalize('NFC').replace(/\s/g,'').toLowerCase()
 const beastTerms={
  "092": "와이번 와이번 알 와이번 새끼 와이번 둥지 서부 해안 산맥 화염 발톱 용암 숨결 작열 광선 비룡",
  "060": "아이스 울프 아이스울프 서리 늑대 서리 송곳니 백설 포위 빙륜 방벽",
  "122": "그리폰 그리폰 알 그리폰 새끼 그리폰 운송 그리폰 둥지 해풍 활공 황금 돌풍 갈퀴 제압 ",
  "094": "영호 해동 영호 靈虎 바위뜀 산울림 화염 돌진",
  "123": "하야테 疾風 하야테 알 바람읽기 질풍 강하 구조 선회",
  "124": "유니콘 성녀 선출 성녀의 선택 은빛 축복 정화의 뿔",
  "125": "은빛 올빼미 은빛올빼미 탑의 전령 별길 기억 은깃 신호 서신 전달",
  "077": "해태 왕실 해태 해동 수호 영물 벽사 결계 벽사 포효 금각 돌진 獬豸"
}
 const legendMatches=(x,q)=>normalize(x.name+' '+(beastTerms[x.bestiary]||'')).includes(q)
 // Search only public names. Return the matching detail as well as the region.
 function lookup(t,q){
  const area=data[t]
  if(!q)return {}
  const match=s=>normalize(s).includes(q)
  const spot=area.spots.findIndex(x=>match(x.name))
  if(spot>=0)return {view:3,spot}
  const legend=area.legends.findIndex(x=>legendMatches(x,q))
  if(legend>=0)return {view:2,legend,code:area.legends[legend].code}
  if([area.name,area.loc,area.en].some(match))return {}
  const related=(alsoHere[t]||[]).find(x=>match(others[x]))
  if(related)return {view:0,related}
  const code=members(t).find(c=>match(nameOf(c)))
  if(code)return {view:1,code}
  return null
 }
 function reveal(hit){
  const out=$('.at-detail')
  let row
  if(hit.view===1||hit.code&&k==='F'&&legendSet.includes(hit.code))row=$('[data-at-person="'+hit.code+'"]')
  else if(hit.view===2)row=$('[data-at-legend="'+hit.legend+'"]')
  else if(hit.view===3)row=$('[data-at-spot="'+hit.spot+'"]')
  else if(hit.related)row=$('[data-at-go="'+hit.related+'"]')
  if(!out||!row)return
  const extra=row.closest('details')
  if(extra)extra.open=true
  const b=row.getBoundingClientRect(),r=out.getBoundingClientRect()
  if(b.bottom>r.bottom||b.top<r.top)out.scrollTop+=b.top-r.top-12
 }
 function members(key){
  return [...new Set([...data[key].people,...(groups[key]||[])])].filter(c=>people[c])
 }
 function defaultTab(){
  return k==='C'?1:['W','N','F'].includes(k)?2:0
 }
 // Hover never changes either the active selection or the zoom level.
 function light(key){
  if(selected===key)return
  selected=key
  if(!key){fx.textContent='';return}
  if(key==='W'){
   fx.innerHTML='<rect class="at-ripple" width="1536" height="1024" mask="url(#'+id+'-sea)" fill="#1587ae" opacity=".52"/>'
   return
  }
  $('.at-cut').setAttribute('d',paths[key])
  const b=shapes[key].getBBox()
  const origin=(b.x+b.width/2)+'px '+(b.y+b.height/2)+'px'
  fx.innerHTML='<rect width="1536" height="1024" fill="#331a09" opacity=".23"/>'+
   '<g class="at-lift" style="transform-origin:'+origin+'"><image width="1536" height="1024" href="'+art+'" clip-path="url(#'+id+'-clip)"/>'+
   '<path d="'+paths[key]+'" fill="#ffc951" fill-opacity=".086" stroke="#fff9b1" stroke-linejoin="round" stroke-width="3.6"/></g>'
 }
 function seeRow(row){
  const rows=$('.at-rows')
  if(!row||!rows)return
  const a=row.getBoundingClientRect(),r=rows.getBoundingClientRect()
  if(a.top<r.top-1)rows.scrollTop-=r.top-a.top
  else if(a.bottom>r.bottom+1)rows.scrollTop+=a.bottom-r.bottom
 }
 function preview(code='',fromMap=false){
  clearTimeout(pending)
  if(peek===code&&code)return
  peek=code
  function update(){
   light(code||(listing?'':k))
   const row=code?$('.at-row[data-key="'+code+'"]'):null
   if(listing){
    for(const node of all('.at-row'))node.classList.toggle('at-hot',node===row)
    side.classList.toggle('at-browsing',!!row)
    if(fromMap)seeRow(row)
   }
   tip.hidden=!(code&&fromMap&&(!row||!desktop.matches))
   if(!tip.hidden)tip.textContent=data[code].name
  }
  if(code==='W'&&fromMap)pending=setTimeout(update,128)
  else update()
 }
 function markSelection(){
  for(const [key,shape] of Object.entries(shapes)){
   shape.setAttribute('aria-pressed',String(!listing&&k===key))
   shape.tabIndex=key===k?0:-1
  }
 }
 function setView(zoomLevel,x,y){
  z=clamp(zoomLevel,1,4);dx=clamp(x,1-z,0);dy=clamp(y,1-z,0)
  plot.style.transform='translate('+dx*100+'%,'+dy*100+'%) scale('+z+')'
  plot.classList.toggle('at-zoomed',z>1.006)
  $('.at-zooms').classList.toggle('at-west',!listing&&z>1.06&&['F','G','B'].includes(k))
  zoom[1].disabled=z<=1.005;zoom[0].disabled=z>=3.999
  freeze=performance.now()+380
 }
 function center(fit=false){
  const [x,y,mag]=anchorsByRegion[k]
  if(listing||fit)setView(1,0,0)
  else setView(mag,.5-mag*x/1536,.5-mag*y/1024)
 }
 function zoomTo(m,ax=.5,ay=.5){
  const gain=clamp(m*z,1,4)/z
  setView(gain*z,ax-(ax-dx)*gain,ay-(ay-dy)*gain)
 }
 zoom[0].onclick=()=>zoomTo(1.38)
 zoom[1].onclick=()=>zoomTo(1/1.38)
 zoom[2].onclick=()=>center(true)

 function select(code,view,origin='map'){
  if(!data[code])return
  const prior=$('.at-rows')
  if(prior)dirScroll=prior.scrollTop
  first=false;k=code;listing=false;tab=view??defaultTab()
  if(tab===1&&!members(k).length)tab=0
  if(origin!=='row')search=''
  // At full desktop scale the paper and the original borders stay in sight.
  center(desktop.matches);preview();draw()
  if(origin==='row')$('.at-index').focus({preventScroll:true})
 }
 function index(focus=false){
  first=false;listing=true
  center(true);preview();draw()
  const current=$('.at-row[aria-current="true"]')
  if(focus)(current||$('.at-search')).focus({preventScroll:true})
 }
 function draw(){
  markSelection()
  root.dataset.mode=listing?'index':'region'
  side.classList.remove('at-browsing')
  sr.textContent=listing?'지역 색인':data[k].name+' · '+tabs[tab]
  if(listing)drawIndex()
  else drawRegion()
 }
 function drawIndex(){
  side.innerHTML='<div class="at-directory"><div class="at-index-title"><h2>지역 색인</h2><small></small>'+
   '<button type="button" class="at-return" aria-label="선택한 지역으로 돌아가기">'+ico('back')+'지역 보기</button></div>'+
   '<label class="at-field">'+ico('search')+
    '<input class="at-search" type="search" aria-label="지역·인물·영물·마물 검색" placeholder="지역·인물·영물·마물 검색" autocomplete="off"></label></div>'+
   '<div class="at-scroll at-rows"></div>'
  const rows=$('.at-rows'),find=$('.at-search')
  find.value=search
  $('.at-return').onclick=()=>select(k,tab,'row')
  function renderRows(){
   search=find.value
   const q=normalize(search)
   const hits=new Map(order.map(t=>[t,lookup(t,q)]))
   const keys=order.filter(t=>hits.get(t))
   rows.innerHTML=keys.map(t=>'<button type="button" data-key="'+t+'" aria-current="'+(t===k)+'" class="at-row">'+
    '<img class="at-photo" alt="" src="'+pic(data[t].photo)+'"><span class="at-sigil" style="color:'+data[t].color+'">'+seal(t)+'</span>'+
    '<span class="at-label">'+data[t].name+'</span>'+ico('arrow')+'</button>').join('')||
    '<div class="at-empty">일치하는 지역이 없습니다.</div>'
   $('.at-index-title small').textContent=(q?'검색 결과 ':'전체 ')+keys.length+'곳'
   rows.scrollTop=q?0:dirScroll
   if(!q)seeRow($('.at-row[aria-current="true"]'))
   const entries=all('.at-row')
   entries.forEach((b,i)=>{
    b.onclick=()=>{
     const hit=hits.get(b.dataset.key)
     select(b.dataset.key,hit.view,'row')
     reveal(hit)
    }
    b.onpointerenter=e=>{if(e.pointerType!=='touch')preview(b.dataset.key)}
    b.onfocus=()=>{if(focusVisible(b))preview(b.dataset.key)}
    b.onkeydown=e=>{
     const next=({ArrowDown:i+1,ArrowUp:i-1,Home:0,End:entries.length-1})[e.key]
     if(next===undefined)return
     e.preventDefault()
     if(next<0)find.focus({preventScroll:true})
     else{
      const target=entries[Math.min(next,entries.length-1)]
      target.focus({preventScroll:true});seeRow(target)
     }
    }
   })
  }
  rows.onpointerleave=()=>preview()
  rows.onfocusout=e=>{if(!rows.contains(e.relatedTarget))preview()}
  find.oninput=renderRows
  find.onkeydown=e=>{
   if(e.isComposing)return
   if(e.key==='ArrowDown'){e.preventDefault();$('.at-row')?.focus({preventScroll:true});seeRow($('.at-row'))}
   if(e.key==='Enter'){e.preventDefault();$('.at-row')?.click()}
  }
  renderRows()
 }
 function drawRegion(){
  const v=data[k]
  personSet=members(k)
  legendSet=v.legends.map(x=>x.code).filter(c=>c&&(k!=='F'||['BZ','CA','CB'].includes(c)))
  side.innerHTML='<div class="at-ribbon"><div class="at-crest">'+seal(k)+'</div><div class="at-banner-title">'+
    '<div class="at-en">'+v.en+'</div><h2>'+v.name+'</h2></div>'+
    '<button class="at-index" type="button" aria-label="지역 색인">'+ico('list')+'색인</button></div>'+
    '<div class="at-tabs" role="group" aria-label="지역 정보">'+tabs.map((t,i)=>(i!==1||personSet.length)?'<button type="button" data-tab="'+i+'">'+t+'</button>':'').join('')+'</div>'+
    '<div class="at-scroll at-detail"></div><div class="at-jump"><button type="button" class="at-story">'+ico('book')+headlines[k]+'</button></div>'
  $('.at-ribbon').style.backgroundImage='url("'+pic(v.photo)+'")'
  $('.at-index').onclick=()=>index(true)
  $('.at-story').onclick=()=>window.go(k)
  all('.at-tabs button').forEach(b=>b.onclick=()=>{tab=+b.dataset.tab;content()})
  content()
 }
 function portraits(arr){
  return '<div class="at-ensemble '+(arr.length===1?'at-single':arr.length===2?'at-pair':arr.length===4?'at-quartet':'')+'">'+arr.map((c,i)=>{
   const color=(k==='F'?['#8b315d','#805633','#285377','#2b645c']:['#213e68','#8a3035','#503756','#2e6047'])[i%4]
   const image=anchors[c]?face(c):'<img alt="" src="faces/'+c+'.webp">'
   return '<button class="at-portrait" type="button" data-at-person="'+c+'" aria-label="'+nameOf(c)+' · '+roles[c]+' · '+R.roleDetails[c]+' 명함">'+
    '<span class="at-arch" style="--p:'+color+'">'+image+'</span><b>'+nameOf(c)+'</b><small>'+roles[c]+'</small><small class="at-role-detail">'+R.roleDetails[c]+'</small></button>'
  }).join('')+'</div>'
 }
 function related(){
  if(!alsoHere[k])return ''
  return '<div class="at-links">'+alsoHere[k].map(t=>'<button type="button" data-at-go="'+t+'"><span>'+seal(t)+'</span>'+others[t]+ico('arrow')+'</button>').join('')+'</div>'
 }
 function archive(){
  const v=data[k],rest=personSet.filter(c=>!v.people.includes(c))
  if(!rest.length)return ''
  return '<details class="at-extra"><summary>다른 인물 '+rest.length+'명</summary>'+rest.map(c=>
   '<button type="button" class="at-member" data-at-person="'+c+'" aria-label="'+nameOf(c)+' · '+roles[c]+' · '+R.roleDetails[c]+' 명함">'+
    '<img alt="" loading="lazy" src="faces/'+c+'.webp"><span><strong>'+nameOf(c)+'</strong><small>'+roles[c]+' · '+R.roleDetails[c]+'</small></span></button>').join('')+'</details>'
 }
 function content(){
  let s=''
  const v=data[k],out=$('.at-detail')
  all('.at-tabs button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.tab===tab))
  sr.textContent=v.name+' · '+tabs[tab]
  if(tab===0){
   const idx=Math.max(0,v.spots.findIndex(item=>item.bg!==v.photo)),place=v.spots[idx]
   s=titles(v.subtitle,v.intro)
   if(place)s+='<button type="button" class="at-grandview" style="background-image:url('+pic(place.bg)+')" data-at-spot="'+idx+'"><b>'+place.name+'</b>'+ico('arrow')+'</button>'
   s+=related()
  }else if(tab===1){
   s=titles(v.title,k==='C'?v.intro:'')+portraits(v.people)+archive()+related()
  }else if(tab===2){
   if(k==='F')s=titles('해동의 세 전설 영물','천년구미호 은하령, 웅신 산하, 호신 백호연은 사람의 모습으로도 산길을 걷는다고 전한다.')+portraits(legendSet)+titles('산과 궁궐, 바다의 영물')
   else s=titles(k==='W'?'파도 아래의 전설':k==='A'?'현자의 탑에 전해지는 이야기':k==='M'?'산맥의 전설':'마물과 전설')
   s+=v.legends.map((x,i)=>k==='F'&&legendSet.includes(x.code)?'':'<button class="at-legend" type="button" data-at-legend="'+i+'"><span class="at-circle">'+(x.bestiary?window.RadeaBestiary.mark(x.bestiary):x.code&&anchors[x.code]?face(x.code,'legend'):ico('book'))+
     '</span><span><strong>'+x.name+'</strong>'+(x.bestiary?'<em class="at-beast-link">영물 도감 ›</em>':'')+'<small>'+x.desc+'</small></span></button>').join('')
   s+='<button class="at-beast-all" type="button" data-at-go="bestiary">영물 도감 전체 보기 '+ico('arrow')+'</button>'
  }else s=titles('주요 명소')+'<div class="at-places">'+v.spots.map((t,i)=>'<button type="button" class="at-spot" data-at-spot="'+i+'"><img alt="" src="'+pic(t.bg)+'"><span><strong>'+t.name+'</strong><small>'+t.desc+'</small></span></button>').join('')+'</div>'
  out.innerHTML='<div class="at-content">'+s+'</div>';out.scrollTop=0
  all('[data-at-person]').forEach(b=>b.onclick=()=>window.card(b.dataset.atPerson,tab===2?legendSet:personSet))
  all('[data-at-spot]').forEach(b=>b.onclick=()=>window.place(k,+b.dataset.atSpot))
  all('[data-at-legend]').forEach(b=>b.onclick=()=>{
   const i=+b.dataset.atLegend,code=v.legends[i].code
   if(code)window.card(code,legendSet.includes(code)?legendSet:[code])
   else window.legend(k,i)
  })
  all('[data-at-go]').forEach(b=>b.onclick=()=>window.go(b.dataset.atGo))
 }

 function activate(code){
  if(!listing&&code===k)center(z>1.02)
  else select(code)
 }
 // Only the underlying unscaled geometry accepts clicks, so the lifted borders stay stable.
 for(const [key,shape] of Object.entries(shapes)){
  shape.onpointerenter=e=>{
   if(e.pointerType!=='touch'&&!pointers.size&&performance.now()>freeze)preview(key,true)
  }
  shape.onfocus=()=>{if(focusVisible(shape))preview(key,true)}
  shape.onblur=()=>preview()
  shape.onclick=e=>{if(e.detail===0)activate(key)}
  shape.onkeydown=e=>{
   if(e.altKey||e.ctrlKey||e.metaKey)return
   const at=order.indexOf(key)
   const move=({ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1})[e.key]
   if(e.key==='Enter'||e.key===' '){e.preventDefault();activate(key)}
   else if(move){
    e.preventDefault()
    if(e.shiftKey&&z>1){
     const h=e.key==='ArrowRight'||e.key==='ArrowLeft'
     setView(z,dx-(h?move*.15:0),dy-(!h?move*.15:0))
     return
    }
    if(z>1.005)center(true)
    const next=shapes[order[(at+move+order.length)%order.length]]
    shape.tabIndex=-1;next.tabIndex=0;next.focus({preventScroll:true})
   }else if(['+','=','-','0'].includes(e.key)){
    e.preventDefault()
    if(e.key==='0')center(true)
    else zoomTo(e.key==='-'?1/1.38:1.38)
   }
  }
 }
 root.onkeydown=e=>{
  if(e.key!=='Escape'||e.isComposing)return
  if(listing&&e.target.matches('input')&&e.target.value)return
  if(!listing)index(true)
  else if(!first||!desktop.matches)select(k,tab,'row')
 }
 plot.onpointerleave=()=>{if(!pointers.size)preview()}
 plot.onpointermove=e=>{
  if(!pointers.has(e.pointerId)||!start){
   if(e.pointerType==='mouse'&&!pointers.size&&e.target.dataset.id&&performance.now()>freeze)preview(e.target.dataset.id,true)
   return
  }
  const c=coords(e);pointers.set(e.pointerId,c);const g=gesture()
  if(Math.hypot(g.x-start.x,g.y-start.y)>6)dragged=true
  if(!dragged)return
  plot.classList.add('at-panning')
  const factor=clamp(start.z*g.d/Math.max(1,start.d),1,4)/start.z
  setView(factor*start.z,(g.x-c.ox)/c.w-factor*((start.x-c.ox)/c.w-start.dx),(g.y-c.oy)/c.h-factor*((start.y-c.oy)/c.h-start.dy))
 }
 let start=null,dragged=false
 function coords(e){
  const b=frame.getBoundingClientRect()
  return {x:e.clientX,y:e.clientY,w:b.width,h:b.height,ox:b.left,oy:b.top}
 }
 function gesture(){
  const [a,b]=Array.from(pointers.values())
  if(!a)return
  return {x:b?(a.x+b.x)/2:a.x,y:b?(a.y+b.y)/2:a.y,d:b?Math.hypot(a.x-b.x,a.y-b.y):1}
 }
 plot.onpointerdown=e=>{
  if(e.button!==0)return
  dragged=pointers.size>0
  if(dragged||e.pointerType!=='mouse')preview()
  pointers.set(e.pointerId,coords(e))
  start={...gesture(),dx,dy,z,region:e.target.dataset.id}
  plot.setPointerCapture(e.pointerId)
 }
 plot.onpointerup=plot.onpointercancel=plot.onlostpointercapture=e=>{
  if(!pointers.has(e.pointerId))return
  pointers.delete(e.pointerId)
  if(pointers.size){start={...gesture(),dx,dy,z};dragged=true;return}
  plot.classList.remove('at-panning')
  if(!dragged&&e.type==='pointerup'&&start?.region)activate(start.region)
  else preview()
  start=null
 }
 plot.onwheel=e=>{
  if(e.ctrlKey||e.metaKey||(!e.shiftKey&&z<=1.005))return
  e.preventDefault()
  const c=coords(e)
  zoomTo((e.deltaY||e.deltaX)>0?.86:1.16,(c.x-c.ox)/c.w,(c.y-c.oy)/c.h)
 }
 function changeLayout(){
  if(first){listing=desktop.matches;k=listing?'A':'C';tab=defaultTab()}
  center(first||desktop.matches);preview();draw()
 }
 desktop.addEventListener('change',changeLayout)
 tab=defaultTab()
 changeLayout()
 function cleanup(){
  desktop.removeEventListener('change',changeLayout)
  clearTimeout(pending)
  pointers.clear()
  root.remove()
 }
 cleanup.snapshot=()=>({k,listing,tab,search,dirScroll,z,dx,dy,first,open:!!$('.at-extra')?.open,offset:$('.at-detail')?.scrollTop||0})
 cleanup.restore=s=>{
  if(!data[s.k])return
  k=s.k;listing=s.listing;tab=s.tab;first=s.first;search=s.search;dirScroll=s.dirScroll
  setView(s.z,s.dx,s.dy);preview();draw()
  if(s.open&&$('.at-extra'))$('.at-extra').open=true
  if($('.at-detail'))$('.at-detail').scrollTop=s.offset
 }
 cleanup.select=select
 cleanup.index=index
 return cleanup
}
})();
