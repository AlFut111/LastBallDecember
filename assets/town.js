// Every object uses the same prerequisite as its text action.

function roomNodes(i,n){
 const witness=(x,y)=>spot(x,y,'Спросить об алиби',()=>ask(n),.20)
 const trace=(x,y,j,title,r)=>spot(x,y,title,()=>read(j),r)
 switch(i){
 case 0:return funSpots()
 case 1:return [trace(.122,.36,0,'Окно'),trace(.46,.725,1,'Пол под столом',.17),trace(.86,.34,3,'Дарья',.22),trace(.32,.54,0,'Стол')]
 case 2:return [trace(.19,.35,8,'Подшивка газет'),witness(.46,.39),trace(.72,.67,5,'Пробный лист')]
 case 3:return [witness(.28,.2),spot(.295,.71,'Миска',()=>side(2)),trace(.63,.48,12,'Записка учительницы')]
 case 4:return [spot(.435,.45,'За окном',memory),witness(.715,.18),has(1)?trace(.723,.57,6,'Бумаги Анны'):spot(.73,.56,'Спросить о письмах',memory)]
 case 5:return [has(3)?trace(.36,.54,4,'Ведомость'):spot(.36,.55,'Спросить о книге',()=>side(0)),witness(.32,.19),spot(.817,.25,'Пётр Иванович',()=>card(5))]
 }
}

function spoken(n,scene){
 let m=scene.match(/^(.*?)«(.+)»[.]?(.*)$/)
 return !m?scene:m[1]+say(n,m[2]+(/[.?!…]$/.test(m[2])?'':'.'))+m[3]
}

function roomArt(i){return ['fest','salon5','print','school','anna','office'][i]}

function hintRecord(n){
 let who=g.name&&g.name!=='Сыщик'?esc(g.name):'Друг мой'
 return '<i>'+who+',</i><p>'+['начните с одного вопроса.','подскажу, куда заглянуть.','вот что я сделал бы на вашем месте.'][n-1]+'</p>'
}


function room(){
 if(g.place===1)g.dar=true
 let i=g.place,n=portrait[i]
 let opt=(id,t,req=true)=>req?line((has(id)?'✓ ':'')+t,'read('+id+')'):''
 let desc=[
 'На катке ещё горят фонари. На несколько минут можно отложить дело.',
 'Слева от стола распахнуто окно. Справа, у двери в буфетную, стоит девушка, которая позвала врача.'+say('Дарья Лукина','Я горничная здесь. Мне уйти или вы у меня тоже будете спрашивать?'),
 'Руднев снимает с верёвки влажный оттиск. Замечает вас и вешает обратно, печатью к стене.'+say('Яков Руднев','Вы дверь прикройте. Бумага сырая, на холоде коробится. Прислали за альбомом?'),
 'Вера расставляет миски. Одну, с отбитым краем, отставляет себе.'+say('Вера Соколова','Знаете, о чём меня первым делом спросил Костя? Всё ли ещё у нас дают на завтрак пшённую кашу. Я сказала, что теперь овсяную. Он очень серьёзно спросил, кто же на это согласился.'),
 'Анна снимает с очков тонкую нитку.'+say('Анна Веденеева','Я уж и забыла, что он всегда так говорит. Пять минут. В последний раз я его после этих пяти минут двадцать лет не видела.'),
 say('Лев Климов','Пётр Иванович остался за меня дежурить. Велел идти спать. Я уж и лёг. А тут за мной прислали.')][i]
 let controls=[
 line('Бросить снежок у катка','holiday(2)')+line('Раскрутить волчок','holiday(0)')+line('Украсить ёлку','holiday(1)'),
 opt(3,'Спросить Дарью, что она видела')+opt(1,'Проверить пол под столом')+opt(2,'Искать документы в карманах гостя')+opt(0,'Свериться с записью об осмотре')+opt(11,'Сверить повязки с лоскутом',has(4)&&has(3)),
 opt(5,'Взглянуть на пробный лист')+opt(8,'Попросить подшивку «Вестей»')+opt(10,'Сверить оттиск с рукописью Лунёва',has(5)&&has(9)&&has(2))+opt(15,'Проверить слова Руднева у наборщика',g.asks.includes(1)),
 opt(9,'Проверить в училище цифры из альбома',has(5))+opt(12,'Спросить, зачем задержали печать')+line('Что сталось с завтраками?','side(2)'),
 opt(6,'Показать план проезда',has(1))+line('Когда вы видели Лунёва в последний раз?','memory()')+opt(7,'Показать оттиск портрета',has(5)&&has(6)),
 opt(4,'Сверить слова Дарьи с ведомостью',has(3))+opt(8,'Сверить старые записи')+opt(13,'Уточнить время у вахтёра',g.asks.includes(0))][i]
 let actions=roomNodes(i,n)
 pageText(roomArt(i),['R','L','L','R','L','R'][i],n<0?(i===0?.45:.60):viewsX[n],desc+note(currentTask())+controls+(n>=0?line('Где вы были в одиннадцать?','ask('+n+')')+(n===2?'':line(['О книге','О газетной поправке','','О двух стаканах'][n],'side('+n+')')):'')+line('Выбрать место на плане','map()'),actions,sites[i])
}

function read(i){
 let fresh=!has(i);gain(i)
 if(fresh&&[3,4,5,6,7,9,12,15].includes(i)){
 let j=[3,4,5,6,7,9,12,15].indexOf(i),name=['Дарья Лукина','Лев Климов','Наборщик','Анна Веденеева','Анна Веденеева','Вера Соколова','Вера Соколова','Подмастерье'][j]
 interlude(name,spoken(name,moments[i]),['salon5','office','print','anna','anna','school','school','print'][j],[.855,.31,.52,.7,.7,.26,.26,.5][j],line('Прочесть запись в деле','filePage('+i+')'))
 return
 }
 filePage(i)
}

function filePage(i){
 render()
 let help=i===0?note('Первая запись уже в папке «Дело». Там можно перечитать улики, сопоставить две из них и записать свою версию. Коснитесь девушки у дверей. Она позвала доктора. Если понадобится помощь, нажмите «Совет».'):i===3?note('В «Деле» можно выбрать две записи и сопоставить их. С чего бы вы начали?')+line('Попробовать сопоставить','compare(3)'):i===4?line('Как исключать группы в книге','teachRules()'):''
 pop('Материалы дела　·　'+g.e.length,ev(i)+help+B('Убрать в папку','closePop()')+B('Сопоставить','compare('+i+')')+B('Все материалы','dossier()'))
}

function ask(i){
 insert=null
 if(!g.asks.includes(i))g.asks.push(i);g.place=locations[i];if(!g.seen.includes(g.place))g.seen.push(g.place);save()
 let follow=['Расспросить вахтёра','Найти наборщика','Проверить записку учительницы','Уточнить у извозчика'][i]
 let next=['arrive(5);read(13)','arrive(2);read(15)','arrive(3);read(12)','arrive(4);read(14)'][i]
 interlude(names[i],say('Вы','Где вы были, когда пробило одиннадцать?')+say(names[i],replies[i]),actors[i],viewsX[i],line(follow,next)+line('К другим показаниям','alibis()'))
}

function memory(){interlude(names[3],say(names[3],'Я и окликнула. Он прихрамывает с тех пор, как уронил себе на ногу первую нашу кастрюлю. Девять лет я её берегла, потом дно вывалилось. А вот письма все целы. Хотите посмотреть? Принесите из типографии его рисунок и найдите, кого ещё он ждал к утру.'),'anna',.71)}

function paper(first=false){
 let [mast,lead,local,wish]=news.split('<hr>')
 let issue=mast+'<hr>'+lead+'<hr><div class="columns">'+local.replaceAll('<b>','</section><section><b>').slice(10)+'</section><section><b>На льду</b><p>Сегодня каток освещён до полуночи. Сопровождающим детей вход бесплатный. Взрослых без детей просят не выдавать себя за сопровождающих.</p></section><section><hr>'+wish+'</section></div>'
 pop('Вечерний выпуск　·　'+B('Крупнее','this.closest(&quot;article&quot;).style.fontSize=this.textContent===&quot;Крупнее&quot;?&quot;1.28em&quot;:&quot;1em&quot;;this.textContent=this.textContent===&quot;Крупнее&quot;?&quot;Обычный размер&quot;:&quot;Крупнее&quot;'),issue+(first?B('К плану города','cityPlan()','on'):B('Сложить газету','closePop()')))
 if(typeof window!=='undefined')veil.firstElementChild.className='press'
}

function profiles(){pop('Локальные сохранения',[0,1,2].map(i=>line((i+1)+'　'+esc(JSON.parse(localStorage.getItem('december05'+i)||'{}').name||'Свободно'),'closePop();load('+i+');sound()')).join(''))}

function highlights(){g.hidden=!g.hidden;save();requestPaint();settings()}

function settings(){pop('Предпочтения','<h2>За письменным столом</h2>Музыка <input type=range min=0 max=1 step=.01 value="'+g.vol+'" oninput="g.vol=+this.value;apply();sound();save()"><p>Текст <input type=range min=.85 max=1.45 step=.05 value="'+g.scale+'" oninput="g.scale=+this.value;apply();save()"></p>'+B(g.fx?'Шорох бумаги включён':'Включить шорох','g.fx=!g.fx;save();settings()')+B(g.slow?'Включить движение':'Убрать движение','g.slow=!g.slow;apply();save();initArt();settings()')+line(g.hidden?'Показать метки на рисунке':'Скрыть метки на рисунке','highlights()')+note('Без меток предметы тоже откликаются на касание. Все важные действия доступны и в тексте.')+'<hr>'+line('Профили · '+esc(g.name||'Новое дело'),'profiles()')+line('Начать заново','resetAsk()')+'<small>Живой Александровск · 0.5. Город и события игры вымышлены. Записи хранятся на устройстве.</small>')}

function resetAsk(){pop('Стереть текущее прохождение?',B('Сохранить','closePop()')+B('Стереть этот профиль','localStorage.removeItem("december05"+slot);closePop();load(slot)'.replaceAll('"',"'")))}
