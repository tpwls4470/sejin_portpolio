const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)],modal=$('dialog'),covers={}
const projects=[['god','GODIVA Mochi','모찌 초콜릿의 질감과 단면을 크게 담은 제품 랜딩 시안입니다. 카카오색 배경 위에 흰 글씨로 맛과 식감을 짚었습니다.'],['five','Five Guys','버거를 직접 조립해 보는 반응형 페이지입니다. 버거를 고른 뒤 토핑과 소스를 바꾸며 화면 변화를 확인할 수 있습니다.'],['bib','bibigo','왕교자 제품 랜딩 시안입니다. “오늘 저녁, 뭘 먹지?”라는 질문과 빈 접시로 시작해 저녁 메뉴를 고민하는 상황을 보여줍니다.']]
projects.push(['dy','Dyson','청소기 헤드가 비추는 먼지를 첫 화면에 담고, 흡입력과 청소 성능을 제품 사진으로 설명합니다.'],['meta','Meta AI Glass','안경을 쓴 사람의 시점으로 촬영과 오디오 등 네 가지 기능이 쓰이는 순간을 보여줍니다.'])
const sites=['GODIVA','FIVE-GUYS-','BIBIGO','dyson','meta-ai-glass'].map(n=>'https://tpwls4470.github.io/'+n+'/')
const pieces=[['b5','한정선 · 찰떡궁합'],['b4','니베아 맨 · 립케어'],['b7','팀홀튼 · 크리스마스'],['b2','남성 스킨케어 · 할인 배너'],['b10','아디다스 · 데일리룩'],['b0','라운드랩 · 자작나무'],['b8','필립스 · 전기면도기'],['b1','코카콜라 · 겨울'],['b6','나랑드사이다 · 윈터 페스타'],['b3','저스트보니 · 겨울 세일'],['b9','저스트보니 · 기모 청팬츠']]
const detailNames=['교촌 · 치킨','나랑드사이다 · 제로 칼로리','TENDER · 닭가슴살','로지텍 · LIFT 버티컬 마우스','메타 글래스 · AI 안경','스탠리 · 텀블러','카스 · 첫 모금']
pieces.splice(4,0,...detailNames.map((t,i)=>['d'+i,t,2]))
const labels=['전체','배너','상세페이지','카드뉴스']
function hydrate(){all('img[data-k]').forEach(el=>{if(!el.hasAttribute('src')&&covers[el.dataset.k])el.src=covers[el.dataset.k]})}
let full,request=0
async function resources(){
 const r=await fetch('media.html');if(!r.ok)throw Error()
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
let calm=matchMedia('(prefers-reduced-motion: reduce)').matches,selected=-1,manual=0
const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');if(!e.target.matches('.stat'))e.target.classList.add('appear');reveal.unobserve(e.target)}}),{threshold:.06})
all('.stat,.about h2,.archive h2,.metrics h2,.entry').forEach(x=>reveal.observe(x))
const studies=[
['서울와인','웹 리디자인 · 납품 진행 중','선물할 와인을 고를 때, 품종부터 알아야 할까?','UX/UI 기획 · 프런트엔드 · 관리자 설계','고객 웹 12.01–03 / 관리자 12.16–17','고객 웹 공개 · 관리자 체험판','https://tpwls4470.github.io/wine/','사이트 보기',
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
['심해 해루질','3D 게임 · PC 웹','집게로 잡은 가재가 어창에 들어갈 때까지','게임 기획 · 조작 UX · 웹 UI 개선','12.15–17 · 주요 개선','PC 웹 공개','https://oceangame-seven.vercel.app/','게임 시작',
'도구별 포획 동작이 비슷했고 물고기가 시야 안에 갑자기 나타났습니다. 밝은 패널에 겹친 글씨도 읽기 어려웠습니다.',
'수심·산소·체력을 살피며 집게로 가재를 들어 올리고, 채집망으로 작은 물고기를 뜨고, 작살에 맞은 물고기는 손으로 회수합니다.',
'채집 → 어창·도감 → 판매 → 장비 강화 → 심해 탐험',
'Three.js가 바다와 생물을 그립니다. 물고기는 이전 위치와 새 위치가 모두 시야 밖일 때만 재배치합니다. UI는 수중 상태와 상점 정보를 따로 표시합니다.',
'끊겨 보이던 손가락을 하나로 연결해 관절을 따라 접히게 했습니다. 딥틸 단색 위에 블루그레이 설명과 민트 버튼을 놓고 유리 반사는 가장자리로 옮겼습니다.',
'집게로 잡고 수납하는 시간을 약 1.94초에서 0.97초로 줄였습니다. 명중 이후에도 잡은 것이 어디로 가는지 보여줘야 한 번의 조작이 끝난다는 점을 배웠습니다.'],
['스트레스룸','SMASH ROOM · 3D 웹 게임','눈을 감아도 바닥의 차이가 들리도록','공간 연출 · 효과음 · 렌더링 검증','12.15 · 개선안 병합','웹 게임 · 메인 브랜치 반영','','',
'집과 사무실의 질감이 비슷하고 걷는 소리가 없었습니다. 물건을 부수기 전까지는 공간의 차이를 느끼기 어려웠습니다.',
'갈색 마루에서 러그로 이동하면 발소리가 부드러워집니다. 청회색 사무실에는 짧은 카펫 소리, 회갈색 폐아파트에는 단단한 콘크리트 소리를 붙였습니다.',
'장소 선택 → 이동 → 물건 들기 → 충전·투척 → 파손',
'바닥에 닿은 이동 거리로 발소리를 내고 착지는 따로 처리합니다. 내구도가 소진되면 파편과 재질별 소리를 함께 재생합니다.',
'반복되는 난간과 블라인드는 묶어 그리고 파괴할 가구는 개별로 남겼습니다. 동시 재생은 12개로 제한하고 차콜 메뉴에 주황색으로 선택을 표시했습니다.',
'고정 시점 테스트에서 폐아파트의 프레임당 렌더링 호출은 133회에서 95회로 줄었습니다. 삼각형 수는 늘어 실제 기기의 파편 밀집 구간은 별도 검증이 필요합니다.'],
['타이어 파이트','1 대 1 대전 · 웹 게임','한쪽 발을 빼는 순간, 승부가 끝납니다.','대전 규칙 · 선수 동작 · 화면 연출','2026.12 · 작업 기록','웹 게임 공개','https://tire-fight-boxing.satinyshark14.chatgpt.site','게임 시작',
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
function frame(i,mob){
 const w=mob?390:1440,h=mob?830:920
 return '<div class="device '+(mob?'phone':'')+'"><iframe tabindex="-1" loading="lazy" title="'+studies[i][0]+' 구현 화면" width="'+w+'" height="'+h+'" src="'+studies[i][6]+'"></iframe></div>'
}
const tabs=['PC','모바일']
function compare(i,m){
 const el=$('#screen'+i),d=studies[i][14][m]
 el.innerHTML='<div class="deviceNav">'+tabs.map((t,j)=>'<button aria-pressed="'+(j===m)+'">'+t+'</button>').join('')+'</div>'+frame(i,m)+'<div class="flow"><small>'+tabs[m]+' · 탐색 흐름 재구성</small>'+[0,1].map(j=>'<div><b>'+(j?'AFTER':'BEFORE')+'</b><div><strong>'+d[j]+'</strong><div class="steps">'+d[j+2].split(' / ').map(x=>'<span>'+x+'</span>').join(' → ')+'</div></div></div>').join('')+'</div>'
 el.querySelectorAll('button').forEach((b,j)=>b.onclick=()=>{if(j!==m)compare(i,j)})
 fit(el)
}
function fit(el){const f=el.querySelector('iframe');if(f)f.style.transform='scale('+f.parentNode.clientWidth/Number(f.width)+')'}
const observer=new ResizeObserver(rows=>rows.forEach(r=>fit(r.target)))
const demos=[
['내 사용량','내 구독','마이페이지'],
['집게','채집망','작살'],['집','사무실','폐아파트'],['입장','대전','실격']]
function playCase(i,j){
 const labels=demos[i-3],el=$('#screen'+i)
 let body=''
 if(i===3)body='<div class="sub"><b>Subcheck</b><small>화면 구성 예시 · 가상 데이터</small><strong>'+labels[j]+'</strong>'+['이번 주 남은 사용량<br><em>64%</em><div class="gauge"></div>오늘 오전 9시 확인','다음 결제까지<br><em>3일</em><hr>12월 22일　₩ 29,000','결제 알림 설정<hr>3일 전 알림　　 ON<hr>당일 알림　　　 ON'][j]+'</div>'
 if(i===4)body='<div class="dive"><small>포획 방식 비교</small><strong>'+['가재','소형 어류','대형 어류'][j]+'</strong>'+['집기 → 들어 올리기 → 수납','정면 조준 → 떠올리기 → 수납','발사 → 명중 → 손으로 회수'][j]+'</div>'
 if(i===5)body='<img class="sceneArt" src="'+artPath('image'+(j+1))+'" alt="'+labels[j]+' 맵"><b>'+['마루와 러그 · 178 → 167회','카펫 · 286 → 239회','콘크리트 · 133 → 95회'][j]+'</b><small>프레임당 렌더링 호출 수 · Chrome SwiftShader 800×450</small>'
 if(i===6)body='<div class="tire round'+j+'"><small>경기 규칙 · 발 위치 도식</small><div><b></b><b></b></div>'+['같은 타이어에 한 발씩','한 발을 고정하고 근접 공격','기준 발이 밖으로 나가면 실격'][j]+'</div>'
 el.innerHTML=body+'<div class="demoBtns">'+labels.map((t,k)=>'<button aria-pressed="'+(j===k)+'">'+t+'</button>').join('')+'</div>'
 el.querySelectorAll('button').forEach((b,k)=>b.onclick=()=>playCase(i,k))
}
const host=$('#about')
const menu=document.createElement('div');menu.className='caseMenu';host.append(menu)
;[2,3,0,1,4,5,6].forEach((i,order)=>{const d=studies[i]
 const id='case'+order
 const label=['서울와인','예술인경력','성수팝','서브체크','해루질','스트레스룸','타이어 파이트'][i]
 menu.insertAdjacentHTML('beforeend','<a href="#'+id+'">'+label+'</a>')
 const box=document.createElement('div');box.id=id;box.className='study'
 const action=d[6]?'<a class="cta" target="_blank" rel="noopener" href="'+d[6]+'">'+d[7]+' ↗</a>':''
 box.innerHTML='<div class="studyHead"><small>0'+(order+1)+' / 07　 '+d[1]+'</small><h3>'+d[0]+'</h3><p>'+d[2]+'</p></div><div class="studyBody"><div class="stickyArt"><div class="exhibit e'+i+'" id="screen'+i+'"></div></div><div class="studyCopy"><dl>'+['역할·팀','작업 기간','배포 상태'].map((x,k)=>'<dt>'+x+'</dt><dd>'+(k===1&&!d[4].startsWith('2026')?'2026. ':'')+d[k+3]+'</dd>').join('')+'</dl>'+['문제 발견','화면과 경험','서비스 구조','핵심 로직','어려움과 설계 결정','회고'].map((t,k)=>'<div class="insight"><b>'+(k===2&&i>=4?'플레이 흐름':t)+'</b><p>'+d[k+8]+'</p></div>').join('')+action+(i===0?' <a class="aux" target="_blank" rel="noopener" href="https://seoul-wine-admin-preview.vercel.app/admin/">관리자 미리보기 ↗</a>':'')+'</div></div>'
 host.append(box)
 const el=$('#screen'+i)
 if(i<2)compare(i,0);else if(i===2)el.innerHTML="";else playCase(i,0)
 if(i<2)observer.observe(el)
 box.querySelectorAll('.studyHead,.insight').forEach(x=>reveal.observe(x))
})
const caseLinks=all('.caseMenu a'),boxes=all('.study')
let currentCase=-1
function highlight(){
 const n=boxes.findIndex(b=>{let r=b.getBoundingClientRect();return r.top<innerHeight*.48&&r.bottom>innerHeight*.48})
 if(currentCase===n)return;currentCase=n
 caseLinks.forEach((a,i)=>a.classList.toggle('chosen',n===i))
 if(n!==-1)menu.scrollLeft=caseLinks[n].offsetLeft-menu.clientWidth/2+caseLinks[n].clientWidth/2
}
addEventListener('scroll',highlight,{passive:true});highlight()

const detailArea=$('#details'),rail=$('.productRail'),wall=$('.posterWall'),desk=$('.newsDesk')
let activeProduct=-1,manualProduct=0,newsIndex=-1
function showProduct(index){
 manualProduct=(index+7)%7
 if(calm){draw();return}
 const distance=detailArea.offsetHeight-detailArea.firstElementChild.offsetHeight
 window.scrollTo({top:scrollY+detailArea.getBoundingClientRect().top+distance*(.06+.88*manualProduct/6),behavior:'smooth'})
}
all('#details .arrows button').forEach(b=>b.onclick=()=>showProduct(activeProduct+Number(b.dataset.dir)))
detailNames.forEach((name,i)=>{
 const b=document.createElement('button')
 b.className='detailPanel';b.innerHTML='<img loading="lazy" src="art/p'+i+'.webp" alt="'+name+'"><span>전체 보기 ↗</span>'
 b.onclick=()=>i===activeProduct?openArt('d'+i,name):showProduct(i)
 rail.append(b)
})
const products=all('.detailPanel')
let initialX
rail.ontouchstart=e=>initialX=e.touches[0].clientX
rail.ontouchend=e=>{const dx=initialX-e.changedTouches[0].clientX;if(Math.abs(dx)>50)showProduct(activeProduct+Math.sign(dx))}
const posterOrder=['b5','b4','b7','b2','b10','b0','b8','b1','b3','b6','b9']
posterOrder.forEach((key,i)=>{
 const title=pieces.find(x=>x[0]===key)[1],wide=key==='b2'||key==='b6'
 const button=document.createElement('button')
 button.className='post '+(wide?'wide':key==='b10'?'tall':'')
 button.innerHTML='<figure><img alt="" '+(wide?'src="'+artPath(key)+'"':'data-k="'+key+'"')+'></figure><b>'+title+' ↗</b>'
 button.onclick=()=>openArt(key,title)
 wall.append(button)
})
const posters=all('.posterWall .post')
series.forEach(([title,images],i)=>{
 let b=document.createElement('button')
 b.innerHTML='<span>0'+(i+1)+'</span><b>'+title+'</b><span>'+images.length+'장　↗</span>'
 b.onclick=()=>showNews(i)
 b.onpointerenter=()=>focusNews(i)
 b.onfocus=()=>focusNews(i)
 $('.newsList').append(b)
 let c=document.createElement('button')
 c.innerHTML='<img loading="lazy" src="'+artPath('news'+images[0])+'" alt="'+title+'">'
 c.onclick=()=>showNews(i)
 $('.newsFan').append(c)
})
const fan=all('.newsFan button'),newsRows=all('.newsList button')
function focusNews(index){
 newsIndex=index
 newsRows.forEach((b,k)=>b.classList.toggle('current',k===index))
 fan.forEach((c,i)=>{
 const d=(i-index+9)%9
 c.style.zIndex=10-d;c.inert=!!d;c.style.opacity=d<4?1:0
 c.style.transform='translate(-50%,-50%) translate3d('+(d%2?-d*6:d*6)+'%,'+d*1+'%,'+(-d*22)+'px) rotate('+(d%2?-d*6:d*6)+'deg)'
 })
}
focusNews(0)
const cv=$('.resume'),cvBlocks=all('.cvGrid>div'),person=$('.portrait')
function collections(){
 const r=detailArea.getBoundingClientRect()
 if(calm||r.bottom>0&&r.top<innerHeight){
 const p=calm?manualProduct:clamp((progress(detailArea)-.06)/.88)*6
 const idx=Math.round(p)
 products.forEach((b,i)=>{
 const d=i-p,k=Math.abs(d)
 b.style.transform='translate(-50%,-50%) translate3d('+(d*107)+'%,'+(k*k*5)+'%,'+(-k*135)+'px) rotateY('+(-d*21)+'deg) rotateZ('+(d*3)+'deg)'
 b.style.zIndex=9-Math.round(k*2);b.style.opacity=clamp(1-k*.31);b.tabIndex=idx===i?0:-1;b.style.visibility=k>3?'hidden':'visible'
 if(!calm&&b.firstElementChild.dataset.long)b.firstElementChild.style.transform='translateY('+(-Math.min(1,Math.max(0,-d*1.65))*65)+'%)'
 else b.firstElementChild.style.transform=''
 })
 if(activeProduct!==idx){
 activeProduct=idx;$('#productName').textContent=detailNames[idx]+' ↗';$('#productIndex').textContent='0'+(idx+1)+' / 07'
 $('#productName').onclick=()=>openArt('d'+idx,detailNames[idx])
 const img=products[idx].firstElementChild
 if(!img.dataset.long){const fullImage=new Image();fullImage.onload=()=>{img.src=fullImage.src;img.dataset.long='true';refresh()};fullImage.src='art/d'+idx+'.webp'}
 }
 $('.readout i').style.transform='scaleX('+((1+p)/7)+')'
 }
 const v=cv.getBoundingClientRect()
 if(calm||v.bottom>0&&v.top<innerHeight){
 const t=calm?1:phase(1-v.top/innerHeight,.04,.64)
 person.style.transform='perspective(900px) rotateY('+(-70*(1-t))+'deg) scale('+(.8+.2*t)+')'
 cvBlocks.forEach((el,i)=>{const q=calm?1:phase(1-v.top/innerHeight,.04+i*.075,.47+i*.075);el.style.opacity=q;el.style.transform='translateY('+(1-q)*70+'px)'})
 }
 const wr=wall.getBoundingClientRect()
 if(calm||wr.bottom>0&&wr.top<innerHeight){
 posters.forEach((b,i)=>{
 const t=calm?1:phase(1-(b.offsetTop+wr.top)/innerHeight,0,.38)
 b.style.setProperty('--show',t)
 b.style.setProperty('--sign',i%2?1:-1)
 })
 }
 const nr=desk.getBoundingClientRect()
 if(!calm&&nr.top<innerHeight&&nr.bottom>0&&!desk.matches(':hover,:focus-within')){
 const n=Math.round(clamp((innerHeight*.6-nr.top)/nr.height)*8)
 if(newsIndex!==n)focusNews(n)
 }
}

const navBtn=$('#navBtn'),mainNav=$('#mainNav')
function toggleNav(open){navBtn.setAttribute('aria-expanded',open);mainNav.classList.toggle('show',open)}
navBtn.onclick=()=>toggleNav(!mainNav.classList.contains('show'))
document.addEventListener('click',e=>{if(e.target!==navBtn)toggleNav(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleNav(false)})
const sequence=[1,3,4,0,2];projects.splice(0,5,...sequence.map(i=>projects[i]));sites.splice(0,5,...sequence.map(i=>sites[i]));
projects.forEach(([k,t],i)=>{let b=document.createElement('button');const external=k==='dy'||k==='meta';b.className='cover';b.dataset.id=k;b.innerHTML='<img data-k="'+k+'" alt="'+t+'"><span>'+(external?'사이트 보기':k==='five'?'체험하기':'전체 시안')+' ↗</span>';if(external)b.querySelector('img').src=k==='dy'?'art/dyson.webp':sites[i]+'assets/01_hero_meta_ai_glasses.webp';b.onclick=()=>i!==selected?go(i):external?window.open(sites[i],'_blank','noopener'):openArt(k,t);$('.deck').append(b)})
let totals={youtube:{views:2500000,followers:3770,date:'2026-12-19'},instagram:{views:1150000,followers:1000,date:'2026-12-19'},tiktok:{followers:600,likes:5555,date:'2026-12-19'}}
const number=n=>n.toLocaleString('ko-KR'),views=n=>Number((n/10000).toFixed(1))+'만'
function renderStats(){
 const {youtube:y,instagram:i,tiktok:t}=totals,rows=all('.stat')
 $('#combined').textContent=views(y.views+i.views)
 ;[y,i,t].forEach((v,k)=>{
 rows[k].querySelector('b').textContent=k===2?'좋아요 '+number(v.likes)+'개':views(v.views)+' 조회'
 rows[k].querySelector('span').textContent=(k?'팔로워 ':'구독자 약 ')+number(v.followers)+'명'
 if(k<2)rows[k].querySelector('u').style.setProperty('--w',100*v.views/Math.max(1,y.views,i.views)+'%')
 })
 $('.metrics .note').textContent='집계 기준일　YouTube '+y.date+' · Instagram '+i.date+' · TikTok '+t.date+'　/　합산 조회수는 유튜브와 인스타그램 기준입니다.'
}
async function refreshStats(){
 try{
 const r=await fetch('https://raw.githubusercontent.com/tpwls4470/sejin_portpolio/main/metrics.json',{cache:'no-store'})
 if(!r.ok)return
 const data=await r.json()
 for(const [key,v] of Object.entries(totals)){
 const row=data[key]
 if(row&&/^\d{4}-\d{2}-\d{2}$/.test(row.date)&&row.date>=v.date&&Object.keys(v).every(k=>k==='date'||(Number.isSafeInteger(row[k])&&row[k]>=0)))totals[key]=row
 }
 renderStats()
 }catch{}
}
renderStats();refreshStats();setInterval(()=>{if(!document.hidden)refreshStats()},3600000)
const popPhotos=Array.from({length:6},(_,i)=>'folio/pop-'+i+'.webp')
const demo=$('#screen2')
demo.innerHTML='<div class="popDemo"><div class="demoTitle">SEONGSU POP</div><figure><img alt=""><figcaption></figcaption></figure><div class="demoControls"><button aria-label="이전 브랜드">←</button><span aria-live="polite"></span><button aria-label="다음 브랜드">→</button></div><a href="'+studies[2][6]+'" target="_blank" rel="noopener">성수팝 열기 ↗</a></div><span>브랜드 미리보기 · 좌우로 넘겨보세요</span>'
const demoNames=['RIOT GAMES','CHAMPION','ALIEXPRESS','ROM&ND','VODANA','안경:수(秀)']
let slideIndex=1,startX
function brandSlide(delta){
 slideIndex=(slideIndex+delta+6)%6
 const photo=demo.querySelector('img')
 photo.src=popPhotos[slideIndex];photo.alt=demoNames[slideIndex]+' 브랜드 사진'
 demo.querySelector('figcaption').textContent=demoNames[slideIndex]
 demo.querySelector('.demoControls span').textContent='0'+(slideIndex+1)+' / 06'
 if(delta&&!calm)photo.animate([{transform:'translateX('+delta*18+'%) scale(1.1)',opacity:.3},{transform:'none',opacity:1}],{duration:400,easing:'ease-out'})
}
demo.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>brandSlide(i?1:-1))
demo.querySelector('figure').ontouchstart=e=>startX=e.touches[0].clientX
demo.querySelector('figure').ontouchend=e=>{const d=startX-e.changedTouches[0].clientX;if(Math.abs(d)>35)brandSlide(Math.sign(d))}
brandSlide(0)

const displayWorks=[
 ['메타 AI 글래스','art/p4.webp','details'],['겨울 안국','folio/news22.webp','news'],['스트레스룸','folio/image1.webp','case5'],['교촌','art/p0.webp','details'],['예술인경력정보시스템','https://tpwls4470.github.io/teamproject/assets/artists-singer.webp','case3'],['스탠리','art/p5.webp','details'],['성수팝',popPhotos[1],'case0'],['파이브가이즈','five','work'],['나랑드사이다','art/p1.webp','details'],['서울와인','https://tpwls4470.github.io/wine/assets/purpose-2.png','case2'],['로지텍','art/p3.webp','details'],['다이슨','art/dyson.webp','work'],['카스','art/p6.webp','details'],['겨울 국내 여행지','folio/news28.webp','news'],['한정선','b5','banners']]
$('#ribbon').innerHTML=displayWorks.map(([name,src,to])=>'<a class="tile" href="#'+to+'"><img alt="" '+(src.includes('/')?'src="'+src+'"':'data-k="'+src+'"')+'><span>'+name+' ↗</span></a>').join('')
const tiles=all('.tile'),brand='<div class="mark">SEONGSU<b>POP</b></div>'
$('#case0 .studyBody').id='popInfo'
$('#case0 .studyHead').insertAdjacentHTML('afterend','<div id="popfilm"><div class="stage"><div class="eyebrow"><span>SEONGSU POP</span><span id="popStep"></span></div><div class="handset">'+brand+'</div><div id="cube" aria-hidden="true">'+popPhotos.map((src,i)=>'<div class="facet" style="background:'+['#16633f','#18492d','#26734b','#145033','#328357','#195532'][i]+'"><img src="'+src+'" alt="">'+brand+'</div>').join('')+'</div><div class="popCaption"></div><a class="skip" href="#popInfo">설계 과정 ↓</a></div></div>')
const film=$('#popfilm'),cube=$('#cube'),faces=all('.facet'),phone=$('.handset'),portal=$('#portal')
const stage=film.firstElementChild
stage.insertAdjacentHTML('afterbegin','<div class="halo" aria-hidden="true"></div><div aria-hidden="true" class="orbitBox"><i></i><i></i><i></i></div><div class="sparkField" aria-hidden="true">'+Array.from({length:72},(_,n)=>'<i style="left:'+((n*67.731)%100)+'%;top:'+((n*n*1.717+n*23)%100)+'%;--s:'+(2+n%5)+'px"></i>').join('')+'</div><div class="ripple" aria-hidden="true"></div>')
const rings=all('.orbitBox i'),spark=$('.sparkField'),halo=$('.halo'),pulse=$('.ripple')
function lightScene(t,fold,into){
 const blast=phase(t,.32,.55),echo=phase(t,.77,.97)
 const progress=t<.65?blast:echo
 const strength=Math.sin(Math.PI*progress)
 halo.style.transform='rotate('+(t*235)+'deg) scale('+(1+.28*strength)+')'
 halo.style.opacity=.44+strength*.56
 pulse.style.opacity=strength*.88
 pulse.style.transform='scale('+(progress*4+.65)+')'
 spark.style.transform='rotate('+((t-.5)*44)+'deg) scale('+(1+strength*.36)+')'
 spark.style.opacity=.24+.6*strength
 stage.style.setProperty('--sweep',(-155+310*phase(t,.44,.64))+'%')
 rings.forEach((ring,i)=>{
   ring.style.transform='rotate('+([-23,36,12][i]+t*[78,-53,35][i])+'deg) scale('+(1.34-.53*fold+.12*i-.48*into)+') scaleY('+(0.34+.09*i)+') rotate('+((i+1)*135+t*(i%2?-360:400))+'deg)'
   ring.style.opacity=(.24+.59*fold)*(1-.85*into)
 })
}
const ease=x=>x*x*(3-2*x),phase=(x,l,r)=>ease(clamp((x-l)/(r-l)))
let drift=0,targetDrift=0
$('.intro').addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!calm){targetDrift=(e.clientX/innerWidth-.5)*1.3;refresh()}})
$('.intro').addEventListener('pointerleave',()=>{targetDrift=0;refresh()})
function exhibit(a){
 const narrow=innerWidth<761
 if(intro.getBoundingClientRect().bottom>=0||calm){
 drift+=(targetDrift-drift)*.11
 if(Math.abs(targetDrift-drift)>.003&&!calm)refresh()
 const cut=phase(a,.54,.98)
 tiles.forEach((tile,i)=>{
 let d=i-6+4.75*phase(a,0,.79)+(calm?0:drift)
 let side=Math.abs(d)
 tile.style.transform='translate(-50%,-50%) translate3d('+(d*100)+'%,'+(-side*side*4+12*cut)+'%,'+(-side*side*4.3)+'vw) rotateY('+(-d*16)+'deg) rotateZ('+(-d*4.4)+'deg) scale('+(1+cut*.6)+')'
 tile.style.opacity=clamp((narrow?2.4:3.85)-side)
 tile.inert=side>(narrow?1.25:2.55)||cut>.15
 })
 $('.mast').style.transform='translateY('+(-a*75)+'%) scale('+(1+a*.55)+')'
 $('.mast').style.opacity=1-phase(a,.18,.65)
 $('.foot').style.opacity=1-phase(a,0,.24)
 portal.style.clipPath='circle('+(cut*94)+'% at 50% 62%)'
 portal.firstElementChild.style.transform='scale('+(1.7-cut*.7)+')'
 portal.lastElementChild.style.opacity=phase(cut,.32,.86)
 }
 const r=film.getBoundingClientRect()
 if(!calm&&(r.top>innerHeight||r.bottom<0))return
 const t=calm?1:clamp((progress(film)-.035)/.89),fold=phase(t,.04,.37),logo=phase(t,.44,.62),into=phase(t,.67,.905),finish=phase(t,.86,.975)
 lightScene(t,fold,into)
 const x=fold*(-23+8*logo)*(1-into),y=fold*(-35-290*phase(t,.34,.76)-35*into)
 cube.style.transform='rotateX('+x+'deg) rotateY('+y+'deg) scale('+((.64+.36*fold+.075*Math.sin(phase(t,.29,.5)*Math.PI))*(1-.99*into))+')'
 cube.style.visibility=into>.995?'hidden':'visible'
 faces.forEach((face,i)=>{
 let col=i%3-1,row=i<3?-1:1
 face.style.backfaceVisibility=fold>.98?"hidden":"visible"
 const open=1-fold, ry=[0,90,180,-90,0,0][i],rx=[0,0,0,0,90,-90][i]
 face.style.transform='translate3d('+(col*open*(narrow?109:134))+'%,'+(row*open*(narrow?80:62))+'%,0) rotateZ('+(open*[5,-6,8,-7,4,-4][i])+'deg) rotateX('+(rx*fold)+'deg) rotateY('+(ry*fold)+'deg) translateZ(calc(var(--edge) * '+(.5*fold)+'))'
 face.firstElementChild.style.opacity=1-logo
 face.lastElementChild.style.opacity=logo
 })
 const rise=phase(t,.61,.79)
 phone.style.transform='translateY('+(115*(1-rise))+'%) rotateZ('+(10*(1-rise))+'deg) scale('+(1.15-.15*rise)+')'
 phone.style.opacity=rise
 phone.firstElementChild.style.transform='scale('+(finish*.85)+')'
 const k=t<.22?0:t<.48?1:t<.79?2:3
 $('#popStep').textContent='0'+(k+1)+' / 04'
 $('.popCaption').textContent=['브랜드마다 다른 성수의 풍경','여섯 장의 사진을 한 손으로 돌리면','팝업을 만나는 하나의 큐브','성수의 팝업이, 내 손안으로.'][k]
 film.style.setProperty('--run',t*100+'%')
}

const slides=all('.cover'),photos=all('.photo'),chapters=all('article'),frames=all('.frames img'),links=all('nav a'),intro=$('.intro'),story=$('.story'),work=$('.work')
const clamp=x=>Math.max(0,Math.min(1,x)),progress=el=>clamp(-el.getBoundingClientRect().top/Math.max(1,el.offsetHeight-el.firstElementChild.offsetHeight))
function go(i){manual=i;if(calm){draw();return}window.scrollTo({top:scrollY+work.getBoundingClientRect().top+(work.offsetHeight-work.firstElementChild.offsetHeight)*(.08+.84*i/(projects.length-1)),behavior:'smooth'})}
function step(d){go((selected+d+projects.length)%projects.length)}
let touchX
$('.deck').ontouchstart=e=>touchX=e.touches[0].clientX
$('.deck').ontouchend=e=>{let dx=touchX-e.changedTouches[0].clientX;if(Math.abs(dx)>50)step(Math.sign(dx))}
function draw(){
 collections()
 let a=calm?0:progress(intro),w=innerWidth<761
 exhibit(a)
 const s=calm?0:clamp((progress(story)-.09)/.82)*2
 story.style.setProperty("--chapter",s*50+"%")
 frames.forEach((el,i)=>{el.style.clipPath='inset('+(i?100*(1-clamp((s-i+.8)/.6)):0)+'% 0 0 0)';el.style.transform='scale('+(1+.12*clamp(s-i))+')'})
 chapters.forEach((el,i)=>{let delta=i-s,visible=calm||Math.round(s)===i;el.inert=!visible;el.style.opacity=calm?1:clamp((.64-Math.abs(delta))*3);el.style.transform='translateY('+(calm?0:delta*65)+'px)'})
 let p=calm?manual:clamp((progress(work)-.08)/.84)*(projects.length-1)
 slides.forEach((el,i)=>{let d=i-p;el.style.pointerEvents=Math.abs(d)<1.45?'auto':'none';el.style.transform='translateX(-50%) translate3d('+(d*98)+'%,0,'+(-Math.abs(d)*230)+'px) rotateY('+(-d*31)+'deg)';el.style.opacity=clamp(1-Math.abs(d)*.58);el.style.zIndex=10-Math.round(Math.abs(d)*4);el.tabIndex=i===Math.round(p)?0:-1})
 if(selected!==Math.round(p)){selected=Math.round(p);work.style.setProperty('--tone',['#522237','#172535','#16465a','#442d43','#16453e'][selected]);work.firstElementChild.dataset.echo=projects[selected][1];if(!calm)$('#landingTitle').animate([{opacity:.1,transform:'translateY(22px)'},{opacity:1,transform:'none'}],{duration:480});$('#counter').textContent='0'+(selected+1)+' / 05　·　개인 작업';$('#visit').href=sites[selected];$('#landingTitle').textContent=projects[selected][1];$('#description').textContent=projects[selected][2]}
 document.documentElement.style.setProperty('--progress',100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+'%')
 links.forEach(x=>{let r=$(x.hash).getBoundingClientRect();x.classList.toggle('active',r.top<160&&r.bottom>160)})
}
let scheduled=false
function refresh(){if(!scheduled){scheduled=true;requestAnimationFrame(()=>{scheduled=false;draw()})}}
function mode(){document.body.classList.toggle('calm',calm);document.documentElement.style.scrollBehavior=calm?'auto':'smooth';$('#motion').textContent=calm?'모션 켜기':'모션 끄기';draw()}
$('#motion').onclick=()=>{let el=all('main section').find(x=>x.getBoundingClientRect().bottom>100);manual=selected;calm=!calm;mode();if(el)el.scrollIntoView({behavior:'instant'})}
mode();addEventListener('scroll',refresh,{passive:true});addEventListener('resize',refresh);addEventListener('pageshow',refresh)
for(let i of [0,1,2])fetch('covers'+i+'.json').then(r=>r.json()).then(data=>{Object.assign(covers,data);hydrate()}).catch(async()=>{Object.assign(covers,await(full??=resources()));hydrate()})
