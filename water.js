/* Camera coordinates use Y-up. All phases are reversible and depend on scroll distance. */
function ocean(canvas){
 const T=THREE, world=new T.Scene(),glass=new T.Scene(), cam=new T.PerspectiveCamera(46,1,.018,1500)
 const r=new T.WebGLRenderer({canvas,alpha:false,antialias:true,powerPreference:'high-performance'})
 r.autoClear=false
 const bg=new T.WebGLRenderTarget(2,2), screen=new T.Scene(), lens=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const clamp=x=>Math.min(1,Math.max(0,x)),mix=(a,b,k)=>a+(b-a)*k
 function ramp(p,a,b){const t=clamp((p-a)/(b-a));return t*t*(3-2*t)}
 const px=new T.Vector2(),v=new T.Vector3()
 const U={through:{value:1},time:{value:0},resolution:{value:px},rush:{value:0},landing:{value:0},side:{value:0},hit:{value:0},finish:{value:0},back:{value:bg.texture}}
 const head=`uniform float through,time,rush,landing,side,hit,finish;
 uniform vec2 resolution;
 float sq(float x){return x*x;}
 float sat(float v){return clamp(v,0.,1.);}
 float hash(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float noise(vec2 p){vec2 f=fract(p); f=f*f*(3.-2.*f);vec2 b=floor(p);
 return mix(mix(hash(b),hash(b+vec2(1,0)),f.x),mix(hash(b+vec2(0,1)),hash(b+1.),f.x),f.y);}
 `
 const quad=new T.PlaneGeometry(2,2),flat='varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,1.,1.);}'
 function plane(scene,frag,order){
  const m=new T.Mesh(quad,new T.ShaderMaterial({uniforms:U,vertexShader:flat,fragmentShader:head+'varying vec2 st;'+frag,depthWrite:false,depthTest:false}));m.frustumCulled=false;m.renderOrder=order;scene.add(m)
 }
 plane(world,`
 void main(){
 float y=st.y;
 vec3 a=mix(vec3(.967,.993,1.),vec3(.29,.64,.986),pow(y,.95));
 a+=vec3(.115,.085,.025)*exp(-2.*length((st-vec2(.22,.74))*vec2(1.7,1.)));
 a+=.023*(noise(st*vec2(4.,12.))-.5);
 vec3 b=mix(vec3(.9,.996,1.),vec3(.068,.49,.80),smoothstep(.6,1.04,y));
 gl_FragColor=vec4(mix(a,b,side)+.007*(hash(gl_FragCoord.xy)-.5),1.);
 }`,-100)
 // The word and cumulus banks have baked scattering and depth, displaced in world space.
 const loader=new T.TextureLoader()
 const mapURL=name=>window.localClouds?.[name]||'sky/'+name+'.webp'
 let dirty=true,ready=false
 function cloud(name,alpha){
  const tex=loader.load(mapURL(name),()=>{dirty=true;if(name==='word')ready=true})
  const relief=loader.load(mapURL(name+'-z'),()=>dirty=true)
  const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{map:{value:tex},depthMap:{value:relief},opacity:{value:alpha}},
    vertexShader:`uniform sampler2D depthMap;varying vec2 st;void main(){st=uv;vec3 p=position;p.z+=texture2D(depthMap,uv).r*.009;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
    fragmentShader:`uniform sampler2D map;uniform float opacity;varying vec2 st;void main(){vec4 c=texture2D(map,st);gl_FragColor=vec4(c.rgb,c.a*opacity*smoothstep(0.,.19,st.y));}`,side:T.DoubleSide})
  const m=new T.Mesh(new T.PlaneGeometry(1,1,name==='word'?216:72,44),mat);world.add(m);return m
 }
 const word=cloud('word',1),left=cloud('bank',.9),right=left.clone(),far=left.clone(),low=left.clone()
 world.add(right,far,low);far.material=left.material.clone();far.material.uniforms=Object.assign({},left.material.uniforms,{opacity:{value:.53}});low.material=far.material
 const waves=`
 float ripple(float d){
 float w=d-6.4*hit;return sin(w*11.)*.066*exp(-w*w*.72)*smoothstep(0.,.09,hit)*(1.-smoothstep(.42,1.,hit));}
 `
 const sea=new T.Mesh(new T.PlaneGeometry(1,1,220,146),new T.ShaderMaterial({
 uniforms:U,vertexShader:head+waves+`
 varying vec3 wp;
 void main(){
 vec3 p=(modelMatrix*vec4(position,1.)).xyz;
 float d=length(p.xz);
 p.y+=ripple(d)+.006*sin(4.*p.x+time)*sin(p.z*4.-time);
 wp=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,fragmentShader:head+waves+`
 varying vec3 wp;
 // Turbulent, refracted light patterns at different spatial frequencies.
 float caustic(vec2 p){
 vec2 t=p;float v=8.;
 for(int i=0;i<4;i++){
 t=mat2(.823,-.568,.568,.823)*t*1.41+sin(1.32*t.yx+time*.21+float(i));
 v=min(v,abs(sin(t.x)+cos(t.y))+.025*float(i));}
 return exp(-v*10.);
 }
 void main(){
 vec2 p=wp.xz;
 float d=length(p),n=noise(.28*p+time*.048);
 vec2 a=p+vec2(n,noise(.53*p))*.54;
 float fleck=caustic(a*1.56)*.22+caustic(a*.36)*.16;
 vec3 c=mix(vec3(.03,.37,.67),vec3(.25,.83,.9),.62*noise(a*.14)+.38*n);
 c+=vec3(.77,1.,1.)*fleck;
 float shade=1.-smoothstep(.06,.64,d);
 c*=1.-.66*shade*landing;
 c+=vec3(.45,.68,.71)*exp(-abs(d-.44)*43.)*landing;
 c+=vec3(.23,.4,.45)*exp(-abs(d-.8)*21.)*landing;
 c+=.18*exp(-abs(d-1.44)*15.)*landing;
 float s=length(cameraPosition-wp);
 c=mix(c,mix(vec3(.967,.993,1.),vec3(.29,.64,.986),pow(gl_FragCoord.y/resolution.y,.95)),smoothstep(52.,122.,s));
 float phase=sin(2.3*p.x+1.7*time)*sin(3.2*p.y-.7*time);
 float dh=(ripple(d+.015)-ripple(d-.015))/.03;
 vec2 tilt=normalize(p+.001)*dh;
 tilt+=.024*vec2(phase,sin(3.*p.y+n*3.+time*.63));
 vec3 normal=normalize(vec3(-tilt.x,1.,-tilt.y));
 vec3 eye=normalize(cameraPosition-wp),ray=reflect(-eye,normal);
 float fres=pow(1.-sat(dot(eye,normal)),3.);
 vec3 surf=mix(vec3(.028,.38,.65),vec3(.68,.93,1.),sat(.43+ray.y*.85+.14*n));
 surf=mix(surf,vec3(.98,1.,1.),fres);
 surf+=.45*pow(sat(dot(ray,normalize(vec3(-.55,.5,-.69)))),62.);
 surf+=.1*fleck;
 surf=mix(surf,vec3(.905,.993,1.),smoothstep(5.,14.,s));
 surf*=1.-(1.-smoothstep(.0,1.07,d))*(.49-.26*hit);
 surf+=.18*smoothstep(.11,.62,abs(dh));
 gl_FragColor=vec4(mix(c,surf,side),1.);
 }`}))
 sea.rotation.x=-Math.PI/2;world.add(sea)
 plane(screen,`uniform sampler2D back;
 void main(){
 vec2 p=st-.5;float d=length(p),edge=smoothstep(.31,.7,d)*rush;
 float angle=atan(p.y,p.x);
 float j=hash(vec2(floor(angle*166.),.7));
 float streak=pow(fract(angle*166.),9.)*pow(fract(j+landing*(3.+j*5.)-d*.71),6.)*step(.58,j);
 vec2 uv=.5+p*(1.-edge*(.26+.018*sin(angle*11.+time)));
 vec3 c=texture2D(back,uv).rgb;
 c.r=mix(c.r,texture2D(back,uv-p*.012*edge).r,rush);
 c=c*(1.-edge*.52)+edge*(streak*.95+.14*pow(.5+.5*cos(d*85.+sin(angle*8.)),4.));
 c=mix(c,vec3(.79,.927,.995)+st.y*.103,finish*.96);
 gl_FragColor=vec4(c,1.);
 }`,0)
 // Screen refraction with an analytic reflected sky and a thin Fresnel edge.
 const water=new T.ShaderMaterial({uniforms:U,side:T.DoubleSide,
 vertexShader:`varying vec3 N;varying vec3 V;
 void main(){vec4 v=modelViewMatrix*vec4(position,1.);V=-v.xyz;N=normalMatrix*normal;gl_Position=projectionMatrix*v;}`,
 fragmentShader:head+`uniform sampler2D back;varying vec3 N;varying vec3 V;
 void main(){
 vec3 n=normalize(N),v=normalize(V);
 if(dot(n,v)<0.)n=-n;
 float nv=sat(dot(n,v)),f=pow(1.-nv,2.9);
 vec3 R=reflect(-v,n);vec3 T=refract(-v,n,.75);
 vec2 uv=gl_FragCoord.xy/resolution;
 vec2 offset=(T.xy-v.xy*.08)*vec2(resolution.y/resolution.x,1.)*.29;
 vec3 transmitted=texture2D(back,clamp(uv+offset,.001,.999)).rgb;
 float bend=smoothstep(-.18,.14,R.y+.13*sin(R.x*4.));
 vec3 env=mix(vec3(.038,.239,.485),vec3(.97,1.,1.),bend);
 env=mix(env,vec3(.12,.52,.86),smoothstep(.23,.95,R.y));
 float dark=exp(-sq((R.y+.15+.22*R.x)*5.));
 vec3 body=mix(transmitted*vec3(.86,.97,1.),env,.18+.38*(1.-nv));
 body=mix(body,vec3(.045,.238,.456),.64*dark);
 body+=vec3(.45,.65,.81)*pow(sat(-n.y),4.);
 vec3 col=mix(body,env,f);
 col+=vec3(.91,1.,1.)*(pow(sat(dot(R,normalize(vec3(-.58,.62,.54)))),39.)*2.8+
 pow(sat(dot(R,normalize(vec3(.64,-.69,.26)))),28.)*.94+
 .79*exp(-sq((R.x-.74)*16.)-sq((R.y-.24)*2.5))+.56*exp(-sq((nv-.22)*27.)));
 col=mix(col,vec3(.095,.4,.72),.76*(1.-smoothstep(.02,.18,nv)));
 gl_FragColor=vec4(mix(texture2D(back,uv).rgb,col,through),1.);
 }`})
 const sphere=new T.SphereGeometry(1,60,46),tear=sphere.clone()
 const pos=tear.attributes.position
 for(let i=0;i<pos.count;i++){
   const y=pos.getY(i),s=1-.58*Math.pow(Math.max(0,y+.25),1.45)
   pos.setXYZ(i,pos.getX(i)*s,y+Math.pow(Math.max(0,y),3)*.53,pos.getZ(i)*s)
 }
 tear.computeVertexNormals()
 const drop=new T.Mesh(tear,water),pearl=new T.Mesh(sphere,water)
 glass.add(drop,pearl)
 const rimSeg=224,rows=13,verts=new Float32Array((rimSeg+1)*(rows+1)*3),idx=[]
 for(let i=0;i<rimSeg;i++)for(let j=0;j<rows;j++){
 const a=i*(rows+1)+j,b=a+rows+1;idx.push(a,a+1,b,b,a+1,b+1)}
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(verts,3));geo.setIndex(idx)
 const crown=new T.Mesh(geo,water);crown.frustumCulled=false;glass.add(crown)
 function lift(a){return .62+.17*Math.sin(a*7)+.085*Math.sin(a*11+3)+.32*Math.pow(.5+.5*Math.sin(a*16),3)}
 function splash(t){
   const h=Math.sin(Math.PI*Math.pow(t,.72))
   let k=0
   for(let i=0;i<=rimSeg;i++){
    const a=i/rimSeg*Math.PI*2,peak=lift(a)
    for(let j=0;j<=rows;j++){
     const u=j/rows,r=.28+1.38*t+(.69*u*u+.08*peak)*h+.28*Math.pow(1-u,6)
     verts[k++]=r*Math.cos(a);verts[k++]=u*h*peak*1.62-.045;verts[k++]=r*Math.sin(a)
    }
   }
   geo.attributes.position.needsUpdate=true;geo.computeVertexNormals()
 }
 const grains=[]
 let seed=133
 function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 const small=new T.SphereGeometry(1,12,10)
 const tips=Array.from({length:16},()=>{const m=new T.Mesh(small,water);glass.add(m);return m})
 for(let i=0;i<144;i++){
  const m=new T.Mesh(small,water);glass.add(m)
  const a=i*2.39996
  grains.push({m,a,start:rand()*.21,duration:.45+rand()*.48,h:.65+rand()*2.17,speed:1.25+rand()*2.35,r:.011+.075*Math.pow(rand(),3)})
 }
 let W,H,A,F,smallScreen
 function size(w,h){
  W=w;H=h;A=w/h;smallScreen=w<760
  cam.aspect=A;cam.updateProjectionMatrix()
  F=Math.tan(cam.fov*Math.PI/360)*2
  r.setPixelRatio(Math.min(devicePixelRatio,smallScreen?1.35:1.55,Math.sqrt(2360000/(w*h))))
  r.setSize(w,h,false);r.getDrawingBufferSize(px);bg.setSize(px.x,px.y);dirty=true
 }
 function draw(p,tm,mouse){
  if(!ready)return false
  dirty=false
  const dive=ramp(p,.085,.235),down=clamp((p-.235)/.377),cut=p>=.612,land=clamp((p-.667)/.044),
    t=clamp((p-.711)/.21),finish=ramp(p,.807,.954)
  U.through.value=cut?1:1-ramp(p,.144,.189);U.time.value=tm;U.rush.value=dive*(1-ramp(p,.595,.613));U.landing.value=down
  U.side.value=+cut;U.hit.value=t;U.finish.value=finish
  sea.visible=p>.102
  word.visible=left.visible=right.visible=far.visible=low.visible=p<.193
  drop.visible=p<.19;pearl.visible=cut&&t<.71;crown.visible=t>0&&t<.73
  if(!cut){
   const height=31*Math.exp(-1.3*down-2.86*down**4)
   cam.position.set(0,height,0);cam.rotation.set(-Math.PI/2*dive,0,0)
   sea.scale.set(280,280,1);sea.position.set(0,0,0)
   if(p<.193){
    const w=Math.min(A*(smallScreen?.972:.89),1.82),h=w*.1984
    const titleY=smallScreen?.311:.32
    const float=.0035*Math.sin(tm*.71)+mouse.y*.003,tx=mouse.x*.004
    function put(m,x,y,z,width,ratio){
      m.position.set(x*F*z,height+(.5-y)*F*z,-z)
      m.scale.set(width*F*z,Math.abs(width)*ratio*F*z,Math.abs(width)*F*z)
    }
    put(word,tx,titleY+float-.29*dive,7,w,.1984)
    const sw=Math.min(1.08,A*.57)
    put(left,-A*.5+sw*.32,.825+.009*Math.sin(tm*.22)-.28*dive+mouse.y*.011,5.2,sw,.65)
    put(right,A*.5-sw*.28,.77+.008*Math.sin(tm*.23+1)-.24*dive-mouse.y*.013,5.8,-sw*1.03,.65)
    put(far,-A*.5+sw*.36,.915-.21*dive,8.5,sw*1.38,.43)
    put(low,A*.5-sw*.34,.9-.26*dive,9,-sw*1.36,.46)
    const release=ramp(p,.009,.155),x=(w*.146+tx)*(1-release),rad=smallScreen?.024:.027
    const relY=mix(titleY+h*.336+.045+float,.504,release)+.055*Math.sin(release*Math.PI)
    const distance=6-4.4*release
    drop.position.set(x*F*distance,(.5-relY)*F*distance,-distance).applyQuaternion(cam.quaternion).add(cam.position)
    drop.quaternion.copy(cam.quaternion)
    drop.scale.setScalar(rad*F*distance*(1+.04*Math.sin(tm*1.9)+.65*release+Math.pow(ramp(p,.101,.184),3)*30))
   }
  }else{
   const fit=Math.max(1,1.04/A)
   cam.position.set(0,1.87*fit,6.05*fit);cam.lookAt(0,1.1*fit,0)
   sea.scale.set(14*fit,18*fit,1);sea.position.set(0,0,-2)
   const fall=clamp((p-.612)/.099),squash=ramp(fall,.77,1),size=.75*(1-ramp(t,.03,.27))+.24*Math.sin(Math.PI*ramp(t,.17,.69))
   pearl.scale.set(size*(1+.63*squash),size*(1-.72*squash+2.35*ramp(t,.18,.41)),size*(1+.63*squash))
   pearl.position.set(0,pearl.scale.y+Math.max(0,1-(fall/.77)**2)*2.17*fit,0)
   if(crown.visible)splash(clamp(t/.73))
  }
  tips.forEach((m,i)=>{
   m.visible=crown.visible
   if(m.visible){
    const j=Math.round((i+.25)*rimSeg/16)
    m.position.fromArray(verts,(j*(rows+1)+rows)*3)
    m.scale.setScalar((.049+.014*Math.sin(i*9))*Math.sin(Math.PI*t/.73))
   }
  })
  grains.forEach(({m,a,start,duration,h,speed,r},i)=>{
   const u=(t-start)/duration
   m.visible=u>0&&u<1&&finish<1&&(!smallScreen||i<82)
   if(!m.visible)return
   const rad=.46+speed*u*1.35
   m.position.set(Math.cos(a)*rad,4*u*(1-u)*h,Math.sin(a)*rad*.73)
   const s=r*(1-finish)*ramp(u,0,.07)*(1-ramp(u,.85,1))
   m.scale.set(s,s*(1+.84*Math.abs(u-.5)),s);m.rotation.z=-Math.cos(a)*.43
  })
  r.setRenderTarget(bg);r.clear();r.render(world,cam)
  r.setRenderTarget(null);r.clear();r.render(screen,lens);r.clearDepth()
  if(p<.19||cut&&finish<1)r.render(glass,cam)
  return true
 }
 return {size,draw,get dirty(){return dirty}}
}
