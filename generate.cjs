// Refresh the no-JavaScript pages and cache keys. No package install required.
const {readFileSync, writeFileSync, existsSync} = require('node:fs')
const {createHash} = require('node:crypto')
const data = require('./content.js')
const createPage = require('./localize.js')
const drawLab = require('./lab-diagram.cjs')
for (const lang of ['en','fr','it','de']) {
  const page = createPage(data,lang,false)
  writeFileSync(`img/home-lab-mesh-${lang}.svg`,drawLab(data,page,lang))
}
const asset = file => file+'?v='+createHash('sha256').update(readFileSync(file)).digest('hex').slice(0,12)
for (const p of data.projects) {
  if (!p.slides.length || ((!p.category || p.category==='professional' || p.source) && !p.source?.[1]?.startsWith('https://'))) throw Error('Incomplete project '+p.id)
  for (const s of p.slides) if (!existsSync('img/'+s.file)) throw Error('Missing '+s.file)
}
// Keep the template, project data and controls on the same release, even when
// a client caches JavaScript by path without its version query string.
const scripts = ['content.js','localize.js','app.js'].map(file => {
  const code = readFileSync(file,'utf8')
  if (/<\/script/i.test(code)) throw Error('Unexpected closing script tag in '+file)
  return `<script>
${code}</script>`
}).join('\n')
for (const cv of [false,true]) {
  const page = createPage(data,'en',cv)
  writeFileSync(cv?'cv.html':'index.html',`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${page.title.replaceAll('&','&amp;')}</title>
<meta name="description" content="${page.description}">
<script>try{if(localStorage.getItem('bim-theme')==='dark')document.documentElement.dataset.theme='dark'}catch{}</script>
<link rel="icon" href="${asset('mark.svg')}">
<link rel="preload" href="fonts/inter-400Regular.woff" as="font" type="font/woff" crossorigin>
<link rel="stylesheet" href="${asset('style.css')}">
${cv?'':`<style>
${readFileSync('projects.css','utf8')}</style>`}
</head>
<body id="top"${cv?' class="cv"':''}>
<div id="page">${page.render()}</div>
${scripts}
</body>
</html>
`)
}
