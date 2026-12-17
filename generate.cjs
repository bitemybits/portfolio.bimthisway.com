// Refresh the no-JavaScript pages and cache keys. No package install required.
const {readFileSync, writeFileSync, existsSync} = require('node:fs')
const {createHash} = require('node:crypto')
const data = require('./content.js')
const createPage = require('./localize.js')
const asset = file => file+'?v='+createHash('sha256').update(readFileSync(file)).digest('hex').slice(0,12)
for (const p of data.projects) {
  if (!p.slides.length || !p.source?.[1]?.startsWith('https://')) throw Error('Incomplete project '+p.id)
  for (const s of p.slides) if (!existsSync('img/'+s.file)) throw Error('Missing '+s.file)
}
// Ship the renderer with its HTML so cached templates cannot omit new language fields.
const renderer = readFileSync('localize.js','utf8')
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
<script>
${renderer}</script>
${['content.js','app.js'].map(file=>`<script defer src="${asset(file)}"></script>`).join('\n')}
</head>
<body id="top"${cv?' class="cv"':''}>
<div id="page">${page.render()}</div>
</body>
</html>
`)
}
