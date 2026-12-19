// 현자의 탑 · 영물 도감
(() => {
'use strict'
const entries=[
 {id:'092',folder:'A',people:['BG'],fly:true,ride:true,sceneName:'세르디아',title:'서부 절벽의 비행 사냥꾼',aliases:'와이번 알 와이번 새끼 와이번 둥지 비룡 카르데온 서쪽 마판 남서 해안 북부 산맥 비행',appearance:'흑갈색 비늘에 배판은 옅고, 금빛 눈 위로 뿔 두 개가 솟았다. 새끼 때부터 네 발로 걷는다. 등에 적갈색 막날개 한 쌍과 가시가 있고 꼬리 끝은 화살촉 모양이다.',
  name:'와이번',at:'서부 해안 산맥',regions:['C','J','N'],circle:'평균 3~5',size:'몸길이 5~6m',span:'날개폭 10~12m',food:'날고기와 큰 생선',
  lead:'카르데온 서부와 마판 남서쪽의 절벽을 살펴보자. 바위 턱에 뼈와 비늘이 쌓였다면 와이번의 둥지가 가깝다. 북부 미개척지의 산맥에도 깃든다.',
  notes:[['둥지와 알','의뢰 없이도 절벽 둥지에서 알을 훔치거나 새끼를 포획할 수 있다. 들키면 부모가 공격하거나 뒤쫓는다. 절벽에서 떨어진 새끼를 구조해 기르기도 한다.'],['경매와 의뢰','상급 알은 경매에서 10만~25만G에 거래된다. 세르디아에서 회수 의뢰를 받을 때는 알이 누구에게 돌아가는지 계약을 살핀다.'],['부화와 비행','산란 후 약 1~3개월이면 부화한다. 조련사에게 돌아오는 활공을 익히고 빈 안장과 모래주머니에 차례로 적응하면 부화 약 2년 뒤 기수 한 명과 공중전에 나설 수 있다.']],
  skill:[['화염 발톱','앞발톱을 붉게 달궈 가까이 있는 상대를 할퀸다.'],['용암 숨결','고개를 낮춰 땅에 불길을 뿜고 퇴로를 차단한다.'],['작열 광선','턱을 들어 금백색 열선을 곧게 쏜다. 쏘는 동안에는 방향을 틀기 어렵다.']],art:[1,2,3,4,5,6]},
 {id:'060',folder:'B',people:['DD'],ride:true,sceneName:'그라니움',title:'눈 아래의 숨결을 찾는 늑대',aliases:'서리 늑대 설원 광산 고갯길 구조대 조난 수색',appearance:'흰 털과 회청색 눈, 두툼한 목털과 위로 말린 꼬리가 특징이다. 발이 넓고 냉기를 모을 때는 얼굴과 다리에 푸른빛이 흐른다.',
  name:'아이스 울프',at:'도르가 설원',regions:['B'],circle:'평균 2~4',size:'어깨높이 1.3~1.5m',span:'무리 생활',food:'말린 생선과 고기',
  lead:'도르가의 광부들은 고갯길을 오르기 전 아이스 울프에게 장갑 냄새를 맡게 한다. 수색 중 늑대가 눈밭에 코를 묻고 엎드리면 구조대는 그 아래에 빈 공간이 있는지 살핀다.',
  notes:[['새끼 찾기','설원과 광산 고갯길의 바위굴에서 새끼를 낳는다. 알은 없다. 새끼를 포획하다 들키면 무리가 길목을 막거나 냄새를 따라 뒤쫓는다.'],['구조와 분양','무리에서 떨어진 새끼를 구해 키울 수 있다. 도르가 구조대 조련사에게 분양받는 비용은 8천~2만G 정도다.'],['수색과 이동','옷 냄새를 따라 조난자를 찾으면 조련사를 부르도록 가르친다. 승용 훈련을 마친 튼튼한 개체는 생후 약 18개월부터 가볍게 무장한 기수 한 명을 태운다.']],
  skill:[['서리 송곳니','송곳니에 냉기를 모아 물린 부위의 근육을 굳힌다.'],['백설 포위','눈을 차올려 시야를 가리고 무리와 함께 적을 에워싼다.'],['빙륜 방벽','네 발로 버티며 등 뒤에 얼음 고리를 펼쳐 한 방향에서 오는 충격을 줄인다.']],art:[2,3,4,5,6]},
 {id:'122',folder:'C',people:['CR'],fly:true,ride:true,sceneName:'베르노아 무역항',title:'해협의 하늘길을 잇는 날개',aliases:'그리폰 알 그리폰 새끼 그리폰 둥지 그리폰 운송 상단 항구 구조',appearance:'흰 독수리의 머리와 금빛 눈, 굽은 부리와 갈퀴 같은 앞발이 눈에 띈다. 갈색 날개 끝은 금빛이고 사자의 뒷다리와 털술이 달린 꼬리가 있다.',
  name:'그리폰',at:'로베니아 중앙 해협',regions:['E'],circle:'평균 3~5',size:'어깨높이 1.7~1.9m',span:'날개폭 9~11m',food:'생선과 고기',
  lead:'베르노아 부두에선 상단마다 다른 색의 깃발을 올린다. 중앙 해협을 건너온 그리폰이 약재와 경매 증서를 싣고 제 깃발을 찾아 내려앉는다. 대륙 곳곳에 사는 그리폰은 이 해협의 절벽에도 둥지를 튼다.',
  notes:[['둥지와 구조','둥지에서 알을 훔치거나 새끼를 포획할 수 있다. 들키면 부모가 공격하거나 추격한다. 둥지에서 떨어지거나 어미를 잃은 새끼를 구해 키울 수도 있다.'],['구매와 위탁','베르노아 상단 농장에서 알을 5만~12만G에 살 수 있다. 상단이 맡긴 그리폰을 대신 기르면 보수를 받는다.'],['부화와 운송','알은 산란 후 약 2개월이면 깬다. 훈련을 마치면 부화 약 2년 뒤 기수 한 명과 소량의 귀중품을 나른다. 짐이 무겁거나 맞바람이 강하면 비행이 어렵다.']],
  skill:[['해풍 활공','해풍에 몸을 실어 먼 거리를 적은 힘으로 난다.'],['황금 돌풍','힘찬 날갯짓으로 앞을 가로막은 상대를 밀어낸다.'],['갈퀴 제압','내려앉으며 앞발로 상대를 눌러 움직임을 막는다.']],art:[1,2,3,4,5,6]},
 {id:'094',folder:'D',people:['BW','BY','CB'],ride:true,sceneName:'청운',letters:'靈虎',title:'능선의 발걸음을 읽는 범',aliases:'호랑이 백호연 영호랑이 청운 영호 해동 영호 청룡 모험단',appearance:'주황색 털에 검은 줄무늬가 있고 볼과 가슴은 희다. 눈은 호박색이며 꼬리가 길다. 호신 백호연과 별개의 존재로, 하늘을 날거나 사람으로 변하지 않는다.',
  name:'영호',at:'해동국 청운',regions:['F'],circle:'평균 3~5',size:'어깨높이 1.4~1.6m',span:'산과 계곡',food:'사슴 고기',
  lead:'청운의 범은 신력으로 가까운 발걸음의 진동을 읽는다. 약초꾼들은 길목의 소나무에 새 발톱 자국이 나 있으면 계곡을 돌아간다.',
  notes:[['바위굴과 계곡','외진 바위굴에서 새끼를 낳는다. 알은 없다. 새끼를 포획하다 들키면 어미가 뒤쫓는다. 홍채린이나 청룡 모험단과 덫이나 급류에 빠진 새끼를 구하러 나서기도 한다.'],['교감과 거래','어미를 못 찾은 새끼가 곁에 남으면 직접 돌볼 수 있다. 야생 성체도 신뢰가 쌓이면 길을 함께한다. 값은 개별 협상하며 주인이 바뀌면 새로 교감해야 한다.'],['동행과 성장','생후 약 2년이 지나 승용 훈련을 마치고 스스로 등을 내주면 경장 기수 한 명이 탈 수 있다. 한경의 해태도 한때 청운의 영호였다.']],
  skill:[['바위뜀','뒷발에 신력을 모아 바위를 박차고 뛰어올라 앞발로 덮친다.'],['산울림','목과 등에 금빛 불길을 두르고 포효해 상대를 주춤하게 한다.'],['화염 돌진','금빛 불길을 길게 끌며 정면을 돌파한다.']],art:[2,3,4,5,6]},
 {id:'123',folder:'E',people:['CC'],fly:true,ride:true,sceneName:'미나토',letters:'疾風',title:'돛과 호각을 기억하는 매',aliases:'거대한 매 하야테 알 거대 매 질풍 해상 정찰',appearance:'금빛 눈 주위가 짙고 부리는 검게 굽었다. 갈색 몸에 황금빛 날개깃이 돋고 부채꼴 꼬리에는 검은 띠가 있다.',
  name:'하야테',at:'야마토 해안',regions:['G'],circle:'평균 2~4',size:'몸길이 2.5~3m',span:'날개폭 7~9m',food:'작은 생선과 살코기',
  lead:'하야테는 쇼군과 무사 가문이 해상 정찰에 쓰는 거대한 매다. 미나토의 선원에게 깃발과 호각 소리를 익힌 매는 섬과 섬 사이에서 자기 배를 찾아온다.',
  notes:[['절벽 둥지','야마토 해안 절벽의 둥지에서 알을 훔치거나 새끼를 포획할 수 있다. 들키면 부모가 급강하해 공격한다. 둥지 아래로 떨어진 새끼를 구해 기를 수도 있다.'],['구매와 위탁','미나토의 매 조련사는 알을 3만~8만G에 판다. 무사 가문의 매를 맡아 기를 때는 약속한 때에 돌려준다.'],['부화와 정찰','산란 후 약 6주 만에 부화한다. 부화 약 18개월 뒤부터 훈련된 대형 성체만 경장 기수 한 명을 태울 수 있다. 안개와 무거운 짐에 약하다.']],
  skill:[['바람읽기','영력으로 기류의 변화를 읽어 섬에서 배로 돌아갈 길을 찾는다.'],['질풍 강하','급강하한 뒤 수면 가까이에서 꼬리를 펼쳐 방향을 튼다.'],['구조 선회','표류자 위를 크게 돌며 선원들에게 위치를 알린다.']],art:[1,2,3]},
 {id:'124',folder:'F',people:['AC','CW'],sceneName:'루미엘 대성당',title:'역대 성녀를 선택한 성수',aliases:'성녀 선출 성녀의 선택 세라피온 루시아 신성',appearance:'순백의 말과 닮았다. 은백색 갈기와 꼬리가 길고 이마 한가운데에 나선형 외뿔이 있다. 날개는 없다.',
  name:'유니콘',at:'루미엘 대성당',regions:['H'],circle:'6',size:'어깨높이 1.7m',span:'외뿔 길이 약 50cm',food:'어린 풀과 잘 익은 배',
  lead:'루미엘 대성당 뒤편 숲에는 수백 년 동안 역대 성녀를 고른 성수가 머문다. 성녀를 고르는 날이면 모두가 길을 비우고 유니콘이 먼저 다가오기를 기다린다.',
  notes:[['샘가에서','성기사의 안내로 숲에 들어가거나 샘을 돌보며 유니콘이 스스로 다가오기를 기다린다.'],['성녀의 징표','치료를 받거나 뿔에 닿는 것만으로 성녀가 되지는 않는다. 교황도 선택을 강요할 수 없다. 현 성녀는 카르데온 제3왕녀 세라피온이다.'],['성수의 삶','매매와 조련, 탑승, 번식 사업은 불가능하다. 번식 방식이나 알과 새끼를 얻는 방법도 알려지지 않았다.']],
  skill:[['은빛 축복','부상자에게 뿔을 대고 마나의 흐름을 안정시킨다.'],['정화의 뿔','가까운 곳의 오염을 푸른빛으로 억제한다. 광역 정화나 부활은 불가능하다.'],['성녀의 선택','유니콘이 먼저 이마에 뿔을 대고 은빛 고리가 나타났다 사라지면 교단은 그 선택을 공인한다.']],art:[3]},
 {id:'125',folder:'G',people:['DP'],fly:true,sceneName:'현자의 탑',title:'소식을 전하고 모으는 전령',aliases:'탑의 전령 클라리스 서신 편지 소식 기록원',appearance:'은회색 깃털에 짙은 가슴 반점, 솟은 귀깃, 검은 얼굴 테가 있다. 눈은 청색과 금빛을 띠고 부리와 발톱은 검다.',
  name:'은빛 올빼미',at:'현자의 탑',regions:['A'],circle:'평균 1~2',size:'몸길이 55~65cm',span:'날개폭 1.4~1.7m',food:'작은 물고기',
  lead:'중앙 내해의 바위틈과 현자의 탑 처마에는 은빛 올빼미가 둥지를 튼다. 올빼미가 포구에서 가져온 서신이 먼저 도착했다고 해서 늘 새 소식인 건 아니다. 기록원들은 발신지와 작성일을 대조한다.',
  notes:[['둥지와 구조','포구에서 무너진 둥지의 알이나 새끼를 구하면 어미를 찾는다. 어미를 찾지 못하면 탑 기록원에게 인계하거나 위탁을 받아 돌본다.'],['부화와 훈련','알은 산란 약 한 달 뒤에 깬다. 부화 약 6개월 뒤부터 가까운 포구를 왕복하며 경유지를 늘린다. 낯선 수신자의 위치나 암호문의 뜻까지는 알지 못한다.'],['탑의 전령','탑에서 일하는 올빼미를 사고팔거나 탈 수 없다. 야생 알에는 정해진 시세가 없다.']],
  skill:[['별길 기억','마나로 익숙한 지형과 경유지를 기억한다.'],['은깃 신호','귀환한 뒤 날개를 펼쳐 불길이나 조난 신호를 본 방향을 알린다.'],['서신 전달','탑의 공지를 전하고 현지 서신과 공고, 목격 보고를 받아 온다.']],art:[3]},
 {id:'077',folder:'H',people:['BH','BI','BJ'],sceneName:'한경 왕궁',letters:'獬豸',title:'왕실과 수백 년을 함께한 수호 영물',aliases:'왕실 해태 청운의 영호 진화 한경',appearance:'범의 흰 볼과 줄무늬에 남흑색 갈기와 위로 휜 외뿔이 있다. 어깨와 앞다리에는 금갈색 비늘이 돋았다.',
  name:'해태',at:'해동국 한경 왕궁',regions:['F'],circle:'6',size:'어깨높이 1.8~2m',span:'왕실 수호 영물',food:'',
  lead:'수백 년 전 해동 왕실이 거둔 청운의 어린 영호는 한경 궁문을 지키며 신력을 쌓아 해태로 진화했다. 여왕 이현화가 왕녀이던 시절부터 곁을 지킨 해태는 그 딸 이운비가 자라는 모습도 지켜봤다.',
  notes:[['궁문에서','왕궁을 호위하거나 내금위장 강서윤의 경계 조사에 참여하면 만날 수 있다. 해태의 경고에 응해 이현화와 이운비를 지키며 신뢰를 쌓는다.'],['왕실과의 인연','알려진 해태는 이 한 마리다. 개인이 소유하거나 거래할 수 없고 등을 타고 다닐 수도 없다. 호신 백호연과 별개의 존재로, 날거나 인간으로 변하지 않는다.'],['진화의 기록','해태의 알과 새끼는 없다. 영호가 자라 어떤 모습이 될지는 저마다 다르다. 해태의 벽사 포효는 영호 시절의 산울림에서 발전했다.']],
  skill:[['벽사 포효','금빛 원진을 등지고 포효해 은신과 환술을 흔들고 수비대를 부른다.'],['금각 돌진','외뿔과 앞발에 신력을 모아 침입자를 궁문 밖으로 밀어낸다.'],['벽사 결계','발밑에 금빛 경계를 펼쳐 그 선에 닿는 적대적인 마나를 감지한다. 상대의 신원이나 계획까지는 알 수 없다.']],art:[3,4,5,6]}
]
const mirrored=s=>s+`<g transform="translate(100 0) scale(-1 1)">${s}</g>`
const line=d=>`<path d="${d}"/>`
const foil=d=>`<path d="${d}" fill="currentColor" stroke="none"/>`
function engraving(id) {
 switch(id) {
 case '092':
  return line('M23 53L14 49L25 46L36 33L50 32L80 13L69 32L90 28L72 43L85 44L73 51Q66 64 81 80L64 75L69 88L45 84L50 77Q64 69 56 55L43 59L22 59L13 55L12 50L14 49M16 56L20 64L44 63L55 57M75 20L55 41M68 33L61 39M78 37L63 45Q74 47 69 59L65 55L65 72L61 69L57 78M32 56L31 59M39 56L38 59M56 54L53 50L48 53M36 42L26 45M44 33L53 25L51 32')+
   foil('M21 48l5 2-6 1zM34 39Q44 40 54 35Q45 47 34 39M48 48L61 40L55 47L47 49M23 59l5 0-3 4Z')
 case '060':
  return mirrored(line('M50 29Q43 28 36 30L19 11L21 42L13 55L20 53L14 65L30 58L24 72L34 68L32 77L50 90M22 25L27 39L33 34ZM25 55L35 52L41 56L37 68L42 76L50 80M35 51L43 54L46 64L50 63M32 40L43 43L45 49L35 46Z')+foil('M31 40L43 44L36 44L44 48L42 44L28 37ZM42 33L50 48V29ZM24 40L28 45L25 45L19 50Z'))+
   foil('M43 65L50 63L57 65L50 72ZM50 73L57 76L50 75L43 76Z')+line('M50 73V70')
 case '122':
  return line('M22 48Q26 32 47 30L44 13L60 24L79 17L71 35L87 32L78 44L90 49L76 51L87 66L72 63L77 80L61 72L55 90L38 74L34 81L31 65Q41 61 40 55Q17 55 13 67Q6 50 22 48M21 48Q23 53 33 55M40 55L48 50M49 20L55 34L50 30M60 32L72 22M54 43L73 38L56 51L79 48L60 56L69 68L55 62L57 72L48 68L47 80L39 66')+
   foil('M26 43Q40 39 51 40Q40 50 33 44ZM37 35L57 32L49 37ZM29 52L35 53L28 54ZM41 61L47 54L43 68L39 65Z')
 case '094':
  return mirrored(line('M50 21Q43 20 35 23Q26 11 17 17Q9 24 21 38L16 52L22 49L15 62L26 60L22 72L37 77Q39 88 50 87M30 26Q17 15 23 32ZM50 78Q38 84 33 72Q33 62 43 61L41 52M31 45L39 48L40 53L33 51Z')+
   foil('M50 21L50 41L46 34L38 34L46 30L36 26L47 26ZM24 35L32 36L40 44L29 39ZM22 43L28 46L30 54L25 50L19 49ZM25 58L39 55L34 60L22 64ZM29 65L33 63L30 71L24 68ZM38 40L46 41L47 51ZM30 43L41 47L41 50L36 47Z'))+
   foil('M42 62Q50 60 58 62L50 70ZM50 69L58 74L50 72L42 74Z')+line('M50 70V77M37 65L25 67M37 69L28 73M63 65L75 67M63 69L72 73')
 case '123':
  return mirrored(line('M40 47L32 35L11 21L14 31L27 42L7 34L11 44L26 50L6 46L12 55L26 57L12 59L22 66L32 63L28 70L40 67L43 71L35 82L50 87M50 33L43 35L38 43L44 42L50 50M38 49L42 58L39 62M29 49L35 55L29 54M41 83L46 77M50 63L46 59L46 64L50 70')+
   foil('M50 46L45 42L50 41ZM18 27L33 40L27 38ZM22 61L32 58L28 61ZM26 30L15 12L24 17L33 33Z'))+
   line('M50 75L50 85M46 52L50 56L54 52')
 case '124':
  return line('M34 43L14 8L43 38M25 29L31 29M29 35L35 34M38 32L51 29L56 15L63 29Q80 23 88 42L73 38Q87 42 90 58L81 52L88 72L74 65L81 81L64 79L60 89L44 83L57 65Q54 60 51 57L42 59L29 68L27 74L15 74L11 66L23 53L32 42M19 58L28 64L29 69M15 71L24 69M40 38Q51 39 56 30M55 42Q67 34 76 51L65 47Q74 51 73 67L65 59Q73 72 61 79M62 64L56 54L58 49M57 23L59 31')+
   foil('M36 46L47 41L44 47L37 48ZM29 48L32 33L47 29L35 42ZM21 61L19 67L16 64ZM47 72L41 78L35 76L46 66L51 59ZM70 75L68 67L76 77Z')
 case '125':
  return mirrored(line('M50 23Q40 21 35 25L16 14L18 34Q10 42 14 56L18 51L19 69L24 66L32 80L38 78L50 92M50 50Q41 31 24 30L22 25M50 60Q42 67 31 62Q18 54 23 39M28 40Q25 52 35 54Q44 55 45 45Q33 38 28 40ZM32 66L40 71L39 65M44 72L50 80')+
   foil('M21 32Q40 33 47 47Q31 36 22 39ZM34 41Q43 41 40 48Q38 53 33 49Q31 45 34 41M35 27L44 28L50 40ZM20 57L23 63L29 65Z'))+
   foil('M45 53L50 48L55 53L50 65Z')
 case '077':
  return mirrored(line('M46 26Q36 19 30 27Q18 21 13 32Q19 30 21 34Q9 32 11 46Q13 41 20 43Q8 50 14 61L18 57Q11 70 24 75Q30 76 29 68Q27 64 23 68M30 71L31 82L39 78L50 92M31 34Q22 28 22 38Q24 45 30 38L27 36M23 47Q32 36 43 48L46 53L41 58Q31 55 29 62L33 69Q34 76 50 76M43 49Q33 55 30 46M27 54L24 56L28 59M40 78L50 83M49 39L42 33L38 36')+
   foil('M36 46L40 48L38 52L34 49ZM31 59L39 61L37 70ZM34 29L39 27L43 31ZM27 40L39 39L43 44Z'))+
   line('M50 5L44 31L50 36L56 31ZM46 22L53 19M45 29L55 25M36 64Q50 70 64 64M42 68L50 72L58 68')+
   foil('M42 59L50 55L58 59L50 65Z')
 }
}
const mark=id=>`<svg class="rb-seal" aria-hidden="true" viewBox="-13 -13 126 126" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round">
 <circle cx="50" cy="50" r="54" fill="#071222" fill-opacity=".88" stroke-width=".8"/>
 <circle cx="50" cy="50" r="50" stroke-dasharray=".6 2.54" stroke-opacity=".58" stroke-width=".7"/>
 ${[0,90,180,270].map(x=>`<g transform="rotate(${x} 50 50)"><path d="M38 -6Q50 -3 62 -6" stroke-width=".65"/><path d="M50 -13L53 -6L50 -2L47 -6Z" fill="currentColor" stroke="none"/></g>`).join('')}
 <g stroke-width="2.1">${engraving(id)}</g></svg>`
const guardian=entries.find(r=>r.id==='077')
const source=(b,n)=>'V/'+b.folder+'/'+n+'.webp'
const pictureLabel=(b,n)=>n<4?['','알','새끼','성체'][n]:b.skill[n-4][0]
const youngLabels={
 A:{1:'껍질이 거칠고 검붉은 알',2:'등에 주황빛 막날개가 돋은 새끼'},
 B:{2:'얼굴이 둥글고 앞발이 큰 새끼'},
 C:{1:'갈색 반점이 박힌 담황색 알',2:'흰 머리깃과 갈색 날개깃이 자란 새끼'},
 D:{2:'귀가 둥글고 턱이 흰 새끼'},
 E:{1:'짙은 갈색 점이 박힌 연회색 알',2:'눈가에 짙은 선이 있는 옅은 갈색 새끼'}
}
const displayName=b=>b===guardian?'왕실 해태':b.name
const path=r=>'bestiary/'+r.id
const anchor=(to,body,cl='')=>`<a class="${cl}" data-go="${to}" href="#${to}">${body}</a>`
const land=r=>R.regions[r.regions[0]].name
const title=r=>r.name+(r.letters?` <small>${r.letters}</small>`:'')
const glass='<svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" fill="none" stroke-width="1.6"><circle cx="10" cy="10" r="7"/><path d="M15 15l7 7"/></svg>'
const panorama=r=>`<div class="rb-scene"><img src="${source(r,3)}" alt="${r.name} 성체" decoding="async">${mark(r.id)}</div>`
const label=r=>r===guardian?'왕실 수호 영물':r.fly?(r.ride?'비행 · 탑승':'비행 · 전령'):r.ride?'지상 · 탑승':r.id==='124'?'성녀 선출':'영물'
const card=r=>anchor(path(r),`${panorama(r)}
 <div class="rb-caption"><div class="rb-country">${land(r)}</div>
 <h2>${title(r)}</h2><p>${r.title}</p>
 <div class="rb-bottom"><span>${label(r)}</span><span aria-hidden="true">→</span></div></div>`,'rb-item')
const evolution=`<aside class="rb-evolution">
  <div><span class="rb-eyebrow">현자의 탑 기록</span><h2>마물의 성장과 진화</h2>
  <p>청운의 영호 한 마리는 해동 왕실과 수백 년을 함께하며 해태로 진화했다. 같은 영호라도 살아온 환경과 쌓아 온 신력, 사람과의 교감에 따라 다른 모습으로 자란다.</p></div>
  ${anchor(path(guardian),`${mark('077')}<div><span class="rb-eyebrow">해동 왕실의 기록</span><strong>영호에서 해태로</strong><span>수백 년의 인연 읽기 →</span></div>`,'rb-note')}
 </aside>`
const guide=`<details class="rb-guide"><summary>영물의 획득과 교감, 조련</summary>
 <div><h3>알과 새끼를 찾을 때</h3><p>구조한 새끼는 무리로 돌아갈 수도 있다. 야생의 알이나 새끼를 데려간 사실을 부모가 알아채면 냄새와 소리, 발자국을 따라 뒤쫓는다. 흔적을 잃으면 어디로 갔는지 알 수 없다.</p>
 <h3>구매와 위탁</h3><p>영물을 돌보는 사람이 주인과 다를 수도 있다. 회수 의뢰나 위탁 사육을 맡았다면 알이나 새끼를 누가 소유하는지 계약에서 먼저 확인한다. 이미 넘겼거나 잃은 개체를 다시 팔 수는 없다.</p>
 <h3>부화와 성장</h3><p>부화 기간은 알을 낳은 날부터 센다. 수정 여부와 온도, 습도, 운반 중 충격과 마나 상태에 따라 부화가 늦어지거나 실패할 수 있다. 마석으로 단숨에 성장시키지는 못한다.</p>
 <h3>목소리와 냄새부터</h3><p>새 주인이 생기면 다시 신뢰를 쌓아야 한다. 목소리와 냄새를 익힌 뒤 부르면 돌아오고 멈추는 훈련을 한다. 위기를 알리는 신호를 가르친 다음 수색이나 비행 같은 역할에 맞춰 훈련한다.</p>
 <h3>기수와의 호흡</h3><p>와이번과 그리폰, 하야테, 아이스 울프, 영호 가운데 체격과 훈련을 갖추고 기수를 신뢰하는 개체가 보통 한 명을 태운다. 아이스 울프와 영호, 대형 하야테는 가볍게 무장한 기수만 태울 수 있다. 기수가 바뀌면 새로 호흡을 맞춘다.</p>
 <h3>기술과 진화</h3><p>도감에 실린 세 가지 기술은 예시다. 개체의 성향과 경험, 주인의 훈련 방식에 따라 기술을 응용하거나 새로 개발할 수 있다. 진화 뒤에도 기억과 인연은 이어진다.</p></div></details>`
const otherBooks=`<nav class="rb-others" aria-label="관련 기록">${anchor('atlas','세계 지도')}${anchor('book','인물 도감')}${anchor('gallery','이미지 도감')}</nav>`
const filters=[
 ['all','전체',()=>true],
 ['fly','비행',r=>r.fly],
 ['ride','탑승',r=>r.ride],
 ['egg','알 거래',r=>['092','122','123'].includes(r.id)]
]
const norm=s=>s.toLowerCase().replace(/\s/g,'')
const searchText=r=>norm([r.name,r.letters,r.id,r.aliases,r.title,r.at,r.skill.flat(),r.sceneName,r.appearance,r.food,r.circle+'서클',r.size,r.span,...Object.values(youngLabels[r.folder]||{}),...r.regions.map(k=>R.regions[k].name),...(r.people||[]).map(c=>R.people[c][0])].join(' '))
let listState,restoreList=false
function directory(root) {
 root.innerHTML=`<div class="rb-wrap">
 <header class="rb-head"><div class="rb-flourish">현자의 탑　·　생태 기록</div>
 <h1>영물 도감</h1><p>사람과 인연을 맺은 일곱 영물과 해동 왕실의 해태</p></header>
 <div class="rb-bar"><div class="rb-filters" role="group" aria-label="특징으로 찾기">
 ${filters.map(([tag,name,match])=>`<button type="button" data-rb-filter="${tag}">${name} <span>${entries.filter(match).length}</span></button>`).join('')}
 </div><label class="rb-find">${glass}<input type="search" maxlength="80" placeholder="영물·지역·기술 검색" aria-label="영물·지역·기술 검색" autocomplete="off"></label></div>
 <div class="rb-results" aria-live="polite"></div>
 <div class="rb-grid"></div>
 <div class="rb-empty" hidden><p>조건에 맞는 기록을 찾을 수 없어요.</p><button type="button">전체 영물 보기</button></div>
 ${evolution}${guide}${otherBooks}</div>`
 const input=root.querySelector('.rb-find input')
 const buttons=[...root.querySelectorAll('[data-rb-filter]')]
 const grid=root.querySelector('.rb-grid'),empty=root.querySelector('.rb-empty')
 const saved=history.state?.bestiary||(restoreList?listState:null)
 restoreList=false
 let selected=filters.some(x=>x[0]===saved?.key)?saved.key:'all'
 input.value=typeof saved?.q==='string'?saved.q:''
 function render() {
  const q=norm(input.value)
  const match=filters.find(x=>x[0]===selected)[2]
  const list=entries.filter(r=>match(r)&&(!q||searchText(r).includes(q)))
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.rbFilter===selected)))
  grid.innerHTML=list.map(card).join('')
  empty.hidden=!!list.length
  root.querySelector('.rb-results').textContent='기록 '+list.length+'건'
  listState={key:selected,q:input.value}
 }
 function update() {
  render()
  // 앱이 보존하는 스크롤 위치에 검색 조건을 맞춘다.
  try {history.replaceState({...history.state,bestiary:listState},'',location.href)} catch {}
 }
 input.oninput=update
 buttons.forEach(b=>b.onclick=()=>{selected=b.dataset.rbFilter;update()})
 empty.querySelector('button').onclick=()=>{selected='all';input.value='';update();input.focus()}
 update()
}
const story=r=>r.id==='094'?anchor('bestiary/077',`${mark('077')}<div><span class="rb-eyebrow">왕실 수호 영물 · 6서클</span><strong>해태 <small>獬豸</small></strong><span>왕실이 거둔 한 마리의 영호가 수백 년 동안 한경을 지키며 해태로 진화했다. 그 인연 읽기 →</span></div>`,'rb-note'):
 r===guardian?anchor('bestiary/094',`${mark('094')}<div><span class="rb-eyebrow">청운의 산과 계곡</span><strong>영호 <small>靈虎</small></strong><span>왕실의 인연이 시작된 영호 기록으로 →</span></div>`,'rb-note'):''
const regions=r=>r.regions.map(k=>`<div class="rb-region">${anchor(k,R.regions[k].name+' ↗')}${anchor('atlas/'+k,'지도에서 보기')}</div>`).join('')
const people=r=>r.people?`<h3>관련 인물</h3><div class="rb-people">${r.people.map(c=>`<button type="button" data-card="${c}"><img src="faces/${c}.webp" width="32" height="32" alt="">${R.people[c][0]}</button>`).join('')}</div>`:''
const zoom='<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.6"><circle cx="10" cy="10" r="7"/><path d="M15 15L22 22M7 10H13M10 7V13"/></svg>'
const arrows=d=>'<svg aria-hidden="true" width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="'+(d<0?'M13 3L6 10L13 17':'M7 3L14 10L7 17')+'"/></svg>'
function detail(root,b){
 const index=entries.indexOf(b)
 const multiple=b.art.length>1
 const seq=entries.length
 let current=3
 const turn=d=>{
  const neighbor=entries[(index+seq+d)%seq]
  return anchor(path(neighbor),d<0?arrows(d)+neighbor.name:neighbor.name+arrows(d),'be-turn')
 }
 root.innerHTML=`<article class="be-book">
  <header class="be-title"><h1>${anchor('bestiary','‹ 영물 도감','rb-home')}</h1><span>BESTIARY OF RADEA</span><i></i><b>${String(index+1).padStart(2,'0')} / ${String(seq).padStart(2,'0')}</b></header>
  <nav class="be-tabs" aria-label="영물 목록">${entries.map(x=>'<a href="#'+path(x)+'" data-go="'+path(x)+'" '+(x===b?'aria-current="page"':'')+'><img alt="" src="'+source(x,3)+'">'+displayName(x)+'</a>').join('')}</nav>
  <div class="be-spread">
   <section class="be-art" aria-label="${displayName(b)} 그림">
    <div class="be-folio">
     <button class="be-plate" type="button"><img alt="" src="${source(b,3)}"><i>${zoom}</i></button>
     <div class="be-caption" aria-live="polite"></div>
     ${multiple?'<div class="be-strip" role="group" aria-label="그림 선택">'+b.art.map(n=>'<button type="button" data-plate="'+n+'"><img src="'+source(b,n)+'" alt=""><span>'+pictureLabel(b,n)+'</span></button>').join('')+'</div>':''}
    </div>
   </section>
   <section class="be-notes" aria-label="${displayName(b)} 관찰 기록">
    <div class="be-location">${b.at}<span>${b.circle}서클</span></div>
    <h2>${displayName(b)}</h2>
    <p class="be-lead">${b.lead}</p>
    <div class="be-measures">${[b.size,b.span,b.food].filter(Boolean).map(t=>'<span>'+t+'</span>').join('')}</div>
    <dl class="be-details"><div><dt>외형</dt><dd>${b.appearance}</dd></div>${b.notes.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')}</dl>
    <h3>대표 기술 예시</h3>
    <dl class="be-details be-skills">${b.skill.map(([k,v],i)=>'<div><dt>'+(b.art.includes(i+4)?'<button type="button" data-view="'+(i+4)+'" aria-label="'+k+' 그림 확대">'+k+zoom+'</button>':k)+'</dt><dd>'+v+'</dd></div>').join('')}</dl>
    <p class="be-variation">${b===guardian?'왕실과 교감하고 실전을 겪으며 스스로 새 공격과 방어 기술을 개발한다.':b.id==='124'?'경험과 교감에 따라 스스로 새로운 치유와 보호 기술을 개발한다.':'같은 종이라도 성향과 경험, 주인과의 훈련에 따라 다른 기술을 익히고 새 기술을 개발한다.'}</p>
   </section>
  </div>
  <nav class="be-end" aria-label="영물 기록 넘기기">${turn(-1)}${anchor('bestiary','영물 목록','rb-home')}${turn(1)}</nav>
  <div class="rb-wrap rb-extra">
   <aside class="rb-links">
    <div><h3>관련 지역</h3>${regions(b)}</div>
    <div>${people(b)}</div>
    ${story(b)}
   </aside>
   ${guide}${otherBooks}
  </div>
 </article>`
 root.querySelectorAll('.rb-home').forEach(a=>a.addEventListener('click',e=>{
  if(!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey)restoreList=true
 }))
 const plate=root.querySelector('.be-plate'), pic=plate.querySelector('img'), cap=root.querySelector('.be-caption')
 const subtitle=n=>displayName(b)+'　·　'+(youngLabels[b.folder]?.[n]||pictureLabel(b,n))
 function show(n){
  current=n
  pic.src=source(b,n)
  pic.alt=subtitle(n)
  plate.setAttribute('aria-label',subtitle(n)+' 그림 확대')
  cap.textContent=subtitle(n)
  root.querySelectorAll('[data-plate]').forEach(t=>t.setAttribute('aria-pressed',+t.dataset.plate===n))
 }
 function open(n){
  const d=document.createElement('dialog')
  d.className='be-lightbox'
  d.setAttribute('aria-label',displayName(b)+' 원화')
  d.innerHTML='<div class="be-top"><span aria-live="polite"></span><button class="be-dismiss" aria-label="닫기" autofocus>×</button></div><img alt="">'+(multiple?'<div class="be-cycle"><button type="button">'+arrows(-1)+'이전 그림</button><span></span><button type="button">다음 그림'+arrows(1)+'</button></div>':'')
  const img=d.querySelector('img')
  const draw=i=>{
   show(i)
   d.querySelector('.be-top span').textContent=subtitle(i)
   img.src=source(b,i)
   img.alt=subtitle(i)
   if(multiple)d.querySelector('.be-cycle span').textContent=(b.art.indexOf(i)+1)+' / '+b.art.length
  }
  const next=j=>draw(b.art[(b.art.indexOf(current)+j+b.art.length)%b.art.length])
  if(multiple){
   const [prev,after]=d.querySelectorAll('.be-cycle button')
   prev.onclick=()=>next(-1)
   after.onclick=()=>next(1)
   d.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();next(e.key==='ArrowRight'?1:-1)}}
   let x=0,y=0
   img.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY}
   img.ontouchend=e=>{const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>58&&Math.abs(dy)<40)next(dx<0?1:-1)}
  }
  draw(n)
  d.querySelector('.be-dismiss').onclick=()=>d.close()
  d.onclick=e=>{if(e.target===d)d.close()}
  d.onclose=()=>d.remove()
  document.body.append(d)
  d.showModal()
 }
 root.querySelectorAll('[data-plate]').forEach(t=>t.onclick=()=>show(+t.dataset.plate))
 root.querySelectorAll('[data-view]').forEach(t=>t.onclick=()=>open(+t.dataset.view))
 plate.onclick=()=>open(current)
 show(3)
}
function mount(root,{code}={}){
 const b=entries.find(x=>x.id===code)
 if(b)detail(root,b)
 else directory(root)
}
window.RadeaBestiary=Object.freeze({mount,mark})
})()
