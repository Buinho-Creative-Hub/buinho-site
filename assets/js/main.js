// buinho.pt — comportamento do site: língua EN/PT, menu mobile, galeria de projetos

// ---- Língua -----------------------------------------------------------
(function () {
  var saved = 'en'
  try { saved = localStorage.getItem('buinho-lang') || 'en' } catch (e) {}
  setLang(saved)

  function setLang(lang) {
    document.documentElement.setAttribute('data-lang', lang)
    document.documentElement.setAttribute('lang', lang === 'pt' ? 'pt' : 'en')
    var btn = document.querySelector('.nav__lang')
    if (btn) btn.innerHTML = lang === 'en' ? '<strong>EN</strong> / PT' : 'EN / <strong>PT</strong>'
    try { localStorage.setItem('buinho-lang', lang) } catch (e) {}
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.nav__lang')
    if (!btn) return
    var current = document.documentElement.getAttribute('data-lang') || 'en'
    setLang(current === 'en' ? 'pt' : 'en')
  })
})()

// ---- Menu mobile ---------------------------------------------------------
document.addEventListener('click', function (e) {
  var burger = e.target.closest('.nav__burger')
  if (burger) {
    burger.classList.toggle('open')
    var links = document.querySelector('.nav__links')
    if (links) links.classList.toggle('open')
    return
  }
  // fechar ao clicar num link
  if (e.target.closest('.nav__links a')) {
    var b = document.querySelector('.nav__burger')
    var l = document.querySelector('.nav__links')
    if (b) b.classList.remove('open')
    if (l) l.classList.remove('open')
  }
})

// ---- Galeria de projetos dos residentes ------------------------------------
// Renderiza a partir de PORTFOLIO (portfolio-data.js) em qualquer elemento .portfolio[data-limit]
document.addEventListener('DOMContentLoaded', function () {
  var grids = document.querySelectorAll('.portfolio[data-render]')
  if (!grids.length || typeof PORTFOLIO === 'undefined') return

  grids.forEach(function (grid) {
    var limit = parseInt(grid.getAttribute('data-limit') || '0', 10)
    PORTFOLIO.forEach(function (p, i) {
      var a = document.createElement('a')
      a.href = 'https://buinho.pt/portfolio_page/' + p.slug + '/'
      a.target = '_blank'
      a.rel = 'noreferrer'
      if (limit && i >= limit) a.className = 'hidden-item'
      var img = document.createElement('img')
      img.src = 'assets/img/portfolio/' + p.slug + '.jpg'
      img.alt = p.title
      img.loading = 'lazy'
      var span = document.createElement('span')
      span.textContent = p.title
      a.appendChild(img)
      a.appendChild(span)
      grid.appendChild(a)
    })
  })

  // botão "ver todos"
  var moreBtn = document.querySelector('[data-show-all]')
  if (moreBtn) {
    moreBtn.addEventListener('click', function () {
      var grid = document.querySelector('.portfolio[data-render]')
      if (grid) grid.classList.add('show-all')
      moreBtn.style.display = 'none'
    })
  }
})
