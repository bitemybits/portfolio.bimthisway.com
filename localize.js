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
    printer:'M5 7V2h10v5M5 15H2V7h16v8h-3M5 12h10v6H5zM14 9.5h1.5',
    mail:'M1.5 3.5h17v13h-17zM2 4l8 6 8-6',
    network:'M2 2h16v16H2zM6 8v6M6 5v1.5M9.5 8v6M9.5 10.5a2.4 2.4 0 0 1 4.8 0V14',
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
  <nav>${link('work','navWork')}<a href="#experience">${t('exp')}</a>${link('about','about')}<a href="${cvPage}"${cv?' aria-current="page"':''}>${t('cv')}</a><a href="#contact">${t('contact')}</a></nav>
  <div class="settings">
    <label class="language"><span aria-hidden="true">${lang.toUpperCase()}${icon('down')}</span>
      <select aria-label="${t('language')}" id="language">${languages.map((l,i)=>`<option lang="${l}" value="${l}"${lang===l?' selected':''}>${languageNames[i]}</option>`).join('')}</select>
    </label>
    <button id="theme" type="button" role="switch" aria-checked="false" aria-label="${t('dark')}" title="${t('dark')}"><span></span></button>
  </div>
</header>`
  }
  const categoryOf = p => p.category || 'professional'
  const categories = ['professional','personal','home-lab']
  const collection = key => projects.filter(p=>categoryOf(p)===key)
  function categoryButtons() {
    return `<div class="project-tabs" role="group" aria-label="${t('collection')}">${categories.map(key=>
      `<button type="button" data-category="${key}" aria-controls="project-results" aria-pressed="${key==='professional'}">${t(key)}</button>`
    ).join('')}</div>`
  }
  function sectionHeading(label,n,mode) {
    return `<div class="section-heading"><h2>${t(label)}<sup${label==='work'?' aria-live="polite"':''}>${num(n)}</sup></h2>
    ${label==='work'?categoryButtons():''}
    <div class="switcher" role="group" aria-label="${t(label)}">${['list','extended'].map(view=>`<button type="button" data-view="${view}" aria-pressed="${mode===view}">${icon(view)}${t(view)}</button>`).join('')}</div></div>`
  }
  const sourceLink = (p,label=p.source?.[0]) => p.source ? external(p.source[1],label,`${txt(p.name)} · ${p.sourceLabel ? txt(p.sourceLabel) : t('projectPage')} · ${p.source[0]}`) : ''
  function previews(p) {
    return `<div class="previews" role="group" aria-label="${t('images')} · ${txt(p.name)}">${p.slides.map((s,n)=>
      `<button type="button" aria-pressed="${n===0}" data-preview="${n}" aria-label="${t('show')} · ${txt(s.caption)}" title="${txt(s.caption)}">${s.option||num(n+1)}</button>`
    ).join('')}</div>`
  }
  // When a project has no individual dates, keep the years attached to the employer.
  function projectDate(p) {
    const job = p.useEmployerYears && jobs.find(j=>j.links.includes(p.id))
    const years = job ? txt(job.years).replace(/\s*–\s*/g,'–') : txt(p.years)
    return `<span class="project-year">${years}</span>`
  }
  function locationLine(p,personal) {
    const city = txt(p.city)
    const date = projectDate(p)
    if (personal) return `${city}<span class="employer-name"> · ${txt(p.role)} · ${date}</span>`
    const label = p.useEmployerYears
      ? `${txt(p.firm)} (${date})`
      : `<span class="employer-name">${txt(p.firm)} · </span>${date}`
    return `${city}<span class="by-project"><span class="separator"> · </span>${label}</span>`
  }
  function entry(p,i) {
    const slide = p.slides[0]
    const personal = categoryOf(p)==='personal'
    const size = personal ? 'half' : ['wide','narrow','wide','narrow','narrow','wide','half','half','half','half','half','half'][i] || 'half'
    return `<article class="entry ${size}" id="item-${p.id}" data-section="${categoryOf(p)}">
        <span class="photo"><img src="img/${slide.file}" alt="${txt(p.name)} · ${txt(slide.caption)}" ${personal||i>1?'loading="lazy"':i===0?'fetchpriority="high"':''} decoding="async"></span>
        <span class="number">${num(i+1)}</span>
        <h3><a class="open" data-project="${p.id}" href="img/${slide.file}" aria-label="${t('view')} · ${txt(p.name)}">${txt(p.name)}</a></h3>
        <span class="place">${locationLine(p,personal)}</span>
        <span class="position">${txt(p.role)}</span>
        <span class="plus">${icon('plus')}</span>
      <div class="attribution">${personal ? `<span class="project-meta">${[projectDate(p),p.software && txt(p.software)].filter(Boolean).join(' · ')}</span>${previews(p)}` : sourceLink(p,`<span class="source-name">${txt(p.source[0])}</span><span class="source-label">${p.sourceLabel ? txt(p.sourceLabel) : t('projectPage')}</span>`)}</div>
      <p class="summary">${txt(p.summary)}</p>
    </article>`
  }
  // Exploded views show the software layers, independent of the physical inventory.
  function labDiagram(vm) {
    const pieces = []
    const point = (u,v,z) => [168+u-v, (137+(u+v)*.31-z).toFixed(2)]
    const points = coords => coords.map(p=>point(...p)).join(' ')
    function segment(p,q,stroke,width,dashed=false) {
      pieces.push(`<polyline points="${points([p,q])}" stroke="${stroke}" stroke-width="${width}"${dashed?' stroke-dasharray="3 3"':''}/>`)
    }
    function slab(a,b,y,Y,z,Z,[top,left,right]) {
      const face = (ps,color) => pieces.push(`<polygon points="${points(ps)}" fill="${color}" stroke="#262722" stroke-width="1.1" stroke-linejoin="round"/>`)
      face([[a,Y,Z],[b,Y,Z],[b,Y,z],[a,Y,z]],left)
      face([[b,y,Z],[b,Y,Z],[b,Y,z],[b,y,z]],right)
      face([[a,y,Z],[b,y,Z],[b,Y,Z],[a,Y,Z]],top)
    }
    const pale = ['#fff','#e4e5df','#bfc2bb']
    const starts = [8,116,224]
    const guides = (bottom,top) => {
      for (const a of starts) for (const u of [a,a+98]) for (const v of [9,121])
        segment([u,v,bottom],[u,v,top],'#64675e',.8,true)
    }
    slab(0,330,0,130,0,19,['#e0e1dd','#8e918a','#5f625c'])
    for (let j=8;j<329;j+=4) segment([j,130,3],[j,130,16],'#393b36',.7)
    for (let j=10;j<120;j+=6) segment([330,j,4],[330,j,14],'#e8ebe5',.85)
    guides(19,42)
    const h = vm ? 69 : 59
    if (!vm) slab(8,322,9,121,42,h,pale)
    for (const a of starts) {
      if (vm) slab(a,a+98,9,121,42,h,pale)
      for (const z of [h-5,h-10]) segment([a+6,121,z],[a+92,121,z],'#7e807a',.7)
    }
    guides(h,96)
    for (const a of starts) {
      slab(a,a+98,9,121,96,119,['#ff9471','#ee5a30','#bd391c'])
      for (let j=10;j<92;j+=6) segment([a+j,15,119],[a+j,115,119],'#c74624',.7)
      for (const j of [12,19,26]) segment([a+j,121,104],[a+j,121,111],'#522616',1.6)
    }
    const labels = [['apps',322,9,108],[vm?'os':'kernel',322,9,53],['host',330,0,10]]
    for (const [key,u,v,z] of labels) {
      const [x,y] = point(u,v,z)
      const label = txt(data.lab[key])
      pieces.push(`<path d="M${x} ${y} H528" stroke="#4c4c45" stroke-width=".9"/><circle cx="${x}" cy="${y}" r="2.6" fill="#22231f"/><text x="536" y="${Number(y)+5}" font-size="${label.length>16?12:15}" font-family="Inter,Arial,sans-serif" fill="#33342e">${label}</text>`)
    }
    return `<svg viewBox="0 0 680 300" aria-hidden="true">${pieces.join('')}</svg>`
  }
  function labSection() {
    const copy = key => txt(data.lab[key])
    const figure = key => `<figure>${labDiagram(key==='vm')}<figcaption>
      <h4><span class="lc-code">${key.toUpperCase()}</span>${copy(key)}</h4>
      <p>${copy(key+'Text')}</p></figcaption></figure>`
    return `<div class="lc-lead"><h3>${copy('title')}</h3><p>${copy('intro')}</p></div>
      <div class="lc-sketches">${figure('vm')}${figure('lxc')}</div>
      <div class="lc-close"><div><p class="lc-note">${copy('management')}</p>
        <h4>${copy('example')}</h4></div><p>${copy('exampleText')}</p></div>`
  }
  function work() {
    return `<section id="work" data-mode="extended" data-section="professional">${sectionHeading('work',collection('professional').length,'extended')}
      <div id="project-results">
      <p class="render-note">${t('personalRenders')}</p>
      <div class="columns" aria-hidden="true"><span>№</span><span>${t('project')}</span><span>${t('placeAndYears')}</span><span>${t('job')}</span><span>${t('projectSource')}</span></div>
      <div class="projects">${categories.map(key=>collection(key).map(entry).join('\n')).join('\n')}</div>
      <div class="lab-case" hidden></div>
      <p class="empty-projects" role="status" hidden>${t('emptyProjects')}</p>
      </div>
    </section>`
  }
  function career() {
    const mode = cv?'extended':'list'
    const reference = id => {
      const p = projects.find(item=>item.id===id)
      return `<a data-project="${id}" href="${cv?'https://portfolio.bimthisway.com/'+home:''}#item-${id}">${txt(p.name)}</a>`
    }
    return `<section id="experience" data-mode="${mode}">${sectionHeading('exp', jobs.length,mode)}
    <div class="jobs">${jobs.map(job=>`<details ${cv?'open':''}>
      <summary><span class="years">${txt(cv?job.dates:job.years)}</span><strong>${txt(job.firm)}</strong><span class="role">${txt(job.role)}</span><span class="plus">${icon('plus')}</span></summary>
      <div class="description"><span>${txt(job.city)}</span><div><p>${txt(job.description)}</p>${job.links.length?`<div class="related">${job.links.map(reference).join('')}</div>`:''}</div></div>
    </details>`).join('\n')}</div></section>`
  }
  function background() {
    const languages = t('spoken').split(', ').map(item=>`<span class="proficiency">${item}</span>`).join(', ')
    const tools = data.toolGroups.map(([label,items]) => `<dt>${t(label)}</dt><dd>${txt(items)}</dd>`).join('')
    const compact = data.toolGroups.filter(([key])=>key!=='toolExplore').map(([,items])=>txt(items)).join(', ')

    if (cv) return `<dl>
      <div class="education"><dt>${t('education')}</dt><dd>${t('degree')}<br><span>Politecnico di Torino<br>2008 – 2015</span></dd></div>
      <div class="tools"><dt>${t('toolsTitle')}</dt><dd>${compact}</dd></div>
      <div class="certifications"><dt>${t('cert')}</dt>
        <dd>Effective Agile Project Manager<br><span>Romandie Formation, 2025</span></dd>
        <dd>Parametric Design in BIM<br><span>Zigurat Institute of Technology, 2022</span></dd>
      </div>
      <div class="languages"><dt>${t('languages')}</dt><dd>${languages}</dd></div>
    </dl>`
    return `<dl>
    <dt>${t('education')}</dt><dd>Politecnico di Torino<br>${t('degree')}</dd>
    ${tools}
    <dt>${t('languages')}</dt><dd>${languages}</dd>
    </dl>`
  }
  function footer(){
    return `<footer class="wrap" id="contact">
      <div><h2>${t('contact')}</h2><a class="email" href="mailto:${email}">${email}${icon('out')}</a></div>
      <div class="colophon"><span>© Pierluigi Ciullo</span>${external(linkedin,'LinkedIn')}${cv?'':external('https://github.com/bitemybits','GitHub')}<a href="#top">${t('top')} ${icon('up')}</a></div>
    </footer>`
  }
  function resume() {
    return `<div class="cv-intro">
        <div>
          <p class="cv-label">${t('cvTitle')}</p>
          <h1>Pierluigi Ciullo</h1>
          <div class="byline"><p>${t('role')}</p><p class="muted">${t('city')}</p></div>
        </div>
        <div class="cvbar">
          <a href="mailto:${email}">${icon('mail')}${email}</a>
          <a href="${linkedin}" target="_blank" rel="noopener">${icon('network')}LinkedIn</a>
          <button id="print" type="button">${icon('printer')}${t('print')}</button>
        </div>
      </div>
      <div class="resume">
        <section class="profile"><h2>${t('profileTitle')}</h2><p>${t('profile')}</p></section>
        ${career()}
        <aside>${background()}</aside>
      </div>`
  }
  function render() {
    return `${header()}
    <main id="main" class="wrap">
      ${cv?resume():`<div class="intro">
        <h1>Pierluigi Ciullo</h1>
        <div class="profession"><p>${t('role')}</p><p class="muted">${t('city')}</p></div>
        <p class="lead">${t('intro')}</p>
        <div class="intro-links"><a href="${cvPage}">${t('viewCV')}${icon('right')}</a>${external(linkedin,t('viewLinkedin'))}</div>
      </div>
      ${work()}
      <section id="automation"><h2>${t('spotlight')}</h2><div><h3>${t('caseTitle')}</h3><p>${t('caseText')}</p></div></section>
      ${career()}
      <section id="about"><h2>${t('about')}</h2><div><p>${t('bio1')}</p><p>${t('bio2')}</p><p>${t('bio3')}</p><p>${t('bio4')}</p></div>${background()}</section>`}
    </main>
    ${footer()}${cv?'':'<dialog aria-labelledby="project-name"></dialog>'}`
  }
  function projectDetail(p, index, pool=collection(categoryOf(p))) {
    const personal = categoryOf(p)==='personal'
    const date = projectDate(p)
    const facts = personal
      ? [txt(p.city),date,txt(p.role),p.school && txt(p.school),p.software && txt(p.software)].filter(Boolean).join(' · ')
      : `${txt(p.city)}${p.useEmployerYears?'':' · '+date}<br>${t('employer')} · ${txt(p.firm)}${p.useEmployerYears?' ('+date+')':''}<br>${txt(p.role)}${p.phase?' · '+txt(p.phase):''}`
    return `<div class="sheet">
      <div class="sheetbar"><span>${t(categoryOf(p))} &nbsp; ${num(pool.indexOf(p)+1)} / ${num(pool.length)}</span>
        <button id="close" aria-label="${t('close')}" autofocus>${icon('close')}</button></div>
      <figure>
        <a class="full" target="_blank" rel="noopener" aria-label="${t('full')}"><img alt=""></a>
        <div class="slideline"><figcaption aria-live="polite"></figcaption>
          ${p.slides.length>1?`<div class="arrows"><button data-step="-1" aria-label="${t('prevImg')}">${icon('left')}</button><span></span><button data-step="1" aria-label="${t('nextImg')}">${icon('right')}</button></div>`:''}
        </div>
        ${personal ? `<p class="render-note">${t('personalRenders')}</p>` : ''}
      </figure>
      <div class="story">
        <h2 id="project-name">${txt(p.name)}</h2>
        <div class="facts">${facts}</div>
        <p>${txt(p.context)}</p><p>${txt(p.work||p.summary)}</p>
        ${p.source ? `<div class="office-link"><span>${t('projectSource')}</span>${sourceLink(p)}${p.gallery ? external(p.imageSource,txt(p.gallery)) : ''}${p.campusSource ? external(p.campusSource[1],t('campus')) : ''}</div>` : ''}
        ${pool.length>1 ? `<button id="next">${t('next')}${icon('right')}</button>` : ''}
      </div>
    </div>`
  }
  return {render, labSection, projectDetail, local, num, categoryOf, categories, collection, title:'Pierluigi Ciullo — '+(cv?local(data.words.cvTitle)+' · ':'')+local(data.words.role), description:local(data.words[cv?'profile':'intro'])}
}
if (typeof module !== 'undefined') module.exports = createPage
