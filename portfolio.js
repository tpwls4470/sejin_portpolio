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
function frame(i,mob){
 const w=mob?390:1440,h=mob?830:920
 return '<div class="device '+(mob?'phone':'')+'"><iframe tabindex="-1" loading="lazy" title="'+studies[i][0]+' 구현 화면" width="'+w+'" height="'+h+'" src="'+studies[i][6]+'"></iframe></div>'
}
const original=['https://seoulwines.com/','https://www.kawfartist.kr/hkor/userMain/hkorMain.do?sso=ok']
function redesign(box,i,d,order){
 box.classList.add('remake','remake'+i)
 box.innerHTML='<div class="remakeInner"><div class="brief"><small>0'+(order+1)+'　/　WEB REDESIGN</small><h3>'+d[0]+'</h3><p>'+[ '용도와 예산부터 고르는 와인 쇼핑몰','신청·조회·출력을 한 화면에서'][i]+'</p><dl>'+['역할','기간','상태'].map((k,j)=>'<dt>'+k+'</dt><dd>'+d[j+3]+'</dd>').join('')+'</dl><div class="delta"></div><a class="visitNew" href="'+d[6]+'" target="_blank" rel="noopener">작업 사이트 ↗</a> <a href="'+original[i]+'" target="_blank" rel="noopener noreferrer">기존 사이트 ↗</a>'+(i?'':' <a href="https://seoul-wine-admin-preview.vercel.app/admin/" target="_blank" rel="noopener">관리자 ↗</a>')+'</div><div class="compareBox"><div class="switches"><div><button>Before</button><button>After</button></div><div><button>PC</button><button>모바일</button></div></div><div class="machine"></div></div></div>'
 const machine=box.querySelector('.machine'),buttons=box.querySelectorAll('.switches button'),caption=box.querySelector('.delta')
 let after=true,mob=false
 function update(){
 buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String([!after,after,!mob,mob][k])))
 const words=d[14][Number(mob)]
 caption.innerHTML='<small>'+(after?'AFTER':'BEFORE')+'</small><strong>'+words[Number(after)]+'</strong>'
 const dest=after?d[6]:original[i]
 machine.classList.toggle('compact',mob)
 machine.innerHTML='<div class="device '+(mob?'phone':'')+'"><iframe loading="lazy" tabindex="-1" referrerpolicy="no-referrer" title="'+d[0]+(after?' 리디자인':' 기존 사이트')+'" width="'+(mob?390:1440)+'" height="'+(mob?830:900)+'" src="'+dest+'"></iframe></div>'
 fit(machine)
 if(!calm&&window.gsap)gsap.from(machine.firstElementChild,{clipPath:'inset(0 100% 0 0)',duration:.48,ease:'power3.out'})
 }
 buttons.forEach((b,k)=>b.onclick=()=>{if(k<2)after=k===1;else mob=k===3;update()})
 observer.observe(machine);update()
}
const playing=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 target.dataset.inview=String(isIntersecting)
 syncPlay(target)
}),{threshold:.18})
function syncPlay(target){
 const active=target.dataset.inview==='true'&&!calm&&!document.hidden&&target.dataset.paused!=='true'
 const movie=target.querySelector('video')
 if(movie){
 clearInterval(target.watch)
 movie.muted=true
 const animate=()=>{
   clearInterval(target.watch)
   movie.pause()
   target.dataset.fallback='true'
   if(target.querySelector('img'))return
   const im=new Image()
   im.alt=''
   im.src=movie.poster.replace('.jpg','.webp')
   target.append(im)
 }
 if(!active){movie.pause();target.querySelector('img')?.remove();return}
 if(target.dataset.fallback==='true'){animate();return}
 let last=-1
 target.watch=setInterval(()=>{
   if(!movie.error&&(!movie.readyState||document.hidden))return
   if(movie.error||movie.paused||Math.abs(movie.currentTime-last)<.012)animate()
   last=movie.currentTime
 },1100)
 movie.play().catch(()=>{if(target.dataset.inview==='true'&&!document.hidden&&!calm&&target.dataset.paused!=='true')animate()})
 return
 }
 if(active&&!target.firstElementChild){
 const f=document.createElement('iframe')
 f.title=target.dataset.name+' 자동 플레이';f.tabIndex=-1;f.allow='autoplay'
 const aquarium=target.dataset.game==='0'&&!window.WebGLRenderingContext || target.dataset.game==='0'&&!document.createElement('canvas').getContext('webgl')
 f.src=aquarium?'preview/aquarium.html?v=16':'preview/play'+target.dataset.game+'.html?v=15'
 if(aquarium)target.parentNode.querySelector('small').textContent='05　/　3D 게임 · 수조 모드 미리보기'
 target.append(f)
 }else if(!active)target.replaceChildren()
}
function resetGames(){all('.backPlay').forEach(syncPlay)}
document.addEventListener('visibilitychange',resetGames)
function gameCase(box,i,d,order,action){
 box.classList.add('playcase')
 const n=i-4
 box.innerHTML='<div class="backPlay" aria-hidden="true" data-name="'+d[0]+'" data-game="'+n+'"></div><div class="gameIntro"><div><small>0'+(order+1)+'　/　'+d[1]+(i>4?' · 실제 플레이':'')+'</small><h3>'+d[0]+'</h3><p>'+d[2]+'</p><div class="gameSteps">'+briefs[i].slice(2,5).map(w=>'<span>'+w+'</span>').join('')+'</div>'+action+'<button class="readPlay">설계 보기 ＋</button></div><button class="pausePlay">Ⅱ　재생 멈춤</button></div>'
 const back=box.querySelector('.backPlay'),pause=box.querySelector('.pausePlay')
 if(n>0)back.innerHTML='<video muted playsinline preload="none" loop poster="preview/'+(n===1?'s':'t')+'.jpg" src="preview/'+(n===1?'s':'t')+'.webm"></video>'
 playing.observe(back)
 pause.onclick=()=>{const stop=back.dataset.paused!=='true';back.dataset.paused=String(stop);pause.textContent=stop?'▶　다시 재생':'Ⅱ　재생 멈춤';syncPlay(back)}
 box.querySelector('.readPlay').onclick=()=>{
 $('#title').textContent=d[0]+' · 프로젝트 기록'
 $('#pager').replaceChildren()
 $('#media').innerHTML='<div class="studyCopy gameNotes"><p>'+d.slice(3,6).join('　/　')+'</p>'+summaryPanel(i,d)+'</div>'
 modal.showModal();modal.scrollTop=0
 }
}
function fit(el){const f=el.querySelector('iframe');if(f)f.style.transform='scale('+parseFloat(getComputedStyle(f.parentNode).width)/Number(f.width)+')'}
const observer=new ResizeObserver(rows=>rows.forEach(r=>fit(r.target)))
studies[3][6]='https://subcheck-mobile-tpwls4470.satinyshark14.chatgpt.site/'
studies[3][7]='모바일 웹앱 열기'
studies[5][6]='https://stressroom.vercel.app/'
studies[5][7]='게임 시작'
const briefs=[
 ['국가를 바꾸면 종류가 초기화','종류와 국가를 각각 저장','용도 선택','예산 설정','와인 비교','필터 조합 유지'],
 ['신청과 출력이 한 메뉴에 혼재','업무별 첫 화면 분리','업무 선택','기준 확인','신청·출력','15개 분야별 안내'],
 ['체험보다 먼저 보이는 구매 버튼','브랜드 체험 후 상품 노출','큐브 회전','브랜드 체험','스탬프 수집','이미지 용량 약 89% 절감'],
 ['오래된 잔액을 현재 값으로 오인','확인 시점과 잔량을 함께 표시','서비스 연결','잔량 확인','결제 알림','확장 0.8.0 테스트 86개 통과'],
 ['잡은 뒤 수납까지 긴 대기','이동하면서 잡은 생물 회수','도구 선택','포획·회수','판매·강화','집게 수납 1.94초 → 0.97초'],
 ['걷는 소리로 공간 구분 불가','바닥 재질에 따라 발소리 변경','장소 선택','이동·집기','투척·파괴','폐아파트 그리기 호출 133 → 95회 / 프레임'],
 ['생소한 한 발 고정 규칙','경기 전 발을 넣는 장면 연출','선수 입장','한 발 고정','근접 대전','기준 발이 벗어나면 실격']
]
function summaryPanel(i,d){
 const b=briefs[i]
 return '<div class="route" aria-label="사용 흐름">'+b.slice(2,5).map((v,k)=>'<div><small>0'+(k+1)+'</small><strong>'+v+'</strong></div>').join('')+'</div><table class="matrix"><tbody>'+['문제','설계','핵심'].map((l,k)=>'<tr><th scope="row">'+l+'</th><td>'+b[[0,1,5][k]]+'</td></tr>').join('')+'</tbody></table><details class="notes"><summary>설계 과정과 회고</summary>'+['문제 발견','화면과 경험','','핵심 로직','어려움과 설계 결정','회고'].map((l,k)=>l?'<div><strong>'+l+'</strong><p>'+d[8+k]+'</p></div>':'').join('')+'</details>'
}
const liveObserver=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(isIntersecting&&!target.firstElementChild){
 const f=document.createElement('iframe')
 f.title=target.dataset.title+' 실제 시작 화면'
 f.width=target.dataset.mobile?'390':'1440'
 f.height=target.dataset.mobile?'830':'920'
 f.tabIndex=-1
 f.src=target.dataset.url
 target.append(f);fit(target)
 }else if(!isIntersecting&&target.firstElementChild)target.replaceChildren()
}),{rootMargin:'220px 0px'})
function showLive(i){
 const el=$('#screen'+i),d=studies[i],mobile=i===3
 el.innerHTML='<a target="_blank" rel="noopener" href="'+d[6]+'" aria-label="'+d[0]+' 새 창에서 열기"><div class="device '+(mobile?'phone':'')+'" data-title="'+d[0]+'" data-url="'+(mobile?'preview/subcheck.html':i===6?'preview/tire.html':d[6])+'" '+(mobile?'data-mobile="yes"':'')+'></div></a>'
 const container=el.querySelector('.device')
 observer.observe(container);liveObserver.observe(container)
}
const host=$('#about')
const menu=document.createElement('div');menu.className='caseMenu';host.append(menu)
;[2,3,0,1,4,5,6].forEach((i,order)=>{const d=studies[i]
 const id='case'+order
 const label=['서울와인','예술인경력','성수팝','서브체크','해루질','스트레스룸','타이어 파이트'][i]
 menu.insertAdjacentHTML('beforeend','<a href="#'+id+'">'+label+'</a>')
 const box=document.createElement('div');box.id=id;box.className='study'
 const action=d[6]?'<a class="cta" target="_blank" rel="noopener" href="'+d[6]+'">'+d[7]+' ↗</a>':''
 if(i<2||i>=4){if(i<2)redesign(box,i,d,order);else gameCase(box,i,d,order,action);host.append(box);return}
 box.innerHTML='<div class="studyHead"><small>0'+(order+1)+' / 07　 '+d[1]+'</small><h3>'+d[0]+'</h3><p>'+d[2]+'</p></div><div class="studyBody"><div class="stickyArt"><div class="exhibit e'+i+'" id="screen'+i+'"></div></div><div class="studyCopy"><dl>'+['역할·팀','작업 기간','배포 상태'].map((x,k)=>'<dt>'+x+'</dt><dd>'+(k===1&&!d[4].startsWith('2026')?'2026. ':'')+d[k+3]+'</dd>').join('')+'</dl>'+summaryPanel(i,d)+action+(i===0?' <a class="aux" target="_blank" rel="noopener" href="https://seoul-wine-admin-preview.vercel.app/admin/">관리자 미리보기 ↗</a>':'')+'</div></div>'
 host.append(box)
 const el=$('#screen'+i)
 if(i===2)el.innerHTML="";else showLive(i)
 
 box.querySelectorAll('.studyHead,.insight').forEach(x=>reveal.observe(x))
})
const caseLinks=all('.caseMenu a'),boxes=all('.study')
let currentCase=-1
function highlight(){
 if(document.body.classList.contains('inCover'))return
 const n=boxes.findIndex(b=>{let r=b.getBoundingClientRect();return r.top<innerHeight*.48&&r.bottom>innerHeight*.48})
 if(currentCase===n)return;currentCase=n
 caseLinks.forEach((a,i)=>a.classList.toggle('chosen',n===i))
 if(n!==-1)menu.scrollLeft=caseLinks[n].offsetLeft-menu.clientWidth/2+caseLinks[n].clientWidth/2
}
addEventListener('scroll',highlight,{passive:true});highlight()

const wall=$('.posterWall'),desk=$('.newsDesk')
let newsIndex=-1
const posterOrder=['b5','b4','b7','b2','b10','b0','b8','b1','b3','b6','b9']
posterOrder.forEach((key,i)=>{
 const title=pieces.find(x=>x[0]===key)[1],wide=key==='b2'||key==='b6'
 const button=document.createElement('button')
 button.className='post '+(wide?'wide':key==='b10'?'tall':'')
 button.innerHTML='<figure><img alt="" '+(wide?'src="'+artPath(key)+'"':'data-k="'+key+'"')+'></figure><b>'+title+' ↗</b>'
 button.onclick=()=>openArt(key,title)
 wall.append(button)
})
// Gallery and cover flow use native vertical scroll and the same keyboard controls.
const programs=[
 ['성수팝','APP · 01','손끝으로 돌려보는 성수동 팝업','preview/seongsu.html?v=12#home','SEONGSU<br>POP'],
 ['서브체크','APP · 02','구독료와 남은 사용량을 한눈에','preview/subcheck.html','Subcheck'],
 ['서울와인','WEB · 03','용도와 예산으로 찾는 와인 · 납품 완료','https://tpwls4470.github.io/wine/assets/purpose-2.png'],
 ['예술인경력정보시스템','WEB · 04','신청부터 증명서 출력까지','https://tpwls4470.github.io/teamproject/assets/artists-singer.webp'],
 ['심해 해루질','GAME · 05','잠수하고 채집해 장비를 키우는 바다 탐험','https://oceangame-seven.vercel.app/assets/deep-reef.jpg'],
 ['스트레스룸','GAME · 06','사물을 던지고 부수는 1인칭 액션','preview/s.jpg'],
 ['타이어 파이트','GAME · 07','타이어에 한 발씩 넣고 겨루는 복싱','preview/t.jpg']
]
const strip=$('.strip')
strip.innerHTML=programs.map(([name,type,caption,src,brand],i)=>{
 const visual=i<2?'<div class="miniBrand">'+brand+'</div><div class="miniPhone"><iframe tabindex="-1" loading="lazy" width="390" height="820" title="'+name+' 홈" src="'+src+'"></iframe></div>':(i===2?'<div class="miniBrand">Seoul Wine</div>':'')+'<img loading="lazy" src="'+src+'" alt="">'
 return '<a class="workSlide w'+i+'" href="#case'+i+'"><div class="still" aria-hidden="true">'+visual+'</div><div class="workLabel"><small>'+type+'</small><h3>'+name+'</h3><p>'+caption+'</p></div><span class="workOpen">↗</span></a>'
}).join('')
all('.miniPhone').forEach(el=>observer.observe(el))
const slides=all('.workSlide'),posters=all('.posterWall .post')
const bannerName=$('#bannerName'),range=$('#bannerRange'),keys=all('.railKeys button')
$('.dots').innerHTML=slides.map((el,i)=>'<button aria-label="'+programs[i][0]+' 선택"></button>').join('')
const marks=all('.dots button')
let posterAt=-1,workAt=-1
const num2=n=>String(n).padStart(2,'0')
function activateWork(i){
 if(workAt===i)return
 workAt=i;$('#workCount').textContent=num2(i+1)+' / 07'
 keys[0].disabled=i===0;keys[1].disabled=i===6
 marks.forEach((m,k)=>m.setAttribute('aria-pressed',i===k))
 slides.forEach((el,k)=>el.tabIndex=k===i?0:-1)
}
function activatePoster(i){
 if(posterAt===i)return
 posterAt=i;range.value=i
 $('#bannerCount').textContent=num2(i+1)+' / 11'
 bannerName.textContent=pieces.find(p=>p[0]===posterOrder[i])[1]
 posters.forEach((el,k)=>{el.tabIndex=k===i?0:-1;el.setAttribute('aria-label',pieces.find(p=>p[0]===posterOrder[k])[1]+(i===k?' 확대':' 선택'))})
}
function makeRail(section,stage,items,select,project){
 const pin=section.firstElementChild,last=items.length-1
 const lead=project?.6:.23,tail=.24
 let position=0,target=0,raf=0,stamp=0,inside=false,active=-2,step=0
 function measure(){step=items[0].offsetWidth;active=-2}
 function paint(p){
   if(active===p)return
   active=p;select(Math.max(0,Math.round(p)))
   for(let i=0;i<items.length;i++){
     const d=i-p,a=Math.abs(d),el=items[i],side=Math.sign(d)
     const show=a<(project?2.6:4.4)
     el.style.visibility=show?'visible':'hidden'
     if(!show)continue
     const edge=Math.min(a,1)
     const x=project?step*(d*.77+side*edge*.19):step*(d*.5+side*edge*.36)
     const scale=project?1-edge*.27:1-edge*.23-Math.min(2,Math.max(0,a-1))*.095
     const angle=project?d*-5:side*-Math.min(57,edge*42+Math.max(0,a-1)*9)
     el.style.transform='translate(-50%,-50%) translate3d('+x+'px,0,0) rotateY('+angle+'deg) scale('+scale+')'
     el.style.zIndex=String(100-Math.round(a*14))
     el.style.opacity=String(project?Math.max(0,1-Math.max(0,a-.16)*.55):Math.max(0,1-a*.25))
     el.style.pointerEvents=a<2.6?'auto':'none'
   }
 }
 function tick(now){
   raf=0
   const dt=Math.min(64,Math.max(1,now-stamp));stamp=now
   position+=(target-position)*(1-Math.exp(-dt/(project?74:58)))
   if(Math.abs(position-target)<.001)position=target
   paint(position)
   if(position!==target)raf=requestAnimationFrame(tick)
 }
 function sync(){
   const r=section.getBoundingClientRect(),near=r.bottom>=0&&r.top<=innerHeight
   if(!near||calm){
     if(raf)cancelAnimationFrame(raf)
     raf=0;inside=false
     if(calm)paint(position=Math.round(Math.max(0,position)))
     return
   }
   const distance=Math.max(1,section.offsetHeight-pin.offsetHeight)
   const raw=clamp(-r.top/distance)*(last+lead+tail)-lead
   target=Math.max(0,Math.min(last,raw))
   if(project){
     target=Math.floor(target)+phase(target%1,.095,.905)
     if(raw<0)target=-.08*(1-phase(raw,-lead,-.06))
   }
   if(!inside||!step){measure();inside=true;position=target;paint(position)}
   if(position!==target&&!raf){stamp=performance.now();raf=requestAnimationFrame(tick)}
 }
 function go(value,instant=false){
   const i=Math.min(last,Math.max(0,value))
   if(calm){position=target=i;paint(i);return}
   const span=section.offsetHeight-pin.offsetHeight
   const y=scrollY+section.getBoundingClientRect().top+span*(i+lead)/(last+lead+tail)
   scrollTo({top:y,behavior:instant?'instant':'smooth'})
 }
 let from=null,ignore=false
 stage.onpointerdown=e=>{from=e.clientX;ignore=false}
 stage.onpointerleave=()=>{if(!ignore)from=null}
 stage.onpointermove=e=>{
   if(from!==null&&Math.abs(from-e.clientX)>12){stage.setPointerCapture(e.pointerId);ignore=true}
 }
 stage.onpointerup=e=>{
   if(from!==null&&Math.abs(from-e.clientX)>28)go(Math.round(position)+Math.sign(from-e.clientX))
   from=null
 }
 stage.onpointercancel=()=>{from=null;ignore=false}
 stage.ondragstart=()=>false
 items.forEach((el,i)=>el.onclick=e=>{
   if(ignore&&e.detail){ignore=false;e.preventDefault();return}
   if(!project){e.preventDefault();if(i===posterAt)openArt(posterOrder[i],bannerName.textContent);else go(i)}
 })
 stage.onkeydown=e=>{
   if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();go(Math.round(position)+(e.key==='ArrowLeft'?-1:1))}
 }
 new ResizeObserver(()=>{measure();sync();paint(position)}).observe(stage)
 measure();paint(0)
 return {sync,go}
}
const projectRail=makeRail($('#projects'),strip,slides,activateWork,true)
const campaigns=makeRail($('#banners'),wall,posters,activatePoster,false)
keys.forEach((b,k)=>b.onclick=()=>projectRail.go(workAt+(k?1:-1)))
marks.forEach((b,k)=>b.onclick=()=>projectRail.go(k))
range.oninput=()=>campaigns.go(+range.value,true)
all('.bannerUI [data-by]').forEach(b=>b.onclick=()=>campaigns.go((posterAt+Number(b.dataset.by)+11)%11))
$('#posterOpen').onclick=()=>openArt(posterOrder[posterAt],bannerName.textContent)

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
function collections(){
 projectRail.sync();campaigns.sync()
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
function gallery(id,items,render){
 const root=$(id),list=root.querySelector('.choice'),stage=root.querySelector('.single')
 let active=-1,x=0
 function select(i){
 if(i===active)return
 const prev=active
 active=i
 Array.from(list.children).forEach((btn,k)=>btn.setAttribute('aria-pressed',String(i===k)))
 render(stage,i)
 if(!calm&&prev>=0)stage.animate([{opacity:.25,clipPath:i>prev?'inset(0 0 85% 0)':'inset(85% 0 0 0)'},{opacity:1,clipPath:'inset(0)'}],{duration:420,easing:'cubic-bezier(.2,.7,.2,1)'})
 hydrate()
 }
 items.forEach((name,k)=>{
 const b=document.createElement('button')
 b.innerHTML='<small>0'+(k+1)+'</small><span>'+name+'</span><i>→</i>'
 b.onclick=()=>select(k)
 list.append(b)
 })
 function step(dir){select((active+dir+items.length)%items.length)}
 stage.ontouchstart=e=>x=e.touches[0].clientX
 stage.ontouchend=e=>{const dx=x-e.changedTouches[0].clientX;if(Math.abs(dx)>50)step(Math.sign(dx))}
 root.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();step(e.key==='ArrowLeft'?-1:1);list.children[active].focus({preventScroll:true})}}
 select(0)
}
gallery('#work',projects.map(p=>p[1]),(stage,i)=>{
 const [key,title]=projects[i],source=key==='dy'?'art/dyson.webp':key==='meta'?sites[i]+'assets/01_hero_meta_ai_glasses.webp':''
 stage.innerHTML='<button class="print"><img alt="'+title+'" '+(source?'src="'+source+'"':'data-k="'+key+'"')+'></button><div class="legend"><b>'+['버거 토핑과 소스 조합','청소기 헤드와 흡입력','안경으로 본 촬영 장면','모찌 초콜릿의 단면','왕교자와 저녁 식탁'][i]+'</b><a target="_blank" rel="noopener" href="'+sites[i]+'">사이트 보기 ↗</a></div>'
 const btn=stage.querySelector('button')
 btn.setAttribute('aria-label',title+(source?' 사이트 열기':key==='five'?' 체험하기':' 전체 시안 보기'))
 btn.onclick=()=>source?window.open(sites[i],'_blank','noopener'):openArt(key,title)
})
gallery('#details',detailNames.map(n=>n.split(' · ')[0]),(stage,i)=>{
 const name=detailNames[i]
 stage.innerHTML='<button class="print"><img src="art/p'+i+'.webp" alt="'+name+'"></button><div class="legend"><b>'+name+'</b><button>전체 보기 ↗</button></div>'
 stage.querySelectorAll('button').forEach(b=>b.onclick=()=>openArt('d'+i,name))
})
let totals={
  "youtube": {
    "views": 3205831,
    "followers": 4180,
    "date": "2026-12-21"
  },
  "instagram": {
    "views": 1150000,
    "followers": 1027,
    "date": "2026-12-21",
    "viewsDate": "2026-12-19"
  },
  "tiktok": {
    "views": 296171,
    "followers": 615,
    "likes": 5782,
    "date": "2026-12-21",
    "videos": 69
  }
}
const number=n=>n.toLocaleString('ko-KR'),views=n=>Number((n/10000).toFixed(1)).toLocaleString('ko-KR')+'만'
function renderStats(){
 const {youtube:y,instagram:i,tiktok:t}=totals
 $('#combined').textContent=views(y.views+i.views+t.views)
 $('#audience').textContent=number(y.followers+i.followers+t.followers)
 all('.socialRow').forEach((el,k)=>{
   const row=[y,i,t][k]
   el.querySelector('strong').textContent=(k?'약 '+views(row.views):number(row.views))+'회'
   el.querySelector('b').textContent=(k?'팔로워 ':'구독자 약 ')+number(row.followers)+'명'
   el.querySelector(':scope > span').textContent=Number.isFinite(row.likes)?'좋아요 '+number(row.likes)+'개':''
 })
 $('.metrics .note').textContent='공개 프로필 '+y.date+' 기준 · 인스타그램 조회수는 '+i.viewsDate+' 운영 기록, 틱톡은 공개 영상 '+t.videos+'편의 조회수 표시값 합계입니다.'
}
async function refreshStats(){
 try{
 const r=await fetch('metrics.json',{cache:'no-store'})
 if(!r.ok)return
 const data=await r.json()
 for(const [key,v] of Object.entries(totals)){
 const row=data[key]
 if(row&&/^\d{4}-\d{2}-\d{2}$/.test(row.date)&&row.date>=v.date&&Object.keys(v).every(k=>k==='date'||(k==='viewsDate'&&/^\d{4}-\d{2}-\d{2}$/.test(row[k]))||(Number.isSafeInteger(row[k])&&row[k]>=0)))totals[key]=row
 }
 renderStats()
 }catch{}
}
renderStats();refreshStats();setInterval(()=>{if(!document.hidden)refreshStats()},3600000)
const popPhotos=Array.from({length:6},(_,i)=>'folio/pop-'+i+'.webp')
$('#screen2').innerHTML='<a href="'+studies[2][6]+'" target="_blank" rel="noopener" aria-label="성수팝 앱 열기"><div class="mobileHome"></div><small>2026.11.25 기준 · 성수팝 열기 ↗</small></a>'
const previews=all('.mobileHome,.miniPhone')
const sendState=node=>node.querySelector('iframe')?.contentWindow?.postMessage({kind:'portfolio',play:node.dataset.visible==='true'&&!calm},location.origin)
const homeObserver=new IntersectionObserver(items=>items.forEach(({target,isIntersecting})=>{
 target.dataset.visible=String(isIntersecting)
 if(isIntersecting&&!target.firstElementChild){
 const frame=document.createElement('iframe')
 frame.width=390;frame.height=820
 frame.title='성수팝 모바일 홈 · 2026.11.25'
 frame.tabIndex=-1
 frame.src='preview/seongsu.html?v=12#home'
 frame.onload=()=>sendState(target)
 target.append(frame)
 fit(target)
 }
 sendState(target)
}))
previews.forEach(el=>{el.querySelector('iframe')?.addEventListener('load',()=>sendState(el));observer.observe(el);homeObserver.observe(el)})
let effects
function motionDesign(){
 resetGames();previews.forEach(sendState)
 if(!window.gsap||!window.ScrollTrigger)return
 gsap.registerPlugin(ScrollTrigger)
 effects?.revert()
 if(calm)return
 effects=gsap.context(()=>{
 gsap.from('.catalog h2',{x:65,opacity:0,duration:.75,scrollTrigger:{trigger:'.catalog',start:'top 86%'}})
 for(const el of all('.remakeInner,.gameIntro'))gsap.from(el.children,{y:36,opacity:0,duration:.82,stagger:.13,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 96%',once:true}})
 gsap.from('#results .total',{scale:.7,xPercent:-5,opacity:0,transformOrigin:'left',scrollTrigger:{trigger:'#results',start:'top 92%',end:'top 28%',scrub:.35}})
 for(const group of all('.studyBody')){
 gsap.from(group.querySelectorAll('.route>div,.matrix tr'),{y:18,opacity:0,duration:.52,stagger:.085,ease:'power2.out',scrollTrigger:{trigger:group.querySelector('.route'),start:'top 94%',once:true}})
 }
 for(const scene of all('.showroom')){
 gsap.from(scene.querySelectorAll('.choice button'),{x:-28,opacity:0,stagger:.07,duration:.55,scrollTrigger:{trigger:scene,start:'top 88%',once:true}})
 gsap.from(scene.querySelector('.single'),{clipPath:'inset(0 0 92% 0)',duration:.92,ease:'power3.out',scrollTrigger:{trigger:scene.querySelector('.single'),start:'top 92%',once:true}})
 }

 })
 ScrollTrigger.refresh()
}
const brand='<div class="mark">SEONGSU<b>POP</b></div>'
$('#case0 .studyBody').id='popInfo'
$('#case0 .studyHead').insertAdjacentHTML('afterend','<div id="popfilm"><div class="stage"><div class="eyebrow"><span>SEONGSU POP</span><span id="popStep"></span></div><div class="handset">'+brand+'</div><div id="cube" aria-hidden="true">'+popPhotos.map((src,i)=>'<div class="facet" style="background:'+['#16633f','#18492d','#26734b','#145033','#328357','#195532'][i]+'"><img src="'+src+'" alt="">'+brand+'</div>').join('')+'</div><div class="popCaption"></div><a class="skip" href="#popInfo">설계 과정 ↓</a></div></div>')
const film=$('#popfilm'),cube=$('#cube'),faces=all('.facet'),phone=$('.handset')
const stage=film.firstElementChild
stage.insertAdjacentHTML('afterbegin','<div class="floorShadow"></div>')
const ease=x=>x*x*(3-2*x),phase=(x,l,r)=>ease(clamp((x-l)/(r-l)))
function exhibit(){
 const narrow=innerWidth<761
 const r=film.getBoundingClientRect()
 if(!calm&&(r.top>innerHeight||r.bottom<0))return
 const t=calm?1:clamp((progress(film)-.035)/.89),fold=phase(t,.04,.37),logo=phase(t,.44,.62),into=phase(t,.67,.905),finish=phase(t,.86,.975)
 stage.style.setProperty('--sweep',(-155+310*phase(t,.42,.62))+'%')
 stage.querySelector('.floorShadow').style.opacity=fold*(1-into)
 stage.style.backgroundPosition=(30+t*50)+'% 50%'
 const x=fold*(-30+8*logo)*(1-into),y=fold*(-34-270*phase(t,.34,.76)-56*into)
 cube.style.transform='rotateX('+x+'deg) rotateY('+y+'deg) scale('+((.64+.36*fold+.075*Math.sin(phase(t,.29,.5)*Math.PI))*(1-.99*into))+')'
 cube.style.visibility=into>.995?'hidden':'visible'
 faces.forEach((face,i)=>{
 let col=i%3-1,row=i<3?-1:1
 face.style.backfaceVisibility=fold>.98?"hidden":"visible"
 const open=1-fold, ry=[0,90,180,-90,0,0][i],rx=[0,0,0,0,90,-90][i]
 face.style.transform='translate3d('+(col*open*(narrow?109:134))+'%,'+(row*open*(narrow?80:62))+'%,0) rotateZ('+(open*[5,-6,8,-7,4,-4][i])+'deg) rotateX('+(rx*fold)+'deg) rotateY('+(ry*fold)+'deg) translateZ(calc(var(--edge) * '+(.5*fold)+'))'
 face.style.setProperty('--shade',String(.38*fold*(i===4?.02:1-Math.max(0,Math.cos((ry+y+32)*Math.PI/180)))))
 face.firstElementChild.style.opacity=1-logo
 face.lastElementChild.style.opacity=logo
 })
 const rise=phase(t,.61,.79)
 phone.style.transform='rotateY('+(-33*(1-into))+'deg) translateY('+(115*(1-rise))+'%) rotateZ('+(10*(1-rise))+'deg) scale('+(1.15-.15*rise)+')'
 phone.style.opacity=rise
 phone.firstElementChild.style.transform='scale('+(finish*.85)+')'
 const k=t<.22?0:t<.48?1:t<.79?2:3
 $('#popStep').textContent='0'+(k+1)+' / 04'
 $('.popCaption').textContent=['브랜드마다 다른 성수의 풍경','여섯 장의 사진을 한 손으로 돌리면','팝업을 만나는 하나의 큐브','성수의 팝업이, 내 손안으로.'][k]
 film.style.setProperty('--run',t*100+'%')
}

const photos=all('.photo'),chapters=all('article'),frames=all('.frames img'),links=all('nav a'),story=$('.story'),work=$('.work')
const clamp=x=>Math.max(0,Math.min(1,x)),progress=el=>clamp(-el.getBoundingClientRect().top/Math.max(1,el.offsetHeight-el.firstElementChild.offsetHeight))

// Independent, compositor-driven intro. Distances are measured in screen heights.
const cover=$('.prologue'),aperture=$('.aperture'),sheet=$('.profileSheet'),field=$('.field')
const renderCover=(()=>{
 const jump=$('.unseal'),lens=$('.lens'),shade=$('.nightWash')
 const controls=all('.folioLabel,.coverTools'),motion=$('#introMotion')
 const tau=2*Math.PI,mix=(a,b,q)=>a+(b-a)*q,wrap=x=>Math.atan2(Math.sin(x),Math.cos(x))
 const fade=(el,n)=>{const v=String(n);if(el.style.opacity!==v)el.style.opacity=v}
 const inert=(el,on)=>{if(el.inert!==on)el.inert=on}
 const visible=(el,on)=>{const v=on?'visible':'hidden';if(el.style.visibility!==v)el.style.visibility=v}
 const shift=(x,y,z=0)=>'translate3d('+x+'px,'+y+'px,'+z+'px)'
 const curve=window.gsap?.parseEase('sine.inOut')||ease
 const smooth=(v,a,b)=>curve(clamp((v-a)/(b-a)))
 const names=['겨울 국내 여행지','니베아 맨 립케어','교촌 치킨','저스트보니 겨울 세일','나랑드사이다','팀홀튼 크리스마스','로지텍 LIFT','한정선 찰떡궁합','메타 AI 글래스','일본 여행 전 꿀팁','스탠리 텀블러','아디다스 데일리룩','Five Guys','코카콜라','카스','쿠팡 숨은 꿀템','다이슨','필립스 전기면도기','겨울 안국 데이트','라운드랩','저스트보니 기모 데님','TENDER 닭가슴살','진짜 초콜릿 고르기','터치스크린 맥북 활용법','모두의 AI 사용법']
 const cards=all('.field img').map((im,i)=>{
   const el=document.createElement('button'),src=im.getAttribute('src')||'',key=im.dataset.k
   el.className='blade';el.type='button';el.setAttribute('aria-label',names[i]+' 확대')
   im.replaceWith(el);el.append(im,im.cloneNode())
   el.onclick=()=>{
     if(!im.naturalWidth)return
     const picture=im.cloneNode()
     picture.className='introFull';picture.alt=names[i]
     $('#title').textContent=names[i];$('#pager').replaceChildren()
     $('#media').replaceChildren(picture);modal.showModal();modal.scrollTop=0
   }
   const aspect=src.startsWith('folio/')?1.25:src.includes('dyson')?1238/2200:src?614/480:key==='five'?.75:key==='b10'?818/460:1
   return {el,im,i,aspect,a:i*tau/25,offset:((i*11)%25+.31)/25,delay:(i*7%25)/25,face:i===12}
 })
 let w=0,h=0,narrow=false,radius=0,unit=0,travel=0,end=0,last=0,raf=0,run=0,target=0,spin=0,clock=0
 let previousCalm=null,wheelMode=false,gridMode=false,playing=false,needsSize=true,layerEnd=false
 function layout(){
   stopFlight()
   w=aperture.clientWidth;h=aperture.clientHeight;narrow=w<=h
   radius=Math.min(w*(narrow?.36:.223),h*.343)
   unit=narrow?Math.min(h*.16,w*.23):Math.min(h*.183,w*.14)
   lens.style.perspective=radius*5.3+'px'
   const columns=w<600?2:w<920?3:w<1180?4:w<1840?5:6
   const gap=Math.round(Math.max(8,Math.min(w,h)*.016)),margin=Math.max(gap,Math.round(w*.026))
   const cell=Math.floor((w-margin*2-(columns-1)*gap)/columns),bottom=Array(columns).fill(0)
   // Size once at each breakpoint. Keep the native artwork ratio even in the stack.
   for(const c of cards){
     if(c.im.naturalWidth)c.aspect=c.im.naturalHeight/c.im.naturalWidth
     const col=bottom.indexOf(Math.min(...bottom))
     c.thumb=null;c.width=cell;c.height=Math.round(cell*c.aspect)
     c.x=(col-(columns-1)*.5)*(cell+gap)
     c.y=bottom[col]+gap+c.height/2-h/2
     bottom[col]+=c.height+gap
     c.el.style.cssText='width:'+cell+'px;height:'+c.height+'px;margin-left:'+(-cell/2)+'px;margin-top:'+(-c.height/2)+'px;border-radius:'+Math.max(4,cell*.035)+'px'
     c.flying=unit/Math.max(cell,c.height*.87)
     c.onWheel=Math.min(radius*.578/cell,radius*.745/c.height)
     c.stacked=Math.min(w*(narrow?.57:.29)/cell,h*.32/c.height)
   }
   const overflow=Math.max(0,Math.max(...bottom)+gap-h)
   travel=overflow/h
   const total=(6.84+travel)*h
   cover.style.height=calm?'100svh':(total+h)+'px'
   end=calm?0:total
   field.style.transform="none";wheelMode=false;gridMode=false;needsSize=false
 }
 function place(el,x,y,z,s,rx,ry,rz){
   el.style.transform=shift(x,y,z)+' rotateX('+rx+'rad) rotateY('+ry+'rad) rotateZ('+rz+'rad) scale('+s+')'
 }

 // Draw the idle loop on one layer, using small, reusable copies of the original artwork.
 const idle=document.createElement('canvas'),ctx=idle.getContext('2d',{alpha:false})
 idle.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none'
 idle.hidden=true;lens.after(idle)
 let density=1
 function flight(c,p){
   const {i,a}=c,theta=a+.16*Math.sin(i*29+p*2)
   const reach=(.565*Math.exp(1.09*p)-.34)*Math.min(h,w*.75)
   const x=Math.sin(theta)*reach,y=Math.cos(theta)*reach*(narrow?Math.min(1.7,h/w):1)
   const rx=.46*Math.sin(i*3+p*3),ry=.62*Math.cos(i*7-p*3),rz=.84*Math.sin(i*11+p*1.7)
   const scale=c.flying*(.74+.55*p)
   const opacity=phase(p,0,.11)*(1-phase(p,.92,1))
   return {x,y,rx,ry,rz,scale,opacity}
 }
 function paintFlight(dt){
   if(idle.hidden){
     density=Math.min(devicePixelRatio,1.5,Math.sqrt(2750000/(w*h)))
     idle.width=Math.ceil(w*density);idle.height=Math.ceil(h*density)
     idle.hidden=false;visible(lens,false)
   }
   clock=(clock+dt/9.45)%1
   ctx.setTransform(density,0,0,density,0,0);ctx.globalAlpha=1
   ctx.fillStyle='#f6f7f9';ctx.fillRect(0,0,w,h)
   for(const c of cards){
     if(!c.im.naturalWidth)continue
     if(!c.thumb){
       const thumb=c.thumb=document.createElement('canvas')
       thumb.width=Math.ceil(1.4*density*c.width*c.flying)
       thumb.height=Math.round(thumb.width*c.aspect)
       const g=thumb.getContext('2d')
       if(g.roundRect){g.roundRect(0,0,thumb.width,thumb.height,thumb.width*.036);g.clip()}
       g.imageSmoothingQuality='high'
       g.drawImage(c.im,0,0,thumb.width,thumb.height)
     }
     const {x,y,rx,ry,rz,scale,opacity}=flight(c,(c.offset+clock)%1)
     if(!opacity||Math.abs(x)>w/2+unit||Math.abs(y)>h/2+unit)continue
     const sx=Math.cos(ry),sy=Math.cos(rx),shear=Math.sin(rx)*Math.sin(ry),co=Math.cos(rz),si=Math.sin(rz)
     ctx.globalAlpha=opacity
     ctx.setTransform(density*sx*co,density*(sy*si+shear*co),-density*sx*si,density*(sy*co-shear*si),density*(x+w/2),density*(y+h/2))
     const cw=c.width*scale,ch=c.height*scale
     ctx.drawImage(c.thumb,-cw/2,-ch/2,cw,ch)
   }
 }
 function stopFlight(){if(!idle.hidden){idle.hidden=true;visible(lens,true)}}
 function pose(t,dt){
   if(t<=.08&&!idle.hidden&&!calm){paintFlight(dt);return}
   const flat=t<=.08&&!calm&&ctx

   const gather=smooth(t,.08,.94),spread=clamp((t-1.77)/1.46)
   const u=t-travel,fold=smooth(u,3.53,4.42),flip=smooth(u,4.58,5.1)
   const zoom=smooth(u,5.04,6.56)
   const pitch=.34+.035*Math.sin(t*1.85)
   const offset=h*-.018
   const displacement=clamp((t-3.38)/Math.max(.001,travel))*travel*h
   const reading=t>=3.23&&u<=3.53
   const rotating=t>=.94&&t<=1.77
   const form=phase(t,.02,.21)
   const controlsOn=1-phase(t,.08,.29)
   for(const el of controls){fade(el,controlsOn);inert(el,t>.245)}
   fade(jump,1-form);inert(jump,t>.16)
   inert(field,!reading)

   if(flat){field.style.transform="none";gridMode=wheelMode=false;visible(sheet,false);layerEnd=false;fade(shade,0);paintFlight(dt);return}
   stopFlight()
   if(rotating)spin=(spin+dt*.25)%tau
   const angle=spin+smooth(t,.91,1.77)*3.82
   const bg=phase(u,3.63,4.35)
   fade(shade,bg)
   const showingBio=flip>=.5
   if(showingBio!==layerEnd){layerEnd=showingBio;visible(sheet,showingBio);visible(lens,!showingBio)}
   if(showingBio){
     const start=w<h?.49:.34
     const scale=start+(1-start)*zoom
     sheet.style.transform='perspective(1900px) rotateY('+(180*(flip-1))+'deg) scale('+scale+')'
     return
   }
   if(rotating){
     // During the sustained rotation all 25 cards share just one moving transform.
     field.style.transform=shift(0,offset)+' rotateX('+(-pitch)+'rad) rotateY('+angle+'rad)'
     if(!wheelMode){
       cards.forEach(c=>{c.el.style.opacity='1';c.el.style.transform='rotateY('+c.a+'rad) translateZ('+(radius*.702)+'px) rotateY(90deg) scale('+c.onWheel+')'})
     }
     wheelMode=true;gridMode=false;return
   }
   if(reading){
     field.style.transform=shift(0,-displacement)
     if(!gridMode)cards.forEach(c=>{c.el.style.opacity='1';c.el.style.transform=shift(c.x,c.y)})
     gridMode=true;wheelMode=false;return
   }
   if(gridMode||wheelMode)field.style.transform='none'
   gridMode=wheelMode=false
   const d=radius*.702
   for(const c of cards){
     const {i,el,a,delay}=c
     if(u>3.53){
       const k=phase(fold,.135*delay,.84+.16*delay)
       const order=c.face?0:1+(i*11%25)
       const s=mix(1,c.stacked*(1-order*.003),k)
       const z=-order*1.14*k
       const x=mix(c.x,(i%5-2)*w*.002*k,k)+Math.sin(k*Math.PI)*c.x*.1
       const y=mix(c.y-travel*h,c.face?0:order*h*.00086,k)
       fade(el,c.face?1:1-phase(u,4.4,4.68))
       place(el,c.face?c.x*(1-k):x,y,z,s,0,c.face?Math.PI*flip:0,c.face?0:Math.sin(i*12)*.067*k)
       continue
     }
     const b=a+angle,depth=Math.cos(b)*d
     const x1=Math.sin(b)*d,y1=depth*Math.sin(pitch)+offset,z1=depth*Math.cos(pitch)
     if(t<.94){
       const k=phase(gather,delay*.056,.93+delay*.07)
       const {x,y,rx,ry,rz,scale,opacity}=flight(c,(c.offset+clock)%1)
       fade(el,mix(opacity,1,k))
       place(el,mix(x,x1,k),mix(y,y1,k),z1*k,mix(scale,c.onWheel,k),
         mix(rx,-pitch,k),mix(ry,wrap(a+spin+Math.PI/2)+angle-spin,k),rz*(1-k))
     }else{
       const q=phase(spread*29-i,0,5),arc=Math.sin(Math.PI*q)
       const x=mix(x1,c.x,q)+arc*Math.sin(b)*radius*.42
       const y=mix(y1,c.y,q)+arc*Math.sin(i*4)*radius*.28
       fade(el,1)
       place(el,x,y,z1*(1-q)+arc*radius*.18,mix(c.onWheel,1,q),-pitch*(1-q),
         (wrap(a+spin+3.82+Math.PI/2)+angle-spin-3.82)*(1-q),arc*.22*Math.sin(i*22))
     }
   }
 }
 function frame(now){
   raf=0
   if(!playing||document.hidden)return
   const dt=Math.max(0,Math.min(.064,(now-last)*.001))
   last=now
   // Frame-rate independent easing. Limit lag so a trackpad flick still reaches its destination.
   const error=target-run
   run=Math.abs(error)<.00018?target:target-Math.max(-.31,Math.min(.31,error))*Math.exp(-dt/.088)
   pose(run,dt)
   if(!calm&&(run!==target||run<=.08||run>=.94&&run<=1.77))raf=requestAnimationFrame(frame)
 }
 function update(){
   const resized=needsSize||previousCalm!==calm||w!==aperture.clientWidth||h!==aperture.clientHeight
   previousCalm=calm;if(resized)layout()
   const y=Math.max(0,scrollY)
   const active=calm?y<h-64:y<end-.75
   if(motion.textContent!==$('#motion').textContent)motion.textContent=$('#motion').textContent
   if(!active){
     if(playing||resized){
       stopFlight();playing=false;cancelAnimationFrame(raf);raf=0
       document.body.classList.remove('inCover')
       sheet.style.removeProperty('transform');sheet.style.removeProperty('visibility')
       visible(lens,true);layerEnd=false
     }
     return false
   }
   target=calm?0:y/h
   if(!playing||resized||calm||target>=6.77+travel||target===0&&run>1){
     document.body.classList.add('inCover')
     playing=true;run=target
     layerEnd=!(run>=travel+4.84)
     if(calm){sheet.style.removeProperty('transform');visible(sheet,true);visible(lens,true);layerEnd=false}
     pose(run,0)
   }
   if(!raf&&!calm){last=performance.now();raf=requestAnimationFrame(frame)}
   return !calm
 }
 jump.onclick=()=>calm?$('#profile').scrollIntoView():scrollTo({top:h*1.055,behavior:'smooth'})

 addEventListener('resize',()=>{needsSize=true})
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()})
 motion.onclick=()=>{needsSize=true;$('#motion').click()}
 return update
})()
function draw(){
 if(renderCover())return
 collections()
 exhibit()
 const s=calm?0:clamp((progress(story)-.09)/.82)*2
 story.style.setProperty("--chapter",s*50+"%")
 frames.forEach((el,i)=>{el.style.clipPath='inset('+(i?100*(1-clamp((s-i+.8)/.6)):0)+'% 0 0 0)';el.style.transform='scale('+(1+.025*clamp(s-i))+')'})
 chapters.forEach((el,i)=>{let delta=i-s,visible=calm||Math.round(s)===i;el.inert=!visible;el.style.opacity=calm?1:clamp((.64-Math.abs(delta))*3);el.style.transform='translateY('+(calm?0:delta*65)+'px)'})
 document.documentElement.style.setProperty('--progress',100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+'%')
 links.forEach(x=>{let r=$(x.hash).getBoundingClientRect();x.classList.toggle('active',r.top<160&&(r.bottom>160||x.hash==='#projects'&&host.getBoundingClientRect().bottom>160))})
}
let scheduled=false
function refresh(){if(!scheduled){scheduled=true;requestAnimationFrame(()=>{scheduled=false;draw()})}}
function mode(){document.body.classList.toggle('calm',calm);document.documentElement.style.scrollBehavior=calm?'auto':'smooth';$('#motion').textContent=calm?'모션 켜기':'모션 끄기';draw();motionDesign()}
$('#motion').onclick=()=>{let el=all('main section').find(x=>x===cover?document.body.classList.contains('inCover'):x.getBoundingClientRect().bottom>100);calm=!calm;mode();if(el)(el===sheet?$('#profile'):el).scrollIntoView({behavior:'instant'})}
mode();addEventListener('scroll',refresh,{passive:true});addEventListener('resize',refresh);addEventListener('pageshow',refresh)
for(let i of [0,1,2])fetch('covers'+i+'.json').then(r=>r.json()).then(data=>{Object.assign(covers,data);hydrate()}).catch(async()=>{Object.assign(covers,await(full??=resources()));hydrate()})

if(/^#case[0-6]$/.test(location.hash)) {
 const entry=location.hash
 const alignEntry=()=>{if(location.hash===entry&&scrollY<2)$(entry)?.scrollIntoView({behavior:'instant'})}
 addEventListener('load',alignEntry,{once:true})
 requestAnimationFrame(alignEntry)
}
