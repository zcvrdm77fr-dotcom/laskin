import test from 'node:test'
import assert from 'node:assert/strict'
import {routes,start,route,engines,init,url} from '../src/catalog.ts'
import {normalize,restore,link,budgetUrl,budgetQuery,numeric} from '../src/state.ts'
import {update} from '../src/update.ts'
import {car,carState} from '../src/engine/car.ts'
import {pc,pcState} from '../src/engine/pc.ts'
import {living,livingState} from '../src/engine/living.ts'
import {licence,licenceState} from '../src/engine/licence.ts'
import {salary,salaryState,needed} from '../src/engine/salary.ts'
import {deviceState,power,powerState} from '../src/engine/power.ts'
import {budget,settings,example} from '../src/engine/budget.ts'
import {total} from '../src/engine/common.ts'
import {page} from '../src/ui/page.ts'
import {comparison,receipt} from '../src/ui/results.ts'
import {fmt} from '../src/ui/base.ts'
const close=(a:number,b:number)=>assert.ok(Math.abs(a-b)<.00001,a+' ≠ '+b)
const query=(p:string)=>new URL(p,'https://paljonko.fi').searchParams

test('Jokainen reitti rakentuu, ja linkki palauttaa laskelman',()=>{
 assert.equal(new Set(routes.map(r=>r.path)).size,routes.length)
 for(const r of routes){
  const html=page(r)
  assert.equal(html.split('<h1>').length,2)
  assert.doesNotMatch(html,/NaN|undefined|Infinity/)
  if(!engines[r.i])continue
  const s=start(r),x=engines[r.i](s)
  assert.ok(Number.isFinite(x.value)&&x.value>0,r.path)
  const restored=restore(route(url(r.i)),query(link(r.i,s)))
  assert.deepEqual(restored,s,r.path)
  close(total(x.rows),r.i===4?x.gross-x.value:x.value)
 }
})
test('Desimaalit ja tuhaterotin',()=>{
 close(numeric('1 234,5'),1234.5);close(numeric(' 1 234.5 '),1234.5);assert.equal(fmt(1234.5,1),'1 234,5')
})
test('Tyhjät ja virheelliset syötteet eivät riko näkymiä',()=>{
 for(let i=0;i<6;i++)for(const raw of ['','-99','9999999','abc','Infinity','0']){
  const base=init[i](),q=new URLSearchParams(Object.keys(base).map(k=>[k,raw]))
  const s=restore(route(url(i)),q),x=engines[i](s)
  assert.ok(Number.isFinite(x.value))
  assert.doesNotMatch(receipt(i,s,x)+comparison(i,s,x),/NaN|Infinity|undefined/)
 }
})
test('Rahoitus ei lisää lyhennystä auton kuluihin',()=>{
 const s={...carState(),price:20000,loss:10,years:2,months:24,interest:0,finance:true,down:0,admin:0,balloon:8000}
 const x=car(s)
 close(x.residual,16200);close(x.payment,500);close(x.loss,3800/24)
 close(x.value,car({...s,finance:false}).value)
 close(x.value-car({...s,include:false}).value,x.loss)
 const loan=car({...s,interest:6,balloon:0,years:1})
 assert.ok(loan.balance>10000&&loan.balance<11000)
})
test('Lataushybridin sähkö ja polttoaine painotetaan ajomatkalla',()=>{
 const x=car({...carState(4),km:12000,kwh:20,litres:5,ev:50,share:50,home:10,public:30,fuel:2})
 close(total(x.groups[1]),70)
})
test('Koneen myyntitavat ja eri hintatasot',()=>{
 const s=pcState(),x=pc(s)
 close(x.value,pc({...s,parts:true}).value*.92)
 assert.ok(x.ask>x.value&&x.fast<x.value)
 assert.ok(x.compatible);assert.ok(!pc({...s,platform:0}).compatible)
})
test('Vuokra, omistaminen ja palkkatavoite',()=>{
 const s=livingState(0),x=living(s),wage=needed(x.value,0)
 assert.ok(x.value>living(livingState(3)).value)
 assert.ok(salary({...salaryState(),gross:wage}).value>=x.value)
 assert.ok(salary({...salaryState(),gross:wage-1}).value<x.value)
 close(living({...s,own:true,fee:300,loan:530}).value,x.value)
})
test('B-kortin maksut ja uusinnat huomioidaan myös opetusluvalla',()=>{
 const s=licenceState()
 close(licence(s).fees,28+46+110)
 close(licence({...s,private:true,reTheory:2,reExam:1}).fees,28+29+3*46+2*110)
 close(licence({...s,first:false}).value,licence(s).value-s.eas)
 close(licence(licenceState(0,1)).fees,28+46+36)
})
test('Palkka toimii kuukausi- ja vuosisyötöllä, verotus kiristyy tulojen kasvaessa',()=>{
 const s={...salaryState(),gross:4000}
 const x=salary(s),low=salary({...s,gross:2000})
 close(x.value,salary({...s,annual:true,gross:48000}).value)
 close(salary({...s,gross:0}).value,0)
 close(x.rows[6][1],292);close(x.rows[7][1],35.6)
 assert.ok(x.value>low.value&&x.value<2*low.value&&x.value>2700&&x.value<3200)
 assert.ok(salary({...s,household:500}).value>x.value)
})
test('Sähkön siirto, vero ja perusmaksut lisätään kerran',()=>{
 const s={...powerState(16),fixed:8,transfer:5,tax:3,fees:true,base:4,network:6}
 s.items[0].power=1000;s.items[0].hours=1
 close(power(s).value,365*.16+120)
 close(power({...s,grid:false}).value,365*.08+48)
 s.items.push(deviceState(2))
 close(power({...s,basket:true}).value,(365+230)*.16+120)
})
test('Jako palauttaa muokatun laitekorin ja budjetin aikarajan',()=>{
 const states=example(),opts={...settings,months:4}
 states[5].items[0].power=525
 states[5].items.push({...deviceState(16),name:'Sähkö & lämpö',hours:1.75})
 const q=query(budgetUrl(states,opts))
 assert.deepEqual(budgetQuery(q),states);assert.deepEqual(normalize(6,JSON.parse(q.get('valinnat')!),settings),opts)
})
test('Budjetti korvaa päällekkäiset sähkö- ja automenot',()=>{
 const x=example(),h=x[2],r=budget(x,settings)
 close(r.rows[0][1],living(h).value-h.bus-h.power-h.base)
 const bill=licenceState()
 const goal=budget({...x,3:bill},{...settings,months:4})
 close(r.annual-goal.annual,licence(bill).value)
})
test('Omat muutokset säilyvät myös nollilla',()=>{
 const s=update(0,carState(),'loss',0);update(0,s,'year',2010);close(s.loss,0)
 const p=update(4,salaryState(),'age',0);close(p.unemployment,0)
 const e=update(5,powerState(),'device.id',8);close(e.items[0].frequency,250)
})
