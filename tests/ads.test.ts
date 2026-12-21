import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {directoryUrl} from '../src/ui/base.ts'
const source=readFileSync('public/adsense.js','utf8')
function setup(search='',embedded=false){
 const ad={dataset:{adClient:'ca-pub-7506133239289138'},parentElement:{hidden:true}}
 const scripts:any[]=[]
 const document={querySelector:()=>ad,createElement:()=>({}),head:{appendChild:(tag:any)=>scripts.push(tag)}}
 let send:any
 const window:any={self:1,top:embedded?2:1,__tcfapi:(command:string,version:number,listener:any)=>{
  assert.equal(command,'addEventListener');assert.equal(version,2);send=listener
 }}
 runInNewContext(source,{window,location:{search,hash:''},document})
 window.googlefc?.callbackQueue[0].CONSENT_API_READY()
 return {window,ad,scripts,send}
}
test('Yksityiset laskelmat ja upotukset eivät lataa mainosverkkoa',()=>{
 for(const t of [setup('?gross=4500'),setup('',true)]){
  assert.equal(t.scripts.length,0)
  assert.ok(t.ad.parentElement.hidden)
 }
})
test('AdSense odottaa suostumusta ja pyytää sivulle korkeintaan yhden mainoksen',()=>{
 const {window,ad,send,scripts}=setup()
 assert.equal(scripts.length,1)
 assert.equal(scripts[0].src,'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7506133239289138')
 const answer={gdprApplies:true,eventStatus:'useractioncomplete',purpose:{consents:{1:true}},vendor:{consents:{755:true}}}
 for(const response of [null,{}, {...answer,purpose:{}},{...answer,vendor:{}},{...answer,eventStatus:'cmpuishown'}])send(response,true)
 send(answer,false)
 assert.equal(window.adsbygoogle,undefined)
 assert.ok(ad.parentElement.hidden)
 send(answer,true);send(answer,true)
 assert.equal(window.adsbygoogle.length,1)
 assert.equal(ad.parentElement.hidden,false)
})
test('Hakemisto-osoitteissa säilyvät ankkurit ja kyselyt',()=>{
 assert.equal(directoryUrl('/'),'/')
 assert.equal(directoryUrl('/autot#vertailu'),'/autot/#vertailu')
 assert.equal(directoryUrl('/palkat?gross=3500'),'/palkat/?gross=3500')
 assert.equal(directoryUrl('/asuminen/turku/'),'/asuminen/turku/')
 assert.equal(directoryUrl('/sitemap.xml'),'/sitemap.xml')
})
