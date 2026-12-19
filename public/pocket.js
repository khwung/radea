/* The illustrated pocket edition uses the same destinations as the desktop art. */
(() => {
  const sigil = k => R.crests[k] ? '<span class="pk-sigil" aria-hidden="true">'+R.crests[k]+'</span>' : ''
  const button = (target, label, cls='') => {
    const [act, value]=target.split(':')
    return '<button type="button" class="'+cls+'" data-'+act+'="'+value+'">'+label+'</button>'
  }
  const card = (id,body,cls='') => button('card:'+id,body,cls)
  const name = id => R.people[id][0]
  const image = file => '<img src="bg/'+file+'.webp" alt="" draggable="false">'
  const title = (k,eyebrow,title,blurb,sub='') =>
    '<div class="pk-kicker">'+sigil(k)+'<span>'+eyebrow+'</span></div><h1>'+title+'</h1>'+
    (sub?'<div class="pk-sub">'+sub+'</div>':'')+(blurb?'<p>'+blurb+'</p>':'')
  const actions = (...items) => '<div class="pk-actions">'+items.map(([dest,label],i)=>button(dest,label,i?'pk-link':'pk-cta')).join('')+'</div>'
  const backdrop = (file,body='')=>'<div class="pk-scene">'+image(file)+body+'</div>'
  const exits = locations=>'<div class="pk-exits">'+locations.map(([dest,file,label])=>button(dest,image(file)+'<span>'+label+'</span>')).join('')+'</div>'
  // Portrait anchors in a 208 × 304 reference frame, measured at the eyes and chin.
  const anchors={
    AA:[88,80,125],AB:[98,99,144],AC:[111,83,128],AP:[104,138,209],BE:[113,117,183],
    CG:[101,87,135],CK:[103,90,135],CO:[118,95,144],
    CW:[103,132,204],CX:[98,84,132],DH:[101,128,168],DI:[111,74,113],DJ:[103,79,128],
    DK:[102,112,177],DL:[99,98,162],DM:[89,90,139],DO:[102,116,159],
    DQ:[99,94,142],DX:[62,67,121],DT:[91,122,178],DY:[101,112,172],DZ:[99,77,125],DS:[104,114,173],
    EA:window.FRAMES.EA,EB:[116,88,134],DV:[111,90,135],EC:[90,126,182],ED:[101,103,155],DU:[90,63,114],EK:[97,115,183]
  }
  function portrait(id,h=1,extra='') {
    const [x,eye,chin] = anchors[id]
    const clamp=(n,m,M)=>Math.max(m,Math.min(M,n))
    const s=clamp(h*.26/(chin-eye),Math.max(1.01/208,(h+.01)/304),1.97/208)
    const left=clamp(.5-x*s,1-208*s,0)
    const top=clamp(h*.456-eye*s,h-304*s,0)
    return '<span class="pk-shot" style="--ph:'+h+';'+extra+'"><img src="art/'+id+'.webp" loading="eager" alt="" draggable="false" style="width:'+(20800*s).toFixed(3)+'%;left:'+(left*100).toFixed(3)+'%;top:'+(top*100/h).toFixed(3)+'%"></span>'
  }
  const minis = list=>'<div class="pk-minis" style="--qty:'+list.length+'">'+list.map(([id,role])=>card(id,portrait(id)+'<small>'+role+'</small><strong>'+name(id)+'</strong>')).join('')+'</div>'
  const royal = () => title('C','카르데온 왕국','세 왕녀, 하나의 왕좌','선왕 레오하르트가 떠난 뒤,<br>카르데온을 이끌 다음 군주는 누가 될 것인가.')+
    '<div class="pk-heirs">'+[['AA','#133965'],['AB','#812628'],['AC','#55335c']].map(([id,color],i)=>card(id,portrait(id,1.34,'--hue:'+color)+'<b>'+'I'.repeat(i+1)+'</b><strong>'+name(id)+'</strong><small>제'+(i+1)+'왕녀</small>')).join('')+'</div>'+
    actions(['action:story/C','왕위 계승 구도 보기'])
  const dorga = () => backdrop('B4')+title('B','북부 설산의 장인들','도르가 왕국','설산 깊이, 왕실 대장간의 불은 꺼지지 않는다. 드워프가 벼린 강철과 노움의 기술이 만나는 곳.')+
    actions(['card:DB','여왕 바르나 만나기'],['legend:B/0','빙룡의 전설'])+exits([['place:B/0','B1','카르둠'],['place:B/1','B2','그라니움'],['place:B/3','B3','브론델']])
  const forest = () => '<div class="pk-trunk">'+button('place:D/0',image('D5')+'<span>'+sigil('D')+'세계수</span>')+'</div>'+
    title('','세리나 왕국　·　SERINA','숲의 문이 열리는 날','세계수의 뿌리에 어둠이 스며들었다.<br>엘프 여왕 엘라가 숲의 문을 열고 도움을 청한다.')+
    actions(['place:D/2','숲으로 들어가기'],['card:DE','여왕 엘라 만나기'])
  const harbor = () => title('E','THE PORT OF VERNOA','로베니아에서<br>닻을 올리다','')+
    button('place:E/0',image('E4')+'<span>로베니아 자유도시　·　대형 무역항</span><i>Lovenia</i>'+sigil('E'),'pk-letter')+
    '<p>향신료를 실은 범선이 수로를 나서자 약재를 실은 그리폰이 돛 위를 스쳐 간다.</p>'+
    actions(['action:spots/E','항구 둘러보기'],['action:people/E','상단 만나기'])
  const holy = () => '<div class="pk-glass">'+button('place:H/0',[0,1,2].map(i=>'<span style="--px:'+i+'">'+image('H4')+'</span>').join('')+'<b>루미엘 대성당</b>')+'</div>'+
    title('H','THE HOLY SEE','루마니아 신성국','새벽 종소리에 루미엘의 치유소가 문을 연다. 수인을 이단으로 볼 것인가. 교황청의 의견이 갈린다.','흰 첨탑에 종이 울리면')+
    actions(['place:H/1','교황청 방문하기'])+minis([['CW','교황'],['AC','성녀'],['CX','성기사']])
  const haedong = () => backdrop('F2','<div class="pk-pennon">'+sigil('F')+'海<br>東<br>國</div>')+
    title('','HAEDONG','해동국','왕궁 담장을 따라 등불이 켜진다.<br>해태가 오늘도 첫 순찰에 나서는 시간이다.','한경의 등불')+
    actions(['go:L','왕립 화랑원'],['action:people/F','왕실과 명문가'])+
    exits([['place:F/3','F7','왕궁'],['go:Duet','F2','연등제'],['place:F/4','F14','산사']])
  const yamato = () => button('go:Duet',image('G2')+'<span>四月　벚꽃제</span>','pk-sakura')+
    title('G','YAMATO','야마토국','벚나무 아래서 등불이 하나둘 켜진다.<br>쇼군성에서 천검학관까지 붉은 길이 이어진다.','교라쿠에 꽃비가 내리면')+
    actions(['go:O','천검학관'],['action:people/G','막부와 세 가문'])
  const spring = () => {
    const f=(region,label,festival,copy)=>button('go:'+region,image(region+'2')+'<span>'+sigil(region)+'<small>'+label+'</small><strong>'+festival+'</strong><em>'+copy+'</em></span>','pk-festival')
    return f('F','해동국','연등제','한경의 밤, 등불에 소원을 담다')+'<h1>'+sigil('G')+'동방의 두 봄<small>四月</small></h1>'+f('G','야마토국','벚꽃제','교라쿠의 봄, 꽃비 속을 걷다')
  }
  const inferno = () => backdrop('I1','<div class="pk-eclipse"></div>')+
    title('I','THE DEMON REALM','마계','마왕 디아의 깃발 아래 두 군단이 모였다.<br>검은 숲 너머로, 붉은 황무지의 밤이 깊어진다.')+
    actions(['action:spots/I','마계 진입'],['action:legends/I','마물과 전설'])+minis([['DH','마왕'],['DI','제1군단장'],['DJ','제2군단장']])
  const trading = () => title('J','혼합도시','마판','마계에서 넘어온 마석이 손을 바꾸는 밤.<br>등불 아래, 누가 당신의 정보를 사려 하는가.')+
    actions(['place:J/1','밤의 시장 둘러보기'])+minis([['DK','흑월회<br>대표'],['DL','검은 뱀<br>대표'],['DM','적월<br>용병단장'],['DO','아르고<br>마판 지부장']])
  const north = () => backdrop('T23','<svg class="pk-northstar" viewBox="0 0 120 120" aria-hidden="true"><g stroke="currentColor" fill="none" stroke-width=".8"><circle cx="60" cy="60" r="42"/><circle cx="60" cy="60" r="47" stroke-dasharray="1 3"/><path d="M60 0L67 53 120 60 67 67 60 120 53 67 0 60 53 53Z" fill="#ffefcb38"/><path d="M22 22L60 52 98 22 68 60 98 98 60 68 22 98 52 60Z"/></g></svg>')+
    title('','NORTHERN FRONTIER','북부 미개척지','북부 가도 너머, 마지막 이정표가 사라진다.<br>고원과 산맥 사이에는 아직 이름 없는 유적이 잠들어 있다.')+
    actions(['action:legends/N','마물 기록 보기'],['place:N/1','고원의 야영지'])+
    '<div class="pk-wild">'+[['산맥','와이번',1],['초원과 숲','세이버타이거',2],['대형 마물','베히모스',0]].map(([type,label,i])=>button('legend:N/'+i,'<small>'+type+'</small><strong>'+label+'</strong>')).join('')+'</div>'
  const roads = () => backdrop('T18')+'<div class="pk-crossroads">'+title('','THE CROSSROADS','북부 중립 가도','내해 북쪽에서 마판을 떠난 길이 셋으로 갈라진다. 가도 위에서 어디로 향할지 정해 보자.')+'</div>'+
    exits([['go:I','I1','서쪽 · 마계'],['go:N','T23','북쪽 · 미개척지'],['go:B','B1','동쪽 · 도르가']])
  const sea = () => card('EK',portrait('EK')+'<small>해룡　·　해린</small>','pk-tide')+title('','THE EASTERN SEA','두 나라 사이의 해룡','해동과 야마토 사이 뱃길을 따라 깊은 물살이 흐른다. 물결 아래에서 해린이 배들의 움직임을 읽는다.')+
    actions(['card:EK','해린 명함 보기'],['action:legends/W','바다의 전설'])
  const radien = () => backdrop('C14')+title('K','카르데온 왕국　·　라디엔','라디엔 왕립 아카데미','강의실의 첫 주문부터 대련장의 마지막 일합까지. 같은 마나를 다루는 두 학과가 한 교정에서 만난다.')+
    '<div class="pk-schools">'+[['AP','검술학과','신체 강화 · 검술 · 무기술'],['BE','마법학과','속성 마법 · 치유 · 마법 실습']].map(([c,label,info],i)=>button('action:roster/K/'+i,'<span class="pk-scholar">'+portrait(c,1.24)+'<span>'+name(c)+' · '+R.roles[c].split(' ').pop()+'</span></span><span class="pk-study"><strong>'+label+'</strong><small>'+info+'</small><span>학과 명부</span></span>','pk-major')).join('')+'</div>'
  const blades = () => title('O','야마토국　·　교라쿠','천검학관','첫 수업을 알리는 종이 도장에 울린다.<br>같은 영력에서 갈라진 세 갈래 수련의 길.')+
    '<div class="pk-slices">'+[['CG','검술부','#641430'],['CK','음양부','#113f50'],['CO','인술부','#36223e']].map(([c,t,col],i)=>'<button type="button" class="pk-major" data-action="roster/O/'+i+'" style="--hue:'+col+'" aria-label="'+t+' 명부 열기 · '+name(c)+' 1학년"><span class="pk-trainee">'+portrait(c,1.6)+'<span>'+name(c)+' · 1학년</span></span><span class="pk-discipline"><strong>'+t+'</strong></span></button>').join('')+'</div>'+
    actions(['action:roster/O/0','학관 명부 열기'])
  const teams = {
    P:['황금사자','SS급　·　고난도 토벌','대륙 4대 모험단 중 유일한 SS급. 타미가 길을 읽고, 사브라와 자이라가 나란히 강적을 맞는다.','카르데온 북서부 · 혼합도시 마판',[['DX','쌍검술'],['DQ','단장'],['DT','단검술·정찰']]],
    Q:['은빛나침반','S급　·　미개척지·유적 탐사','정령의 기척을 따라 중립 가도에서 도르가의 설산까지, 고대 유적을 찾아 나선다.','중립 가도 · 도르가',[['DZ','궁술'],['DY','단장'],['DS','마도총기']]],
    R:['청룡','S급　·　대형 마물 토벌과 호위','청룡의 호위는 마지막 한 사람까지 무사히 돌아왔을 때 끝난다. 해동에서 도르가까지, 진설아가 길을 연다.','해동국 · 도르가',[['EA','단장'],['EB','도술'],['DV','방패·창술']]],
    S:['월영','S급　·　특수 마물·저주·요괴 조사','야마토와 해동, 두 나라의 밤에 발자취가 끊기면 아야메와 동료들이 실종자의 흔적을 좇는다.','해동국 · 야마토국',[['EC','단장'],['ED','음양술'],['DU','격투술']]]
  }
  function company(k) {
    const [label,rank,desc,region,members]=teams[k]
    return title(k,rank,label,desc)+'<div class="pk-team">'+members.map(([c,role])=>card(c,portrait(c,k==='P'?1.54:1)+'<strong>'+name(c)+'</strong><small>'+role+'</small>')).join('')+'</div>'+
      button('go:Routes','<span>주요 활동권</span>'+region,'pk-route')
  }
  const slides={C:royal,B:dorga,D:forest,E:harbor,H:holy,F:haedong,G:yamato,Duet:spring,I:inferno,J:trading,N:north,M:roads,W:sea,K:radien,O:blades}
  window.mobileHero = k => {
    if(!slides[k]&&!teams[k])return ''
    return '<div class="pk pk-'+k+(teams[k]?' pk-party':'')+'"><div class="pk-inside">'+(teams[k]?company(k):slides[k]())+'</div></div>'
  }
})()
