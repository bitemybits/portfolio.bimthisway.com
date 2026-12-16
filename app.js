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
  function display(index) {
    currentProject = index
    const project = projects[index]
    dialog.innerHTML = page.projectDetail(project,index)
    slide(0)
    if (!dialog.open) dialog.showModal()
    dialog.scrollTop = 0
    $('#close').focus({preventScroll:true})
    $('#close').onclick = dismiss
    $('#next').onclick = () => {
      const next = (index+1)%projects.length
      history.replaceState(history.state,'','#project-'+projects[next].id)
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
      history.replaceState(null,'',location.pathname+location.search+'#work')
      sync()
    }
  }
  function sync() {
    const i = projects.findIndex(p => '#project-'+p.id===location.hash)
    if (i>=0) display(i)
    else if (dialog.open) {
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
      history.pushState({gallery:true},'',link.href)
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
  window.addEventListener('hashchange',sync)
  sync()
})()
