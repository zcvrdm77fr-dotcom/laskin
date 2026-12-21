import {rm,mkdir,readFile,writeFile,cp,readdir} from 'node:fs/promises'
import {stripTypeScriptTypes} from 'node:module'
import {engines,routes,titles,url} from './src/catalog.ts'
import {notes} from './src/data/editorial.ts'
import {header,footer} from './src/ui/layout.ts'
import {page} from './src/ui/page.ts'
import {esc,directoryUrl} from './src/ui/base.ts'
import {snippet,searchTitle} from './src/search.ts'
const pages=process.argv.includes('--pages')
const output=pages?'docs':'dist'
const origin=new URL(process.env.SITE_URL||(pages?'https://zcvrdm77fr-dotcom.github.io/laskin/':'https://paljonko.fi/'))
const root=origin.href.replace(/\/$/,'')
const base=origin.pathname.replace(/\/$/,'')
await rm(output,{recursive:true,force:true})
await mkdir(output,{recursive:true})
await cp('public',output,{recursive:true})
for(const file of await readdir('src',{recursive:true})){
 if(!file.endsWith('.ts'))continue
 const target=output+'/app/'+file.replace(/\.ts$/,'.js')
 await mkdir(target.slice(0,target.lastIndexOf('/')),{recursive:true})
 const js=stripTypeScriptTypes(await readFile('src/'+file,'utf8'),{mode:'transform'}).replaceAll(".ts'",".js'").replaceAll('.ts"','.js"')
 await writeFile(target,js)
}
const production=origin.href==='https://zcvrdm77fr-dotcom.github.io/laskin/'
const publisher='ca-pub-7506133239289138'
const slot=`<aside class="publisher-slot" aria-label="Mainos" hidden><small>Mainos</small>
 <ins class="adsbygoogle" style="display:block" data-publisher-slot data-ad-client="${publisher}" data-ad-slot="3784374205" data-ad-format="auto" data-full-width-responsive="true"></ins></aside>`
const verification='<meta name="google-site-verification" content="rCG6U6lHoq-s-YVSd0uUlN5StlxalletKWqstEqHhJQ">'
if(production){
 const file='google16cff88786f1f692.html'
 await writeFile(output+'/'+file,'google-site-verification: '+file)
}else{
 await rm(output+'/ads.txt')
}
const all=[]
for(const r of routes){
 const {i,path}=r,title=searchTitle(r),canonical=root+directoryUrl(path)
 const dir=output+path
 await mkdir(dir,{recursive:true})
 const calc=engines[i]
 const ads=production && i>=-1 && i<6
 const desc=snippet(r)||
 ['Yhdistä sähkö, auto, koti ja palkka yhdeksi budjetiksi.','Tutustu laskukaavoihin, tietolähteisiin ja oletusarvoihin.','Lue maksuttomista laskureista, rahoituksesta ja tietosuojasta.'][i-6]||'Laske ja vertaile arjen kustannuksia Suomessa. Kuusi ilmaista laskuria autoihin, asumiseen, tietokoneisiin, ajokorttiin, palkkaan ja sähköön.'
 const crumbs=[['Etusivu','/']]
 if(i>=0)crumbs.push([titles[i],url(i)])
 if(path.split('/').length>2)crumbs.push([r.label,path])
 const schema=[{'@type':'BreadcrumbList',itemListElement:crumbs.map(([name,u],j)=>({'@type':'ListItem',position:j+1,name,item:root+directoryUrl(u)}))}]
 if(calc||i===6)schema.push({'@type':'WebApplication',name:title,inLanguage:'fi',operatingSystem:'Web',applicationCategory:'FinanceApplication',url:canonical,offers:{'@type':'Offer',price:0,priceCurrency:'EUR'}})
 if(calc)schema.push({'@type':'FAQPage',mainEntity:notes[i].faq.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))})
 const body=page(r,path.split('/').length>2?desc:'')
 const content=(header(i)+'<main class="wrap" id="sisalto">'+body+(ads?slot:'')+'</main>'+footer()).replaceAll('href="/','href="'+base+'/')
 const html=`<!doctype html>
<html lang="fi" data-base="${base}" data-route="${path}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#f6f5f1"><meta name="referrer" content="no-referrer">
<title>${esc(title)} | Paljonko.fi</title><meta name="description" content="${esc(desc)}">
<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:url" content="${canonical}"><meta property="og:type" content="website">
${production&&i===-1?verification:''}${production?`<meta name="google-adsense-account" content="${publisher}">`:''}${ads?`<script defer src="${base}/adsense.js"></script>`:''}
<link rel="canonical" href="${canonical}"><meta property="og:title" content="${esc(title)} | Paljonko.fi"><meta property="og:description" content="${esc(desc)}"><meta property="og:locale" content="fi_FI">
<link rel="icon" href="${base}/mark.svg"><link rel="preload" href="${base}/inter.woff2" as="font" type="font/woff2" crossorigin><link href="${base}/site.css" rel="stylesheet">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':schema})}</script>
<script type="module" src="${base}/app/client.js"></script></head><body class="${i===-1?'home':i<=6?'calculator':''}">${content}</body></html>`
 if(/NaN|undefined|Infinity/.test(html)||html.split('<h1>').length!==2)throw new Error(path)
 await writeFile(dir+'/index.html',html)
 all.push(canonical)
}
await writeFile(output+'/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+all.map(u=>'  <url><loc>'+u+'</loc></url>').join('\n')+'\n</urlset>\n')
await writeFile(output+'/sitemap.txt',all.join('\n')+'\n')
await writeFile(output+'/robots.txt','User-agent: *\nAllow: /\nSitemap: '+root+'/sitemap.xml\n')
await writeFile(output+'/.nojekyll','')
await writeFile(output+'/404.html',`<!doctype html><html lang="fi"><meta charset="utf-8"><title>Sivua ei löytynyt | Paljonko.fi</title><link rel="stylesheet" href="${base}/site.css"><main class="wrap article"><h1>Sivua ei löytynyt</h1><a href="${base}/">Palaa laskureihin</a></main></html>`)
console.log(output,all.length,'sivua')
