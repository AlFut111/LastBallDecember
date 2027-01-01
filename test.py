from playwright.sync_api import sync_playwright
from pathlib import Path
import shutil
Path('previews').mkdir(exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('google-chrome') or shutil.which('chromium'),args=['--no-sandbox'])
 for w,h in [(850,390),(1152,864)]:
  p=b.new_page(viewport=dict(width=w,height=h),has_touch=True);p.set_default_timeout(10000)
  errors=[]
  p.on("pageerror",lambda e: errors.append(str(e)))
  p.goto(Path('assets/index.html').resolve().as_uri())
  E=p.evaluate
  def snap(k):
   p.wait_for_function('!!camera')
   p.wait_for_timeout(1450)
   p.screenshot(path='previews/%d_%s.jpg'%(w,k),quality=85)
   assert E('story.scrollWidth<=story.clientWidth+2 && head.getBoundingClientRect().right<=innerWidth+2')
  def click(t):
   root=p.locator('#veil') if E('!!veil.innerHTML') else p
   root.locator('button').filter(has_text=__import__('re').compile('^'+__import__('re').escape(t)+'$')).first.click()
  def first():p.locator('main button').first.click()
  def goto(n):p.locator('main button[onclick="chapter('+str(n)+')"]').click()
  print(w,E('new Set(db.map(x=>x.name)).size'),errors,flush=True)
  snap('home')
  click('Начать расследование');snap('road');first();click('Сложить письмо и обдумать поручение');snap('pan')
  r=p.locator('#view').bounding_box();x=r['x']+.82*r['width'];y=r['y']+.4*r['height']
  p.mouse.move(x,y);p.mouse.down();p.mouse.move(x-r['width']*.52,y,steps=6);p.mouse.up()
  p.wait_for_function('camera.pan>60')
  goto(3);goto(4);goto(5);goto(6);snap('office');goto(7);goto(8);goto(9);snap('conversation')
  E('g.scale=1.45;apply()')
  goto(10 if w==850 else 11)
  E('g.scale=1;apply()')
  goto(12);first();click('Лев Климов');click('Заложить страницу Климова');assert E('g.pins.includes(0)')
  goto(14);first();click('Крупнее');assert p.locator('.press section').count()>=4
  click('К плану города');click('Площадь');first();click('Бал');goto(17);snap('dance');goto(18)
  for i in [3,0,2,1]:
   p.locator('main button[onclick="meet('+str(i)+')"]').click();first()
  assert E('g.checked.length===4')
  for i in [19,20,21,23,24,25,26,27,28]:goto(i)
  first();click('Убрать в папку')
  click('Совет');click('Послать записку');click('Ещё совет');click('Ещё совет');click('×')
  click('Книга');click('Все 20 000 записей');assert E('pages.children.length') in [80,120]
  p.fill('#query','Алешка');assert E("pages.textContent.includes('Алёшка')");click('×')
  click('План');click('Училище');click('Сразу на место');assert E('g.place===3')
  click('Портфель');click('Осмотреть рисунок целиком');click('Вернуть текст')
  E('g.rules=[[2,0],[3,1]];book()');assert E('db.filter(x=>!out(x)).length')==4
  E('g.rules.shift();save()');p.reload();assert E('g.place===3 && out(db.find(x=>x.d>0&&x.r===0))')
  E('ask(1);closePop()')
  for j in range(20):
   if not E('!!hints()'):break
   E('arrive(hints()[1])')
   idx=E('hints()[0]')
   p.locator('main button[onclick="read('+str(idx)+')"]').click()
   if p.locator('main button[onclick^="filePage"]').count():first()
   assert E('!!veil.innerHTML')
   click('Убрать в папку')
  E('compare(1,6);compare(7,8);accuse(1)');p.check('input[value="9"]');p.check('input[value="11"]');p.check('input[value="15"]');click('Предъявить доводы');assert E('g.step===8')
  E('accuse(1)');p.select_option('#why',index=1)
  for i in [9,15,11]:p.check('input[value="%s"]'%i)
  click('Предъявить доводы')
  for i in range(6):click('Дальше')
  print(w,errors,E('g.step'));assert E('g.step===15') and not errors
  p.close()
