const browser=typeof window!=='undefined',clamp=(n,a=0,b=1)=>Math.max(a,Math.min(n,b))
const artFiles={street:'street.webp',ball:'ball.webp',square:'square.webp',office:'office.webp',guest:'guest.webp',anna:'anna.webp',town:'town.webp',school:'school.webp',salon:'salon.webp',print:'scenes.webp',dawn:'scenes.webp',road:'winter.webp',doctor:'winter.webp',maid:'winter.webp',stall:'winter.webp',dance:'scenes.webp',desk:'scenes.webp'}
Object.assign(artFiles,{fund:'fund.webp',signing:'respond.webp',lift:'respond.webp'})
const crops={dance:0,print:1,desk:2,dawn:3,road:0,stall:1,maid:2,doctor:3}
Object.assign(artFiles,{avenue:'avenue.webp',fest:'fest.webp',bureau:'bureau.webp',quiet:'bureau.webp',salon5:'salon5.webp'})
let shot,camera,drag,revision=0,frames={},clock=0,sketchTimer,weatherTimer

function expand(on){document.body.classList.toggle('full',on);initArt()}

function pointAt(x){if(!camera)return;camera.to=clamp(x*camera.unit-camera.w/2,0,camera.limit);requestPaint()}

function browse(dir){
 if(!camera)return
 let {to,unit,w,limit}=camera,a=shot.actions.map(s=>clamp(s[0]*unit-w/2,0,limit)).filter(n=>dir*(n-to)>8)
 camera.to=dir<0?(a.at(-1)??0):(a[0]??limit);requestPaint()
}

function visible(){
 let {unit,w,h,pan,geo}=camera
 if(!geo)return []
 return shot.actions.map((item,i)=>{
 let x=unit*item[0]-pan,y=geo.top+geo.height*(item[3]??.46)
 let rad=Math.max(29,Math.min(w,h)*(item[4]||.145))
 let portrait=/Извозчик|Климов|Спросить|Пётр|Алёшка|Анна|Руднев|Соколова|Веденеева|Ответить|Гость|Альбом|Вера|Помочь|Папка|Подпись|Вручить|К списку/.test(item[1])
 let markY=portrait?Math.min(h-15,y+rad*.82):y
 return {item,i,x,y,rad,markY}
 }).filter(o=>o.x>6&&o.x<w-6&&o.y>=4&&o.y<h-3)
}

function chooseView(){
 if(!camera)return
 if(g.hidden||camera.idx<0)pointAt(shot.x)
 else shot.actions[camera.idx]?.[2]()
}

function focusBar(){
 let {pan,w,unit,limit}=camera,i=-1,d=Infinity
 for(let o of visible()){
 let b=Math.abs(o.x-w*.5)
 if(b<d){i=o.i;d=b}
 }
 camera.idx=i
 let label=g.hidden?'К началу обзора':shot.actions[i]?.[1]||'К началу обзора'
 if($('action').textContent!==label)$('action').textContent=label
 $('prev').disabled=pan<2;$('next').disabled=pan>limit-2
}

function spot(x,y,label,run,r){return [x,label,run,y,r]}

function initArt(){
 let turn=++revision,{clientWidth:w,clientHeight:h}=$('view')
 if(!w||!h||!shot)return
 let full=document.body.classList.contains('full'),{key,x,side}=shot,layout=full?'F':side
 let split=layout==='C',keys=[key],ratio=Math.min(1.65,devicePixelRatio,1600/w)
 let ph=h-(split||!g.step||full?0:42)
 let unit=split?w:!g.step?Math.max(w,h*1.77):Math.max(w*(full?1.12:1.32),ph*1.73)
 let offset=camera?.key===key?(camera.pan+camera.w/2)/camera.unit:null
 camera=null;drag=null
 Promise.all(keys.map(id=>{
 let src=artFiles[id];if(!frames[src])frames[src]=new Promise(ok=>{let img=new Image;img.onload=()=>ok(img);img.src=src})
 return frames[src]
 })).then(images=>{
 if(turn!==revision)return
 let ctx=['ink','wash','life'].map(name=>{let cv=$(name);cv.width=w*ratio;cv.height=h*ratio;let a=cv.getContext('2d');a.scale(ratio,ratio);return a})
 let mask=document.createElement('canvas');mask.width=Math.ceil(w/4);mask.height=Math.ceil(ph/4)
 let m=mask.getContext('2d'),noise=m.createImageData(mask.width,mask.height)
 let dots=new Float32Array(mask.width*mask.height)
 for(let j=0;j<dots.length;j++){
 let u=j%mask.width,v=j/mask.width|0
 dots[j]=.5*Math.sin(v*.34+Math.sin(u*.17))+.23*Math.cos(u*.68-v*.31)+.39*Math.sin(u*.21+v*.14)+Math.random()*.55
 }
 if(key==='fund')unit=Math.max(1.34*w,2.18*ph)
 if(['bureau','quiet','signing','lift'].includes(key))unit=split?w:Math.max(w*1.27,ph*2.88)
 let limit=Math.max(0,unit*keys.length-w),to=clamp((split?.5:x)*unit-w/2,0,limit)
 camera={key,keys,w,h:ph,ctx,images,layout,unit,mask,m,noise,dots,started:performance.now(),progress:[],dirty:true,limit,to,pan:offset===null?to:clamp(offset*unit-w/2,0,limit)}
 requestPaint()
 })
}

function picture(key,place,x,actions=[]){
 if(!browser)return
 if(place==='B')place=x<.5?'R':'L'
 if(place==='C'&&innerWidth<760)place='R'
 let side=innerWidth<innerHeight?'B':place
 shot={key,side,x,original:place,actions:actions.map(s=>s.slice()).sort((a,b)=>a[0]-b[0])}
 $('base').dataset.side=side;$('base').dataset.home=g.step?'no':'yes'
 if(!camera||camera.key!==key||camera.layout!==side||camera.w!==$('view').clientWidth)initArt()
 else{camera.idx=null;pointAt(x)}
}

function requestPaint(){if(!clock)clock=requestAnimationFrame(paint)}

function paint(t){
 clock=0
 if(!camera)return
 let {ctx,w,h,unit,keys,images,mask,m,noise,dots,started,layout,key,progress,to}=camera
 let [p,c,l]=ctx,now=g.slow?5000:t-started,delta=to-camera.pan
 let pan=camera.pan=g.slow||Math.abs(delta)<.6?to:camera.pan+delta*.22
 let moving=Math.abs(pan-to)>.1||!!drag,rain=['road','street','town','square','stall','dawn','avenue','fest'].includes(key)
 let mw=mask.width,mh=mask.height,span=unit/64,history=g.sketch??={}
 let newWash=false,painted=[]
 keys.forEach((name,k)=>{
 let bits=history[name]??=Array(64).fill(0)
 for(let i=0;i<64;i++){
 let n=k*64+i,x=(n+.5)*span-pan,v=Math.abs(x-w/2)/w
 if(layout==='C')v=Math.min(Math.abs(x-w*.17),Math.abs(x-w*.83))/w
 let active=v<.49,old=bits[i],at=progress[n]
 if(active&&at===undefined)at=progress[n]=now
 let value=old?.84:0
 if(at!==undefined){
 let age=g.slow?1:clamp((now-at-90-v*420)/830)
 value=Math.max(value,age)
 if(age<1)newWash=true
 else if(!old){bits[i]=1;queueSketch()}
 }
 painted[n]=value
 }
 })
 if(camera.dirty||moving||newWash||now<1550||delta){
 camera.dirty=false
 for(let layer of [p,c]){
 layer.clearRect(0,0,w,h+40)
 images.forEach((img,j)=>{
 let id=crops[keys[j]],a=id===undefined?1:2,sw=img.width/a,sh=img.height/a
 let x=(id%2||0)*sw,y=(id>1?1:0)*sh
 if(['bureau','quiet','signing','lift'].includes(key)){sh/=2;y=['quiet','lift'].includes(key)?sh:0}
 let width=unit,height=width*sh/sw,top=-(height-h)*(key==='office'?.025:key==='fund'?.04:key==='fest'?.565:key==='print'?.50:key==='road'?.33:.20)
 if(height<h)top=0
 camera.geo={top,height}
 if(layout==='C'){
 let dw=w*.36,dh=Math.min(h,dw*1.78),crop=dw*sh/dh
 for(let r=0;r<2;r++){
 let left=clamp(sw*(r?.82:.31)-crop*.5,0,Math.max(0,sw-crop))
 layer.drawImage(img,x+left,y,Math.min(sw,crop),sh,r*w*.64,0,dw,dh)
 }
 }else layer.drawImage(img,x+3,y+3,sw-6,sh-6,j*unit-pan,top,width,height)
 })
 }
 for(let pass=0;pass<2;pass++){
 let a=noise.data
 for(let x=0;x<mw;x++){
 let u=x/mw,world=(pan+w*u)/unit,f=world*64,k=f|0
 let wet=(painted[k]||0)*(1-f+k)+(painted[k+1]??painted[k]??0)*(f-k)
 let seam=Math.min(world%1,1-world%1),sx=layout==='L'?u:layout==='R'?1-u:layout==='C'?Math.abs(u-.5)-.166:1
 let edge=clamp(!g.step?(sx-.03)*(pass?2.45:3.85):sx*7),j=x
 for(let y=0;y<mh;y++,j+=mw){
 let v=y/mh,r=dots[j],border=Math.min(edge,clamp((1-v)*6),clamp(v*18),clamp(seam*13))
 let sketch=clamp((now/560-u*.38+r*.09)*2)
 let color=clamp((wet-.54*(1-v)-(!g.step?clamp(.65-u):0)+r*.14+.06*Math.sin(v*18))*1.65)
 a[4*j+3]=255*(border<.02?0:clamp((border+r*.19-.08)*1.32))*(pass?color:sketch)
 }
 }
 m.putImageData(noise,0,0);let layer=ctx[pass];layer.globalCompositeOperation='destination-in';layer.drawImage(mask,0,0,w,h);layer.globalCompositeOperation='source-over'
 }
 }
 l.clearRect(0,0,w,h+40)
 if(!g.slow&&rain){
 for(let [x,y,z] of flakes){
 let bx=((w*x-pan*z*.31+Math.sin(t*.00075+x*91)*9)%w+w)%w,by=(h*y+t*.023*z)%h
 l.fillStyle='rgba(255,255,247,'+(.78*clamp(5*(1-by/h)))+')';l.beginPath();l.arc(bx,by,z*1.75,0,7);l.fill()
 }
 }
 lifePaint(l,t,g.slow?1:clamp((now-400)/700))
 clearTimeout(weatherTimer)
 if(!g.slow&&(moving||newWash||now<1550))requestPaint()
 else if(!g.slow&&!document.hidden)weatherTimer=setTimeout(requestPaint,rain||shot.play?50:115)
}

function queueSketch(){if(!sketchTimer)sketchTimer=setTimeout(()=>{sketchTimer=0;save()},420)}
if(browser){
 let v=$('view')
 v.onpointerdown=e=>{if(!camera||e.target.tagName==='BUTTON'||!e.isPrimary||camera.layout==='C')return;drag=[e.clientX,camera.pan,e.clientY,false];camera.to=camera.pan;v.setPointerCapture(e.pointerId)}
 v.onpointermove=e=>{if(!drag||!camera)return;if(Math.hypot(drag[0]-e.clientX,drag[2]-e.clientY)>8)drag[3]=true;if(!drag[3])return;camera.to=clamp(drag[1]+drag[0]-e.clientX,0,camera.limit);requestPaint()}
 v.onpointerup=e=>{
 if(!drag||!camera)return
 let tap=!drag[3]&&Math.hypot(drag[0]-e.clientX,drag[2]-e.clientY)<9
 drag=null
 if(!tap||camera.layout==='F'||!g.step||!camera.geo)return
 let r=v.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top
 let hit=visible().map(o=>({...o,d:Math.min(Math.hypot(o.x-x,o.y-y),Math.hypot(o.x-x,o.markY-y)*1.25)})).filter(o=>o.d<o.rad).sort((a,b)=>a.d-b.d)[0]
 if(hit){scratch();hit.item[2]()}
 }
 v.onlostpointercapture=()=>drag=null
 addEventListener('resize',()=>{if(!shot)return;let s=innerWidth<innerHeight?'B':shot.original;shot.side=s;$('base').dataset.side=s;initArt()})
 let tile=document.createElement('canvas');tile.width=tile.height=180
 let a=tile.getContext('2d'),gr=a.createImageData(180,180)
 for(let i=0;i<gr.data.length;i+=4){gr.data[i]=gr.data[i+1]=gr.data[i+2]=Math.random()*180+75;gr.data[i+3]=255}
 a.putImageData(gr,0,0);$('grain').style.backgroundImage='url('+tile.toDataURL()+')'
}
