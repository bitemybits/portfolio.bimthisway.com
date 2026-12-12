// This template runs in both the browser and the static HTML generator.
function createPage(data, lang, cv) {
  const languages = ['en', 'fr', 'it', 'de']
  const languageNames = ['English','Français','Italiano','Deutsch']
  const local = value => Array.isArray(value) ? value[languages.indexOf(lang)] : value
  const escape = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
  const txt = v => escape(local(v))
  const t = key => txt(data.words[key])
  const num = n => String(n).padStart(2,'0')
  const {projects,jobs} = data
  const email = 'pierluigi.ciullo@gmail.com'
  const linkedin = 'https://ch.linkedin.com/in/pierluigiciullo/en'
  const home = cv ? 'index.html?lang='+lang : ''
  const cvPage = 'cv.html?lang='+lang
  const external = (url,label,title='') => `<a class="external" href="${escape(url)}" target="_blank" rel="noopener" ${title ? `aria-label="${title}"` : ''}>${label}${icon('out')}</a>`
  const shapes = {
    out:'M4 16 16 4M5 4h11v11', down:'m5 8 5 5 5-5', up:'M10 18V2M3 9l7-7 7 7',
    plus:'M2 10h16M10 2v16', close:'M3 3l14 14M17 3 3 17',
    right:'M1 10h17M11 3l7 7-7 7', left:'M19 10H2M9 3l-7 7 7 7',
    list:'M1 4h18M1 10h18M1 16h18', extended:'M1 3h7v14H1zM12 3h7v14h-7z'
  }
  function icon(name) {
    return `<svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" stroke="currentColor" stroke-width="1.5" fill="none"><path d="${shapes[name]}"/></svg>`
  }
  function header() {
    const link = (id,label) => `<a href="${home}#${id}">${t(label)}</a>`
    return `<a class="skip" href="#main">${t('skip')}</a>
<header class="masthead wrap">
  <a class="logo" href="${home}#top" aria-label="BIMTHISWAY">
    <svg aria-hidden="true" width="32" height="32" viewBox="0 0 32 32" fill="currentColor"><path d="M1 9 21 1v5L1 14zm0 8L31 5v5L1 22zm0 8 30-12v5L1 30z"/></svg>
    BIMTHISWAY
  </a>
  <nav>${link('work','work')}<a href="#experience">${t('exp')}</a>${link('about','about')}<a href="${cvPage}"${cv?' aria-current="page"':''}>${t('cv')}</a><a href="#contact">${t('contact')}</a></nav>
  <div class="settings">
    <label class="language"><span aria-hidden="true">${lang.toUpperCase()}${icon('down')}</span>
      <select aria-label="${t('language')}" id="language">${languages.map((l,i)=>`<option lang="${l}" value="${l}"${lang===l?' selected':''}>${languageNames[i]}</option>`).join('')}</select>
    </label>
    <button id="theme" type="button" role="switch" aria-checked="false" aria-label="${t('dark')}" title="${t('dark')}"><span></span></button>
  </div>
</header>`
  }
  function sectionHeading(label,n,mode) {
    return `<div class="section-heading"><h2>${t(label)}<sup>${num(n)}</sup></h2>
    <div class="switcher" role="group" aria-label="${t(label)}">${['list','extended'].map(view=>`<button type="button" data-view="${view}" aria-pressed="${mode===view}">${icon(view)}${t(view)}</button>`).join('')}</div></div>`
  }
  const sourceLink = p => p.source ? external(p.source[1],p.source[0],`${txt(p.name)} · ${t('projectPage')} · ${p.source[0]}`) : ''
  function entry(p,i) {
    const slide = p.slides[0]
    const size = ['wide','narrow','narrow','wide','third','third','third','wide','narrow','narrow','wide'][i] || 'half'
    return `<article class="entry ${size}" id="item-${p.id}">
      <a class="open" data-project="${p.id}" href="img/${slide.file}" aria-label="${t('view')} · ${txt(p.name)}">
        <span class="photo"><img src="img/${slide.file}" alt="${txt(p.name)} · ${txt(slide.caption)}" ${i===0?'fetchpriority="high"':i>1?'loading="lazy"':''} decoding="async"></span>
        <span class="number">${num(i+1)}</span>
        <h3>${txt(p.name)}</h3>
        <span class="place">${txt(p.city)}</span>
        <span class="position">${txt(p.role)}</span>
        <span class="plus">${icon('plus')}</span>
      </a>
      <div class="attribution">${sourceLink(p)}</div>
      <p class="summary">${txt(p.summary)}</p>
    </article>`
  }
  function work() {
    return `<section id="work" data-mode="extended">${sectionHeading('work',projects.length,'extended')}
      <div class="columns" aria-hidden="true"><span>№</span><span>${t('project')}</span><span>${t('place')}</span><span>${t('job')}</span><span>${t('projectPage')}</span></div>
      <div class="projects">${projects.map(entry).join('\n')}</div>
    </section>`
  }
  function career() {
    const mode = cv?'extended':'list'
    const reference = id => {
      const p = projects.find(item=>item.id===id)
      return `<a data-project="${id}" href="${home}#item-${id}">${txt(p.name)}</a>`
    }
    return `<section id="experience" data-mode="${mode}">${sectionHeading('exp', jobs.length,mode)}
    <div class="jobs">${jobs.map(job=>`<details ${cv?'open':''}>
      <summary><span class="years">${txt(cv?job.dates:job.years)}</span><strong>${txt(job.firm)}</strong><span class="role">${txt(job.role)}</span><span class="plus">${icon('plus')}</span></summary>
      <div class="description"><span>${txt(job.city)}</span><div><p>${txt(job.description)}</p>${job.links.length?`<div class="related">${job.links.map(reference).join('')}</div>`:''}</div></div>
    </details>`).join('\n')}</div></section>`
  }
  function background() {
    return `<dl>
    <dt>${t('education')}</dt><dd>Politecnico di Torino<br>${t('degree')}${cv?'<br>2008 – 2015':''}</dd>
    <dt>${t('tools')}</dt><dd>Revit, Dynamo, Python, Tekla Structures, AutoCAD, IFC, COBie</dd>
    ${cv?`<dt>${t('cert')}</dt><dd>Effective Agile Project Manager<br>Romandie Formation, 2025</dd><dd>Parametric Design in BIM<br>Zigurat Institute of Technology, 2022</dd>`:''}
    <dt>${t('languages')}</dt><dd>${t('spoken')}</dd>
    </dl>`
  }
  function footer(){
    return `<footer class="wrap" id="contact">
      <div><h2>${t('contact')}</h2><a class="email" href="mailto:${email}">${email}${icon('out')}</a></div>
      <div class="colophon"><span>© Pierluigi Ciullo</span>${external(linkedin,'LinkedIn')}${external('https://github.com/bitemybits','GitHub')}<a href="#top">${t('top')} ${icon('up')}</a></div>
    </footer>`
  }
  function render() {
    return `${header()}
    <main id="main" class="wrap">
      <div class="intro">
        <h1>Pierluigi Ciullo</h1>
        <div><p>${t('role')}</p><p class="muted">${t('city')}</p></div>
      </div>
      ${cv?`<div class="cvbar"><h2>${t('cvTitle')}</h2><a href="mailto:${email}">${email}</a>${external(linkedin,'LinkedIn')}<button id="print">${t('print')} ${icon('down')}</button></div>
        <div class="resume"><p>${t('profile')}</p>${career()}<aside>${background()}</aside></div>`:
        `${work()}${career()}
        <section id="about"><h2>${t('about')}</h2><div><p>${t('bio1')}</p><p>${t('bio2')}</p></div>${background()}</section>`}
    </main>
    ${footer()}${cv?'':'<dialog aria-labelledby="project-name"></dialog>'}`
  }
  function projectDetail(p, index) {
    return `<div class="sheet">
      <div class="sheetbar"><span>${t('work')} &nbsp; ${num(index+1)} / ${num(projects.length)}</span>
        <button id="close" aria-label="${t('close')}" autofocus>${icon('close')}</button></div>
      <figure>
        <a class="full" target="_blank" rel="noopener" aria-label="${t('full')}"><img alt=""></a>
        <div class="slideline"><figcaption aria-live="polite"></figcaption>
          ${p.slides.length>1?`<div class="arrows"><button data-step="-1" aria-label="${t('prevImg')}">${icon('left')}</button><span></span><button data-step="1" aria-label="${t('nextImg')}">${icon('right')}</button></div>`:''}
        </div>
      </figure>
      <div class="story">
        <h2 id="project-name">${txt(p.name)}</h2>
        <div class="facts">${txt(p.city)}<br>${txt(p.firm)}<br>${txt(p.role)} · ${txt(p.period)}</div>
        <p>${txt(p.context)}</p><p>${txt(p.work||p.summary)}</p>
        <div class="office-link"><span>${t('projectPage')}</span>${sourceLink(p)}</div>
        <button id="next">${t('next')}${icon('right')}</button>
      </div>
    </div>`
  }
  return {render, projectDetail, local, num, title:'Pierluigi Ciullo — '+(cv?local(data.words.cvTitle)+' · ':'')+local(data.words.role), description:local(data.words[cv?'profile':'intro'])}
}
if (typeof module !== 'undefined') module.exports = createPage
