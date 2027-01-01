// People have stable IDs even when the name is not yet known.
const persons=[
 [/Климов/,0],[/Руднев/,1],[/Вера|Соколова/,2],[/Анна|Пожилая дама/,3],[/Алёшка/,4],[/Пётр Иванович/,5],[/Дарья|Девушка/,6],[/Извозчик/,7],[/Дворник/,8],[/Швейцар/,9],[/Врач/,10],[/Пристав/,11],[/Посыльный/,12],[/Подмастерье|Наборщик/,13],[/Конькобежец/,14],[/Газетчик/,15],[/Гость|Лунёв/,16],[/Вахтёр/,17],[/Незнакомый бас/,18]
]
const extra=[
 ['Пётр Иванович',55,'старший чиновник'],['Лукина Дарья',19,'горничная'],['Извозчик',47,'извозчик'],['Дворник управы',51,'дворник'],['Швейцар',57,'при бальном зале'],['Врач',62,'земский врач'],['Пристав',41,'пристав'],['Посыльный',13,'при управе'],['Молодой наборщик',17,'в типографии'],['Конькобежец',39,'на катке'],['Продавец газет',12,'у управы'],['Приезжий',null,'гость города'],['Вахтёр',53,'в передней'],['Городской голова',54,'в управе']
]

function label(i){
 if(i===3&&g.ch===16&&!g.ann)return 'Дама с подносом'
 if(i===6&&!g.dar)return 'Девушка у двери'
 if(i>=20000&&i!==20009)return extra[i-20000+2][0]
 if(i===20009)return g.guest?'Константин Лунёв':'Гость с папкой'
 return db[i].name
}

function remember(i,kind,text,src){
 if(i==null)return
 let log=(g.voices??={})[i]??=[]
 if(!log.some(o=>o.text===text)){log.push({src,kind,text});save()}
}

function logVoices(root,place){
 if(!browser)return
 for(let tag of root.querySelectorAll('button[data-voice]')){
 let text=tag.nextElementSibling?.textContent
 if(text)remember(+tag.dataset.voice,'Слова',text,place)
 }
}

function say(n,s){
 let me=n==='Вы',id=persons.find(([r])=>r.test(n))?.[1]
 if(id>=7)id+=19993
 let color=['#6c4a24','#84412e','#81385b','#5b4473','#396047','#715029','#8a392c','#4f5078'][(id??0)%8]
 let words=s.replace(/^«(.+)»$/,'$1').replace(/^«(.+)»\.$/,'$1.')
 
 let title=me?'<b class="voice me">'+esc(g.name||'Сыщик')+' (вы)</b>':id==null?'<b class="voice">'+n+'</b>':'<button style="--ink:'+color+'" class="voice" data-voice="'+id+'" onclick="card('+id+')">'+n+'</button>'
 return title+'<p>'+words+'</p>'
}

function linked(text){
 let links=[[/Климов[ауы]?/g,0],[/Руднев[ауе]?/g,1],[/Соколов[ауы]/g,2],[/Веденеев[ауы]/g,3],[/Дарьи Лукиной/g,6],[/Лунёв[ауе]?/g,16]]
 for(let [r,i] of links)text=text.replace(r,n=>B(n,'card('+(i===16?20009:i)+')','linkname'))
 return text
}

function mark(i){return g.marks[i]??={l:0,n:'',e:[]}}

function known(){
 return [...new Set([...(g.ch>=12||g.step>=8?[0,1,2,3]:[]),...Object.keys(g.voices||{}).map(Number)])]
}

function pins(){
 let jumpLink=i=>line(label(i),'card('+i+')')
 pop('Книга имён',B('Все 20 000 записей','book()')+(g.step===8?B('Мои подозрения','sus()')+B('Исключения','rules()'):'')+note('Коснитесь имени, чтобы вернуться к записям. Закладки и ваши заметки сохраняются сами.')+'<h3>Мои закладки</h3>'+(g.pins.map(jumpLink).join('')||'Пока пусто.')+'<h3>Встречи и упоминания</h3>'+known().map(jumpLink).join('')+'<h3>По первой букве</h3>'+Array.from(new Set(all.map(x=>x.name[0]))).map(l=>B(l,'jump('+all.find(x=>x.name[0]===l).i+')')).join(''))
}
let insert=null

function card(i){
 if(browser&&veil.innerHTML&&!veil.querySelector('textarea[placeholder="Мои соображения"]')){
 let old=veil.firstElementChild,scroll=old?.scrollTop
 insert=()=>{veil.replaceChildren(old);old.scrollTop=scroll}
 }

 let x=db[i],m=mark(i),invest=g.step===8,history=g.voices?.[i]||[],intro=g.ch<13&&g.step===1
 let ref=label(i),direct=i<20000&&!intro&&ref===x.name
 let log=history.map(e=>'<p><small>'+esc(e.src)+'</small><br>'+esc(e.text)+'</p>').join('')
 let docs=g.e.filter(k=>[[],[],[1,16],[6],[0],[16],[3,16],[3,16],[],[1,2],[1,16],[0,1,2,3],[2],[0],[3],[13,1]][k]?.includes(i>=20000?i-19993:i))
 let excerpt=k=>'<details><summary>'+evidence[k][0]+'</summary><p>'+esc(evidence[k][1]).replaceAll('\n','<br>')+'</p></details>'
 let current=(g.voices?.[i]||[]).at(-1)
 pop(intro?'Записная книжка':'Книга имён · Мои записи','<h2>'+ref+'</h2>'+(direct?x.a+' · '+x.job+' · '+districts[x.d]+(has(4)?' · Дежурство · '+duties[x.r]:''):intro?'Заметка о встрече':i===20009?'Приезжий':i>=20000?'Запись о встрече':'Имя пока неизвестно')+
 '<p>'+B(g.pins.includes(i)?'Снять закладку':'Заложить','toggle(g.pins,'+i+');card('+i+')')+(!intro?B('К закладкам','pins()'):'')+(direct?B('На разворот','jump('+i+')'):'')+B('Вернуться','closePop()','on')+'</p>'+
 '<textarea rows="2" placeholder="Мои соображения" oninput="mark('+i+').n=this.value;save()">'+esc(m.n)+'</textarea>'+
 (current?'<details><summary>Из разговоров · '+history.length+'</summary>'+log+'</details>':'')+
 (docs.length?'<h3>Упоминания в деле</h3>'+docs.map(excerpt).join(''):'')+
 (invest&&i<20000?'<h3>Моя версия</h3><select onchange="mark('+i+').l=+this.value;save()">'+levels.map((l,k)=>'<option value="'+k+'" '+(m.l===k?'selected':'')+'>'+l+'</option>').join('')+'</select>'+B('Список','sus()')+B(g.cuts.includes(i)?'Стереть личную черту':'Вычеркнуть','toggle(g.cuts,'+i+');card('+i+')')+(g.rules.some(r=>test(x,r))?line('Исключён по группе. Проверить причины','rules()'):'')+B('Проверить версию','accuse('+i+')'):'')+
 (invest?'<h3>Прикреплено к записи</h3>'+(m.e.map(excerpt).join('')||'Пока пусто.')+'<details><summary>Выбрать материалы</summary>'+g.e.map(k=>line((m.e.includes(k)?'✓ ':'')+evidence[k][0],'toggle(mark('+i+').e,'+k+');card('+i+')')).join('')+'</details>':''))
}

const where=k=>['Дорога в Александровск','Городская управа','Канцелярия управы','Газетная лавка','Соборная площадь','Бальный зал','У малой гостиной','Малая гостиная'][k<=3?0:k<=5?1:k<=13?2:k===14?3:k===15?4:k<=22?5:k<=25?6:7]
const note=s=>'<div class="guide">'+s+'</div>',mind=s=>'<div class="think"><small>Мои мысли</small>'+s+'</div>',act=(t,k)=>line(t,'chapter('+k+')')
