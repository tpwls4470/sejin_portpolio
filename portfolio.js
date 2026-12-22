const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)],modal=$('dialog'),covers={}
const projects=[['god','GODIVA Mochi','모찌 초콜릿의 질감과 단면을 크게 담은 제품 랜딩 시안입니다. 카카오색 배경 위에 흰 글씨로 맛과 식감을 짚었습니다.'],['five','Five Guys','버거를 직접 조립해 보는 반응형 페이지입니다. 버거를 고른 뒤 토핑과 소스를 바꾸며 화면 변화를 확인할 수 있습니다.'],['bib','bibigo','왕교자 제품 랜딩 시안입니다. “오늘 저녁, 뭘 먹지?”라는 질문과 빈 접시로 시작해 저녁 메뉴를 고민하는 상황을 보여줍니다.']]
projects.push(['dy','Dyson','청소기 헤드가 비추는 먼지를 첫 화면에 담고, 흡입력과 청소 성능을 제품 사진으로 설명합니다.'],['meta','Meta AI Glass','안경을 쓴 사람의 시점으로 촬영과 오디오 등 네 가지 기능이 쓰이는 순간을 보여줍니다.'])
const sites=['GODIVA','FIVE-GUYS-','BIBIGO','dyson','meta-ai-glass'].map(n=>'https://tpwls4470.github.io/'+n+'/')
const pieces=[['b5','한정선 · 찰떡궁합'],['b4','니베아 맨 · 립케어'],['b7','팀홀튼 · 크리스마스'],['b2','남성 스킨케어 · 할인 배너'],['b10','아디다스 · 데일리룩'],['b0','라운드랩 · 자작나무'],['b8','필립스 · 전기면도기'],['b1','코카콜라 · 겨울'],['b6','나랑드사이다 · 윈터 페스타'],['b3','저스트보니 · 겨울 세일'],['b9','저스트보니 · 기모 청팬츠']]
const detailNames=['교촌 · 치킨','나랑드사이다 · 제로 칼로리','TENDER · 닭가슴살','로지텍 · LIFT 버티컬 마우스','메타 글래스 · AI 안경','스탠리 · 텀블러','카스 · 첫 모금']
function hydrate(){all('img[data-k]').forEach(el=>{if(!el.hasAttribute('src')&&covers[el.dataset.k])el.src=covers[el.dataset.k]})}
let full,request=0
// Reuse the published archive when file:// cannot fetch local JSON.
const mediaRoot=location.protocol==='file:'?'https://tpwls4470.github.io/sejin_portpolio/':''
async function resources(){
 const r=await fetch(mediaRoot+'media.html');if(!r.ok)throw Error()
 const raw=await r.text(),a='const files=',b=',example=URL.createObjectURL(new Blob([',c='],{type:"text/html"}',mid=raw.indexOf(b)
 const files=JSON.parse(raw.slice(raw.indexOf(a)+a.length,mid))
 const page=JSON.parse(raw.slice(mid+b.length,raw.indexOf(c,mid)))
 files.demo=URL.createObjectURL(new Blob([page],{type:'text/html'}))
 return files
}
async function openArt(k,t,page=0){
 const id=++request
 $('#title').textContent=t;$('#media').textContent='작품을 불러오고 있습니다…';$('#pager').replaceChildren()
 if(!modal.open)modal.showModal();modal.scrollTop=0
 try{
 if(/^d[0-6]$/.test(k)||['b2','b6'].includes(k)){
 const im=new Image();im.alt=t;im.className=k.startsWith('d')?'long':'';im.src=k.startsWith('d')?'art/'+k+'.webp':artPath(k);await im.decode();if(id===request)$('#media').replaceChildren(im);return
 }
 const files=await(full??=resources());if(id!==request)return
 const el=document.createElement(k==='reel'?'video':k==='five'?'iframe':'img')
 el.title=t;el.alt=t
 if(k==='reel'){el.controls=true;el.autoplay=true;el.playsInline=true}
 if(['god','soda','bib'].includes(k))el.className='long'
 el.src=files[k==='five'?'demo':k];$('#media').replaceChildren(el)

 }catch{full=null;$('#media').innerHTML='<button onclick="modal.close()">연결을 확인한 후 다시 열어주세요</button>'}
}

modal.onclose=()=>{request++;$('#media').replaceChildren()}
document.addEventListener('keydown',e=>{if(modal.open&&$('#pager').children.length&&['ArrowLeft','ArrowRight'].includes(e.key))$('#pager').children[+(e.key==='ArrowRight')].click()})
const studies=[
['서울와인','웹 리디자인 · 납품 완료','선물할 와인을 고를 때, 품종부터 알아야 할까?','UX/UI 기획 · 프런트엔드 · 관리자 설계','고객 웹 12.01–03 / 관리자 12.16–17','고객 웹 납품 완료 · 관리자 체험판','https://tpwls4470.github.io/wine/','사이트 보기',
'가격과 종류가 한꺼번에 보이고, 국가를 고르면 선택해 둔 와인 종류가 풀렸습니다. 선물을 준비하는 사람에게는 예산과 용도가 더 쉬운 출발점이었습니다.',
'첫 화면에서 웨딩·답례, 기업 선물, 파티, 데일리 중 하나를 고릅니다. 예산으로 후보를 좁힌 뒤 상세에서 당도·산도·바디·탄닌과 어울리는 음식을 비교합니다.',
'구매 목적 → 가격대 → 상품 비교 → 찜·장바구니',
'종류와 생산국을 별도로 기억해 국가만 바꿔도 이전 선택을 유지합니다. 직원은 상품명으로 검색하고, 배너가 보일 위치를 미리 본 뒤 게시할 수 있습니다.',
'사진마다 병의 크기가 달라 배경과 여백을 정리했습니다. 아이보리 위에 라벨을 또렷하게 남기고, 구매와 게시에는 같은 버건디를 썼습니다.',
'필터를 하나 더 누른 뒤에도 앞선 선택이 남아야 비교를 이어갈 수 있습니다. 관리자도 수정 결과를 확인한 뒤 게시하도록 했습니다. 실제 운영에는 매장 DB와 직원 권한 연결이 남았습니다.',
[['종류·가격을 한꺼번에 비교','용도부터 선택하고 예산으로 좁히기','종류 / 국가 / 가격 / 상품 목록','기업 선물 / 예산 선택 / 추천 상품'],['국가 선택 후 종류를 다시 확인','앞서 고른 종류를 유지하며 탐색','와인 / 프랑스 / 종류 재확인','와인 + 프랑스 / 가격순 / 상세']]],
['예술인경력정보시스템','웹 리디자인 · 팀 프로젝트','첫 신청과 확인서 출력, 시작점을 나눴습니다.','팀 작업 · UX/UI 재설계 및 반응형 구현','11.25–27 · 구현 기록','공개 시안 · 기관 제안 미채택','https://tpwls4470.github.io/teamproject/','팀 시안 보기',
'처음 신청하는 사람은 분야별 증빙 기준이 궁금하고, 다시 온 사람은 내역 조회나 출력이 급합니다. 두 목적이 같은 안내 메뉴에 묻힐 수 있다고 봤습니다.',
'첫 화면에 신청·내역·출력을 나란히 놓았습니다. 준비가 필요한 사람은 영상 안내와 15개 분야별 기준을 보고, 준비된 사람은 신청으로 바로 들어갑니다.',
'신청 유형 선택 → 신청 정보 → 활동 자료 → 확인',
'공지와 FAQ를 분리하고 검색·분류를 지원합니다. 시연 로그인은 현재 탭에서만 유지하고 실제 접수와 개인정보 조회는 공식 서비스에서 진행하도록 구분했습니다.',
'긴 안내를 표와 탭으로 나누고 모바일에서는 메뉴와 여백을 줄였습니다. 아이보리 바탕에 청회색 아이콘을 쓰고, 신청 버튼에만 강한 노랑을 남겼습니다.',
'기관에 직접 전화해 제안했으나 채택되지 않았습니다. 구현 과정에서 시연과 실제 업무의 경계를 분명히 했습니다. 다음 검증 과제는 처음 방문한 사람이 자기 분야의 기준을 찾는 시간입니다.',
[['안내에서 필요한 업무 찾기','목적에 맞는 업무로 바로 진입','제도 안내 / 분야별 기준 / 신청 경로','신청 / 내역 조회 / 확인서 출력'],['작은 화면에서 긴 안내 탐색','접이식 메뉴와 분류별 답변','상단 링크 / 긴 안내문 / 질문 목록','메뉴 / FAQ 검색 / 답변 펼치기']]],
['성수팝','모바일 웹앱 · 프로토타입','성수 골목에서 우연히 팝업을 만나는 감각','서비스 기획 · UX/UI · 웹 프로토타입','11.02–12.08 · 작업 기록','웹 공개 · 결제와 배송 연동 전','https://seongsu-pop.vercel.app/','성수팝 체험',
'방문하기 어려운 사람에게는 행사 일정과 상품 사진만으로 팝업 분위기를 전달하기 어려웠습니다. 초기 화면도 구매 버튼이 먼저 보여 쇼핑몰처럼 느껴졌습니다.',
'사진 큐브를 돌려 브랜드를 만나고 탭으로 상세에 들어갑니다. 향을 조합하거나 두피 케어를 체험한 뒤 성수 여권에 스탬프를 모읍니다.',
'홈 큐브 → 브랜드 체험 → 여권에 기록 → 상품 탐색',
'홈·저장·쇼핑·마이 네 탭을 연결했습니다. 지정 체험을 마치면 브랜드당 한 번만 스탬프를 발급하고 현재 브라우저에 저장합니다.',
'드래그와 탭이 충돌해 회전 영역과 이동 영역을 분리하고, 회전 중 다시 누르는 동작까지 확인했습니다. 사진을 WebP로 바꿔 이미지 묶음 용량을 약 89% 줄였습니다.',
'구매를 뒤로 옮겨 체험할 이유를 먼저 보여줬습니다. 브랜드별 사진의 색과 분위기가 바뀌는 점을 살려 발견하는 즐거움을 강조했습니다.'],
['서브체크','모바일 웹앱 · 개인 테스트','얼마가 나가고, 얼마나 남았을까?','서비스 기획 · UX/UI · 웹앱 구현','10.29–11.13 · 작업 기록','개인용 웹 배포 · 푸시 수신 테스트','https://github.com/tpwls4470/subcheck','구현 기록',
'결제일과 남은 크레딧을 보려면 서비스마다 다시 로그인해야 했습니다. 조회에 실패해도 예전 잔액이 보이면 지금 쓸 수 있는 양으로 오해하기 쉽습니다.',
'내 사용량에서는 잔여량과 초기화 시점을, 내 구독에서는 비용과 결제일을 봅니다. 마이페이지에서 연결을 관리하고 결제 3일 전과 당일 알림을 따로 고릅니다.',
'서비스 선택 → 동의 후 조회 → 최신성 검증 → 앱 반영',
'PC 확장이 동의한 서비스의 값을 읽고 서버가 계정과 시점을 확인합니다. 최신 기록만 반영하고 결제일과 알림 설정은 갱신 전 상태를 보존합니다.',
'서비스마다 한도 표기가 달라 모르는 값은 비웠습니다. 중복 조회를 막고 재시도 경로를 뒀습니다. 딥 그린은 선택 상태에, 민트는 잔여량에 써서 두 정보를 구분했습니다.',
'자동 수집에 실패했을 때도 판단할 수 있도록 마지막 확인 상태를 보여줍니다. 확장 0.8.0 작업 당시 테스트 86개를 통과했고, 장기 연결 안정성은 추가 검증이 필요합니다.'],
['심해 해루질','3D 게임 · PC 웹','바닷속을 탐험하며 집게·채집망·작살로 해양 생물을 잡고, 판매한 돈으로 장비를 강화하는 1인칭 채집 게임입니다.','게임 기획 · 조작 UX · 웹 UI 개선','12.15–17 · 주요 개선','PC 웹 공개','https://oceangame-seven.vercel.app/','게임 시작',
'도구별 포획 동작이 비슷했고 물고기가 시야 안에 갑자기 나타났습니다. 밝은 패널에 겹친 글씨도 읽기 어려웠습니다.',
'수심·산소·체력을 살피며 집게로 가재를 들어 올리고, 채집망으로 작은 물고기를 뜨고, 작살에 맞은 물고기는 손으로 회수합니다.',
'채집 → 어창·도감 → 판매 → 장비 강화 → 심해 탐험',
'Three.js가 바다와 생물을 그립니다. 물고기는 이전 위치와 새 위치가 모두 시야 밖일 때만 재배치합니다. UI는 수중 상태와 상점 정보를 따로 표시합니다.',
'끊겨 보이던 손가락을 하나로 연결해 관절을 따라 접히게 했습니다. 딥틸 단색 위에 블루그레이 설명과 민트 버튼을 놓고 유리 반사는 가장자리로 옮겼습니다.',
'집게로 잡고 수납하는 시간을 약 1.94초에서 0.97초로 줄였습니다. 명중 이후에도 잡은 것이 어디로 가는지 보여줘야 한 번의 조작이 끝난다는 점을 배웠습니다.'],
['스트레스룸','SMASH ROOM · 3D 웹 게임','집과 사무실에서 물건을 집어 던지거나 힘을 모아 부수며 연속 파괴 점수를 쌓는 3D 액션 게임입니다.','공간 연출 · 효과음 · 렌더링 검증','12.15 · 개선안 병합','웹 게임 · 메인 브랜치 반영','','',
'집과 사무실의 질감이 비슷하고 걷는 소리가 없었습니다. 물건을 부수기 전까지는 공간의 차이를 느끼기 어려웠습니다.',
'갈색 마루에서 러그로 이동하면 발소리가 부드러워집니다. 청회색 사무실에는 짧은 카펫 소리, 회갈색 폐아파트에는 단단한 콘크리트 소리를 붙였습니다.',
'장소 선택 → 이동 → 물건 들기 → 충전·투척 → 파손',
'바닥에 닿은 이동 거리로 발소리를 내고 착지는 따로 처리합니다. 내구도가 소진되면 파편과 재질별 소리를 함께 재생합니다.',
'반복되는 난간과 블라인드는 묶어 그리고 파괴할 가구는 개별로 남겼습니다. 동시 재생은 12개로 제한하고 차콜 메뉴에 주황색으로 선택을 표시했습니다.',
'고정 시점 테스트에서 폐아파트의 프레임당 렌더링 호출은 133회에서 95회로 줄었습니다. 삼각형 수는 늘어 실제 기기의 파편 밀집 구간은 별도 검증이 필요합니다.'],
['타이어 파이트','1 대 1 대전 · 웹 게임','두 선수가 같은 타이어에 한 발씩 넣고, 20초 동안 펀치와 회피로 점수를 겨루는 1대1 복싱 게임입니다.','대전 규칙 · 선수 동작 · 화면 연출','2026.12 · 작업 기록','웹 게임 공개','preview/fight.html','게임 시작',
'두 선수가 한 타이어에 발을 넣는 규칙은 글로만 읽으면 낯섭니다. 키 차이로 시선과 타점이 어긋나면 가까이에서 주먹이 닿아도 타격이 어색해 보였습니다.',
'관중의 환호와 함께 두 선수가 등장하고 한쪽 발을 타이어 안에 넣습니다. 경기가 시작되기 전에 거리 제한을 동작으로 보여줍니다.',
'선수 등장 → 발 위치 고정 → 근접 공방 → 승패 판정',
'두 선수는 상대를 바라봅니다. 주먹과 상대의 접촉을 타격 기준으로 삼고, 타이어 밖으로 기준 발을 빼면 실격되는 규칙을 적용했습니다.',
'몸이 늘어나 보이는 문제를 줄이기 위해 발을 기준으로 자세와 타격 범위를 조정했습니다. 어두운 관중석과 밝은 경기장을 대비시켜 중앙의 두 선수에 시선을 모았습니다.',
'시작 화면의 행동을 FIGHT 하나로 줄이고 타이어를 버튼과 로고에 반복해 첫 화면부터 경기 규칙을 떠올리게 했습니다.']]
const artPath=k=>'folio/'+k+'.webp'
const series=[['쿠팡 숨은 꿀템',[12,18,14,10,2]],['진짜 초콜릿 고르기',[26,8,6,20]],['일본 여행 전 꿀팁',[16]],['겨울 안국 데이트 코스',[22]],['크리스마스 데이트 코스',[24]],['겨울 국내 여행지',[28]],['모두의 AI 사용법',[30]],['모바일 게임 추천',[32]],['터치스크린 맥북 활용법',[34]]]
function showNews(n,i=0){
 request++
 const [title,list]=series[n],im=new Image()
 $('#title').textContent=title
 im.alt=title+' '+(i+1)+'장';im.src=artPath('news'+list[i])
 $('#media').replaceChildren(im);$('#pager').replaceChildren()
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
 if(list.length<2)return
 const move=d=>showNews(n,(i+d+list.length)%list.length)
 $('#pager').innerHTML='<button>이전</button>　'+(i+1)+' / '+list.length+'　<button>다음</button>'
 all('#pager button').forEach((b,j)=>b.onclick=()=>move(j?1:-1))
 let x;im.ontouchstart=e=>x=e.touches[0].clientX;im.ontouchend=e=>{let dx=x-e.changedTouches[0].clientX;if(Math.abs(dx)>45)move(Math.sign(dx))}
}
const original=['https://seoulwines.com/','https://www.kawfartist.kr/hkor/userMain/hkorMain.do?sso=ok']
function fit(el){const f=el.querySelector('iframe');if(f)f.style.transform='scale('+parseFloat(getComputedStyle(f.parentNode).width)/Number(f.width)+')'}
const observer=new ResizeObserver(rows=>rows.forEach(r=>fit(r.target)))
studies[3][6]='https://subcheck-mobile-tpwls4470.satinyshark14.chatgpt.site/'
studies[3][7]='모바일 웹앱 열기'
studies[5][6]='https://stressroom.vercel.app/'
studies[5][7]='게임 시작'

const motionPref=matchMedia('(prefers-reduced-motion: reduce)')
let calm=motionPref.matches,lenis,engine
const brief=[
 ['성수동 팝업을 손끝으로 돌려보는 모바일 웹앱','체험보다 먼저 보이는 구매 버튼','브랜드 체험을 마친 뒤 상품 노출','이미지 용량 약 89% 절감','모바일 웹앱','WebP'],
 ['구독료와 남은 사용량을 한눈에 보는 웹앱','오래된 잔액을 현재 값으로 오인','확인 시점과 잔량을 함께 표시','확장 0.8.0 테스트 86개 통과','웹앱','사용량 관리'],
 ['용도와 예산으로 찾는 와인 쇼핑몰','국가를 고르면 초기화되던 와인 종류','용도와 예산으로 좁힌 뒤 필터 유지','고객 웹 납품 완료','웹 리디자인','납품 완료'],
 ['신청·조회·출력을 한 화면에서','신청과 출력 경로가 긴 안내에 묻힘','첫 화면에서 업무별로 바로 진입','반응형 팀 시안 구현 · 기관 제안 미채택','공공 서비스','팀 프로젝트']
]
const cases=[2,3,0,1].map(i=>studies[i])
const wine='https://tpwls4470.github.io/wine/assets/purpose-2.png',artist='https://tpwls4470.github.io/teamproject/assets/artists-singer.webp'
const link=(href,title)=>'<a target="_blank" rel="noopener noreferrer" href="'+href+'">'+title+' ↗</a>'
const device=(url,name,w=390,h=820)=>'<div class="device" style="aspect-ratio:'+w+'/'+h+'"><iframe loading="lazy" width="'+w+'" height="'+h+'" src="'+url+'" title="'+name+'" tabindex="-1" referrerpolicy="no-referrer"></iframe></div>'
const mini=['preview/seongsu.html?v=12#home','preview/subcheck.html']
const notes=d=>`<details><summary>설계 과정과 회고</summary><div>${['문제 발견','화면과 경험','사용 흐름','핵심 로직','해결 과정','회고'].map((key,i)=>'<h4>'+key+'</h4><p>'+d[i+8]+'</p>').join('')}</div></details>`
$('#cases').innerHTML=cases.map((d,i)=>`<section id="case${i}" class="study"><div class="wrap dual">
<div class="brief"><p class="label">03.${i+1}　/　${d[1]}</p><h2>${d[0]}</h2><p class="line">${brief[i][0]}</p>
<dl class="facts">${['문제','설계','결과'].map((key,j)=>'<dt>'+key+'</dt><dd>'+brief[i][j+1]+'</dd>').join('')}</dl>
<p class="credits">${d[3]}<br>${d[4]}<br>${d[5]}</p>
<div class="actions">${link(d[6],d[7])} ${i===2?link('https://seoul-wine-admin-preview.vercel.app/admin/','관리자'):i===1?link('https://github.com/tpwls4470/subcheck','GitHub'):''}
${i>=2?link(original[i-2],'기존 사이트'):''}</div>${notes(d)}</div>
<div class="visual ${i<2?'apps':'web'}"><div class="drawing"></div>
${i<2?device(mini[i],d[0]+' 실제 모바일 화면'):`<div class="switch"><div><button>Before</button><button>After</button></div><div><button>PC</button><button>모바일</button></div></div><div class="frame"></div><p class="delta"></p>`}
</div></div></section>`).join('')
const frames=all('.device')
const send=node=>node.contentWindow?.postMessage({kind:'portfolio',play:node.dataset.play==='true'&&!calm},location.protocol==='file:'?'*':location.origin)
const homeWatch=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{target.dataset.play=String(isIntersecting);send(target)}))
frames.forEach(div=>{
 observer.observe(div)
 const f=div.firstElementChild
 if(f.getAttribute('src').includes('seongsu')){homeWatch.observe(f);f.onload=()=>send(f)}
})
all('.web').forEach((box,i)=>{
 const b=[...box.querySelectorAll('button')],d=cases[i+2],wrap=box.querySelector('.frame')
 let after=true,mobile=false
 function select(){
 b.forEach((el,k)=>el.setAttribute('aria-pressed',[!after,after,!mobile,mobile][k]))
 const src=after?d[6]:original[i]
 if(wrap.firstChild)observer.unobserve(wrap.firstChild)
 wrap.innerHTML=device(src,d[0]+(after?' 개선안':' 기존 홈페이지'),mobile?390:1440,mobile?830:900)
 wrap.classList.toggle('phone',mobile)
 observer.observe(wrap.firstChild);fit(wrap.firstChild)
 box.querySelector('.delta').textContent=d[14][+mobile][+after]
 if(!calm)wrap.animate([{clipPath:'inset(0 90% 0 0)'},{clipPath:'inset(0)'}],{duration:480})
 }
 b.forEach((el,k)=>el.onclick=()=>{if(k<2)after=k===1;else mobile=k===3;select()});select()
})
const social=[['YouTube','https://www.youtube.com/@천방지축이슬이','3,205,831회','구독자 약 4,180명'],['Instagram','https://www.instagram.com/eeseul_ll/','약 115만 회','팔로워 1,027명'],['TikTok','https://www.tiktok.com/@eeseul2','약 29.6만 회','팔로워 615명 · 좋아요 5,782개']]
$('#metrics').innerHTML=social.map(([name,url,n,f])=>'<div>'+link(url,name)+'<strong>'+n+'</strong><span>'+f+'</span></div>').join('')+'<p>2026.12.21 공개 프로필 기준 · 인스타그램 조회수는 12.19 운영 기록, 틱톡은 공개 영상 69편의 조회수 표시값을 합산한 추정치입니다.</p>'
const tabs=['배너','랜딩페이지','상세페이지','카드뉴스','게임']
const bin=$('#items')
const pic=src=>'<img loading="lazy" src="'+src+'" alt="">'
const launch=(title,src)=>{request++;$('#title').textContent=title;$('#pager').replaceChildren();$('#media').innerHTML=src;modal.scrollTop=0;modal.showModal()}
const games=['https://oceangame-seven.vercel.app/assets/deep-reef.jpg','preview/s.jpg','preview/t.jpg']
const groups=[
 studies.slice(4).map((d,i)=>[d[0],pic(games[i]),()=>{
 const id=i===1?'s':'t'
 const vid=i?'<video muted playsinline controls loop '+(calm?'':'autoplay')+' poster="preview/'+id+'.jpg" src="preview/'+id+'.webm"></video>':calm?pic(games[0]):'<iframe title="심해 해루질 미리보기" src="preview/play0.html?v=15"></iframe>'
 launch(d[0],vid+'<div class="info"><p>'+d[2]+'</p>'+link(d[6],'게임 시작')+notes(d)+'</div>')
 }]),
 [1,3,4,0,2].map(i=>{
 const [key,name,copy]=projects[i],url=sites[i],src=key==='dy'?'art/dyson.webp':key==='meta'?url+'assets/01_hero_meta_ai_glasses.webp':''
 return [name,src?pic(src):'<img alt="" data-k="'+key+'">',()=>{
 launch(name,'<div class="info"><p>'+copy+'</p>'+link(url,'사이트 보기')+(src?'':'<button id="original">'+(key==='five'?'인터랙션 체험':'전체 시안 보기')+' ↗</button>')+'</div>'+(src?pic(src):'<img data-k="'+key+'" alt="">'));hydrate()
 if(!src)$('#original').onclick=()=>openArt(key,name)
 }]
 }),
 detailNames.map((n,i)=>[n,pic('art/p'+i+'.webp'),()=>openArt('d'+i,n)]),
 pieces.map(([key,n])=>[n,['b2','b6'].includes(key)?pic(artPath(key)):'<img alt="" data-k="'+key+'">',()=>openArt(key,n)]),
 series.map(([n,ids],i)=>[n,pic(artPath('news'+ids[0])),()=>showNews(i)])
]

const stories=["<small>01　사용자 정의</small><h3>누가 이 영상을 기다릴까?</h3><p>손주를 보고 싶어 하는 50대 이상 여성을 핵심 시청자로 정했습니다. 온 가족이 웃을 수 있도록 아이의 엉뚱한 대답에서 소재를 찾았습니다.</p>", "<small>02　첫 장면 설계</small><h3>치킨 한 조각의 반전</h3><p>아빠를 재우려는 줄 알았던 아이가 마지막에 치킨을 몰래 먹습니다. 첫 대사의 의미를 뒤집은 이 영상은 조회수 22만 회를 기록했습니다.</p><a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/shorts/8mgIGZVVTJM\">치킨 편 보기 ↗</a>", "<small>03　반응 분석과 개선</small><h3>매일 한 편, 다음 영상의 기준</h3><p>플랫폼별로 어떤 장면에 반응이 모이는지 비교했습니다. 다음 영상에서는 첫 3초 안에 상황을 보여주고, 대답 직전에 표정을 먼저 담았습니다.</p><button onclick=\"openArt('reel','천방지축 이슬이 · 과자 편')\">과자 편 재생 ▷</button>"]
const header=$('header'),progress=$('#progress'),nav=all('nav a'),clamp=x=>Math.max(0,Math.min(1,x))
paperGrain()
const pen=pencilCursor()
const move=(id,instant=false)=>{
 const dest=typeof id==='number'?id:$(id).getBoundingClientRect().top+scrollY-header.offsetHeight
 if(lenis)lenis.scrollTo(dest,{immediate:instant,force:true,duration:.82})
 else scrollTo(0,dest)
}
const sketches=[
 ['바로 구매','큐브로 브랜드 체험','M78 144l72 -39 72 39 -74 41z M78 144v69l70 40 74 -40v-69M148 185v68'],
 ['마지막으로 본 잔액','확인 시점 + 남은 사용량','M67 122h166v120H67z M91 205v-29h22v29z M132 205v-52h22v52z M173 205v-40h22v40z'],
 ['국가 선택 후 종류 초기화','용도와 예산 선택 · 필터 유지','M64 135h180M64 167h180M64 199h180M110 123v26M183 154v26M93 187v26'],
 ['안내 메뉴에서 업무 찾기','신청 → 조회 → 출력','M42 133h60v72H42z M121 133h60v72h-60z M200 133h60v72h-60z']
]
const replays=all('.visual').map((el,i)=>{
 const [before,after,d]=sketches[i],mask=el.querySelector('.drawing')
 const frame=i<2?'M41 63Q41 32 72 32L229 33Q260 33 260 61L259 310Q259 336 229 336L68 335Q41 335 42 309L41 62M128 48h44M65 79l170 2M74 287l154 1M127 319h46':'M5 83l288 2 1 183 -290 -2z M6 111h287M22 98h7m10 0h7m10 0h7M151 270v25m-49 0h97M30 238h230'
 mask.setAttribute('aria-hidden','true')
 mask.innerHTML='<svg viewBox="0 0 300 360"><path pathLength="1" d="'+frame+'"/><path pathLength="1" stroke="'+blue+'" d="'+d+'"/></svg><div class="revision"><i class="smudge"></i><span>'+before+'</span><b>'+after+'</b><i class="rubber"></i></div>'
 const repeat=document.createElement('button');repeat.className='repeat';repeat.textContent='↻ 설계 과정 다시 보기';el.append(repeat)
 let animations=[]
 function run(play){
  animations.forEach(a=>a.cancel());animations=[]
  mask.hidden=!play;mask.style.display=play?'grid':'none'
  if(!play)return
  const tween=(target,frames,duration,delay=0)=>animations.push(target.animate(frames,{duration,delay,easing:'ease-in-out',fill:'both'}))
  mask.querySelectorAll('path').forEach((p,j)=>{p.style.strokeDasharray='1';tween(p,[{strokeDashoffset:1},{strokeDashoffset:0}],620,j*440)})
  tween(mask.querySelector('span'),[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)',offset:.32},{clipPath:'inset(0 0% 0 0)',offset:.6},{clipPath:'inset(0 0 0 100%)'}],1450,520)
  tween(mask.querySelector('.rubber'),[{opacity:0,left:'-10%'},{opacity:1,left:'16%',transform:'rotate(12deg) translateY(8px)'},{opacity:1,left:'40%',transform:'rotate(24deg) translateY(-9px)'},{opacity:1,left:'68%',transform:'rotate(13deg) translateY(6px)'},{opacity:0,left:'95%'}],680,1320)
  tween(mask.querySelector('.smudge'),[{opacity:0},{opacity:1},{opacity:.43}],740,1480)
  tween(mask.querySelector('b'),[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)'}],440,1930)
  tween(mask,[{clipPath:'inset(0 0 0 0)'},{clipPath:'inset(0 0 0 100%)'}],660,2730)
  animations.at(-1).onfinish=()=>mask.style.display='none'
 }
 repeat.onclick=()=>run(true)
 const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){io.disconnect();run(!calm)}},{threshold:.28})
 io.observe(el)
 el.addEventListener('click',e=>{if(e.target.closest('.drawing'))run(false)})
 return run
})
const stats=all('.stats b')
stats.forEach(b=>{
 b.dataset.total=b.textContent
 b.parentElement.insertAdjacentHTML('beforeend','<svg viewBox="0 0 300 140" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M232 13C121 -14 -17 24 10 87S299 145 291 65Q279 -2 113 11"/></svg>')
})
const headers=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(!e.isIntersecting)return
 headers.unobserve(e.target);e.target.classList.add('seen')
 if(e.target.querySelector('.stats')&&!calm&&window.gsap){
  stats.forEach(b=>{
   const n=Number(b.dataset.total),count={v:0}
   b.style.display='inline-block';b.style.minWidth=b.getBoundingClientRect().width+'px'
   b.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)'}],{duration:430})
   b.anim=gsap.to(count,{v:n,duration:1.3,ease:'power3.out',onUpdate:()=>b.textContent=count.v.toFixed(n%1?1:0),onComplete:()=>b.style.minWidth=''})
  })
 }
}),{rootMargin:'0px 0px -12% 0px'})
all('.wrap>h2,.brief>h2').forEach(el=>{
 el.insertAdjacentHTML('beforeend','<svg class="flourish" viewBox="0 0 300 14" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M2 11Q153 -1 297 5Q218 5 153 12"/></svg>')
 headers.observe(el.parentElement)
})
const gallery=[3,1,2,4,0].map(i=>groups[i])
const archive=$('#archive'),pin=$('.pin'),journal=$('.journal'),book=$('.book')
$('#tabs').innerHTML=tabs.map((t,i)=>'<button id="tab'+i+'" role="tab" aria-controls="items">'+t+' <sup>'+gallery[i].length+'</sup></button>').join('')
const choices=all('#tabs button'),rail=paperRail($('#fold'),gallery[0])
const two=n=>String(n).padStart(2,'0')
let category=0,num=0,absolute=0,triggers=[],oldRail
function setSlide(n,instant=false){
 const rows=gallery[category],L=rows.length
 num=(n%L+L)%L;absolute=n
 rail.go(n,instant||calm)
 $('#position').textContent=two(num+1)+' / '+two(L)
 $('#caption').textContent=rows[num][0]+' ↗'
 $('.leaf.center').setAttribute('aria-label',rows[num][0]+' 크게 보기')
 // Optional notes only for real discarded iterations.
 const memo=rows[num][3];$('#reject').hidden=!memo;$('#reject').textContent=memo||''
}
function choose(i){
 category=i
 oldRail=Math.round((triggers[0]?.progress||0)*(gallery[i].length-1))
 choices.forEach((b,j)=>{b.setAttribute('aria-selected',i===j);b.tabIndex=i===j?0:-1})
 bin.setAttribute('aria-labelledby','tab'+i)
 rail.set(gallery[i]);setSlide(0,true)
}
choices.forEach((b,i)=>{
 b.onclick=()=>choose(i)
 b.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();const j=(i+(e.key==='ArrowLeft'?4:1))%5;choose(j);choices[j].focus()}}
})
choose(0)
new IntersectionObserver(([e],io)=>{
 if(!e.isIntersecting)return
 io.disconnect()
 for(const i of [1,2])fetch(mediaRoot+'covers'+i+'.json').then(r=>r.json()).then(data=>{Object.assign(covers,data);rail.refresh()}).catch(()=>{})
},{rootMargin:'1200px'}).observe(bin)
function swipe(el,cb){
 let x,y,suppress=false
 el.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY;suppress=false},{passive:true})
 el.addEventListener('touchend',e=>{const dx=x-e.changedTouches[0].clientX
 if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(y-e.changedTouches[0].clientY)){suppress=true;cb(Math.sign(dx))}},{passive:true})
 el.addEventListener('click',e=>{if(suppress){e.preventDefault();e.stopPropagation();suppress=false}},true)
}
all('.prev,.next').forEach(b=>b.onclick=()=>setSlide(absolute+(b.matches('.prev')?-1:1)))
$('.leaf.center').onclick=$('#caption').onclick=()=>gallery[category][num][2]()
bin.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();setSlide(absolute+(e.key==='ArrowLeft'?-1:1))}}
swipe(bin,d=>setSlide(absolute+d))
modal.addEventListener('close',()=>lenis?.start())
new MutationObserver(()=>{if(modal.open)lenis?.stop()}).observe(modal,{attributes:true,attributeFilter:['open']})
modal.onclick=e=>{if(e.target===modal&&!modal.matches(':hover'))modal.close()}
book.innerHTML=stories.map((s,i)=>'<article>'+(i===1?'<figure class="cue"><span>“아빠, 눈 감아봐.”</span></figure>':'<figure><img loading="lazy" src="art/iseul-'+(i?0:4)+'.webp" alt="'+(i?'과자를 든 이슬이':'거울 앞 이슬이')+'"></figure>')+'<div><time datetime="2026-12-21">2026. 12. 21　/　운영 회고</time>'+s+'</div></article>').join('')
let page=0
const pages=all('.book article'),turn=all('.turn button')
function flip(p){
 page=Math.max(0,Math.min(2,p))
 pages.forEach((el,i)=>{
  el.style.zIndex=3-i;el.style.transform=i<page?'rotateY(-114deg)':'rotateY(0deg)'
  el.inert=i!==page
 })
 $('.turn span').textContent='0'+(page+1)+' / 03'
 turn[0].disabled=page===0;turn[1].disabled=page===2
}
turn[0].onclick=()=>flip(page-1);turn[1].onclick=()=>flip(page+1)
swipe(book,d=>flip(page+d));flip(0)
const chapters=all('[data-chapter]')
let chapter=0,anim,oldPage
function sync(){
 anim=0
 const y=scrollY,h=innerHeight,ratio=clamp(y/Math.max(1,document.documentElement.scrollHeight-h))
 progress.style.transform='scaleX('+ratio+')'
 const part=chapters.reduce((a,el,i)=>el.getBoundingClientRect().top<=h*.45?i:a,0)
 pen(ratio,part!==chapter&&y>0);chapter=part
 const current=ratio>.985?'contact':['','results','cases','cases','results','profile'][chapter]
 nav.forEach(a=>a.toggleAttribute('aria-current',a.hash==='#'+current))
}
function requestSync(){if(!anim)anim=requestAnimationFrame(sync)}
if(window.gsap&&window.ScrollTrigger){gsap.registerPlugin(ScrollTrigger);gsap.ticker.add(t=>lenis?.raf(t*1000))}
function setup(){
 lenis?.destroy();lenis=null;triggers.forEach(t=>t.kill());triggers=[]
 document.body.classList.toggle('motion',!calm)
 $('#motion').setAttribute('aria-pressed',calm)
 if(calm){
  replays.forEach(run=>run(false))
  stats.forEach(b=>{b.anim?.kill();b.textContent=b.dataset.total;b.style.minWidth=''})
 }else{
  if(window.Lenis&&window.gsap){lenis=new Lenis({lerp:.115,autoRaf:false});if(window.ScrollTrigger)lenis.on('scroll',ScrollTrigger.update)}
  if(window.ScrollTrigger&&innerHeight>=660){
   oldRail=oldPage=0
   triggers.push(ScrollTrigger.create({trigger:archive,start:'top top+='+header.offsetHeight,end:()=>'+='+(archive.offsetHeight-pin.offsetHeight),onUpdate:t=>{
    const step=Math.round(t.progress*(gallery[category].length-1))
    if(step!==oldRail){const jump=step-oldRail;oldRail=step;setSlide(absolute+jump,Math.abs(jump)>2)}
   }}))
   triggers.push(ScrollTrigger.create({trigger:$('#story'),start:'top top+='+header.offsetHeight,end:()=>'+='+Math.max(1,$('.pages-pin').offsetHeight-journal.offsetHeight),onUpdate:t=>{
    const step=Math.round(t.progress*2);if(step!==oldPage){oldPage=step;flip(step)}
   }}))
  }
 }
 all('.device iframe').forEach(f=>{if(f.src.includes('seongsu'))send(f)})
 sync()
}
function changeMode(next){
 const anchor=chapters[chapter],offset=Math.max(0,scrollY-anchor.offsetTop)
 calm=next;setup();lenis?.resize()
 if(chapter>0)move(anchor.offsetTop+Math.min(offset,Math.max(0,anchor.offsetHeight-innerHeight)),true)
}
$('#motion').onclick=()=>changeMode(!calm)
motionPref.onchange=e=>changeMode(e.matches)
all('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
 if(e.metaKey||e.ctrlKey||e.shiftKey)return
 e.preventDefault();if(location.hash!==a.hash)history.pushState(null,'',a.hash)
 move(a.hash,a.hash==='#cases'||Math.abs($(a.hash).getBoundingClientRect().top)>innerHeight*3)
}))
function restore(){if(/^#(top|cases|results|case[0-3]|story|profile|archive|contact)$/.test(location.hash))move(location.hash,true)}
addEventListener('popstate',restore)
addEventListener('scroll',requestSync,{passive:true})
const redraw=()=>closing($('#scraps'))
matchMedia('(max-width:669px)').onchange=redraw
setup()
letterpress($('#letters'))
document.fonts.ready.then(()=>{redraw();window.ScrollTrigger?.refresh();restore()})
