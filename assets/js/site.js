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

  const priceHtml = (p) => {
    if (p.price == null) return p.comingSoon ? '' : 'Message us for price';
    return p.comparePrice ? `<s>${peso(p.comparePrice)}</s>${peso(p.price)}` : peso(p.price);
  };

  const byId = {};
  function card(p) {
    const media = p.image
      ? `<img class="card__img" src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy">` +
        (p.hoverImage ? `<img class="card__img card__img--hover" src="${esc(p.hoverImage)}" alt="" loading="lazy">` : '')
      : '<div class="card__placeholder" aria-hidden="true"></div>';
    const soon = p.comingSoon ? '<span class="card__soon">COMING SOON</span>' : '';
    const badge = p.badge ? `<span class="badge">${esc(p.badge)}</span>` : '';
    const price = priceHtml(p);
    const inner = `<div class="card__media${p.comingSoon ? ' card__media--soon' : ''}">${media}${soon}${badge}</div>
      <h3 class="card__title">${esc(p.name)}</h3>
      ${price ? `<p class="card__price">${price}</p>` : ''}`;
    if (p.comingSoon || !p.id) return `<article class="card">${inner}</article>`;
    byId[p.id] = p;
    return `<article class="card"><button type="button" class="card__open" data-product="${esc(p.id)}" aria-label="View ${esc(p.name)}">${inner}</button></article>`;
  }

  document.querySelectorAll('[data-products]').forEach((el) => {
    const list = (window.TREAMIS_PRODUCTS || {})[el.dataset.products] || [];
    el.innerHTML = list.map(card).join('');
  });

  // ---------- lookbook: every photo of the pieces on a page ----------
  document.querySelectorAll('[data-lookbook]').forEach((el) => {
    const list = (window.TREAMIS_PRODUCTS || {})[el.dataset.lookbook] || [];
    el.innerHTML = list
      .flatMap((p) => (p.gallery || []).map((src) => ({ p, src })))
      .map(({ p, src }) => `<button type="button" class="look__item" data-product="${esc(p.id)}" data-start="${esc(src)}" aria-label="View ${esc(p.name)}"><img src="${esc(src)}" alt="${esc(p.name)}" loading="lazy"></button>`)
      .join('');
    list.forEach((p) => { if (p.id) byId[p.id] = p; });
  });

  // ---------- product window (gallery + order button) ----------
  const dialog = document.querySelector('#product-dialog');
  if (dialog) {
    const main = dialog.querySelector('.pd__main');
    const thumbs = dialog.querySelector('.pd__thumbs');
    const count = dialog.querySelector('.pd__count');
    const arrows = dialog.querySelectorAll('.pd__arrow');
    let photos = [];
    let current = 0;
    const show = (src) => {
      current = Math.max(0, photos.indexOf(src));
      main.src = src;
      thumbs.querySelectorAll('button').forEach((b) => b.setAttribute('aria-current', String(b.dataset.src === src)));
      count.textContent = photos.length > 1 ? `${current + 1} / ${photos.length}` : '';
      const active = thumbs.querySelector('[aria-current="true"]');
      if (active) active.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    };
    const step = (dir) => {
      if (photos.length < 2) return;
      show(photos[(current + dir + photos.length) % photos.length]);
    };
    dialog.querySelector('.pd__arrow--prev').addEventListener('click', () => step(-1));
    dialog.querySelector('.pd__arrow--next').addEventListener('click', () => step(1));
    dialog.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    });
    let touchX = null;
    main.parentElement.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
    main.parentElement.addEventListener('touchend', (e) => {
      if (touchX === null) return;
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
      touchX = null;
    });
    document.addEventListener('click', (e) => {
      const opener = e.target.closest('[data-product]');
      if (!opener) return;
      const p = byId[opener.dataset.product];
      if (!p) return;
      const gallery = p.gallery && p.gallery.length ? p.gallery : [p.image];
      dialog.querySelector('.pd__name').textContent = p.name;
      dialog.querySelector('.pd__price').innerHTML = priceHtml(p);
      dialog.querySelector('.pd__desc').textContent = p.description || '';
      dialog.querySelector('.pd__details').innerHTML = (p.details || []).map((d) => `<li>${esc(d)}</li>`).join('');
      main.alt = p.name;
      thumbs.innerHTML = gallery
        .map((src, i) => `<button type="button" data-src="${esc(src)}" aria-label="Photo ${i + 1}"><img src="${esc(src)}" alt="" loading="lazy"></button>`)
        .join('');
      thumbs.hidden = gallery.length < 2;
      photos = gallery;
      arrows.forEach((a) => (a.hidden = gallery.length < 2));
      show(opener.dataset.start && gallery.includes(opener.dataset.start) ? opener.dataset.start : gallery[0]);
      const email = dialog.dataset.email;
      dialog.querySelector('.pd__order').href =
        `mailto:${email}?subject=${encodeURIComponent('Order: ' + p.name)}&body=${encodeURIComponent(
          `Hi Treamis! I'd like to order the ${p.name}.\n\nSize (ring size / length): \nName: \nDelivery address: \nContact number: `
        )}`;
      dialog.showModal();
    });
    thumbs.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (b) show(b.dataset.src);
    });
    dialog.querySelector('.pd__close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  }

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
