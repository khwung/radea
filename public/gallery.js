/* Radea illustration archive. The normal set is bundled. SX uses the existing bucket after consent. */
(() => {
'use strict';
const D=window.RADEA_GALLERY_DATA, {people,factions}=window.R;
const categories={N:'감정·표정',O:'일상·교류',Q:'전투·야영',SK:'전투 삽화',SX:'특별 이미지'};
const normal=['N','O','Q','SK'];
const owner=Object.fromEntries(factions.flatMap(f=>f.people.map(c=>[c,f.name])));
const all=Object.keys(people), perPage=12, fmt=n=>n.toLocaleString('ko-KR');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const files=(c,k)=>D.images[c]?.[k]||[];
const count=(c,keys)=>keys.reduce((n,k)=>n+files(c,k).length,0);
const total=keys=>all.reduce((v,c)=>v+count(c,keys),0);
const num=f=>Number(f.split('.')[0]);
const refreshedSX=new Set(['AN','CA','DC','EA']);
const pathFor=(c,k,f)=>[c,k,f].map(encodeURIComponent).join('/');
const url=(c,k,f)=>{
 if(k==='portrait')return 'portraits/'+c+'.webp';
 if(k!=='SX')return 'character/'+pathFor(c,k,f);
 return D.base+'/'+pathFor(c,k,f)+(refreshedSX.has(c)?'?v=20261219':'');
};
const dragonForms={EI:'빙룡',EJ:'고대 드래곤',EK:'해룡'};
function label(c,k,f){
 const n=num(f), order=String(n).padStart(2,'0');
 if(k==='portrait')return '대표 초상';
 if(k==='N')return D.emotionLabels[n]||categories.N+' '+n;
 if(k==='SX')return D.specialLabels?.[n]||categories.SX+' '+order;
 if(k==='SK'){
  if(dragonForms[c])return n===3?dragonForms[c]+' 본체':'인간형 · '+n;
  return '전투 장면 '+order;
 }
 return D.sceneLabels?.[k]?.[n]||categories[k]+' '+order;
}
function galleryFormat(c,k){
 if(k==='SK')return c==='BK'?'ga-naval':'ga-square';
 if(k==='N'&&c!=='BK'&&c!=='CP'&&files(c,k).length===5)return 'ga-wide';
 return '';
}
function techniqueList(c,k){
 const titles=D.skills[c];
 if(k!=='SK'||!titles?.length)return '';
 return '<section class="ga-skills"><h3>대표 기술</h3><p>'+titles.map(s=>'<span>'+esc(s)+'</span>').join('')+'</p></section>';
}
let confirmed=false;
try{confirmed=sessionStorage.getItem('radea-special-notice')==='yes'}catch{}
function mount(root,{mode='gallery',code,go,declineSpecial,onSelect,saved}){
 const special=mode==='special', keys=special?['SX']:normal, pool=all.filter(c=>!special||files(c,'SX').length);
 let selected=pool.includes(code)?code:pool[0], category=keys.find(k=>files(selected,k).length)||keys[0], query='',group='all',page=0;
 const eligibleGroups=[...new Set(pool.map(c=>owner[c]||'기타'))];
 if(!special&&saved&&pool.includes(saved.selected)){
  selected=saved.selected;
  if(keys.includes(saved.category))category=saved.category;
  if(eligibleGroups.includes(saved.group))group=saved.group;
  query=saved.query||'';page=saved.page||0;
 }
 root.archiveState=()=>({selected,category,query,group,page,scroll:$('#gaRoster')?.scrollTop||0,scrollX:$('#gaRoster')?.scrollLeft||0});
 const $=s=>root.querySelector(s);
 function href(m,c=selected){return '#'+m+(c?'/'+c:'')}
 function nav(){const dest=files(selected,'SX').length?'special/'+selected:'special';return '<nav class="ga-mode" aria-label="이미지 도감 분류"><a data-go="gallery/'+selected+'" href="'+href('gallery')+'" '+(!special?'aria-current="page"':'')+'>일반 이미지 도감 <small>'+fmt(total(normal))+'장</small></a><a class="ga-adult" data-go="'+dest+'" href="#'+dest+'" '+(special?'aria-current="page"':'')+'><span class="ga-19">19</span> 19금 이미지 도감 <small>'+fmt(total(['SX']))+'장</small></a><a class="ga-best-link" data-go="bestiary" href="#bestiary">영물 도감 <small>7종 + 해태</small></a></nav>'}
 function shell(){root.innerHTML='<div class="ga-wrap"><div class="ga-head"><div class="eyebrow">ILLUSTRATION ARCHIVE</div><h1>이미지 도감</h1><div class="ga-rule">◇</div><p>라데아 대륙의 인물과 장면</p></div><div id="gaNav">'+nav()+'</div><div id="gaBody"></div></div>'}
 function allowed(){return !special||confirmed}
 function rosterMatches(){let q=query.replace(/\s/g,'').toLowerCase();return pool.filter(c=>(group==='all'||owner[c]===group)&&[c,...people[c].slice(0,3),window.R.roleSearch[c],owner[c]].join(' ').replace(/\s/g,'').toLowerCase().includes(q))}
 function roster(){const matches=rosterMatches();$('#gaCount').textContent=matches.length+' / '+pool.length+'명';$('#gaRoster').innerHTML=matches.length?matches.map(c=>'<button type="button" class="ga-person '+(c===selected?'is-active':'')+'" data-ga-char="'+c+'" '+(c===selected?'aria-current="true"':'')+'><img src="faces/'+c+'.webp" loading="lazy" decoding="async" alt=""><span><b>'+esc(people[c][0])+'</b><small>'+esc(window.R.roles[c])+'</small><small class="ga-affiliation">'+esc(window.R.roleDetails[c])+'</small></span><i>'+fmt(count(c,keys))+'장</i></button>').join(''):'<p class="ga-none">검색 결과가 없습니다.</p>'}
 function layout(){if(!allowed())return;$('#gaBody').innerHTML='<div class="ga-layout"><aside class="ga-sidebar"><div class="ga-side-title"><h2>인물 명부</h2><span id="gaCount"></span></div><label class="ga-search"><span aria-hidden="true">⌕</span><input id="gaSearch" type="search" placeholder="이름·소속·직책 검색" aria-label="인물 검색" autocomplete="off"></label><select id="gaGroup" aria-label="소속 필터"><option value="all">전체 세력</option>'+eligibleGroups.map(g=>'<option value="'+esc(g)+'">'+esc(g)+'</option>').join('')+'</select><div id="gaRoster" class="ga-roster"></div></aside><article class="ga-book" aria-label="펼쳐진 이미지 도감"><div id="gaLeft" class="ga-leaf ga-left"></div><div id="gaRight" class="ga-leaf ga-right"></div></article></div>';roster();drawBook();revealSelected()}
 function pager(n){if(n<=1)return '';return '<div class="ga-pager" aria-label="갤러리 페이지"><button data-ga-page="'+(page-1)+'" '+(page<=0?'disabled':'')+'>이전</button>'+Array.from({length:n},(_,i)=>'<button class="'+(i===page?'is-active':'')+'" data-ga-page="'+i+'" '+(i===page?'aria-current="page"':'')+'>'+(i+1)+'</button>').join('')+'<button data-ga-page="'+(page+1)+'" '+(page>=n-1?'disabled':'')+'>다음</button></div>'}
 function gallery(){let a=files(selected,category), n=Math.max(1,Math.ceil(a.length/perPage));page=Math.max(0,Math.min(page,n-1));let start=page*perPage;
  return techniqueList(selected,category)+'<div class="ga-result"><span>'+fmt(a.length)+'장'+(a.length?' · '+(start+1)+'–'+Math.min(start+perPage,a.length)+' 표시':'')+'</span><span>이미지 클릭 시 확대</span></div>'+(a.length?'<div class="ga-grid '+galleryFormat(selected,category)+'">'+a.slice(start,start+perPage).map((f,i)=>'<button type="button" class="ga-shot" data-ga-image="'+(start+i)+'" aria-label="'+esc(people[selected][0]+' '+label(selected,category,f))+'"><div class="ga-imgframe"><img loading="lazy" decoding="async" src="'+url(selected,category,f)+'" alt="'+esc(label(selected,category,f))+'" referrerpolicy="no-referrer"></div><div class="ga-caption"><b>'+esc(label(selected,category,f))+'</b><small>'+category+' '+String(num(f)).padStart(2,'0')+'</small></div></button>').join('')+'</div>':'<div class="ga-paper-empty">아직 등록된 이미지가 없습니다.</div>')+pager(n)}
 function syncCharacterNav(matches){
  const nav=$('.ga-char-pagination'),card=$('.ga-card-link'),idx=matches.indexOf(selected),n=matches.length;
  if(group!=='all'||query.trim())card.dataset.set=idx<0?selected:matches.join(' ');
  else delete card.dataset.set;
  if(idx<0||n<2){nav.replaceChildren();return}
  const prev=matches[(idx+n-1)%n],next=matches[(idx+1)%n];
  nav.innerHTML='<button data-ga-char="'+prev+'">‹ '+esc(people[prev][0])+'</button><button data-ga-char="'+next+'">'+esc(people[next][0])+' ›</button>';
 }
 function refilter(){
  const matches=rosterMatches();
  if(matches.length&&!matches.includes(selected))return select(matches[0]);
  roster();syncCharacterNav(matches);revealSelected();
 }
 function drawBook(){if(!allowed())return;
  const p=people[selected];
  $('#gaNav').innerHTML=nav();
  $('#gaLeft').innerHTML='<div class="ga-leaf-head"><span class="ga-ink">PERSONAE</span><span>'+esc(selected)+'</span></div><div class="ga-profile"><div class="ga-profile-copy"><h2>'+esc(p[0])+'</h2><p class="ga-job">'+esc(p[1]+(window.R.roles[selected].includes('가문의 가주')?' · 가주':selected==='BF'?' · 라디엔 본점':''))+'</p><p class="ga-meta">'+esc(p[2])+'</p></div><button type="button" class="ga-portrait" data-ga-portrait aria-label="'+esc(p[0])+' 대표 초상 확대"><img src="art/'+selected+'.webp" alt=""><span aria-hidden="true"><svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="8" cy="8" r="6"/><path d="M12.6 12.6 18 18M5 8h6M8 5v6"/></svg>초상 보기</span></button></div><div class="ga-summary"><b>'+esc(owner[selected]||'기타')+'</b><span>등록 이미지 '+fmt(count(selected,keys))+'장</span></div><p class="ga-bio">'+esc(p[3])+'</p><button class="ga-card-link" data-card="'+selected+'">인물 명함 열기　→</button><div class="ga-char-pagination"></div>';
  syncCharacterNav(rosterMatches());
  $('#gaRight').innerHTML='<div class="ga-leaf-head"><span class="ga-ink">ILLUSTRATION RECORD</span><span>'+esc(selected)+'</span></div><h2 class="ga-title">'+(special?'특별 이미지':'장면 기록')+'</h2><div class="ga-tabs" role="group" aria-label="이미지 종류">'+keys.filter(k=>files(selected,k).length).map(k=>'<button type="button" class="'+(k===category?'is-active':'')+'" aria-pressed="'+(k===category)+'" data-ga-cat="'+k+'">'+categories[k]+' <small>'+files(selected,k).length+'</small></button>').join('')+'</div><div id="gaImages">'+gallery()+'</div>';
 }
 function revealSelected(){
  const row=$('#gaRoster'),active=$('#gaRoster .is-active');
  if(!row||!active)return;
  const r=row.getBoundingClientRect(),a=active.getBoundingClientRect();
  if(a.top<r.top)row.scrollTop+=a.top-r.top;
  else if(a.bottom>r.bottom)row.scrollTop+=a.bottom-r.bottom;
  if(a.left<r.left||a.right>r.right)row.scrollLeft+=a.left-r.left;
 }
 function select(c){if(!pool.includes(c)||!allowed())return;selected=c;if(!files(c,category).length)category=keys.find(k=>files(c,k).length)||keys[0];page=0;roster();drawBook();revealSelected();onSelect?.(selected,root.archiveState());}
 function viewer(index,portrait=false){if(!allowed())return;
  const c=selected,k=portrait?'portrait':category;
  const a=portrait?['1.webp']:files(c,k);if(!a.length)return;let i=index,sx=0,sy=0;
  const d=document.createElement('dialog');d.className='ga-viewer';d.setAttribute('aria-label','이미지 확대 보기');
  d.innerHTML='<div class="ga-viewhead"><div><h2></h2><p></p></div><button data-ga-close aria-label="닫기" autofocus>×</button></div><div class="ga-viewbody"><button data-ga-prev class="ga-view-arrow" aria-label="이전 이미지">‹</button><img alt="" referrerpolicy="no-referrer"><button data-ga-next class="ga-view-arrow" aria-label="다음 이미지">›</button></div><div class="ga-viewfoot"><button data-ga-prev>← 이전</button><span aria-live="polite"></span><button data-ga-next>다음 →</button></div>';
  if(portrait)d.classList.add('ga-single');
  let img=d.querySelector('img');
  const draw=()=>{let f=a[i];d.querySelector('h2').textContent=people[c][0];d.querySelector('p').textContent=label(c,k,f);img.alt=people[c][0]+' · '+label(c,k,f);img.removeAttribute('data-retried');img.classList.remove('ga-failed');img.closest('.ga-viewbody').classList.remove('ga-load-error');img.src=url(c,k,f);d.querySelector('.ga-viewfoot span').textContent=(i+1)+' / '+a.length;d.querySelectorAll('[data-ga-prev]').forEach(b=>b.disabled=a.length<2);d.querySelectorAll('[data-ga-next]').forEach(b=>b.disabled=a.length<2)};
  const step=n=>{i=(i+n+a.length)%a.length;draw()};
  d.addEventListener('click',e=>{if(e.target.closest('[data-ga-close]'))d.close();else if(e.target.closest('[data-ga-prev]'))step(-1);else if(e.target.closest('[data-ga-next]'))step(1);else if(e.target===d)d.close()});d.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}});
  img.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});img.addEventListener('touchend',e=>{let t=e.changedTouches[0];if(Math.abs(t.clientX-sx)>50&&Math.abs(t.clientY-sy)<60)step(t.clientX<sx?1:-1)},{passive:true});
  d.addEventListener('close',()=>{img.removeAttribute('src');d.remove()});root.append(d);draw();d.showModal();
 }
 function notice(){if(allowed())return layout();$('#gaBody').innerHTML='<div class="ga-gated"><span class="ga-19">19</span><h2>성인 콘텐츠 열람 안내</h2><p>특별 이미지를 열람하기 전에 안내를 확인해 주세요.</p><button class="ga-reopen">안내 다시 열기</button></div>';
  const d=document.createElement('dialog');d.className='ga-age';d.setAttribute('aria-labelledby','gaNoticeTitle');d.innerHTML='<div class="ga-age-seal">19</div><h2 id="gaNoticeTitle">성인 콘텐츠 열람 안내</h2><p>이 도감에는 성인 대상 이미지가 포함되어 있습니다.<br>19세 미만은 열람할 수 없습니다.</p><p class="ga-age-question">19세 이상이며 계속 열람하시겠습니까?</p><div class="ga-age-actions"><button data-ga-no autofocus>아니오 · 돌아가기</button><button data-ga-yes>예 · 입장하기</button></div>';
  const decline=()=>{d.close();declineSpecial(code)};d.querySelector('[data-ga-no]').onclick=decline;d.querySelector('[data-ga-yes]').onclick=()=>{confirmed=true;try{sessionStorage.setItem('radea-special-notice','yes')}catch{};d.close();layout()};d.addEventListener('cancel',e=>{e.preventDefault();decline()});d.addEventListener('close',()=>d.remove());root.append(d);d.showModal();
 }
 root.onclick=e=>{if(!allowed()){if(e.target.closest('.ga-reopen'))notice();return}const b=e.target.closest('button');if(!b)return;if(b.hasAttribute('data-ga-portrait'))viewer(0,true);else if(b.dataset.gaChar)select(b.dataset.gaChar);else if(b.dataset.gaCat){category=b.dataset.gaCat;page=0;drawBook()}else if(b.dataset.gaPage!==undefined&&!b.disabled){page=Number(b.dataset.gaPage);$('#gaImages').innerHTML=gallery()}else if(b.dataset.gaImage!==undefined)viewer(Number(b.dataset.gaImage))};
 root.oninput=e=>{if(e.target.id==='gaSearch'){query=e.target.value;refilter()}};root.onchange=e=>{if(e.target.id==='gaGroup'){group=e.target.value;refilter()}};
 // A failed remote object displays an explicit fallback instead of silently substituting an image.
 root.addEventListener('error',e=>{const img=e.target;if(img.tagName!=='IMG'||!img.closest('.ga-imgframe,.ga-viewbody'))return;if(special&&allowed()&&img.hasAttribute('src')&&img.src.startsWith(D.base+'/')&&!img.hasAttribute('data-retried')){
    const tail=img.src.slice(D.base.length+1), alternative=tail.startsWith('character/')?tail.slice(10):'character/'+tail;
    img.setAttribute('data-retried','yes');img.src=D.base+'/'+alternative;return;
  }
  img.classList.add('ga-failed');img.closest('.ga-viewbody')?.classList.add('ga-load-error');img.alt='이미지를 불러올 수 없습니다';if(img.closest('.ga-imgframe'))img.closest('.ga-imgframe').classList.add('ga-load-error')},true);
 root.addEventListener('load',e=>{if(e.target.tagName==='IMG'){e.target.classList.remove('ga-failed');e.target.closest('.ga-viewbody')?.classList.remove('ga-load-error');e.target.closest('.ga-imgframe')?.classList.remove('ga-load-error')}},true);
 shell();if(allowed())layout();else notice();
 if(!special&&saved){$('#gaSearch').value=query;$('#gaGroup').value=group;$('#gaRoster').scrollTop=saved.scroll||0;$('#gaRoster').scrollLeft=saved.scrollX||0}
}
window.RadeaGallery={mount};
})();
