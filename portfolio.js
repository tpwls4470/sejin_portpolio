const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)],modal=$('dialog'),covers={}
const projects=[['god','GODIVA Mochi','모찌 초콜릿의 질감과 단면을 크게 담은 제품 랜딩 시안입니다. 카카오색 배경 위에 흰 글씨로 맛과 식감을 짚었습니다.'],['five','Five Guys','버거를 직접 조립해 보는 반응형 페이지입니다. 버거를 고른 뒤 토핑과 소스를 바꾸며 화면 변화를 확인할 수 있습니다.'],['bib','bibigo','왕교자 제품 랜딩 시안입니다. “오늘 저녁, 뭘 먹지?”라는 질문과 빈 접시로 시작해 저녁 메뉴를 고민하는 상황을 보여줍니다.']]
projects.push(['dy','Dyson','청소기 헤드가 비추는 먼지를 첫 화면에 담고, 흡입력과 청소 성능을 제품 사진으로 설명합니다.'],['meta','Meta AI Glass','안경을 쓴 사람의 시점으로 촬영과 오디오 등 네 가지 기능이 쓰이는 순간을 보여줍니다.'])
const sites=['GODIVA','FIVE-GUYS-','BIBIGO','dyson','meta-ai-glass'].map(n=>'https://tpwls4470.github.io/'+n+'/')
const pieces=[['b5','한정선 · 찰떡궁합'],['b4','니베아 맨 · 립케어'],['b7','팀홀튼 · 크리스마스'],['b2','남성 스킨케어 · 할인 배너'],['c1','배고플 때 애인 성격 변화 5단계',3],['b10','아디다스 · 데일리룩'],['b0','라운드랩 · 자작나무'],['b8','필립스 · 전기면도기'],['b1','코카콜라 · 겨울'],['b6','나랑드사이다 · 윈터 페스타'],['b3','저스트보니 · 겨울 세일'],['b9','저스트보니 · 기모 청팬츠']]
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
 if(/^d[0-6]$/.test(k)){
 const im=new Image();im.alt=t;im.className='long';im.src='art/'+k+'.webp';await im.decode();if(id===request)$('#media').replaceChildren(im);return
 }
 const files=await(full??=resources());if(id!==request)return
 const el=document.createElement(k==='reel'?'video':k==='five'?'iframe':'img')
 el.title=t;el.alt=t
 if(k==='reel'){el.controls=true;el.autoplay=true;el.playsInline=true}
 if(['god','soda','bib'].includes(k))el.className='long'
 el.src=files[k==='five'?'demo':k];$('#media').replaceChildren(el)
 if(page)$('#pager').innerHTML='<button onclick="cards('+(page===1?6:page-1)+')">이전</button>　'+page+' / 6　<button onclick="cards('+(page%6+1)+')">다음</button>'
 }catch{full=null;$('#media').innerHTML='<button onclick="modal.close()">연결을 확인한 후 다시 열어주세요</button>'}
}
function cards(i){openArt('c'+i,'배고플 때 애인 성격 변화 5단계',i)}
modal.onclose=()=>{request++;$('#media').replaceChildren()}
document.addEventListener('keydown',e=>{if(modal.open&&$('#pager').children.length&&['ArrowLeft','ArrowRight'].includes(e.key))$('#pager').children[+(e.key==='ArrowRight')].click()})
let calm=matchMedia('(prefers-reduced-motion: reduce)').matches,selected=-1,manual=0
const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');if(!e.target.matches('.stat'))e.target.classList.add('appear');reveal.unobserve(e.target)}}),{threshold:.06})
all('.stat,.about h2,.archive h2,.metrics h2,.entry').forEach(x=>reveal.observe(x))
function filter(j){
 all('.filters button').forEach((b,i)=>{b.classList.toggle('on',i===j);b.setAttribute('aria-pressed',i===j)})
 $('.grid').replaceChildren()
 for(let [k,t,f=1] of pieces){
 if(j&&j!==f)continue
 let b=document.createElement('button');b.className='post '+(['b2','b6'].includes(k)?'wide':k==='b10'?'tall':f===3?'card':f===2?'detail':'')
 b.innerHTML='<figure><img alt="" data-k="'+k+'"></figure><b>'+t+' ↗</b>'
 if(f===2){let im=b.querySelector('img');im.loading='lazy';im.src='art/p'+k[1]+'.webp'}
 b.onclick=()=>f===3?cards(1):openArt(k,t);$('.grid').append(b);reveal.observe(b)
 }hydrate()
}
labels.forEach((l,i)=>{let b=document.createElement('button');b.textContent=l;b.onclick=()=>filter(i);$('.filters').append(b)})
filter(0)
projects.forEach(([k,t],i)=>{let b=document.createElement('button');b.className='cover';b.dataset.id=k;b.innerHTML='<img data-k="'+k+'" alt="'+t+'"><span>'+(i>2?'사이트 보기':i===1?'체험하기':'전체 시안')+' ↗</span>';if(i>2)b.querySelector('img').src=i===3?'art/dyson.webp':sites[i]+'assets/01_hero_meta_ai_glasses.webp';b.onclick=()=>i!==selected?go(i):i>2?window.open(sites[i],'_blank','noopener'):openArt(k,t);$('.deck').append(b)})
const slides=all('.cover'),photos=all('.photo'),chapters=all('article'),frames=all('.frames img'),links=all('nav a'),intro=$('.intro'),story=$('.story'),work=$('.work')
const clamp=x=>Math.max(0,Math.min(1,x)),progress=el=>clamp(-el.getBoundingClientRect().top/Math.max(1,el.offsetHeight-el.firstElementChild.offsetHeight))
function go(i){manual=i;if(calm){draw();return}window.scrollTo({top:scrollY+work.getBoundingClientRect().top+(work.offsetHeight-work.firstElementChild.offsetHeight)*(.08+.84*i/(projects.length-1)),behavior:'smooth'})}
function step(d){go((selected+d+projects.length)%projects.length)}
let touchX
$('.deck').ontouchstart=e=>touchX=e.touches[0].clientX
$('.deck').ontouchend=e=>{let dx=touchX-e.changedTouches[0].clientX;if(Math.abs(dx)>50)step(Math.sign(dx))}
function draw(){
 let a=calm?0:progress(intro),w=innerWidth<761
 photos.forEach((el,i)=>{let side=i-1;if(i===0)side=-1;if(i===1)side=1;if(i===2)side=0
 el.style.transform='translate(-50%,-50%) translateX('+(side*(45+52*a))+'%) translateY('+(side?5-22*a:4*a)+'%) rotate('+(side?side*(13+14*a):3-8*a)+'deg) scale('+(side?.91:1+.13*a)+')'})
 $('#lead').style.transform='translateY('+(-a*6)+'vh)';$('.foot').style.opacity=1-a
 const s=calm?0:clamp((progress(story)-.09)/.82)*2
 frames.forEach((el,i)=>{el.style.clipPath='inset('+(i?100*(1-clamp((s-i+.8)/.6)):0)+'% 0 0 0)';el.style.transform='scale('+(1+.12*clamp(s-i))+')'})
 chapters.forEach((el,i)=>{let delta=i-s,visible=calm||Math.abs(delta)<.5;el.inert=!visible;el.style.opacity=calm?1:clamp((.52-Math.abs(delta))*4);el.style.transform='translateY('+(calm?0:delta*65)+'px)'})
 let p=calm?manual:clamp((progress(work)-.08)/.84)*(projects.length-1)
 slides.forEach((el,i)=>{let d=i-p;el.style.pointerEvents=Math.abs(d)<1.45?'auto':'none';el.style.transform='translateX(-50%) translate3d('+(d*98)+'%,0,'+(-Math.abs(d)*230)+'px) rotateY('+(-d*31)+'deg)';el.style.opacity=clamp(1-Math.abs(d)*.58);el.style.zIndex=10-Math.round(Math.abs(d)*4);el.tabIndex=i===Math.round(p)?0:-1})
 if(selected!==Math.round(p)){selected=Math.round(p);$('#counter').textContent='0'+(selected+1)+' / 05　·　개인 작업';$('#visit').href=sites[selected];$('h3').textContent=projects[selected][1];$('#description').textContent=projects[selected][2]}
 document.documentElement.style.setProperty('--progress',100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+'%')
 links.forEach(x=>{let r=$(x.hash).getBoundingClientRect();x.classList.toggle('active',r.top<160&&r.bottom>160)})
}
let scheduled=false
function refresh(){if(!scheduled){scheduled=true;requestAnimationFrame(()=>{scheduled=false;draw()})}}
function mode(){document.body.classList.toggle('calm',calm);document.documentElement.style.scrollBehavior=calm?'auto':'smooth';$('#motion').textContent=calm?'모션 켜기':'모션 끄기';draw()}
$('#motion').onclick=()=>{let el=all('main section').find(x=>x.getBoundingClientRect().bottom>100);manual=selected;calm=!calm;mode();if(el)el.scrollIntoView({behavior:'instant'})}
mode();addEventListener('scroll',refresh,{passive:true});addEventListener('resize',refresh);addEventListener('pageshow',refresh)
for(let i of [0,1,2])fetch('covers'+i+'.json').then(r=>r.json()).then(data=>{Object.assign(covers,data);hydrate()}).catch(async()=>{Object.assign(covers,await(full??=resources()));hydrate()})
