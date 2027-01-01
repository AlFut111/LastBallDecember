// Coordinates belong to the painting. Touch and effects share its projection.

function lifePaint(a,time,alpha){
 let {pan,w,h,unit,key,geo,layout}=camera
 if(!geo||layout==='C')return
 focusBar()
 let t=g.slow?0:time/1000,X=u=>u*unit-pan,Y=v=>geo.top+v*geo.height
 let disc=(x,y,r,c)=>{a.fillStyle=c;a.beginPath();a.arc(x,y,r,0,Math.PI*2);a.fill()}
 a.save();a.beginPath();a.rect(0,0,w,h);a.clip();a.globalAlpha=alpha
 let lights={lift:[[.46,.46]],signing:[[.46,.46]],bureau:[[.46,.51]],quiet:[[.46,.5]],salon5:[[.285,.4],[.555,.2]],anna:[[.15,.42]],avenue:[[.402,.24]],town:[[.73,.49],[.89,.36]],ball:[[.06,.22]],fest:[[.827,.11],[.76,.36],[.91,.54]]}
 for(let [x,y] of lights[key]||[]){
 let r=unit*.078*(1+.07*Math.sin(t*3+x*11)+.04*Math.sin(t*7))
 let glow=a.createRadialGradient(X(x),Y(y),0,X(x),Y(y),r)
 glow.addColorStop(0,'#fff2b577');glow.addColorStop(.28,'#ffb5453c');glow.addColorStop(1,'#ffb25100')
 disc(X(x),Y(y),r,glow)
 }
 if(!g.slow&&['avenue','town','fest'].includes(key)){
 let rink=key==='fest',u=(t/(rink?9:19))%1
 let x=X(rink?.02+.32*u:.38+.143*u),y=Y((rink?.527:.67)-.064*u),s=geo.height*(rink?.20:.084)*(1-u*.26)
 let stride=Math.sin(t*(rink?3:6))
 a.save();a.globalAlpha=alpha*Math.min(1,u*7,(1-u)*7)*.81
 a.translate(x,y);a.scale(s,s);a.strokeStyle='#594337';a.lineCap='round'
 function limb(x,y,p,q,d){a.lineWidth=d;a.beginPath();a.moveTo(x,y);a.lineTo(p,q);a.stroke()}
 for(let j of [-1,1]){let dx=stride*j*.19;limb(0,-.38,dx,-.04-Math.max(0,dx)*.7,.076)}
 a.translate(.05*stride,-.02*stride);disc(0,-.88,.1,'#49362d')
 a.fillStyle=rink?'#52495b':'#635348';a.beginPath();a.moveTo(-.08,-.78);a.lineTo(.1,-.77);a.lineTo(.135,-.25);a.lineTo(-.16,-.29);a.closePath();a.fill()
 limb(.02,-.75,-.175,-.66,.065);limb(.03,-.7,stride*.25,-.49,.065);a.restore()
 }
 if(key==='fund'){
 for(let j=0;j<(g.checked||[]).length;j++){
 let x=X(.36+.067*(j%2)),y=Y(.757+.029*(j>>1))
 a.save();a.translate(x,y);a.scale(unit/1000,unit/1000)
 a.strokeStyle='#48301e';a.globalAlpha=alpha*.78;a.lineWidth=1.5
 a.beginPath();a.moveTo(-21,2);a.quadraticCurveTo(-3,-8,-16,4);a.bezierCurveTo(-8,-9,-18,8,2,-3);a.lineTo(-2,1);a.lineTo(19,-1);a.stroke()
 a.restore()
 }
 }
 if(key==='fest'){
 let type=shot.play?.id,last=(time-(shot.play?.at||0))/1000
 for(let j=0;j<Math.min(g.fun[1],5);j++){
 let x=X([.84,.93,.72,.89,.77][j]),y=Y([.39,.24,.53,.63,.24][j]),r=unit*.017
 a.strokeStyle='#926935';a.beginPath();a.moveTo(x,y-r*2);a.lineTo(x,y);a.stroke()
 disc(x,y,r,'#70452f');disc(x,y,r*.9,['#af3424','#d19939','#466474'][j%3]);disc(x-r*.31,y-r*.33,r*.24,'#ffe7a4')
 }
 if(type===0||type===undefined){
 let f=!shot.play?.run?0:g.slow?1:clamp(last/2.5),sp=45*f*(2-f),x=X(.465+.08*f+.033*Math.sin(sp*.32)*(1-f)),y=Y(.858+.017*Math.cos(sp*.44))
 let r=unit*.045
 a.save();a.translate(x,y);a.fillStyle='#65362450';a.beginPath();a.ellipse(0,0,r*.95,r*.2,0,0,7);a.fill()
 a.rotate(.18*Math.cos(sp*.34)+1.2*f**8);a.fillStyle='#933120';a.beginPath();a.moveTo(0,0);a.lineTo(-r,-r);a.quadraticCurveTo(0,-r*2,r,-r);a.fill()
 a.fillStyle='#463432';a.fillRect(-r*.1,-r*1.83,r*.2,r*.57)
 a.fillStyle='#edbd5b';a.beginPath();a.ellipse(0,-r,r,r*.18,0,0,7);a.fill();disc(.7*r*Math.sin(sp),-r*.95,.11*r,'#fff1c0');a.restore()
 }
 if(type===2&&shot.play.run){
 let f=g.slow?1:clamp(last/.73),x=X(.32-.15*f),y=Y(.87-.60*f-.28*Math.sin(f*Math.PI))
 disc(x,y,unit*(.047-.033*f),'#fffdf3');if(last>.72&&last<1.38&&!g.slow)for(let k=0;k<14;k++)disc(x+Math.cos(k*11)*(last-.7)*54,y+Math.sin(k*11)*(last-.7)*49+34*(last-.7)**2,2,'white')
 }
 }
 if(!g.hidden&&g.step&&g.step<9&&layout!=='F'&&!shot.play?.run){
 for(let {item,i,x,markY:y} of visible()){
 if(item[3]===undefined)continue
 let r=7.5+1.4*Math.sin(t*2.7+i)
 a.strokeStyle='#fff9df';a.lineWidth=1.5;a.shadowColor='#432311';a.shadowBlur=3
 a.beginPath();a.arc(x,y,r,0,7);a.stroke();disc(x,y,3,'#fff7dd')
 }
 }
 a.restore()
}

function holiday(i,run=false){
 let list=['Волчок','Ёлка','Каток'],moves=['Крутануть волчок','Повесить игрушку','Бросить снежок'],x=[.48,.825,.16][i]
 let intro='Алёшке Белову семь лет. Пока отец торгует на площади, мальчик заведует целым прилавком. На прилавке один волчок.'
 let ask=['А вы умеете так пустить, чтобы он на одном месте стоял? У меня он всё к отцу в лавку уходит.','Вы повыше повесьте, пожалуйста. Внизу мы с ребятами и сами достанем.','Вон дядя в шляпе. Он сам велел в него снежком бросить. Сказал, на коньках от чего угодно увернётся.'][i]
 let text=(!g.metBoy?intro:'У прилавка вас поджидает Алёшка Белов.')+say('Алёшка',ask)
 if(run){
 let n=++g.fun[i]
 text=[n%2?'Волчок прошёлся по доске и замер на самом краю. Алёшка тут же прикрыл ладонью щель между досками.'+say('Алёшка','У вас тоже убегает. Только вы его ловко останавливаете.'):'Алёшка не сводил глаз с волчка. Когда тот лёг на бок, мальчик озабоченно потрогал стол.'+say('Алёшка','Стол у нас, видно, с горки.'),
 'Вы повесили на ветку '+['красное яблоко','золотой орех','синий шар','ещё одно яблоко','последний орех'][Math.min(4,n-1)]+'. Алёшка отошёл на три шага и прищурился.'+say('Алёшка',n===5?'Теперь и с той стороны реки видно!':'А с той стороны улицы, думаете, видно?'),
 'Снежок задел поля шляпы. Господин придержал её и на ходу поклонился даме.'+say('Конькобежец',n%2?'Благодарю вас! Третий круг собираюсь поклониться жене. Боялся руку от шляпы отнять.':'Сударь, я уже раскланялся со всей роднёй!')][i]
 }
 g.metBoy=true;save()
 let again=()=>holiday(i,true),ready=i!==1||g.fun[1]<5
 let targets=ready?[spot(x,[.824,.39,.29][i],moves[i],again,.22)]:[]
 pageText('fest',x>.57?'L':'R',x,text+(ready?line(moves[i],'holiday('+i+',true)'):'')+line('Вернуться на площадь','render()'),targets,'Площадь · '+list[i])
 if(browser)shot.play={id:i,run,at:performance.now()}
}
