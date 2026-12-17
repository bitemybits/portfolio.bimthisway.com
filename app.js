(() => {
  'use strict'
  const root = document.documentElement
  const cv = document.body.classList.contains('cv')
  const get = key => { try { return localStorage.getItem('bim-'+key) } catch { return null } }
  const save = (key,v) => { try { localStorage.setItem('bim-'+key,v) } catch {} }
  const url = new URL(location.href)
  const validate = value => ['en','fr','it','de'].includes(value) ? value : null
  const lang = validate(url.searchParams.get('lang')) || validate(get('lang')) || 'en'
  if (!cv && ['#project-stuecki','#item-stuecki'].includes(url.hash)) {
    history.replaceState(history.state, '', url.hash.replace('stuecki','lonza'))
  }
  const page = createPage(portfolio, lang, cv)
  const $ = selector => document.querySelector(selector)
  if (lang !== 'en') $('#page').innerHTML = page.render()
  root.lang = lang
  root.classList.add('js')
  document.title = page.title
  $('meta[name="description"]').content = page.description
  save('lang', lang)
  $('#language').value = lang
  $('#language').onchange = event => {
    const next = new URL(location.href)
    next.searchParams.set('lang',event.target.value)
    location.assign(next)
  }
  const paint = () => $('#theme').setAttribute('aria-checked',root.dataset.theme==='dark')
  $('#theme').onclick = () => {
    root.dataset.theme = root.dataset.theme==='dark' ? 'light' : 'dark'
    save('theme',root.dataset.theme)
    paint()
  }
  paint()
  window.addEventListener('pageshow', event => {
    if (!event.persisted) return
    $('#language').value=lang
    root.dataset.theme=get('theme')||'light'
    paint()
  })

  // Project density and job detail are independent preferences.
  document.querySelectorAll('section[data-mode]').forEach(section => {
    const buttons = section.querySelectorAll('button[data-view]')
    const jobs = section.querySelectorAll('details')
    const key = (cv ? 'cv-' : '') + section.id + '-view'
    function choose(mode) {
      section.dataset.mode = mode
      buttons.forEach(button => button.setAttribute('aria-pressed',button.dataset.view===mode))
      jobs.forEach(job => { job.open = mode==='extended' })
    }
    buttons.forEach(button => button.onclick = () => {
      choose(button.dataset.view)
      save(key,section.dataset.mode)
    })
    const saved = get(key)
    if (['extended','list'].includes(saved)) choose(saved)
    else if (cv && jobs.length && window.matchMedia('(max-width: 700px)').matches) choose('list')
  })
  if (cv) {
    $('#print').onclick = () => window.print()
    const jobs = [...document.querySelectorAll('details')]
    let state
    window.addEventListener('beforeprint', () => {
      if (!state) state = jobs.map(job => job.open)
      jobs.forEach(job => job.open = true)
    })
    window.addEventListener('afterprint', () => {
      if (!state) return
      jobs.forEach((job,i) => job.open = state[i])
      state = null
    })
    return
  }

  const {projects} = portfolio
  const countries = {
    uk:['haymarket','tulip'], cn:['sany','seven'],
    ch:['who','hospital','coop','data','hagnau','lonza'], fr:['marseille'], dk:['ferring']
  }
  const labels = {
    en:['Country','All','UK','China','Switzerland','France','Denmark'],
    fr:['Pays','Tous','Royaume-Uni','Chine','Suisse','France','Danemark'],
    it:['Paese','Tutti','Regno Unito','Cina','Svizzera','Francia','Danimarca'],
    de:['Land','Alle','UK','China','Schweiz','Frankreich','Dänemark']
  }[lang]
  const filter = document.createElement('div')
  filter.className = 'country-filter'
  filter.setAttribute('role','group')
  filter.setAttribute('aria-label', labels[0])
  const work = $('#work')
  const categoryButtons = [...work.querySelectorAll('[data-category]')]
  const ids = ['all',...Object.keys(countries)]
  const byID = new Map(projects.map(p=>[p.id,p]))
  const cards = projects.map(p => document.getElementById('item-'+p.id))
  const originalSizes = cards.map(card=>card.classList[1])
  const professional = page.collection('professional')
  let category = 'professional'
  let country = 'all'
  let active = professional

  function selectCountry(key) {
    country = key
    active = category!=='professional' ? page.collection(category) :
      key==='all' ? professional : professional.filter(p=>countries[key].includes(p.id))
    const count = active.length
    const lab = work.querySelector('.lab-case')
    lab.hidden = category !== 'home-lab'
    if (!lab.hidden && !lab.firstElementChild) lab.innerHTML = page.labSection()
    $('#work h2 sup').textContent = page.num(lab.hidden ? count : count + 1)
    work.dataset.section = category
    filter.hidden = category!=='professional'
    work.querySelector('.switcher').hidden = !count
    work.querySelector('.columns').hidden = !count
    work.querySelector('.projects').hidden = !count
    work.querySelector('.empty-projects').hidden = !!count || !lab.hidden
    const columns = work.querySelector('.columns').children
    columns[2].textContent = page.local(portfolio.words[category==='personal'?'place':'placeAndYears'])
    columns[3].textContent = page.local(portfolio.words[category==='personal'?'personalType':'job'])
    columns[4].textContent = page.local(portfolio.words[category==='personal'?'projectDetails':'projectSource'])
    cards.forEach((card,i)=>{
      const pos = active.indexOf(projects[i])
      card.hidden = pos < 0
      if (pos < 0) return
      const size = category==='personal' || key==='all' ? originalSizes[i] :
        count===1 ? 'wide' : count===2 ? (key==='uk' ? originalSizes[pos] : 'half') :
        ['wide','narrow','narrow','wide','half','half'][pos]
      card.classList.remove('wide','narrow','half','third')
      card.classList.add(size || 'half')
      card.querySelector('.number').textContent = page.num(pos+1)
    })
    categoryButtons.forEach(b=>b.setAttribute('aria-pressed',String(category===b.dataset.category)))
    Array.from(filter.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(ids[i]===key)))
  }
  ids.forEach((key,i)=>{
    const button = document.createElement('button')
    button.type = 'button'
    button.textContent = labels[i+1]
    button.onclick = ()=>selectCountry(key)
    filter.append(button)
  })
  $('#project-results').before(filter)

  // Section links are shareable. A project link takes precedence over a stale section.
  function setCategory(key, writeURL = false) {
    category = page.categories.includes(key) ? key : 'professional'
    selectCountry(country)
    if (!writeURL) return
    const next = new URL(location.href)
    if (category==='professional') next.searchParams.delete('section')
    else next.searchParams.set('section',category)
    next.hash = 'work'
    history.replaceState(null,'',next)
  }
  categoryButtons.forEach(button=>button.onclick=()=>setCategory(button.dataset.category,true))

  // Preview a rendering in place. Opening the gallery starts at that view.
  for (const card of cards) {
    const controls = [...card.querySelectorAll('[data-preview]')]
    if (!controls.length) continue
    const link = card.querySelector('.open')
    const project = byID.get(link.dataset.project)
    controls.forEach((button,i)=>button.onclick=()=>{
      const slide = project.slides[i]
      const image = card.querySelector('img')
      image.alt = page.local(project.name)+' · '+page.local(slide.caption)
      image.src = 'img/'+slide.file
      link.dataset.start = i
      controls.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
    })
  }
  const dialog = $('dialog')
  let opener
  let currentProject
  let currentImage
  function slide(n) {
    const photos = projects[currentProject].slides
    currentImage = (n + photos.length) % photos.length
    const {file,caption,credit} = photos[currentImage]
    const text = page.local(caption)
    $('.full').href = 'img/' + file
    $('.full img').src = 'img/' + file
    $('.full img').alt = text
    const captionEl = $('figcaption')
    const {imageSource} = projects[currentProject]
    captionEl.textContent = text + ' · '
    if (imageSource) {
      const link = document.createElement('a')
      link.href = imageSource
      link.textContent = credit
      link.target = '_blank'
      link.rel = 'noopener'
      captionEl.append(link)
    } else captionEl.append(credit)
    if (photos.length > 1) $('.arrows span').textContent = page.num(currentImage+1)+' / '+page.num(photos.length)
  }
  function display(index, startImage=0) {
    currentProject = index
    const project = projects[index]
    const pool = active.includes(project) ? active : page.collection(page.categoryOf(project))
    dialog.innerHTML = page.projectDetail(project,index,pool)
    slide(startImage)
    if (!dialog.open) dialog.showModal()
    dialog.scrollTop = 0
    $('#close').focus({preventScroll:true})
    $('#close').onclick = dismiss
    if ($('#next')) $('#next').onclick = () => {
      const next = projects.indexOf(pool[(pool.indexOf(project)+1)%pool.length])
      history.replaceState({...history.state, startImage:0},'','#project-'+projects[next].id)
      display(next)
    }
    dialog.querySelectorAll('[data-step]').forEach(btn => {
      btn.onclick = () => slide(currentImage + Number(btn.dataset.step))
    })
    let start
    $('figure').ontouchstart = event => { start = event.touches[0] }
    $('figure').ontouchend = event => {
      const end = event.changedTouches[0]
      if (!start) return
      const dx = end.clientX-start.clientX
      if (Math.abs(dx)>55 && Math.abs(dx)>Math.abs(end.clientY-start.clientY)*1.4)
        slide(currentImage+(dx<0?1:-1))
      start = null
    }
  }
  function dismiss() {
    if (history.state?.gallery) history.back()
    else {
      setCategory(category,true)
      sync()
      work.scrollIntoView()
    }
  }
  function sync() {
    const target = byID.get(location.hash.replace(/^#(?:item|project)-/,''))
    const section = new URL(location.href).searchParams.get('section')
    setCategory(target ? page.categoryOf(target) : section)
    if (target && location.hash==='#project-'+target.id) {
      display(projects.indexOf(target),history.state?.startImage || 0)
    } else if (dialog.open) {
      dialog.close()
      opener?.focus({preventScroll:true})
      opener = null
    }
  }
  document.querySelectorAll('[data-project]').forEach(link => {
    link.href = '#project-'+link.dataset.project
    link.setAttribute('aria-haspopup','dialog')
    link.onclick = event => {
      if (event.metaKey||event.ctrlKey||event.shiftKey||event.altKey) return
      event.preventDefault()
      opener=link
      history.pushState({gallery:true,startImage:Number(link.dataset.start)||0},'',link.href)
      sync()
    }
  })
  dialog.oncancel = event => { event.preventDefault(); dismiss() }
  dialog.onclick = event => { if (event.target===dialog) dismiss() }
  dialog.onkeydown = event => {
    if (event.key==='ArrowRight'||event.key==='ArrowLeft') {
      event.preventDefault()
      slide(currentImage+(event.key==='ArrowRight'?1:-1))
    }
  }
  window.addEventListener('popstate',sync)
  sync()
})()
