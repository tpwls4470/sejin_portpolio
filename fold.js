// CPU depth buffer keeps the folded paper available even without WebGL.
// Each piece owns its UVs. Wrinkles lift the edges first, then wrap the sheet.
function paperRail(canvas,items){
 const ctx=canvas.getContext('2d'),scratch=document.createElement('canvas'),cpu=scratch.getContext('2d')
 const wrap=i=>(i%items.length+items.length)%items.length
 const N=24,stride=N+1,cache=new Map()
 const seed=randomStream(1244),pts=[]
 for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){
  const u=(i+(i&&i<N?(seed()-.5)*.76:0))/N,v=(j+(j&&j<N?(seed()-.5)*.76:0))/N
  const a=(u-.5)*6.6+(seed()-.5)*.29,b=(v-.5)*3.42
  const crease=.69+.28*seed()+.093*Math.sin(a*5+b*7)+.085*Math.cos(a*3-b*6)
  pts.push({u,v,x:crease*Math.cos(b)*Math.sin(a),y:crease*Math.sin(b),z:crease*Math.cos(b)*Math.cos(a),r:seed()-.5})
 }
 let depth,im,sz,view=0,id=0
 function texture(i){
  const rec=cache.get(i);if(rec?.url)return rec
  const [name,html]=items[i],box=document.createElement('div');box.innerHTML=html
  const img=box.firstChild,url=img.getAttribute('src')||covers[img.dataset.k]
  if(rec&&!url)return rec
  const temp=document.createElement('canvas'),tc=temp.getContext('2d',{willReadFrequently:true})
  temp.width=temp.height=384;tc.fillStyle='#eae8df';tc.fillRect(0,0,384,384)
  tc.fillStyle=ink;tc.textAlign='center';tc.font='bold 25px sans-serif';tc.fillText(name,192,205,350)
  const data={url,a:1,img:temp,pixels:tc.getImageData(0,0,384,384).data}
  cache.set(i,data)
  if(url){
   const source=new Image()
   if(/^https/.test(url))source.crossOrigin='anonymous'
   source.onload=()=>{
    tc.drawImage(source,0,0,384,384)
    data.pixels=tc.getImageData(0,0,384,384).data;data.a=source.width/source.height;data.img=source
    paint(view)
   }
   source.src=url
  }
  return data
 }
 function triangle(A,B,C,pixels,f){
  const ax=A.X,ay=A.Y,bx=B.X-ax,by=B.Y-ay,cx=C.X-ax,cy=C.Y-ay
  const bz=B.Z-A.Z,cz=C.Z-A.Z,d=bx*cy-by*cx
  if(Math.abs(d)<.001)return
  const nx=by*cz-bz*cy,ny=bz*cx-bx*cz
  const light=(-.35*nx-.54*ny+.76*d)/Math.hypot(nx,ny,d)
  const brightness=1+f*(.62*Math.max(0,light*Math.sign(d))-.42+.12*(A.Z+B.Z+C.Z)/sz)
  const x0=Math.max(0,Math.ceil(Math.min(ax,B.X,C.X))),x1=Math.min(sz-1,Math.floor(Math.max(ax,B.X,C.X)))
  const y0=Math.max(0,Math.ceil(Math.min(ay,B.Y,C.Y))),y1=Math.min(sz-1,Math.floor(Math.max(ay,B.Y,C.Y)))
  const du=B.u-A.u,dv=B.v-A.v,eu=C.u-A.u,ev=C.v-A.v
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
   const b=((x-ax)*cy-(y-ay)*cx)/d,c=((y-ay)*bx-(x-ax)*by)/d
   if(b<-.00001||c<-.00001||b+c>1.00001)continue
   const z=A.Z+b*bz+c*cz,k=y*sz+x
   if(z<=depth[k])continue
   depth[k]=z
   const t=4*(((A.u+b*du+c*eu)*383|0)+384*((A.v+b*dv+c*ev)*383|0))
   const shade=d<0?.87:f*.23
   for(let h=0;h<3;h++)im.data[k*4+h]=(pixels[t+h]*(1-shade)+247*shade)*brightness
   im.data[k*4+3]=255
  }
 }
 function sheet(i,d,W,H){
  const t=texture(wrap(i)),f=Math.min(1,Math.abs(d)*1.09),k=f*f*(3-2*f)
  const R=Math.min(H*.87,W*(W/H<1.7?.63:.52)),x=W*(.5+d*.348),y=H*(.5+.051*k-.042*Math.sin(f*Math.PI))
  const w=Math.min(R*Math.max(1,Math.min(t.a,1.55)),W*.57),h=w/t.a
  const dw=Math.min(w,R*t.a),dh=Math.min(h,R)
  ctx.save();ctx.translate(x,y);const shrink=1-k*Math.min(.41,Math.max(0,1.82-W/H)*.55);ctx.scale(shrink,shrink);ctx.rotate(k*(d*.26+i*.73))
  const shade=ctx.createRadialGradient(0,0,1,0,0,1+R*.36)
  shade.addColorStop(0,'rgba(39,32,23,'+(.29*k)+')');shade.addColorStop(1,'rgba(49,36,23,0)')
  ctx.save();ctx.translate(0,R*.19);ctx.scale(1,.33);ctx.fillStyle=shade;ctx.fillRect(-R,-R,R*2,R*2);ctx.restore()
  if(f<.012){
   ctx.shadowColor='#30261e3b';ctx.shadowBlur=H*.051;ctx.shadowOffsetY=H*.019
   ctx.drawImage(t.img,-dw/2,-dh/2,dw,dh)
  }else{
   const box=R*1.68,fac=sz/box,bulge=Math.sin(k*Math.PI)
   const a=i*1.27,ca=Math.cos(a),sa=Math.sin(a)
   for(const p of pts){
    const {u,v}=p,l=u-.5,m=v-.5,twist=bulge*(m*.92+l*.55)
    const wave=(Math.cos(l*21+m*13)*.04+p.r*.097)*bulge
    const X=(p.x*ca-p.z*sa)*.245,Z=(p.z*ca+p.x*sa)*.245
    p.X=sz/2+fac*((l*dw*Math.cos(twist)-m*dh*Math.sin(twist))*(1-k)+R*(X*k+wave*.29))
    p.Y=sz/2+fac*((m*dh*Math.cos(twist)+l*dw*Math.sin(twist))*(1-k)+R*(p.y*.24*k+wave*.32))
    p.Z=fac*R*(Z*k+wave+bulge*(l*l+m*m)*.48)
   }
   depth.fill(-1e5);im.data.fill(0)
   for(let j=0;j<N;j++)for(let a=0;a<N;a++){
    const n=j*stride+a,A=pts[n],B=pts[n+1],C=pts[n+stride],D=pts[n+stride+1]
    triangle(A,B,C,t.pixels,k+bulge*.36);triangle(C,B,D,t.pixels,k+bulge*.36)
   }
   cpu.putImageData(im,0,0);ctx.drawImage(scratch,-box/2,-box/2,box,box)
  }
  ctx.restore()
 }
 function paint(v){
  view=v;if(!sz)return
  const W=canvas.width,H=canvas.height
  ctx.clearRect(0,0,W,H)
  const n=Math.round(v)
  for(const offset of [-2,2,-1,1,0]){
   const i=n+offset
   if(Math.abs(i-v)<1.86)sheet(i,i-v,W,H)
  }
 }
 function size(){
  const scale=Math.min(1.65,devicePixelRatio)
  canvas.width=canvas.clientWidth*scale;canvas.height=canvas.clientHeight*scale
  sz=scratch.width=scratch.height=innerWidth<720?360:564
  im=cpu.createImageData(sz,sz);depth=new Float32Array(sz*sz);paint(view)
 }
 function go(target,instant){
  cancelAnimationFrame(id)
  if(instant)return paint(target)
  const from=view,t0=performance.now()
  function frame(t){
   const a=Math.max(0,Math.min(1,(t-t0)/780))
   paint(from+(target-from)*a*a*(3-2*a))
   if(a<1)id=requestAnimationFrame(frame)
  }
  id=requestAnimationFrame(frame)
 }
 new ResizeObserver(size).observe(canvas)
 return {go,refresh:()=>paint(view),set(rows){items=rows;cache.clear();go(0,true)}}
}
