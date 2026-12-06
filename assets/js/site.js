/* Treamis Philippines: site behaviour (menu, product grids, testimonials, FAQ search, forms) */
(function () {
  'use strict';

  // ---------- mobile menu + dropdowns ----------
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle');
  if (toggle && header) {
    toggle.addEventListener('click', () => {
      const open = header.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }
  document.querySelectorAll('.nav__group > button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const group = btn.parentElement;
      const open = group.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    });
  });
  document.addEventListener('click', (e) => {
    document.querySelectorAll('.nav__group.is-open').forEach((g) => {
      if (!g.contains(e.target)) {
        g.classList.remove('is-open');
        g.querySelector('button')?.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // ---------- product grids ----------
  const peso = (n) =>
    '₱' + Number(n).toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' PHP';
  const esc = (s) =>
    String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

  function card(p) {
    const media = p.image
      ? `<img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy">`
      : '<div class="card__placeholder" aria-hidden="true"></div>';
    const soon = p.comingSoon ? '<span class="card__soon">COMING SOON</span>' : '';
    const badge = p.badge ? `<span class="badge">${esc(p.badge)}</span>` : '';
    let price = '';
    if (p.price != null) {
      price = p.comparePrice ? `<s>${peso(p.comparePrice)}</s>${peso(p.price)}` : peso(p.price);
    }
    return `<article class="card">
      <div class="card__media${p.comingSoon ? ' card__media--soon' : ''}">${media}${soon}${badge}</div>
      <h3 class="card__title">${esc(p.name)}</h3>
      ${price ? `<p class="card__price">${price}</p>` : ''}
    </article>`;
  }

  document.querySelectorAll('[data-products]').forEach((el) => {
    const list = (window.TREAMIS_PRODUCTS || {})[el.dataset.products] || [];
    el.innerHTML = list.map(card).join('');
  });

  // ---------- testimonials ----------
  document.querySelectorAll('[data-testimonials]').forEach((root) => {
    const slides = [...root.querySelectorAll('figure')];
    const dots = [...root.querySelectorAll('.dots button')];
    if (slides.length < 2) return;
    let i = 0;
    let timer;
    const show = (n) => {
      i = (n + slides.length) % slides.length;
      slides.forEach((s, k) => (s.hidden = k !== i));
      dots.forEach((d, k) => d.setAttribute('aria-current', String(k === i)));
    };
    const start = () => {
      clearInterval(timer);
      timer = setInterval(() => show(i + 1), 6000);
    };
    dots.forEach((d, k) => d.addEventListener('click', () => { show(k); start(); }));
    root.addEventListener('mouseenter', () => clearInterval(timer));
    root.addEventListener('mouseleave', start);
    show(0);
    start();
  });

  // ---------- hero video pause/play ----------
  document.querySelectorAll('[data-video-toggle]').forEach((btn) => {
    const video = btn.parentElement.querySelector('video');
    if (!video) return;
    btn.addEventListener('click', () => {
      if (video.paused) { video.play(); btn.textContent = '❚❚'; btn.setAttribute('aria-label', 'Pause video'); }
      else { video.pause(); btn.textContent = '▶'; btn.setAttribute('aria-label', 'Play video'); }
    });
  });

  // ---------- FAQ search ----------
  const faqInput = document.querySelector('#faq-search');
  if (faqInput) {
    const clear = document.querySelector('.faq-search button');
    const empty = document.querySelector('.faq-empty');
    const rows = [...document.querySelectorAll('.faq details')].map((d) => ({
      d,
      text: d.textContent.toLowerCase().replace(/\s+/g, ' '),
    }));
    const filter = () => {
      const terms = faqInput.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
      let shown = 0;
      rows.forEach(({ d, text }) => {
        const match = terms.every((t) => text.includes(t));
        d.hidden = !match;
        d.open = terms.length > 0 && match;
        if (match) shown++;
      });
      clear.hidden = terms.length === 0;
      empty.hidden = shown > 0;
    };
    faqInput.addEventListener('input', filter);
    clear.addEventListener('click', () => { faqInput.value = ''; filter(); faqInput.focus(); });
  }

  // ---------- forms: open the visitor's email app addressed to the shop ----------
  document.querySelectorAll('form[data-mailto]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const lines = [];
      data.forEach((v, k) => { if (k !== 'subject') lines.push(`${k}: ${v}`); });
      const subject = data.get('subject') || form.dataset.subject || 'Message from the website';
      window.location.href =
        `mailto:${form.dataset.mailto}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
      const note = form.querySelector('.form-note');
      if (note) note.textContent = 'Your email app should open with your message ready to send.';
    });
  });

  // ---------- reveal on scroll ----------
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
})();
