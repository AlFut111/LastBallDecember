const fs=require('fs'),vm=require('vm'),assert=require('assert')
let html=fs.readFileSync('assets/index.html','utf8')
const scripts=[...html.matchAll(/<script src="([a-z]+\.js)"><\/script>/g)].map(([,p])=>fs.readFileSync('assets/'+p,'utf8'))
let el=()=>({style:{},parentNode:{},volume:0,innerHTML:'',insertAdjacentHTML(_,s){this.innerHTML+=s},querySelectorAll(){return [11,9,15].map(value=>({value}))}})
let obj={assert,console,document:{body:el(),getElementById(s){return obj[s]??=el()},addEventListener(){}},innerWidth:850,innerHeight:390,setInterval(){},clearTimeout(){},localStorage:{getItem(k){return this[k]},setItem(k,v){this[k]=v}}}
for(let n of 'story nav veil music art face why'.split(' '))obj[n]=el()
vm.runInNewContext((scripts.length?scripts.join('\n'):html.split('<script>')[1].split('</script>')[0])+`
console.log(new Set(db.map(x=>x.name)).size)
for(let i=1;i<=7;i++)step(i)
gain(0);step(8);book();assert.equal($('pages').innerHTML.split('</button>').length,81)
g.rules=[[2,0],[3,1]];assert.equal(db.filter(x=>!out(x)).length,4);g.rules.shift();save();load(0);assert(out(db.find(x=>x.d>0&&x.r===0)))
ask(1)
while(hints()){let a=hints();arrive(a[1]);assert(story.innerHTML.includes('read('+a[0]+')'));read(a[0])}
assert.equal(db.filter(x=>x.d===0&&x.r===1&&x.band===2).length,1)
compare(1,6);compare(7,8);assert.equal(g.facts.length,2);accuse(1);why.selectedIndex=0;judge(1);assert.equal(g.step,8);why.selectedIndex=1;judge(1);assert.equal(g.step,9);for(let i=10;i<=15;i++)step(i)
console.log("Pass")
`,obj)
