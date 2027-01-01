const $=id=>document.getElementById(id),B=(t,a,c='')=>'<button class="'+c+'" onclick="'+a+'">'+t+'</button>',line=(t,a)=>B(t,a,'line'),esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),pos=i=>(i%2?'100%':'0')+' '+(i>1?'100%':'0')
let slot=0,g,ac,frame=0,scene='',timer,origin=0,here=0,previous=null

function load(i){slot=i;page=0;mode=0;only=false;q="";pen=false;draft=[0,30];g=JSON.parse(localStorage.getItem('december05'+i)||'null')||{name:'',step:0,e:[],place:0,seen:[0],cuts:[],rules:[],marks:{},pins:[],cols:innerWidth>=1000?3:2,rows:20,vol:.23,fx:true,scale:1,fun:[0,0,0],asks:[],attempts:0};apply();render()}

function save(){localStorage.setItem('december05'+slot,JSON.stringify(g))}

function apply(){music.volume=g.vol;document.body.className=g.slow?'quiet':'';document.body.style.zoom='';story.style.fontSize=g.scale+'em'}

function sound(){if(g.vol)music.play().catch(()=>{});else music.pause()}

function scratch(){if(!g.fx)return;try{ac=ac||new AudioContext();ac.resume();let d=ac.createBuffer(1,6000,44100),s=ac.createBufferSource(),f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=2700;let a=d.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()-.5)*.09*Math.sin(Math.PI*i/6000);s.buffer=d;s.connect(f);f.connect(ac.destination);s.start()}catch{}}
document.addEventListener('click',e=>{if(e.target.closest('button'))scratch()},true)
let flakes=Array.from({length:94},()=>[Math.random(),Math.random(),Math.random()+.3])

function closePop(){
 clearTimeout(timer)
 if(insert){let back=insert;insert=null;back();return}
 veil.innerHTML=''
}

function pop(title,html,wide=false){
 if(browser&&(!veil.innerHTML||!html.includes('Мои соображения')))insert=null
 veil.innerHTML='<article class="'+(wide?'wide':/Материалы дела|Записка|Заметка Климова|Письмо наставника/.test(title)?'memo':/Письмо|поручение|Листок/.test(title)?'sheet':'')+'"><header><small>'+title+'</small>'+B('×','closePop()')+'</header>'+html+'</article>';logVoices(veil,title)}

function step(n){insert=null;closePop();g.step=n;save();render()}
const names=['Лев Климов','Яков Руднев','Вера Соколова','Анна Веденеева'],sites=['Соборная площадь','Малая гостиная','Типография','Училище','Дом Анны','Управа'],locations=[5,2,3,4],portrait=[-1,-1,1,2,3,0]
const news='<center><small>№ 104　✦　31 декабря　✦　Пять копеек</small><h2>Александровские вести</h2><hr><b>К приезду Государя Императора</b></center><p>Завтра в полдень ожидается прибытие императорского поезда. На Соборной площади состоится открытие памятника К. Ракитину. Депутация от города поднесёт Государю альбом с отчётом о двадцатилетней деятельности зимних столовых.</p><hr><b>Городская хроника</b><p>Комитет зимних столовых открывает сбор на детскую больницу. Первые пожертвования примут сегодня на балу. Гостей просят передавать деньги только четырём дежурным с белыми повязками. За ужином казначей объявит собранную сумму.</p><b>От редакции</b><p>Вчера по недосмотру редакции было напечатано, что городской голова будет петь в детском хоре. Следует читать «будет присутствовать при пении». Приносим извинения городскому голове, равно и хору.</p><b>Частные объявления</b><p>Потеряна калоша, правая. Левую, найденную вчера у катка, прошу за мою не принимать. П. Л.</p><hr><center>К Новому году</center><blockquote>Если вспомните нынче человека, который сделал вам добро, напишите ему хоть два слова. Вы и не подозреваете, как он обрадуется.<br>К. Ракитин</blockquote><small>Из рождественского выпуска двадцатилетней давности</small>'
