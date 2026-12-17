const assert = require('node:assert/strict')
const fs = require('node:fs')
const createPage = require('./localize.js')
const data = require('./content.js')
const unique = new Set(data.projects.map(p => p.id))
assert.equal(unique.size, data.projects.length)
for (const job of data.jobs) for (const link of job.links) assert(unique.has(link))
for (const lang of ['en','fr','it','de']) {
  const page = createPage(data, lang, false)
  const cv = createPage(data, lang, true)
  const lab = page.labSection()
  assert(lab.includes(page.local(data.lab.title)) && lab.includes(page.local(data.lab.intro)))
  const file = `img/home-lab-mesh-${lang}.svg`
  assert(lab.includes(file) && lab.includes(page.local(data.lab.work)))
  const diagram = fs.readFileSync(file,'utf8')
  assert.equal(diagram,require('./lab-diagram.cjs')(data,page,lang))
  assert.equal((diagram.match(/href="#PVE"/g)||[]).length,5)
  assert.equal((diagram.match(/href="#PBS"/g)||[]).length,2)
  const publicText = (lab + diagram).replace(/<[^>]+>/g,' ')
  assert(!/\b(?:\d{1,3}\.){3}\d{1,3}\b/.test(publicText))
  assert(diagram.includes(page.local(data.lab.sync)) && diagram.includes(page.local(data.lab.access)))
  assert(!/undefined|NaN|\[object Object\]/.test(lab))
  assert(!cv.render().includes('class="lab-case"'))
  const html = page.render()
  const resume = cv.render()
  assert.equal((html.match(/<article /g)||[]).length,data.projects.length)
  assert.equal((html.match(/<details/g)||[]).length,data.jobs.length)
  assert.equal((html.match(/<img /g)||[]).length,data.projects.length)
  assert(!resume.includes('<img'))
  assert.equal((resume.match(/<details open>/g)||[]).length, data.jobs.length)
  assert(resume.includes('id="print"') && resume.includes('data-view="list"') && resume.includes('data-view="extended"'))
  assert(resume.includes('href="mailto:pierluigi.ciullo@gmail.com"'))
  assert(resume.includes('href="https://ch.linkedin.com/in/pierluigiciullo/en"'))
  // Project URLs must also work when the CV is saved locally as a PDF.
  for (const id of data.jobs.flatMap(job=>job.links)) {
    assert(resume.includes(`href="https://portfolio.bimthisway.com/index.html?lang=${lang}#item-${id}"`))
    assert(html.includes(`id="item-${id}"`))
  }
  assert(!html.slice(html.indexOf('<section id="experience"')).includes('<img'))
  assert(!/undefined|NaN|\[object Object\]/.test(html+resume))
  for (const [i,p] of data.projects.entries()) {
    const detail = page.projectDetail(p,i)
    assert(!/undefined|NaN|\[object Object\]/.test(detail))
    assert(page.categories.includes(page.categoryOf(p)))
    const job = data.jobs.find(j=>j.links.includes(p.id))
    const years = p.useEmployerYears ? page.local(job.years).replace(/\s*–\s*/g,'–') : p.years
    assert.match(years,/^\d{4}(?:–\d{4})?$/)
    const date = `<span class="project-year">${years}</span>`
    const entry = html.split(`id="item-${p.id}"`)[1].split('</article>')[0]
    assert(entry.includes(date) && detail.includes(date))
    if (p.useEmployerYears) {
      assert.equal(job.firm,p.firm)
      assert(entry.includes(p.firm+' ('+date+')') && detail.includes(p.firm+' ('+date+')'))
    }
    if (p.phase) assert(detail.includes(page.local(p.phase)))
    if (page.categoryOf(p)==='personal') {
      assert(!detail.includes('office-link') && !resume.includes('item-'+p.id))
      assert(detail.includes(page.local(data.words.personalRenders)))
      assert(entry.includes('class="project-meta">'+date))
    } else if (page.categoryOf(p)==='professional') {
      assert(detail.includes(p.source[1]) && html.includes(p.source[1]))
      assert(!detail.includes('render-note'))
    }
    for (const image of p.slides) {
      assert(page.local(image.caption) && image.credit)
      assert(fs.statSync('img/'+image.file).size>1000)
    }
  }
  if (lang==='en') {
    assert(fs.readFileSync('index.html','utf8').includes(fs.readFileSync('projects.css','utf8')))
    assert(fs.readFileSync('index.html','utf8').includes(html))
    assert(fs.readFileSync('cv.html','utf8').includes(resume))
  }
}
console.log('Checked both pages, all project details, links, image files and credits in four languages.')
// A new entry must also reach the translated pages and country selector.
for (const file of ['index.html','cv.html']) {
  const html = fs.readFileSync(file, 'utf8')
  for (const script of ['content.js','localize.js','app.js']) {
    assert(html.includes('<script>\n'+fs.readFileSync(script,'utf8')+'</script>'), file+' needs regeneration for '+script)
  }
}
