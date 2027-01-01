const fs=require('fs'),vm=require('vm'),assert=require('assert')
const test=fs.readFileSync('verify.cjs','utf8')
let code=test.slice(0,test.indexOf('console.log(new Set'))+`
function orders(list){return list.length?list.flatMap(x=>orders(list.filter(a=>x!==a)).map(t=>[x,...t])):[[]]}
let count=0
for(let route of orders([0,1,2,3])){
 g.past=[];g.checked=[];g.ch=0;g.step=0
 chapter(1);order();chapter(2);chapter(3);driver(count%3)
 assert.equal(g.ch,4)
 for(let n of [5,6,7,8,9,count%2?10:11,12]) chapter(n)
 register();registerEntry(0)
 for(let n of [13,14,15,16,17,18])chapter(n)
 for(let i of route){meet(i);signFor(i);signFor(i)}
 assert.equal(g.checked.length,4)
 for(let n of [19,20,21,23,24,25,26,27,28])chapter(n)
 count++
}
console.log(count,'orders checked')
beginCase()
for(let id=20000;id<=20011;id++){card(id);assert(veil.innerHTML.includes(label(id)))}
for(let i=0;i<4;i++){ask(i);accuse(i);assert.equal(g.step,8)}
for(let i of [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15])read(i)
for(let [x,y] of pairs)compare(x,y)
let attempts=0,passed=0
save()
for(let a=0;a<14;a++)for(let b=a+1;b<15;b++)for(let c=b+1;c<16;c++){
 for(let id=0;id<4;id++)for(let motive=0;motive<3;motive++){
 g.step=8;why.selectedIndex=motive
 veil.querySelectorAll=()=>[a,b,c].map(value=>({value}))
 judge(id)
 let success=g.step===9
 if(success)passed++
 assert.equal(success,id===1&&motive===1&&[9,10].includes(a)&&b===11&&c===15)
 attempts++
 }
}
console.log(attempts,'combinations checked,',passed,'valid combinations')
`+'\x60,obj)'
eval(code)
