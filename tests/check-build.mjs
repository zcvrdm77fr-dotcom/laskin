import {readFile,access} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {routes} from '../src/catalog.ts'
import {directoryUrl} from '../src/ui/base.ts'
const folder=process.argv[2]||'dist'
const pages=new Set(routes.map(x=>directoryUrl(x.path))),titles=new Set(),descs=new Set()
const sitemap=await readFile(folder+'/sitemap.xml','utf8')
const urls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1])
const origin=process.env.SITE_URL||(folder==='docs'?'https://zcvrdm77fr-dotcom.github.io/laskin/':'https://paljonko.fi/')
const root=origin.replace(/\/$/,'')
const production=root==='https://zcvrdm77fr-dotcom.github.io/laskin'
assert.deepEqual(urls,[...pages].map(p=>root+p))
assert.equal(new Set(urls).size,routes.length)
assert.deepEqual((await readFile(folder+'/sitemap.txt','utf8')).trim().split('\n'),urls)
if(production){
 assert.equal((await readFile(folder+'/ads.txt','utf8')).trim(),'google.com, pub-7506133239289138, DIRECT, f08c47fec0942fa0')
}
let count=0,slots=0
const links=new Map()
for(const {path,i} of routes){
 const html=await readFile(folder+path+'/index.html','utf8')
 const base=html.match(/data-base="([^"]*)"/)[1]
 const title=html.match(/<title>(.+?)<\/title>/)[1]
 const desc=html.match(/name="description" content="([^"]+)"/)[1]
 assert.ok(!titles.has(title)&&!descs.has(desc),path)
 titles.add(title);descs.add(desc)
 const key=directoryUrl(path),canonical=root+key
 assert.equal(html.match(/rel="canonical" href="([^"]+)"/)[1],canonical)
 assert.ok(html.includes('property="og:url" content="'+canonical+'"'))
 assert.ok(!html.includes('noindex')&&!html.includes('Esimerkki mainospaikasta'))
 assert.equal(html.includes('name="google-site-verification"'),production&&i===-1)
 const ads=production&&i>=-1&&i<=5
 assert.equal(html.includes('/adsense.js'),ads)
 assert.equal(html.includes('google-adsense-account'),production)
 assert.equal((html.match(/data-ad-slot="3784374205"/g)||[]).length,Number(ads))
 if(ads)slots++
 const schema=JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])
 const crumbs=schema['@graph'][0]
 assert.equal(crumbs['@type'],'BreadcrumbList')
 assert.equal(crumbs.itemListElement.at(-1).item,canonical)
 const targets=new Set()
 for(const [,href] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)){
  assert.ok(href.startsWith(base+'/'),href)
  const target=href.slice(base.length).split(/[?#]/)[0]
  if(pages.has(target))targets.add(target)
  else{
   assert.ok(!pages.has(target+'/'),'Uudelleenohjaus '+href)
   await access(folder+target)
  }
  count++
 }
 links.set(key,targets)
}
const reached=new Set(['/'])
for(const p of reached)for(const t of links.get(p))reached.add(t)
assert.deepEqual(reached,pages)
console.log(folder, pages.size,'sivua,',slots,'mainospaikkaa ja',count,'sisäistä linkkiä tai resurssia tarkistettu.')

if(production){
 const rootHtml=await readFile('pages-root/index.html','utf8')
 assert.ok(rootHtml.includes('name="google-adsense-account" content="ca-pub-7506133239289138"'))
 assert.equal(await readFile('pages-root/ads.txt','utf8'),await readFile(folder+'/ads.txt','utf8'))
 assert.ok((await readFile('pages-root/robots.txt','utf8')).includes('Sitemap: '+root+'/sitemap.xml'))
 for(const [,target] of rootHtml.matchAll(/(?:href|src)="\/laskin(\/[^"#]*)/g)){
  await access(folder+target+(target.endsWith('/')?'index.html':''))
 }
}
