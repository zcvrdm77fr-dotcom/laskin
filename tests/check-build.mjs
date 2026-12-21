import {readFile,access} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {routes} from '../src/catalog.ts'
const folder=process.argv[2]||'dist'
const pages=new Set(routes.map(x=>x.path)),titles=new Set(),descs=new Set()
let count=0
for(const {path} of routes){
 const html=await readFile(folder+path+'/index.html','utf8')
 const base=html.match(/data-base="([^"]*)"/)[1]
 const title=html.match(/<title>(.+?)<\/title>/)[1]
 const desc=html.match(/name="description" content="([^"]+)"/)[1]
 assert.ok(!titles.has(title)&&!descs.has(desc),path)
 titles.add(title);descs.add(desc)
 const schema=JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])
 assert.equal(schema['@graph'][0]['@type'],'BreadcrumbList')
 for(const [,href] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)){
  assert.ok(href.startsWith(base+'/'),href)
  const target=href.slice(base.length).split(/[?#]/)[0]
  if(!pages.has(target))await access(folder+target)
  count++
 }
}
console.log(folder, pages.size,'sivua ja',count,'sisäistä linkkiä tai resurssia tarkistettu.')
