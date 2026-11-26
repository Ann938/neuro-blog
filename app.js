(function () {
  const B = window.BLOG;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const slugOf = (name) => (B.RUBRICS.find((r) => r.name === name) || {}).slug;
  const nameOf = (slug) => (B.RUBRICS.find((r) => r.slug === slug) || {}).name;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- Шапка и подвал ---------- */
  const LOGO = '<a class="logo" href="index.html" aria-label="Пикабу Нейро"><img class="logo__icon" src="img/logo-icon.svg" alt=""><img class="logo__text" src="img/logo-text.svg" alt=""></a>';
  const header = $('[data-header]');
  if (header) {
    header.outerHTML = `
      <header class="header"><div class="header__in">${LOGO}
        <nav class="nav"><a href="#">Ассистенты</a><a href="#">Модели</a><a href="#">Генерация изображений</a><a href="#">Тарифы</a><a class="is-active" href="index.html">Блог</a></nav>
        <a class="btn" href="#">Попробовать</a></div></header>
      <header class="header-mv"><button class="btn-icon" aria-label="Меню"><img src="img/menu.svg" width="24" height="24" alt=""></button>${LOGO}</header>`;
  }
  const footer = $('[data-footer]');
  if (footer) {
    footer.outerHTML = `
      <footer class="footer"><div class="footer__in">${LOGO.replace('class="logo"', 'class="logo"')}
        <div class="footer__row"><a href="#">О сервисе</a><a href="#">Ассистенты</a><a href="#">Модели</a><a href="#">Создать изображение</a><a href="#">Тарифы</a></div>
        <div class="footer__row footer__row--s"><a href="#">Пользовательское соглашение</a><a href="#">Политика конфиденциальности</a><a href="#">Политика работы с cookie</a></div>
        <div class="footer__row footer__row--s"><a href="#">Telegram</a><a href="#">VK</a></div>
      </div></footer>`;
  }

  /* ---------- Карточки ---------- */
  function card(a, big) {
    const pos = a.pos ? ` style="object-position:${a.pos}"` : '';
    const ic = big ? 24 : 16;
    return `<a class="card${big ? ' card--big' : ''}" href="article.html">
      <div class="card__media"><img src="${a.img}" alt=""${pos}>
        <div class="stats">
          <span class="counter"><img src="img/eye-${ic}.svg" alt="">${a.views}</span>
          <span class="counter"><img src="img/star-${ic}.svg" alt="">${a.rating}</span>
        </div></div>
      <div class="card__text">
        <div class="card__info"><span class="topic">${esc(a.rubric)}</span><span class="card__date">${a.date}</span></div>
        <p class="card__title">${esc(a.title)}</p>
      </div></a>`;
  }
  const gcard = (a) => `<a class="gcard" href="article.html"><img src="${a.img}" alt=""${a.pos ? ` style="object-position:${a.pos}"` : ''}><p>${esc(a.title)}</p></a>`;

  function tabs(active, toAll) {
    const items = [{ slug: '', name: 'Все' }].concat(B.RUBRICS);
    return items.map((r) => {
      const href = r.slug ? `all.html?tab=${r.slug}` : 'all.html';
      return `<a href="${href}" data-tab="${r.slug}" class="${!toAll && active === r.slug ? 'is-active' : ''}">${r.name}</a>`;
    }).join('');
  }

  /* ---------- Карусель «Популярные / Читайте также» ---------- */
  function initCarousel(root) {
    const track = $('.carousel__track', root);
    const [prev, next] = $$('.carousel__ctrl button', root);
    if (!track || !prev) return;
    const step = () => { const c = track.children[0]; return c ? c.offsetWidth + 16 : 0; };
    const upd = () => {
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    };
    prev.onclick = () => track.scrollBy({ left: -step() });
    next.onclick = () => track.scrollBy({ left: step() });
    track.addEventListener('scroll', upd, { passive: true });
    window.addEventListener('resize', upd);
    upd();
  }
  function fillCarousel(sel, ids) {
    const el = $(sel);
    if (!el) return;
    $('.carousel__track', el).innerHTML = ids.map((i) => gcard(B.ARTICLES[i])).join('');
    initCarousel(el);
  }

  /* ---------- Баннер ---------- */
  function initBanner() {
    const root = $('.banner');
    if (!root) return;
    const track = $('.banner__track', root);
    const n = track.children.length;
    const bullets = $('.bullets', root);
    bullets.innerHTML = Array.from({ length: n }, (_, i) => `<button aria-label="Слайд ${i + 1}"></button>`).join('');
    let cur = 0, timer;
    const go = (i) => {
      cur = (i + n) % n;
      track.style.transform = `translateX(${-cur * 100}%)`;
      $$('button', bullets).forEach((b, k) => b.classList.toggle('is-active', k === cur));
    };
    const auto = () => { clearInterval(timer); timer = setInterval(() => go(cur + 1), 6000); };
    $$('button', bullets).forEach((b, k) => (b.onclick = () => { go(k); auto(); }));
    $('.banner__arrow--prev', root).onclick = () => { go(cur - 1); auto(); };
    $('.banner__arrow--next', root).onclick = () => { go(cur + 1); auto(); };
    // свайп на МВ
    let x0 = null;
    track.addEventListener('touchstart', (e) => (x0 = e.touches[0].clientX), { passive: true });
    track.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) { go(cur + (dx < 0 ? 1 : -1)); auto(); }
      x0 = null;
    });
    go(0); auto();
  }

  /* ================= Главная блога ================= */
  if (document.body.dataset.page === 'home') {
    const params = new URLSearchParams(location.search);
    if (params.get('banner') === '0') {
      $('.banner').remove();
      $('.blog-top').classList.add('no-banner');
    } else initBanner();
    fillCarousel('#popular', B.POPULAR);
    $('#home-tabs').innerHTML = tabs(null, true);
    $('#sections').innerHTML = B.SECTIONS.map((s) => {
      const all = `all.html?tab=${slugOf(s.rubric)}`;
      return `<section class="section">
        <div class="section__head"><h2 class="h-sec">${s.rubric}</h2><a class="btn" href="${all}">Все статьи</a></div>
        <div class="grid">${s.items.map((id, i) => card(B.ARTICLES[id], i < 2)).join('')}</div>
        <a class="btn section__more-mv" href="${all}">Все статьи</a>
      </section>`;
    }).join('');
  }

  /* ================= Все статьи / рубрика ================= */
  if (document.body.dataset.page === 'all') {
    const PER_DV = 16, PER_MV = 12;
    const mq = window.matchMedia('(max-width: 1023px)');
    const grid = $('#grid'), pag = $('#pagination'), more = $('#more');
    let tab = new URLSearchParams(location.search).get('tab') || '';
    if (tab && !nameOf(tab)) tab = '';
    let page = 1, shown = PER_MV;

    const list = () => (tab ? B.ARTICLES.filter((a) => a.rubric === nameOf(tab) || (a.extra || []).includes(nameOf(tab))) : B.ARTICLES);
    // ряды ДВ: 2 большие, 3, 3 — повтор
    const isBig = (i) => i % 8 < 2;

    function renderHead() {
      const title = tab ? nameOf(tab) : 'Все статьи';
      $('#title').textContent = title;
      document.title = `${title} — блог Пикабу Нейро`;
      $('#crumb-cur').textContent = title;
      $$('#tabs a').forEach((a) => a.classList.toggle('is-active', a.dataset.tab === tab));
    }
    function pages() { return Math.max(1, Math.ceil(list().length / PER_DV)); }
    function renderPag() {
      const n = pages();
      if (n < 2) { pag.innerHTML = ''; return; }
      const nums = [];
      if (n <= 7) for (let i = 1; i <= n; i++) nums.push(i);
      else if (page <= 3) nums.push(1, 2, 3, '…', n);
      else if (page >= n - 2) nums.push(1, '…', n - 2, n - 1, n);
      else nums.push(1, '…', page, '…', n);
      let h = page > 1 ? '<button class="prev" data-p="' + (page - 1) + '" aria-label="Назад"><img src="img/page-next.svg" alt=""></button>' : '';
      h += nums.map((x) => (x === '…' ? '<span>...</span>' : `<button data-p="${x}" class="${x === page ? 'is-active' : ''}">${x}</button>`)).join('');
      if (page < n) h += '<button data-p="' + (page + 1) + '" aria-label="Вперёд"><img src="img/page-next.svg" alt=""></button>';
      pag.innerHTML = h;
    }
    function render() {
      const L = list();
      if (!L.length) { grid.innerHTML = '<p class="empty" style="grid-column:1/-1">В этой рубрике пока нет статей</p>'; pag.innerHTML = ''; more.hidden = true; return; }
      if (mq.matches) {
        grid.innerHTML = L.slice(0, shown).map((a) => card(a, false)).join('');
        more.hidden = shown >= L.length;
      } else {
        const from = (page - 1) * PER_DV;
        grid.innerHTML = L.slice(from, from + PER_DV).map((a, i) => card(a, isBig(i))).join('');
        renderPag();
      }
    }
    function setTab(t, push) {
      tab = t; page = 1; shown = PER_MV;
      renderHead(); render();
      if (push) history.pushState({ tab }, '', t ? `all.html?tab=${t}` : 'all.html');
      // при смене таба — к началу списка
      const top = $('#list-top').getBoundingClientRect().top + scrollY - 16;
      if (scrollY > top) scrollTo({ top, behavior: 'smooth' });
    }

    $('#tabs').innerHTML = tabs(tab, false);
    $('#tabs').addEventListener('click', (e) => {
      const a = e.target.closest('a');
      if (!a) return;
      e.preventDefault();
      setTab(a.dataset.tab, true);
      a.scrollIntoView({ inline: 'nearest', block: 'nearest' });
    });
    window.addEventListener('popstate', () => setTab(new URLSearchParams(location.search).get('tab') || '', false));
    pag.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      page = +b.dataset.p; render();
      scrollTo({ top: $('#list-top').getBoundingClientRect().top + scrollY - 16, behavior: 'smooth' });
    });
    more.addEventListener('click', () => { shown += PER_MV; render(); });
    mq.addEventListener('change', render);
    renderHead(); render();
    fillCarousel('#popular', B.POPULAR);
  }

  /* ================= Статья ================= */
  if (document.body.dataset.page === 'article') {
    document.body.classList.add('is-article');
    fillCarousel('#more', [15, 16, 17, 1, 9, 12]);

    // Аккордеон
    $$('.acc').forEach((acc) => {
      $('.acc__head', acc).addEventListener('click', () => {
        const open = acc.classList.toggle('is-open');
        $('.acc__head', acc).setAttribute('aria-expanded', open);
      });
    });

    // Содержание: подсветка текущего раздела
    const secs = $$('[data-sec]');
    const links = $$('.toc a, .toc-mv__list a');
    const header = $('.header-mv');
    const tocMv = $('.toc-mv');
    const offset = () => (header && getComputedStyle(header).display !== 'none' ? header.offsetHeight + 48 + 16 : 24);
    function spy() {
      let cur = secs[0].dataset.sec;
      secs.forEach((s) => { if (s.getBoundingClientRect().top - offset() - 8 <= 0) cur = s.dataset.sec; });
      links.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === '#' + cur));
      // МВ: панель появляется, когда долистали до блока автора
      const author = $('.author');
      const show = author.getBoundingClientRect().top <= (header ? header.offsetHeight : 56);
      tocMv.classList.toggle('is-shown', show);
      if (!show) tocMv.classList.remove('is-open');
    }
    links.forEach((l) => l.addEventListener('click', (e) => {
      e.preventDefault();
      const t = document.getElementById(l.getAttribute('href').slice(1));
      tocMv.classList.remove('is-open');
      scrollTo({ top: t.getBoundingClientRect().top + scrollY - offset(), behavior: 'smooth' });
    }));
    $('.toc-mv__head').addEventListener('click', () => tocMv.classList.toggle('is-open'));
    document.addEventListener('click', (e) => { if (!tocMv.contains(e.target)) tocMv.classList.remove('is-open'); });
    addEventListener('scroll', spy, { passive: true });
    addEventListener('resize', spy);
    spy();

    // Оценка
    const KEY = 'neuro-blog-rating:everyday-ai';
    const rate = $('.rate');
    const stars = $$('.stars button', rate);
    const box = $('.rate__val', rate);
    const fmt = (n) => n.toFixed(1).replace('.', ',');
    const plural = (n) => { const m10 = n % 10, m100 = n % 100; return m10 === 1 && m100 !== 11 ? 'оценка' : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? 'оценки' : 'оценок'; };
    let state = { sum: 0, count: 0, mine: 0 };
    try { state = JSON.parse(localStorage.getItem(KEY)) || state; } catch (e) {}
    function paint(n) { stars.forEach((s, i) => ($('img', s).src = i < n ? 'img/rate-filled.svg' : 'img/rate-empty.svg')); }
    function show() {
      paint(state.mine || Math.round(state.count ? state.sum / state.count : 0));
      box.innerHTML = state.count
        ? `<span class="rate__avg">${fmt(state.sum / state.count)}</span><span class="rate__cnt">${state.count} ${plural(state.count)}</span>`
        : '<span class="rate__none">Нет оценок</span>';
    }
    // «сервер»: имитация сохранения, ?fail=1 — проверка ошибки
    const save = (next) => new Promise((ok, fail) => setTimeout(() => (new URLSearchParams(location.search).get('fail') ? fail() : ok(next)), 350));
    stars.forEach((s, i) => {
      s.addEventListener('mouseenter', () => paint(i + 1));
      s.addEventListener('click', () => {
        const v = i + 1;
        const next = { sum: state.sum - (state.mine || 0) + v, count: state.count + (state.mine ? 0 : 1), mine: v };
        rate.classList.add('is-busy');
        save(next).then((res) => {
          state = res;
          try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
        }).catch(() => toast('Не удалось сохранить оценку')).finally(() => { rate.classList.remove('is-busy'); show(); });
      });
    });
    $('.stars', rate).addEventListener('mouseleave', show);
    show();

    // Поделиться
    const url = location.href.split('?')[0];
    const title = document.title;
    $('.share__copy').addEventListener('click', () => {
      (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(() => toast('Ссылка скопирована'), () => toast(url));
    });
    $('[data-share=tg]').href = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;
    $('[data-share=vk]').href = `https://vk.com/share.php?url=${encodeURIComponent(url)}`;
    $('[data-share=ok]').href = `https://connect.ok.ru/offer?url=${encodeURIComponent(url)}`;

    $('.back').addEventListener('click', (e) => { if (history.length > 1 && document.referrer.includes(location.host)) { e.preventDefault(); history.back(); } });
  }

  function toast(t) {
    let el = $('.toast');
    if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.appendChild(el); }
    el.textContent = t; el.classList.add('is-on');
    clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('is-on'), 2000);
  }
})();
