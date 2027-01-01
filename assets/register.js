const districts=['Заречье','Посад','Слобода','Гора'],duties=['Нет','Сбор','Ужин','Гардероб','Оркестр'],jobs=['служащий','печатник','учительница','попечительница'],ages=[24,52,39,66]
let db=[],fam='Абрам Авде Агап Аксён Антон Архип Барсуков Баранов Бел Блинов Бобров Богдан Борис Быков Вавил Василь Гаврил Глеб Голуб Гончар Горшков Гром Гусев Давыд Демид Дроздов Егоров Ерш Захар Зимин Зотов Иван Игнат Ильин Карп Кисел Ковалёв Козлов Королёв Котов Крыл Кузнец Лапин Лебед Лис Макар Маслов Матве Мирон Мороз Назар Никит Орлов Осип Павл Петров Попов Прохор Ряб Савель Семён Серге Сидор Смирн Степан Тихон Увар Фёдор Фомин Фрол Харитон Цветк Черн Шаров Щукин Яковл'.split(' ').map(s=>/(ов|ев|ёв|ин)$/.test(s)?s:s+(/(ье|ве|ле|ге|де|ь)$/.test(s)?'ев':'ов'))
fam=[...new Set(fam.concat('Аверин Агафонов Алексеев Алёшин Анисимов Андреев Антипов Астахов Афанасьев Баженов Басов Беляев Бессонов Бирюков Благовещенов Блохин Бородин Брагин Булатов Вагин Ведерников Виноградов Вишняков Власов Воробьёв Воронцов Волков Воронин Высоцков Гаврилов Герасимов Глазов Головин Гордеев Горюнов Грачёв Григорьев Гуляев Данилов Давыдов Демьянов Денисов Дмитриев Дорофеев Дубов Дьяков Елисеев Ермаков Ерофеев Ефимов Жданов Жуков Журавлёв Зайцев Звягин Златов Зубов Игнатьев Исаев Калашников Калинин Каменев Карасёв Касаткин Кириллов Киреев Князев Козырев Колесников Колосов Комаров Кондратьев Константинов Копылов Корнилов Коробов Костин Краснов Круглов Кудрявцев Куликов Кутузов Лазарев Ларионов Левин Леонов Логинов Лопатин Лукин Львов Малышев Мартынов Матросов Медведев Мельников Мещеряков Михайлов Молчанов Муравьёв Мясников Наумов Некрасов Нестеров Николаев Новиков Носов Одинцов Панов Пахомов Пестов Платонов Поляков Потапов Пушкарёв Рогов Романов Рыбаков Сазонов Савин Селиванов Серебряков Скворцов Соловьёв Стрелков Суханов Тарасов Тимофеев Титов Трофимов Филиппов Хохлов Чистяков Шестаков Шилов Широков Щербаков Юдин Яковлев'.split(' ')))]
let first=['Иван Пётр Павел Фёдор Семён Григорий Савва Егор Лев Николай Илья Степан Борис Василий Алексей Михаил','Анна Мария Варвара Софья Вера Лидия Акулина Елена Евдокия Ольга Зоя Ксения Арина Дарья Наталья Анфиса'].map(s=>s.split(' ')),pat='Иван Петр Павл Фёдор Семён Степан Егорович Михайл Борис Архип Кузьмин Николаевич'.split(' ')
for(let i=0;i<20000;i++){let f=i%2,j=Math.floor(i/2),p=pat[(Math.floor(j/16/fam.length)+j%fam.length*7+Math.floor(j/fam.length)%16)%pat.length],a=2+(j*23+Math.floor(j/11)*7)%77,d=(j*31+Math.floor(j/7))%4,r=j%14<4?j%4+1:0;if(d===0&&r===1)r=3
let surname=fam[j%fam.length]+(f?'а':''),name=surname+' '+first[f][(Math.floor(j/fam.length)+j%fam.length)%16]+' '+(p.endsWith('ич')?p.replace(/ич$/,f?'на':'ич'):p+(f?'овна':'ович'))
let job=a<15?(f?'дочь купца':'сын мастера'):(f?['швея','учительница','кухарка','прачка']:['купец','писарь','столяр','печатник'])[j%4]
if(i<4){name=names[i].split(' ').reverse().join(' ');a=ages[i];job=jobs[i];d=0;r=1}
if(i===4){name='Белов Алёшка';d=0;a=7;job='сын купца';r=0}
if(i===5||i===6){[name,a,job]=extra[i-5];d=1;r=0;if(!a)a=49}
if(a<16)r=0
db.push({i,name,a,d,r,job,band:i===1?2:i<4?1:0})}
const norm=v=>v.toLowerCase().replaceAll('ё','е').replaceAll('ѣ','е').replaceAll('і','и').replaceAll('ъ','').trim()
let all=db.slice().sort((a,b)=>a.d-b.d||a.name.localeCompare(b.name,'ru')),q='',page=0,mode=0,only=false,pen=false
const test=(x,r)=>r[0]==0?x.a<r[1]:r[0]==1?x.a>r[1]:r[0]==2?x.d!=r[1]:r[0]==3?x.r!=r[1]:x.band!=r[1],out=x=>g.cuts.includes(x.i)||g.rules.some(r=>test(x,r))

function jump(i){pen=false;q='';only=false;page=Math.floor(all.indexOf(db[i])/capacity());book();if(browser)document.querySelector('#pages [onclick="person('+i+')"]')?.scrollIntoView({block:'center'})}

function capacity(){return mode===2?10:g.rows*g.cols*(mode===0?2:1)}

function book(){pop('Книга имён　·　20 000', '<input id="query" placeholder="Поиск по имени" size="14" value="'+esc(q)+'" oninput="q=this.value;page=0;refreshRegister()">'+B('Закладки','pins()')+(g.step===8?B('Исключения','rules()'):'')+B('Вид','formatBook()')+(g.step===8?B(pen?'✓ Карандаш':'Карандаш','pen=!pen;book()',pen?'on':'')+B(only?'Показать всех':'Оставшиеся','only=!only;page=0;book()'):'')+'<div id="nums"></div><div id="pages"></div>',true);refreshRegister()}

function refreshRegister(){let a=all.filter(x=>(!only||!out(x))&&(!q||norm(q).split(/ +/).every(t=>norm(x.name).includes(t)))),n=capacity(),count=Math.max(1,Math.ceil(a.length/n));page=Math.max(0,Math.min(page,count-1));$('nums').innerHTML=B('‹','page--;refreshRegister()')+' '+(page+1)+' / '+count+' '+B('›','page++;refreshRegister()')+'　'+a.length+' записей · '+(a[page*n]?districts[a[page*n].d]:'')+' '+(pen?' · коснитесь строки для зачёркивания':' · коснитесь имени для заметки')
let root=$('pages');root.style.gridTemplateColumns='repeat('+(mode===2?1:g.cols*(mode===0?2:1))+',minmax(0,1fr))';root.style.gridTemplateRows='repeat('+(mode===2?Math.min(a.length,10):g.rows)+',auto)';root.style.gridAutoFlow='column';root.style.fontSize=mode===2?'1em':'clamp(13px,'+Math.min(3.2,46/g.rows)+'vh,24px)';if(mode)root.style.background='none'

function fill(k){root.insertAdjacentHTML('beforeend',a.slice(k*n,k*n+n).map(x=>B(x.name+' <small>('+x.a+' · '+x.job+')</small>','person('+x.i+')',(out(x)?'cut ':'')+(known().includes(x.i)||g.pins.includes(x.i)?'lit':''))).join(''))}
root.innerHTML='';fill(page);let wrap=root.parentNode;wrap.onscroll=null;if(mode===2){root.style.display='flex';root.style.flexDirection='column';let k=page;function more(){if(k<count-1&&wrap.scrollHeight-wrap.scrollTop<wrap.clientHeight+150)fill(++k)}wrap.onscroll=more;more()}else root.style.display='grid'}

function toggle(arr,i){arr.includes(i)?arr.splice(arr.indexOf(i),1):arr.push(i);save()}

function person(i){if(pen){toggle(g.cuts,i);refreshRegister()}else card(i)}

function formatBook(){pop('Вид книги',['Разворот','Лист','Список по 10'].map((t,i)=>B(t,'mode='+i+';page=0;book()',mode===i?'on':'')).join('')+'<p>Столбцы <input type=range min=1 max=3 value="'+g.cols+'" oninput="g.cols=+this.value;page=0;save()"></p>Строки <input type=range min=5 max=20 value="'+g.rows+'" oninput="g.rows=+this.value;page=0;save()"><p>'+B('К книге','book()')+'</p>')}
let levels=['Без отметки','Требует внимания','Под подозрением','Главный подозреваемый']

function sus(){pop('Мои подозрения',B('К книге','book()')+B('К делу','dossier()')+'<p>Степень подозрения задаёте вы в записи жителя.</p>'+Object.keys(g.marks).filter(i=>g.marks[i].l).sort((a,b)=>g.marks[b].l-g.marks[a].l).map(i=>line(db[i].name+' · '+levels[g.marks[i].l],'card('+i+')')).join(''))}
const bands=['Не осмотрена','Целая','Оборвана'];let draft=[0,30]

function rules(){let options=['Младше','Старше','Все, кроме жителей части','Все, кроме дежурных указанной группы','Оставить по состоянию повязки'].slice(0,has(4)?(has(11)?5:4):3),k=draft[0],arr=k===2?districts:k===3?duties:bands,describe=([t,v])=>options[t]+' '+(t<2?v:(t===2?districts:t===3?duties:bands)[v]);pop('Основания исключения','<p>Выберите, кого вычеркнуть. Все решения можно отменить.</p><select onchange="draft=[+this.value,this.value<2?30:0];rules()">'+options.map((t,i)=>'<option value="'+i+'" '+(k===i?'selected':'')+'>'+t+'</option>').join('')+'</select>'+(k<2?'<input type=number min=1 max=100 value="'+draft[1]+'" oninput="draft[1]=+this.value;preview()">':'<select onchange="draft[1]=+this.value;preview()">'+arr.map((t,i)=>'<option value="'+i+'" '+(i===draft[1]?'selected':'')+'>'+t+'</option>').join('')+'</select>')+'<div id="preview"></div>'+B('К книге','page=0;book()')+'<hr>'+g.rules.map((r,j)=>line('Отменить · '+describe(r),'g.rules.splice('+j+',1);save();rules()')).join('')+B('Отменить личные зачёркивания ('+g.cuts.length+')','g.cuts=[];save();rules()'));preview()}

function preview(){let n=db.filter(x=>!out(x)&&test(x,draft)).length;$('preview').innerHTML=n?B('Вычеркнуть ещё '+n,'g.rules.push(draft.slice());save();rules()','on'):'Новых исключений нет'}
