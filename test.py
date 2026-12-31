from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
 for w,h in [(850,390),(1152,864)]:
  p=b.new_page(viewport=dict(width=w,height=h));p.set_default_timeout(7000)
  errors=[]
  p.on("pageerror",lambda e: errors.append(str(e)))
  p.goto(Path('assets/index.html').resolve().as_uri())
  E=p.evaluate
  print(errors,E('db.length'),E('new Set(db.map(x=>x.name)).size'))
  p.wait_for_timeout(1750);p.screenshot(path='/tmp/home%d.png'%w)
  def click(t):p.get_by_text(t,exact=True).first.click()
  click('Начать расследование')
  click('Расспросить извозчика');click('Вернуться');click('Скрыть текст');click('Вернуть текст')
  for i in range(8):p.locator('main button').first.click()
  click('Крупнее');assert p.locator('.press section').count()>=4
  click('Отправиться на бал')
  for i in range(10):p.locator('main button').first.click()
  E('map()');click('Училище');click('Сразу на место');assert E('g.place===3');E('arrive(1)')
  E('book()');print(E('pages.children.length'))
  E('g.rules=[[2,0],[3,1]];book()');assert E('db.filter(x=>!out(x)).length')==4
  E('g.rules.shift();save()');p.reload();assert E('out(db.find(x=>x.d>0&&x.r===0))')
  E('ask(1);closePop()')
  for j in range(20):
   if not E('!!hints()'):break
   E('arrive(hints()[1])')
   try:p.locator('main button[onclick="read('+str(E('hints()[0]'))+')"]').click()
   except:print(E('hints()'),errors);raise
   E('closePop()')
  E('compare(1,6);compare(7,8);accuse(1)');p.check('input[value="9"]');p.check('input[value="11"]');p.check('input[value="15"]');click('Предъявить доводы');assert E('g.step===8')
  E('accuse(1)');p.select_option('#why',index=1)
  for i in [9,15,11]:p.check('input[value="%s"]'%i)
  click('Предъявить доводы')
  for i in range(6):click('Дальше')
  print(errors,E('g.step'));assert E('g.step===15') and not errors
  p.close()
