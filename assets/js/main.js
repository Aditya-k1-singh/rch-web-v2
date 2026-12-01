(function () {
  'use strict';

  const RCH = window.RCH;
  const RES = RCH.contact.reservationsUrl;
  const page = document.body.dataset.page || '';
  const params = new URLSearchParams(location.search);

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const destById = Object.fromEntries(RCH.destinations.map((d) => [d.id, d]));
  const hotelById = Object.fromEntries(RCH.hotels.map((h) => [h.id, h]));
  const brandById = Object.fromEntries(RCH.brands.map((b) => [b.id, b]));
  const expById = Object.fromEntries(RCH.experiences.map((e) => [e.id, e]));
  const regionById = Object.fromEntries(RCH.regions.map((r) => [r.id, r]));
  const cityBySlug = Object.fromEntries(RCH.cities.map((c) => [c.slug, c]));

  const isLive = (h) => h.status !== 'upcoming';
  const hotelsIn = (citySlug) => RCH.hotels.filter((h) => h.citySlug === citySlug);
  const liveHotelsIn = (destId) => hotelsIn(destId).filter(isLive);

  const STATUS_ORDER = { new: 0, open: 1, upcoming: 2 };
  const sortHotels = (list) => list.slice().sort((a, b) =>
    (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || STATUS_ORDER[a.status] - STATUS_ORDER[b.status] || a.city.localeCompare(b.city));

  const AMENITIES = {
    wifi: ['bi-wifi', 'Free Wi-Fi'],
    pool: ['bi-water', 'Swimming pool'],
    spa: ['bi-flower2', 'Spa & wellness'],
    gym: ['bi-heart-pulse', 'Fitness centre'],
    dining: ['bi-cup-hot', 'Restaurant'],
    bar: ['bi-cup-straw', 'Bar & lounge'],
    banquet: ['bi-stars', 'Banquets & lawns'],
    business: ['bi-briefcase', 'Meeting rooms'],
    parking: ['bi-p-square', 'Parking'],
    beach: ['bi-umbrella', 'Beach access'],
    mountain: ['bi-image-alt', 'Mountain views'],
    garden: ['bi-tree', 'Gardens'],
    heritage: ['bi-bank', 'Heritage property'],
    safari: ['bi-binoculars', 'Safari desk'],
    transport: ['bi-car-front', 'Airport & city transfers']
  };

  const ROOM_CATEGORIES = {
    resort: [
      ['Deluxe Room', 'Garden or pool-facing stay with private sit-out.'],
      ['Premium Cottage', 'Generous living space surrounded by resort grounds.'],
      ['Suite', 'Separate living and sleeping quarters for longer stays.']
    ],
    city: [
      ['Superior Room', 'Quiet room with work desk and high-speed Wi-Fi.'],
      ['Executive Room', 'Higher floor views with upgraded furnishings.'],
      ['Suite', 'Separate living area suited to extended business travel.']
    ],
    inn: [
      ['Standard Room', 'Clean, well-appointed accommodation for smart stays.'],
      ['Deluxe Room', 'Additional floor space and seating corner.']
    ],
    heritage: [
      ['Heritage Room', 'High ceilings and period architecture with modern comforts.'],
      ['Palace Suite', 'Grand proportions overlooking the gardens.']
    ],
    lifestyle: [
      ['Premier Room', 'Contemporary design with smart in-room controls.'],
      ['Club Room', 'Upgraded amenities and workspace for work and leisure.'],
      ['Suite', 'Spacious signature suite for elevated city stays.']
    ]
  };

  function pad(n) { return String(n).padStart(2, '0'); }
  function isoDate(d) { return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; }
  function addDays(d, n) { const x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function parseDate(v) { const [y, m, d] = v.split('-').map(Number); return new Date(y, m - 1, d); }

  function locLine(h) {
    const parts = [];
    if (h.area && h.area !== h.city) parts.push(h.area);
    parts.push(h.city);
    if (h.state && h.state !== h.city) parts.push(h.state);
    return parts.join(', ');
  }

  /* ---------------------------------------------------------------------
     Shared components
     --------------------------------------------------------------------- */

  function placeholderMedia(brandName, label) {
    return `<div class="media media-empty" style="aspect-ratio:4/3">
      <svg viewBox="0 0 64 64" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M32 12c5 7 5 14 0 20-5-6-5-13 0-20z"/><path d="M32 32c8-3 15-1 20 5-8 3-15 1-20-5z"/><path d="M32 32c-8-3-15-1-20 5 8 3 15 1 20-5z"/><path d="M32 32c5 4 6 11 3 18-5-4-6-11-3-18z"/><path d="M32 32c-5 4-6 11-3 18 5-4 6-11 3-18z"/></g><circle cx="32" cy="32" r="2.4" fill="currentColor"/></svg>
      <span>${esc(brandName)}</span>
      <small>${esc(label)}</small>
    </div>`;
  }

  function destCard(d, idx = 99) {
    const live = liveHotelsIn(d.id).length;
    const soon = hotelsIn(d.id).length - live;
    const meta = live ? `${live} ${live === 1 ? 'stay' : 'stays'}` : soon ? 'Opening soon' : 'Explore';
    return `
      <a class="dest-card" href="${RCH.cityPage(d.id)}" data-dest="${d.id}">
        <div class="media"><img src="${d.image}" alt="${esc(d.name)}, ${esc(d.state)}" width="800" height="600" loading="${idx < 4 ? 'eager' : 'lazy'}"></div>
        <div class="dest-card-body">
          <span class="eyebrow">${esc(d.state)}</span>
          <h3>${esc(d.name)}</h3>
          <p>${esc(d.tagline)}</p>
          <div class="dest-meta"><span>${meta}</span><span class="go" aria-hidden="true"><i class="bi bi-arrow-right"></i></span></div>
        </div>
      </a>`;
  }

  function hotelCard(h, idx = 99) {
    const brand = brandById[h.brand];
    const badges = [];
    if (h.status === 'new') badges.push('<span class="badge-x badge-new">Newly opened</span>');
    if (h.status === 'upcoming') badges.push('<span class="badge-x badge-soon">Opening soon</span>');
    const imgSrc = h.thumb || h.image;
    const ctaText = isLive(h) ? 'Explore hotel' : 'View details';
    const mediaHtml = imgSrc
      ? `<div class="media"><img src="${imgSrc}" alt="${esc(h.name)}" width="760" height="570" loading="${idx < 6 ? 'eager' : 'lazy'}"></div>`
      : placeholderMedia(brand.name, h.status === 'upcoming' ? 'Opening soon' : h.city);
    return `
      <article class="hotel-card">
        ${mediaHtml}
        ${badges.length ? `<div class="badges">${badges.join('')}</div>` : ''}
        <div class="hotel-card-body">
          <span class="brand-tag">${esc(brand.name)}</span>
          <h3><a href="hotel.html?id=${h.id}">${esc(h.name)}</a></h3>
          <div class="loc"><i class="bi bi-geo-alt" aria-hidden="true"></i> ${esc(locLine(h))}</div>
          ${h.summary ? `<p class="summary">${esc(h.summary)}</p>` : '<div class="flex-grow-1"></div>'}
          <div class="hotel-card-foot">
            <span class="view">${ctaText} <i class="bi bi-arrow-right" aria-hidden="true"></i></span>
            ${!isLive(h) ? '<span class="chip chip-sm chip-gold">Coming soon</span>' : ''}
          </div>
        </div>
      </article>`;
  }

  function offerCard(o) {
    const cta = {
      book: `<a class="btn ${o.dark ? 'btn-gold' : 'btn-orchid'}" href="${RES}" target="_blank" rel="noopener">Book direct</a>`,
      member: `<button type="button" class="btn ${o.dark ? 'btn-gold' : 'btn-orchid'}" data-member>Unlock member rate</button>`,
      wedding: `<a class="btn ${o.dark ? 'btn-gold' : 'btn-orchid'}" href="weddings.html#enquire">Plan a wedding</a>`
    }[o.cta];
    return `
      <div class="offer-card ${o.dark ? 'is-dark' : ''}">
        <span class="badge-x ${o.dark ? 'badge-new' : 'chip-gold'} offer-tag">${esc(o.tag)}</span>
        <div class="offer-value">${esc(o.value)}<small>${esc(o.unit)}</small></div>
        <h3>${esc(o.title)}</h3>
        <p>${esc(o.desc)}</p>
        <div class="mb-3">${cta}</div>
        <div class="offer-terms"><i class="bi bi-info-circle" aria-hidden="true"></i> ${esc(o.terms)}</div>
      </div>`;
  }

  function emptyState(icon, title, text, actionHtml = '') {
    return `<div class="empty-state"><i class="bi ${icon}" aria-hidden="true"></i><h3>${title}</h3><p>${text}</p>${actionHtml}</div>`;
  }

  function toast(message, icon = 'bi-check2-circle') {
    const stack = $('#toastStack');
    if (!stack || !window.bootstrap) return;
    const el = document.createElement('div');
    el.className = 'toast toast-x';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    el.innerHTML = `<div class="toast-body"><i class="bi ${icon}" aria-hidden="true"></i><div>${message}</div>
      <button type="button" class="btn-close btn-close-white ms-auto" data-bs-dismiss="toast" aria-label="Close"></button></div>`;
    stack.appendChild(el);
    el.addEventListener('hidden.bs.toast', () => el.remove());
    new bootstrap.Toast(el, { delay: 5000 }).show();
  }

  /* ---------------------------------------------------------------------
     Global behaviour
     --------------------------------------------------------------------- */

  document.addEventListener('error', (e) => {
    if (e.target.tagName === 'IMG') e.target.classList.add('img-failed');
  }, true);

  $$('img[data-img]').forEach((im) => { im.src = RCH.pageImages[im.dataset.img] || ''; });

  const header = $('#siteHeader');
  const toTop = $('.to-top');
  function onScroll() {
    const y = window.scrollY;
    header?.classList.toggle('is-solid', y > 36);
    toTop?.classList.toggle('is-visible', y > 700);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-member]');
    if (!trigger) return;
    e.preventDefault();
    const oc = bootstrap.Offcanvas.getInstance($('#mobileNav'));
    if (oc) oc.hide();
    bootstrap.Modal.getOrCreateInstance($('#memberModal')).show();
  });

  const memberModal = $('#memberModal');
  if (memberModal) {
    $$('[data-member-form]', memberModal).forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!form.checkValidity()) {
          form.classList.add('was-validated');
          return;
        }
        $('.seg-tabs', memberModal).classList.add('d-none');
        $('.tab-content', memberModal).classList.add('d-none');
        $('.member-success', memberModal).classList.remove('d-none');
      });
    });
    memberModal.addEventListener('hidden.bs.modal', () => {
      $('.seg-tabs', memberModal).classList.remove('d-none');
      $('.tab-content', memberModal).classList.remove('d-none');
      $('.member-success', memberModal).classList.add('d-none');
      $$('[data-member-form]', memberModal).forEach((f) => { f.reset(); f.classList.remove('was-validated'); });
    });
  }

  $$('[data-newsletter]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = $('input', form);
      const msg = $('.newsletter-msg', form);
      const ok = input.checkValidity() && input.value.trim();
      msg.classList.toggle('is-error', !ok);
      msg.textContent = ok ? 'Thank you. Look out for our next seasonal letter.' : 'Please enter a valid email address.';
      if (ok) form.reset();
    });
  });

  function initBookingForm(form) {
    const fixedHotelId = form.dataset.fixedHotel || '';
    const where = $('select', form);
    const [inEl, outEl] = $$('input[type="date"]', form);
    const today = new Date();
    inEl.min = isoDate(today);
    inEl.value = isoDate(addDays(today, 1));
    outEl.min = isoDate(addDays(today, 2));
    outEl.value = isoDate(addDays(today, 2));

    inEl.addEventListener('change', () => {
      if (!inEl.value) return;
      const next = addDays(parseDate(inEl.value), 1);
      outEl.min = isoDate(next);
      if (!outEl.value || parseDate(outEl.value) <= parseDate(inEl.value)) outEl.value = isoDate(next);
      inEl.classList.remove('is-invalid');
    });
    outEl.addEventListener('change', () => outEl.classList.remove('is-invalid'));
    where?.addEventListener('change', () => where.classList.remove('is-invalid'));

    const counts = {};
    const summary = $('[data-guest-summary]', form);
    function renderGuests() {
      const parts = [
        `${counts.rooms} ${counts.rooms === 1 ? 'Room' : 'Rooms'}`,
        `${counts.adults} ${counts.adults === 1 ? 'Adult' : 'Adults'}`
      ];
      if (counts.children) parts.push(`${counts.children} ${counts.children === 1 ? 'Child' : 'Children'}`);
      summary.textContent = parts.join(', ');
    }
    $$('[data-stepper]', form).forEach((st) => {
      const key = st.dataset.stepper;
      const min = Number(st.dataset.min);
      const max = Number(st.dataset.max);
      const out = $('output', st);
      const [dec, inc] = $$('button', st);
      counts[key] = Number(out.textContent);
      const sync = () => {
        out.textContent = counts[key];
        dec.disabled = counts[key] <= min;
        inc.disabled = counts[key] >= max;
        renderGuests();
      };
      st.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-step]');
        if (!btn) return;
        counts[key] = Math.min(max, Math.max(min, counts[key] + Number(btn.dataset.step)));
        sync();
      });
      sync();
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let ok = true;
      if (where && !where.value) { where.classList.add('is-invalid'); ok = false; }
      if (!inEl.value || parseDate(inEl.value) < parseDate(isoDate(today))) { inEl.classList.add('is-invalid'); ok = false; }
      if (!outEl.value || !inEl.value || parseDate(outEl.value) <= parseDate(inEl.value)) { outEl.classList.add('is-invalid'); ok = false; }
      if (!ok) {
        toast('Please choose a destination and valid dates.', 'bi-exclamation-circle');
        return;
      }
      if (!fixedHotelId && where) {
        const [kind, id] = where.value.split(':');
        if (kind === 'city') {
          location.href = `${RCH.cityPage(id)}?in=${inEl.value}&out=${outEl.value}`;
          return;
        }
        const hotel = hotelById[id];
        const nights = Math.round((parseDate(outEl.value) - parseDate(inEl.value)) / 86400000);
        toast(`<strong>${esc(hotel.name)}</strong><br>${nights} ${nights === 1 ? 'night' : 'nights'} &middot; ${esc(summary.textContent)}.<br>Opening our booking engine.`, 'bi-calendar2-check');
        window.open(RCH.bookingUrl(hotel, inEl.value, outEl.value), '_blank', 'noopener');
        return;
      }
      const hotel = hotelById[fixedHotelId];
      const nights = Math.round((parseDate(outEl.value) - parseDate(inEl.value)) / 86400000);
      toast(`<strong>${esc(hotel.name)}</strong><br>${nights} ${nights === 1 ? 'night' : 'nights'} &middot; ${esc(summary.textContent)}.<br>Opening our booking engine.`, 'bi-calendar2-check');
      window.open(RCH.bookingUrl(hotel, inEl.value, outEl.value), '_blank', 'noopener');
    });
  }
  $$('[data-booking-form]').forEach(initBookingForm);

  function initEnquiryForms() {
    $$('[data-min-today]').forEach((el) => { el.min = isoDate(new Date()); });

    $$('[data-hotel-options]').forEach((sel) => {
      sortHotels(RCH.hotels).slice().sort((a, b) => a.city.localeCompare(b.city)).forEach((h) => {
        sel.insertAdjacentHTML('beforeend', `<option value="${h.id}">${esc(h.name)}, ${esc(h.city)}</option>`);
      });
    });

    $$('[data-wedding-destinations]').forEach((sel) => {
      const names = new Set(RCH.categoryCities.wedding);
      RCH.destinations.filter((d) => d.types.includes('wedding')).forEach((d) => names.add(d.name));
      [...names].sort().forEach((n) => sel.insertAdjacentHTML('beforeend', `<option>${esc(n)}</option>`));
      sel.insertAdjacentHTML('beforeend', '<option>Not sure yet</option>');
    });

    $$('[data-enquiry-form]').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!form.checkValidity()) {
          form.classList.add('was-validated');
          form.querySelector(':invalid')?.focus();
          return;
        }
        const success = document.createElement('div');
        success.className = 'success-state';
        success.setAttribute('aria-live', 'polite');
        success.innerHTML = `<i class="bi bi-check2-circle" aria-hidden="true"></i><h3>Enquiry received</h3><p>${esc(form.dataset.success)}</p>
          <button type="button" class="btn btn-ghost-dark">Send another message</button>`;
        form.classList.add('d-none');
        form.after(success);
        $('button', success).addEventListener('click', () => {
          form.reset();
          form.classList.remove('was-validated', 'd-none');
          success.remove();
        });
      });
    });
  }
  initEnquiryForms();

  function renderStats() {
    const el = $('#stats');
    if (!el) return;
    el.innerHTML = RCH.stats.map((s) => `
      <div class="stat">
        <div class="stat-num">${s.value}${s.suffix ? `<sup>${s.suffix}</sup>` : ''}</div>
        <div class="stat-label">${esc(s.label)}</div>
      </div>`).join('');
  }

  function renderBrands() {
    const el = $('#brandGrid');
    if (!el) return;
    el.innerHTML = RCH.brands.map((b, i) => `
      <article class="brand-card" data-brand-card>
        <div class="brand-card-inner">
          <div class="brand-face brand-front">
            <img src="${b.image}" alt="${esc(b.imageAlt)}" width="760" height="550" loading="lazy">
            <div class="brand-front-overlay" aria-hidden="true">
              <span class="brand-front-num">0${i + 1}</span>
              <span class="brand-front-title">${esc(b.name)}</span>
              <span class="brand-front-sub">${esc(b.sub)}</span>
            </div>
            <button type="button" class="brand-flip-btn" aria-expanded="false" aria-label="${esc(b.name)}, ${esc(b.sub)}. Open brand details"></button>
          </div>
          <div class="brand-face brand-back" aria-hidden="true">
            <div class="brand-back-head">
              <span class="num">0${i + 1}</span>
              <h3 class="brand-name">${esc(b.name)}<small>${esc(b.sub)}</small></h3>
            </div>
            <p>${esc(b.desc)}</p>
            <div class="brand-back-foot">
              <a class="arrow-link brand-cta" href="hotels.html?brand=${b.id}" tabindex="-1">Explore ${esc(b.name)} <i class="bi bi-arrow-right" aria-hidden="true"></i></a>
            </div>
          </div>
        </div>
      </article>`).join('');

    const cards = $$('[data-brand-card]', el);
    let lastPointerDown = 0;

    const setFlipped = (card, flipped) => {
      card.classList.toggle('is-flipped', flipped);
      const btn = $('.brand-flip-btn', card);
      const back = $('.brand-back', card);
      const cta = $('.brand-cta', card);
      btn?.setAttribute('aria-expanded', String(flipped));
      back?.setAttribute('aria-hidden', String(!flipped));
      if (cta) cta.tabIndex = flipped ? 0 : -1;
    };

    el.addEventListener('pointerdown', () => { lastPointerDown = Date.now(); });

    cards.forEach((card) => {
      const btn = $('.brand-flip-btn', card);

      card.addEventListener('mouseenter', () => {
        if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
          setFlipped(card, true);
        }
      });
      card.addEventListener('mouseleave', () => {
        if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !card.contains(document.activeElement)) {
          setFlipped(card, false);
        }
      });

      btn?.addEventListener('click', () => {
        const next = !card.classList.contains('is-flipped');
        cards.forEach((other) => { if (other !== card) setFlipped(other, false); });
        setFlipped(card, next);
      });

      btn?.addEventListener('focus', () => {
        // Flip automatically on keyboard Tab focus, without colliding with touch tap
        if (Date.now() - lastPointerDown > 400) {
          cards.forEach((other) => { if (other !== card) setFlipped(other, false); });
          setFlipped(card, true);
        }
      });

      card.addEventListener('focusout', (e) => {
        if (!card.contains(e.relatedTarget)) {
          setFlipped(card, false);
        }
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && card.classList.contains('is-flipped')) {
          setFlipped(card, false);
          btn?.focus();
        }
      });
    });

    document.addEventListener('click', (e) => {
      if (!el.contains(e.target)) {
        cards.forEach((card) => setFlipped(card, false));
      }
    });
  }

  /* ---------------------------------------------------------------------
     Home
     --------------------------------------------------------------------- */

  function initHome() {
    const slidesEl = $('#heroSlides');
    const dotsEl = $('#heroDots');
    const captionEl = $('#heroCaption');
    const slides = RCH.heroSlides;
    slidesEl.innerHTML = slides.map((s, i) => `
      <div class="hero-slide${i === 0 ? ' is-active' : ''}">
        <img src="${s.image}" alt="${esc(s.note)}, ${esc(s.place)}" width="1800" height="1012" ${i === 0 ? 'fetchpriority="high"' : 'loading="eager"'}>
      </div>`).join('');
    dotsEl.innerHTML = slides.map((s, i) => `<button type="button" class="${i === 0 ? 'is-active' : ''}" aria-label="Show ${esc(s.place)}"><span></span></button>`).join('');

    let current = 0;
    let timer = null;
    let leaveTimer = null;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const show = (i) => {
      const next = (i + slides.length) % slides.length;
      const slideEls = $$('.hero-slide', slidesEl);
      if (next !== current) {
        const prevEl = slideEls[current];
        slideEls.forEach((el) => el.classList.remove('is-leaving'));
        if (prevEl) {
          prevEl.classList.add('is-leaving');
          clearTimeout(leaveTimer);
          leaveTimer = setTimeout(() => prevEl.classList.remove('is-leaving'), 1400);
        }
      }
      current = next;
      slideEls.forEach((el, k) => {
        el.classList.toggle('is-active', k === current);
      });
      // Restart progress bar animation smoothly on the active dot
      $$('button', dotsEl).forEach((el, k) => {
        el.classList.remove('is-active');
        if (k === current) { void el.offsetWidth; el.classList.add('is-active'); }
      });
      captionEl.innerHTML = `Featured property<strong>${esc(slides[current].place)}</strong>${esc(slides[current].note)}`;
    };

    const startAuto = () => {
      if (reduceMotion) return;
      clearInterval(timer);
      timer = setInterval(() => show(current + 1), 5500);
    };

    dotsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      show($$('button', dotsEl).indexOf(btn));
      startAuto();
    });
    show(0);
    startAuto();

    renderHospitalityShowcase();
    renderBrands();
    renderMosaic();

    const flagshipIds = [
      'royal-orchid-beach-resort-spa-goa',
      'laxminarayan-palace-resort-vadodara',
      'royal-orchid-brindavan-garden-palace-spa-mysore',
      'hotel-royal-orchid-bangalore',
      'royal-orchid-metropole-mysuru',
      'regenta-resorts-sakleshpur'
    ];
    const featured = flagshipIds.map((id) => hotelById[id]).filter(Boolean);
    $('#featuredHotels').innerHTML = featured.map(hotelCard).join('');
  }

  function renderHospitalityShowcase() {
    const section = $('#hospitalityShowcase');
    const track = $('#hospTrack');
    const carousel = $('[data-hosp-carousel]', section || document);
    if (!section || !track || !carousel) return;

    const items = [
      { id: 'business', label: 'Business', sub: 'Business Hotels', image: 'assets/img/editorial/hero-bangalore-hrob.webp', alt: 'Hotel Royal Orchid Bengaluru illuminated facade for business stays' },
      { id: 'leisure', label: 'Leisure', sub: 'Holiday Destinations', image: 'assets/img/editorial/hero-goa-lagoon.webp', alt: 'Poolside lagoon retreat for holiday escapes in Goa' },
      { id: 'wedding', label: 'Wedding', sub: 'Wedding Destinations', image: RCH.img('wedding4', 900), alt: 'Floral chandeliers and warm lighting for destination weddings' },
      { id: 'wildlife', label: 'Wildlife', sub: 'Wildlife Parks', image: RCH.img('corbett', 900), alt: 'Bengal tiger in wilderness near our safari resorts' },
      { id: 'spiritual', label: 'Spiritual', sub: 'Religious Sites', image: RCH.img('amritsar', 900), alt: 'Sacred temple architecture illuminated at dusk' },
      { id: 'historical', label: 'Historic', sub: 'Historic Sites', image: 'assets/img/editorial/hero-metropole-mysore.webp', alt: 'Heritage colonnades of Royal Orchid Metropole, Mysore' }
    ];

    track.innerHTML = items.map((item, idx) => `
      <a class="hosp-card" href="destinations.html?type=${item.id}" style="--hosp-delay: ${Math.min(idx, 4) * 75}ms">
        <div class="hosp-media">
          <img src="${item.image}" alt="${esc(item.alt)}" width="480" height="640" loading="${idx < 5 ? 'eager' : 'lazy'}">
        </div>
        <div class="hosp-card-body">
          <span class="hosp-card-label">${esc(item.label)}</span>
          <span class="hosp-card-accent" aria-hidden="true"></span>
          <span class="hosp-card-sub">Explore ${esc(item.sub)} <i class="bi bi-arrow-right" aria-hidden="true"></i></span>
        </div>
      </a>`).join('');

    const viewport = $('.hosp-viewport', carousel);
    const prevBtn = $('[data-hosp-prev]', carousel);
    const nextBtn = $('[data-hosp-next]', carousel);
    const cards = $$('.hosp-card', track);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let current = 0;
    let autoTimer = null;
    let inViewport = false;

    const getMetrics = () => {
      if (!cards.length || !viewport) return { step: 0, maxIndex: 0 };
      const gap = parseFloat(getComputedStyle(track).gap) || 16;
      const cardWidth = cards[0].getBoundingClientRect().width;
      const step = cardWidth + gap;
      const visible = Math.max(1, Math.floor((viewport.clientWidth + gap + 2) / step));
      return { step, maxIndex: Math.max(0, cards.length - visible) };
    };

    const applySlide = () => {
      const { step, maxIndex } = getMetrics();
      if (current > maxIndex) current = maxIndex;
      if (current < 0) current = 0;
      const offset = current * step;
      track.style.transform = offset ? `translate3d(-${offset}px, 0, 0)` : 'translate3d(0, 0, 0)';
    };

    const go = (delta) => {
      const { maxIndex } = getMetrics();
      if (!maxIndex) return;
      current = current + delta;
      if (current < 0) current = maxIndex;
      else if (current > maxIndex) current = 0;
      applySlide();
    };

    const stopAuto = () => {
      clearInterval(autoTimer);
      autoTimer = null;
    };

    const startAuto = () => {
      stopAuto();
      if (reduceMotion || !inViewport) return;
      autoTimer = setInterval(() => go(1), 5500);
    };

    prevBtn?.addEventListener('click', () => { go(-1); stopAuto(); });
    nextBtn?.addEventListener('click', () => { go(1); stopAuto(); });

    carousel.addEventListener('mouseenter', stopAuto);
    carousel.addEventListener('mouseleave', startAuto);
    carousel.addEventListener('focusin', stopAuto);
    carousel.addEventListener('focusout', (e) => {
      if (!carousel.contains(e.relatedTarget)) startAuto();
    });

    carousel.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); stopAuto(); }
      if (e.key === 'ArrowRight') { e.preventDefault(); go(1); stopAuto(); }
    });

    let touchStartX = 0;
    let touchDeltaX = 0;
    viewport?.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].clientX;
      touchDeltaX = 0;
      stopAuto();
    }, { passive: true });
    viewport?.addEventListener('touchmove', (e) => {
      touchDeltaX = e.touches[0].clientX - touchStartX;
    }, { passive: true });
    viewport?.addEventListener('touchend', () => {
      if (Math.abs(touchDeltaX) > 40) go(touchDeltaX < 0 ? 1 : -1);
      startAuto();
    });

    window.addEventListener('resize', applySlide, { passive: true });
    applySlide();

    const revealSection = () => {
      section.classList.remove('is-pending');
      section.classList.add('is-visible');
      setTimeout(() => section.classList.add('is-revealed'), 900);
    };

    if (!reduceMotion && 'IntersectionObserver' in window) {
      const rect = section.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.94) {
        section.classList.add('is-pending');
      } else {
        revealSection();
      }

      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          inViewport = entry.isIntersecting;
          if (entry.isIntersecting) {
            revealSection();
            startAuto();
          } else {
            stopAuto();
          }
        });
      }, { threshold: 0.16 });
      io.observe(section);
    } else {
      inViewport = true;
      revealSection();
    }
  }

  function renderMosaic() {
    const tabs = $('#mosaicTabs');
    const grid = $('#mosaic');
    const featured = ['goa', 'jaipur', 'mysore', 'vadodara', 'amritsar', 'sri-lanka'];
    tabs.innerHTML = [{ id: 'all', name: 'Featured' }, ...RCH.regions]
      .map((r, i) => `<button type="button" role="tab" class="${i === 0 ? 'is-active' : ''}" data-region="${r.id}" aria-selected="${i === 0}">${esc(r.name)}</button>`).join('');

    const draw = (region) => {
      const list = region === 'all'
        ? featured.map((id) => destById[id]).filter(Boolean)
        : RCH.destinations.filter((d) => d.region === region).slice(0, 6);
      grid.innerHTML = list.map(destCard).join('');
    };
    tabs.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      $$('button', tabs).forEach((b) => { b.classList.toggle('is-active', b === btn); b.setAttribute('aria-selected', String(b === btn)); });
      draw(btn.dataset.region);
    });
    draw('all');
  }

  /* ---------------------------------------------------------------------
     Destinations explorer
     --------------------------------------------------------------------- */

  function initDestinations() {
    const state = {
      region: regionById[params.get('region')] ? params.get('region') : 'all',
      type: expById[params.get('type')] ? params.get('type') : 'all',
      q: params.get('q') || ''
    };

    const regionChips = $('#regionChips');
    const typeChips = $('#typeChips');
    const search = $('#destSearch');
    const grid = $('#destGrid');
    const count = $('#destCount');
    const resetBtn = $('#destResetBtn');
    search.value = state.q;

    regionChips.innerHTML = [{ id: 'all', name: 'All regions' }, ...RCH.regions]
      .map((r) => `<button type="button" class="chip" data-region="${r.id}">${esc(r.name)}</button>`).join('');
    typeChips.innerHTML = [{ id: 'all', name: 'Any', icon: 'bi-grid' }, ...RCH.experiences]
      .map((x) => `<button type="button" class="chip" data-type="${x.id}"><i class="bi ${x.icon}" aria-hidden="true"></i> ${esc(x.name)}</button>`).join('');

    const matches = (d) => {
      if (state.region !== 'all' && d.region !== state.region) return false;
      if (state.type !== 'all' && !d.types.includes(state.type)) return false;
      if (state.q) {
        const hay = [d.name, d.state, d.tagline, ...d.types.map((t) => expById[t].name), ...hotelsIn(d.id).map((h) => h.name)].join(' ').toLowerCase();
        if (!hay.includes(state.q.toLowerCase())) return false;
      }
      return true;
    };

    const draw = () => {
      $$('.chip', regionChips).forEach((c) => c.classList.toggle('is-active', c.dataset.region === state.region));
      $$('.chip', typeChips).forEach((c) => c.classList.toggle('is-active', c.dataset.type === state.type));
      const hasFilter = state.region !== 'all' || state.type !== 'all' || Boolean(state.q);
      if (resetBtn) resetBtn.hidden = !hasFilter;

      const list = RCH.destinations.filter(matches);
      count.innerHTML = `Showing <strong>${list.length}</strong> of ${RCH.destinations.length} destinations`;
      grid.innerHTML = list.length
        ? list.map(destCard).join('')
        : emptyState('bi-compass', 'No destinations match', 'Try another region or experience, or browse all cities below.',
          '<button type="button" class="btn btn-orchid" data-reset>Clear filters</button>');

      const url = new URL(location.href);
      ['region', 'type', 'q'].forEach((k) => {
        const v = state[k];
        if (v && v !== 'all') url.searchParams.set(k, v); else url.searchParams.delete(k);
      });
      history.replaceState(null, '', url);
    };

    const reset = () => {
      state.region = 'all';
      state.type = 'all';
      state.q = '';
      search.value = '';
      draw();
    };

    regionChips.addEventListener('click', (e) => { const c = e.target.closest('.chip'); if (c) { state.region = c.dataset.region; draw(); } });
    typeChips.addEventListener('click', (e) => { const c = e.target.closest('.chip'); if (c) { state.type = c.dataset.type; draw(); } });
    search.addEventListener('input', () => { state.q = search.value.trim(); draw(); });
    resetBtn?.addEventListener('click', reset);
    grid.addEventListener('click', (e) => { if (e.target.closest('[data-reset]')) reset(); });
    draw();

    const byLetter = {};
    RCH.cities.forEach((c) => { (byLetter[c.name[0].toUpperCase()] ||= []).push(c); });
    $('#cityIndex').innerHTML = Object.keys(byLetter).sort().map((letter) => `
      <div class="city-letter">
        <h4>${letter}</h4>
        ${byLetter[letter].map((c) => `<a href="${RCH.cityPage(c.slug)}" class="${c.hasStory ? 'has-story' : ''}">${esc(c.name)} <small>${c.count || 'soon'}</small></a>`).join('')}
      </div>`).join('');
  }

  /* ---------------------------------------------------------------------
     Destination redirect / fallback
     --------------------------------------------------------------------- */

  function initDestination() {
    const id = params.get('id');
    const slug = cityBySlug[id] ? id : { bengaluru: 'bangalore', mysuru: 'mysore' }[id];
    if (slug) {
      location.replace(RCH.cityPage(slug));
      return;
    }
    $('#destRoot').innerHTML = notFoundHtml('bi-compass', 'We couldn\'t find that destination', 'Explore all of our destinations instead.', '<a class="btn btn-orchid" href="destinations.html">All destinations</a>');
  }

  function notFoundHtml(icon, title, text, action) {
    return `
      <section class="page-hero">
        <div class="media"><img src="${RCH.pageImages.destinationsHero}" alt=""></div>
        <div class="container-xxl page-hero-inner">
          <ol class="crumbs"><li><a href="index.html">Home</a></li><li><a href="destinations.html">Destinations</a></li></ol>
          <h1>Not found</h1>
        </div>
      </section>
      <section class="section"><div class="container-xxl">${emptyState(icon, title, text, action)}</div></section>`;
  }

  function openGallery(images, start, title) {
    let modal = $('#galleryModal');
    if (!modal) {
      document.body.insertAdjacentHTML('beforeend', `
        <div class="modal fade lightbox" id="galleryModal" tabindex="-1" aria-label="Photo gallery" aria-hidden="true">
          <div class="modal-dialog modal-dialog-centered modal-xl">
            <div class="modal-content">
              <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
              <p class="lightbox-title"></p>
              <div id="galleryCarousel" class="carousel slide">
                <div class="carousel-inner"></div>
                <button class="carousel-control-prev" type="button" data-bs-target="#galleryCarousel" data-bs-slide="prev"><span class="carousel-control-prev-icon" aria-hidden="true"></span><span class="visually-hidden">Previous</span></button>
                <button class="carousel-control-next" type="button" data-bs-target="#galleryCarousel" data-bs-slide="next"><span class="carousel-control-next-icon" aria-hidden="true"></span><span class="visually-hidden">Next</span></button>
              </div>
            </div>
          </div>
        </div>`);
      modal = $('#galleryModal');
    }
    $('.lightbox-title', modal).textContent = title;
    $('.carousel-inner', modal).innerHTML = images.map((src, i) => `
      <div class="carousel-item ${i === start ? 'active' : ''}"><img src="${src}" alt="${esc(title)} photo ${i + 1}" loading="lazy"></div>`).join('');
    bootstrap.Carousel.getInstance($('#galleryCarousel'))?.dispose();
    bootstrap.Modal.getOrCreateInstance(modal).show();
  }

  function cityHotelCard(h, idx = 99) {
    const brand = brandById[h.brand];
    const photos = (h.gallery && h.gallery.length ? h.gallery : [h.image]).filter(Boolean);
    const live = isLive(h);
    const thumbSrc = h.thumb || h.image;
    const mediaHtml = thumbSrc
      ? `<button type="button" class="city-hotel-media media" data-gallery-hotel="${h.id}" aria-label="View photos of ${esc(h.name)}">
          <img src="${thumbSrc}" alt="${esc(h.name)}" width="760" height="570" loading="${idx < 3 ? 'eager' : 'lazy'}">
          ${photos.length > 1 ? `<span class="photo-count"><i class="bi bi-images" aria-hidden="true"></i> ${photos.length}</span>` : ''}
          ${h.status === 'new' ? '<span class="badge-x badge-new">Newly opened</span>' : ''}
          ${h.status === 'upcoming' ? '<span class="badge-x badge-soon">Opening soon</span>' : ''}
        </button>`
      : `<div class="city-hotel-media media media-empty">
          <svg viewBox="0 0 64 64" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M32 12c5 7 5 14 0 20-5-6-5-13 0-20z"/><path d="M32 32c8-3 15-1 20 5-8 3-15 1-20-5z"/><path d="M32 32c-8-3-15-1-20 5 8 3 15 1 20-5z"/><path d="M32 32c5 4 6 11 3 18-5-4-6-11-3-18z"/><path d="M32 32c-5 4-6 11-3 18 5-4 6-11 3-18z"/></g><circle cx="32" cy="32" r="2.4" fill="currentColor"/></svg>
          <span>${esc(brand.name)}</span>
          <small>${h.status === 'upcoming' ? 'Opening soon' : esc(h.city)}</small>
        </div>`;
    return `
      <article class="city-hotel" id="${h.id}">
        ${mediaHtml}
        <div class="city-hotel-body">
          <span class="brand-tag">${esc(brand.name)}</span>
          <h3><a href="hotel.html?id=${h.id}">${esc(h.name)}</a></h3>
          ${h.address ? `<p class="city-hotel-addr"><i class="bi bi-geo-alt" aria-hidden="true"></i> ${esc(h.address)}</p>` : ''}
          ${h.distances && h.distances.length ? `<ul class="city-hotel-dist">
            ${h.distances.map(([place, dist, kind]) => `<li><i class="bi ${kind === 'airport' ? 'bi-airplane' : 'bi-train-front'}" aria-hidden="true"></i> ${esc(place)}${dist ? ` <strong>${esc(dist)}</strong>` : ''}</li>`).join('')}
          </ul>` : ''}
          <p class="city-hotel-summary">${esc(h.summary)}</p>
          <div class="city-hotel-foot">
            <div class="city-hotel-amenities">
              ${(h.amenities || []).filter((a) => AMENITIES[a]).slice(0, 5).map((a) => `<span title="${AMENITIES[a][1]}"><i class="bi ${AMENITIES[a][0]}" aria-hidden="true"></i><span class="visually-hidden">${AMENITIES[a][1]}</span></span>`).join('')}
            </div>
            <div class="city-hotel-actions">
              <a class="btn btn-ghost-dark btn-sm" href="hotel.html?id=${h.id}">Explore hotel</a>
              ${live ? `<a class="btn btn-gold btn-sm" data-book="${h.id}" href="${RCH.bookingUrl(h)}" target="_blank" rel="noopener">Book direct</a>`
        : `<a class="btn btn-orchid btn-sm" href="contact.html?topic=booking&hotel=${h.id}">Register interest</a>`}
            </div>
          </div>
        </div>
      </article>`;
  }

  function initCity() {
    const root = $('#cityRoot');
    const slug = document.body.dataset.city;
    const city = cityBySlug[slug];
    if (!city) {
      root.innerHTML = notFoundHtml('bi-compass', 'We couldn\'t find that city', 'Explore all of our destinations instead.', '<a class="btn btn-orchid" href="destinations.html">All destinations</a>');
      return;
    }

    const story = destById[slug];
    const region = regionById[city.region];
    const stays = sortHotels(hotelsIn(slug));
    const open = stays.filter(isLive);
    const soon = stays.filter((h) => !isLive(h));
    const lead = open[0] || stays[0];
    const heroImg = story ? story.image : (lead && (lead.gallery?.[0] || lead.image)) || RCH.pageImages.hotelsHero;
    const nearby = RCH.cities.filter((c) => c.region === city.region && c.slug !== slug && c.count).slice(0, 10);
    document.title = `Hotels in ${city.name} | Royal Orchid & Regenta Hotels`;

    const today = new Date();
    const validDate = (v) => /^\d{4}-\d{2}-\d{2}$/.test(v || '') && parseDate(v) >= parseDate(isoDate(today));
    let checkIn = validDate(params.get('in')) ? params.get('in') : isoDate(addDays(today, 1));
    let checkOut = validDate(params.get('out')) && parseDate(params.get('out')) > parseDate(checkIn) ? params.get('out') : isoDate(addDays(parseDate(checkIn), 1));

    const switcher = RCH.regions.map((r) => {
      const list = RCH.cities.filter((c) => c.region === r.id && (c.count || c.upcoming || c.hasStory));
      return `<optgroup label="${r.name}">${list.map((c) => `<option value="${c.slug}" ${c.slug === slug ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</optgroup>`;
    }).join('');

    const countLabel = open.length
      ? `${open.length} ${open.length === 1 ? 'hotel' : 'hotels & resorts'}${soon.length ? `, ${soon.length} opening soon` : ''}`
      : `${soon.length} opening soon`;

    root.innerHTML = `
      <section class="page-hero">
        <div class="media"><img src="${heroImg}" alt="${esc(city.name)}" fetchpriority="high"></div>
        <div class="container-xxl page-hero-inner">
          <ol class="crumbs">
            <li><a href="index.html">Home</a></li>
            <li><a href="destinations.html">Destinations</a></li>
            <li><a href="destinations.html?region=${region.id}">${esc(region.name)}</a></li>
            <li>${esc(city.name)}</li>
          </ol>
          <span class="eyebrow">${esc(city.state !== city.name ? city.state : `${region.name} India`)}</span>
          <h1>Hotels &amp; Resorts in <em>${esc(city.name)}</em></h1>
          <p class="lead-hero">${story ? esc(story.tagline) : `${countLabel} in ${esc(city.name)}, hosted with warm Royal Orchid &amp; Regenta hospitality.`}</p>
        </div>
      </section>

      <div class="city-bar">
        <div class="container-xxl">
          <form class="city-bar-inner" data-city-bar>
            <label class="city-bar-field city-bar-where">
              <span><i class="bi bi-geo-alt" aria-hidden="true"></i> Destination</span>
              <select class="form-select" id="citySwitch" aria-label="Switch destination city">${switcher}</select>
            </label>
            <label class="city-bar-field">
              <span><i class="bi bi-calendar-event" aria-hidden="true"></i> Check in</span>
              <input type="date" class="form-control" id="cityIn" value="${checkIn}" min="${isoDate(today)}">
            </label>
            <label class="city-bar-field">
              <span><i class="bi bi-calendar-check" aria-hidden="true"></i> Check out</span>
              <input type="date" class="form-control" id="cityOut" value="${checkOut}" min="${isoDate(addDays(parseDate(checkIn), 1))}">
            </label>
            <p class="city-bar-count"><strong>${open.length || soon.length}</strong> ${open.length ? (open.length === 1 ? 'stay' : 'stays') : 'upcoming'}<small>Updates direct booking dates</small></p>
          </form>
        </div>
      </div>

      <section class="section">
        <div class="container-xxl">
          <div class="row g-5">
            <div class="col-lg-8">
              <div class="city-hotel-list">
                ${open.length ? open.map(cityHotelCard).join('') : ''}
                ${soon.length ? `<h2 class="city-soon-title">Opening soon in ${esc(city.name)}</h2>${soon.map(cityHotelCard).join('')}` : ''}
                ${!stays.length ? emptyState('bi-building', 'Hotels coming soon', `We're preparing new stays in ${esc(city.name)}.`, '<a class="btn btn-orchid" href="hotels.html">Browse all hotels</a>') : ''}
              </div>
            </div>
            <aside class="col-lg-4">
              <div class="city-aside">
                ${story ? `
                <div class="glance">
                  <h3>${esc(city.name)} at a glance</h3>
                  <div class="glance-item"><i class="bi bi-sun" aria-hidden="true"></i><div><small>Best time to visit</small><span>${esc(story.bestTime)}</span></div></div>
                  <div class="glance-item"><i class="bi bi-airplane" aria-hidden="true"></i><div><small>Getting there</small><span>${esc(story.gettingThere)}</span></div></div>
                  <a class="btn btn-ghost-dark w-100 mt-2" href="#guide">Read destination guide</a>
                </div>` : ''}
                <div class="glance">
                  <h3>Location &amp; Reservations</h3>
                  <p class="text-muted small mb-3">Our central reservations team can recommend the best address for your stay.</p>
                  <div class="d-grid gap-2">
                    <a class="btn btn-orchid" href="${RCH.contact.phoneHref}"><i class="bi bi-telephone" aria-hidden="true"></i> ${RCH.contact.phone}</a>
                    <button type="button" class="btn btn-ghost-dark" data-load-map="${encodeURIComponent(`${lead ? lead.name : city.name}, ${city.name}`)}">
                      <i class="bi bi-map" aria-hidden="true"></i> Show city map
                    </button>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      ${story ? `
      <section class="section section-sand" id="guide">
        <div class="container-xxl">
          <div class="row g-4 align-items-start mb-4">
            <div class="col-lg-4">
              <span class="eyebrow">Destination guide</span>
              <h2 class="section-title">Discover ${esc(city.name)}</h2>
            </div>
            <div class="col-lg-8">
              <p class="story-lead mb-0">${esc(story.story)}</p>
            </div>
          </div>
          <div class="highlights">
            ${story.highlights.map(([title, text], i) => `
              <div class="highlight"><span class="n">${pad(i + 1)}</span><div><h4>${esc(title)}</h4><p>${esc(text)}</p></div></div>`).join('')}
          </div>
        </div>
      </section>` : ''}

      ${nearby.length ? `
      <section class="section-tight">
        <div class="container-xxl">
          <span class="eyebrow">More in ${esc(region.name)}${city.region === 'international' ? '' : ' India'}</span>
          <div class="chip-row mt-3">
            ${nearby.map((c) => `<a class="chip" href="${RCH.cityPage(c.slug)}">${esc(c.name)} <small class="text-muted">${c.count}</small></a>`).join('')}
          </div>
        </div>
      </section>` : ''}`;

    const inEl = $('#cityIn');
    const outEl = $('#cityOut');
    const syncBooking = () => {
      $$('[data-book]', root).forEach((a) => { a.href = RCH.bookingUrl(hotelById[a.dataset.book], checkIn, checkOut); });
      const url = new URL(location.href);
      url.searchParams.set('in', checkIn);
      url.searchParams.set('out', checkOut);
      history.replaceState(null, '', url);
    };
    inEl.addEventListener('change', () => {
      if (!validDate(inEl.value)) { inEl.value = checkIn; return; }
      checkIn = inEl.value;
      const next = addDays(parseDate(checkIn), 1);
      outEl.min = isoDate(next);
      if (parseDate(outEl.value) <= parseDate(checkIn)) outEl.value = isoDate(next);
      checkOut = outEl.value;
      syncBooking();
    });
    outEl.addEventListener('change', () => {
      if (!outEl.value || parseDate(outEl.value) <= parseDate(checkIn)) { outEl.value = checkOut; return; }
      checkOut = outEl.value;
      syncBooking();
    });
    if (params.get('in')) syncBooking();

    $('#citySwitch').addEventListener('change', (e) => {
      location.href = `${RCH.cityPage(e.target.value)}?in=${checkIn}&out=${checkOut}`;
    });

    root.addEventListener('click', (e) => {
      const tile = e.target.closest('[data-gallery-hotel]');
      if (tile) {
        const h = hotelById[tile.dataset.galleryHotel];
        openGallery(h.gallery && h.gallery.length ? h.gallery : [h.image], 0, h.name);
        return;
      }
      const mapBtn = e.target.closest('[data-load-map]');
      if (mapBtn) {
        const q = mapBtn.dataset.loadMap;
        mapBtn.outerHTML = `<div class="map-embed mt-2"><iframe title="Map of ${esc(city.name)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${q}&output=embed"></iframe></div>`;
      }
    });
  }

  /* ---------------------------------------------------------------------
     Hotels directory (paginated Load More over complete 137-hotel dataset)
     --------------------------------------------------------------------- */

  function initHotels() {
    const search = $('#hotelSearch');
    const brandSel = $('#brandFilter');
    const regionSel = $('#regionFilter');
    const typeSel = $('#typeFilter');
    const seg = $('#statusSeg');
    const grid = $('#hotelGrid');
    const count = $('#hotelCount');
    const loadMoreWrap = $('#loadMoreWrap');
    const loadMoreBtn = $('#loadMoreBtn');
    const PAGE_SIZE = 12;

    brandSel.innerHTML = '<option value="all">All brands</option>' + RCH.brands.map((b) => `<option value="${b.id}">${esc(b.name)}</option>`).join('');
    regionSel.innerHTML = '<option value="all">All regions</option>' + RCH.regions.map((r) => `<option value="${r.id}">${esc(r.name)}</option>`).join('');
    typeSel.innerHTML = '<option value="all">Any experience</option>' + RCH.experiences.map((x) => `<option value="${x.id}">${esc(x.name)}</option>`).join('');

    const state = {
      q: params.get('q') || '',
      brand: brandById[params.get('brand')] ? params.get('brand') : 'all',
      region: regionById[params.get('region')] ? params.get('region') : 'all',
      type: expById[params.get('type')] ? params.get('type') : 'all',
      status: ['open', 'new', 'upcoming'].includes(params.get('status')) ? params.get('status') : 'all',
      limit: PAGE_SIZE
    };
    search.value = state.q;
    brandSel.value = state.brand;
    regionSel.value = state.region;
    typeSel.value = state.type;

    const matches = (h) => {
      if (state.brand !== 'all' && h.brand !== state.brand) return false;
      if (state.region !== 'all' && h.region !== state.region) return false;
      if (state.type !== 'all' && !h.types.includes(state.type)) return false;
      if (state.status === 'open' && h.status === 'upcoming') return false;
      if (state.status === 'new' && h.status !== 'new') return false;
      if (state.status === 'upcoming' && h.status !== 'upcoming') return false;
      if (state.q) {
        const q = state.q.toLowerCase().replace(/^bengaluru$/, 'bangalore').replace(/^mysuru$/, 'mysore');
        const hay = [h.name, h.city, h.state, h.address, brandById[h.brand].name].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    };

    const draw = () => {
      $$('button', seg).forEach((b) => b.classList.toggle('is-active', b.dataset.status === state.status));
      const list = sortHotels(RCH.hotels.filter(matches));
      const visible = list.slice(0, state.limit);

      count.innerHTML = list.length
        ? `Showing <strong>${visible.length}</strong> of <strong>${list.length}</strong> ${list.length === 1 ? 'hotel' : 'hotels'}`
        : '<strong>0</strong> hotels found';

      grid.innerHTML = visible.length
        ? visible.map(hotelCard).join('')
        : `<div style="grid-column: 1 / -1">${emptyState('bi-search', 'No hotels match your filters', `Try clearing one or more filters, or call ${RCH.contact.phone}.`, '<button type="button" class="btn btn-orchid" data-reset>Reset filters</button>')}</div>`;

      if (list.length > visible.length) {
        loadMoreWrap.hidden = false;
        loadMoreBtn.textContent = `Load more hotels (${list.length - visible.length} remaining)`;
      } else {
        loadMoreWrap.hidden = true;
      }

      const url = new URL(location.href);
      ['q', 'brand', 'region', 'type', 'status'].forEach((k) => {
        const v = state[k];
        if (v && v !== 'all') url.searchParams.set(k, v); else url.searchParams.delete(k);
      });
      history.replaceState(null, '', url);
    };

    const reset = () => {
      Object.assign(state, { q: '', brand: 'all', region: 'all', type: 'all', status: 'all', limit: PAGE_SIZE });
      search.value = ''; brandSel.value = 'all'; regionSel.value = 'all'; typeSel.value = 'all';
      draw();
    };

    search.addEventListener('input', () => { state.q = search.value.trim(); state.limit = PAGE_SIZE; draw(); });
    brandSel.addEventListener('change', () => { state.brand = brandSel.value; state.limit = PAGE_SIZE; draw(); });
    regionSel.addEventListener('change', () => { state.region = regionSel.value; state.limit = PAGE_SIZE; draw(); });
    typeSel.addEventListener('change', () => { state.type = typeSel.value; state.limit = PAGE_SIZE; draw(); });
    seg.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (b) { state.status = b.dataset.status; state.limit = PAGE_SIZE; draw(); }
    });
    loadMoreBtn.addEventListener('click', () => { state.limit += PAGE_SIZE; draw(); });
    $('#resetFilters').addEventListener('click', reset);
    grid.addEventListener('click', (e) => { if (e.target.closest('[data-reset]')) reset(); });
    draw();
  }

  /* ---------------------------------------------------------------------
     Hotel detail (Property-specific photography, clean conversion flow)
     --------------------------------------------------------------------- */

  function initHotel() {
    const root = $('#hotelRoot');
    const h = hotelById[params.get('id')];

    if (!h) {
      root.innerHTML = `
        <section class="page-hero">
          <div class="media"><img src="${RCH.pageImages.hotelsHero}" alt=""></div>
          <div class="container-xxl page-hero-inner">
            <ol class="crumbs"><li><a href="index.html">Home</a></li><li><a href="hotels.html">Hotels</a></li></ol>
            <h1>Hotel not found</h1>
          </div>
        </section>
        <section class="section"><div class="container-xxl">
          ${emptyState('bi-building', 'We couldn\'t find that hotel', 'Search our full hotel directory instead.', '<a class="btn btn-orchid" href="hotels.html">All hotels</a>')}
        </div></section>`;
      return;
    }

    const brand = brandById[h.brand];
    const live = isLive(h);
    document.title = `${h.name} | Royal Orchid & Regenta Hotels`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && h.summary) metaDesc.setAttribute('content', h.summary);

    // Build gallery strictly from this property's own verified or scraped photos
    const rawGallery = (h.gallery && h.gallery.length ? h.gallery : [h.image]).filter(Boolean);
    const gallery = [...new Set(rawGallery)];
    const extraGallery = gallery.slice(1); // Avoid repeating hero image immediately below hero

    const verifiedRooms = (h.verifiedMedia || []).filter((m) => m.role === 'room');
    const verifiedDining = (h.verifiedMedia || []).filter((m) => m.role === 'dining');
    const indicativeRooms = ROOM_CATEGORIES[h.kind] || ROOM_CATEGORIES.city;

    const amenities = (h.amenities || ['dining', 'wifi']).filter((a) => AMENITIES[a]);
    const address = h.address || locLine(h);
    const mapQuery = encodeURIComponent(`${h.name}, ${h.city}, ${h.state || ''}`);
    const nearby = sortHotels(RCH.hotels.filter((x) => x.id !== h.id && x.citySlug === h.citySlug)).slice(0, 3);
    const nearbyFallback = nearby.length ? nearby : sortHotels(RCH.hotels.filter((x) => x.id !== h.id && x.region === h.region && isLive(x))).slice(0, 3);

    const crumbs = [
      '<li><a href="index.html">Home</a></li>',
      '<li><a href="hotels.html">Hotels</a></li>',
      `<li><a href="${RCH.cityPage(h.citySlug)}">${esc(h.city)}</a></li>`,
      `<li>${esc(h.name)}</li>`
    ].join('');

    // Inject factual JSON-LD Hotel schema
    const ld = {
      '@context': 'https://schema.org',
      '@type': 'Hotel',
      name: h.name,
      description: h.summary || `${h.name} in ${h.city}.`,
      url: location.href,
      telephone: RCH.contact.phone,
      address: {
        '@type': 'PostalAddress',
        streetAddress: address,
        addressLocality: h.city,
        addressRegion: h.state || h.city,
        addressCountry: h.region === 'international' ? h.city : 'IN'
      }
    };
    const ldScript = document.createElement('script');
    ldScript.type = 'application/ld+json';
    ldScript.textContent = JSON.stringify(ld);
    document.head.appendChild(ldScript);

    const heroMedia = gallery[0]
      ? `<div class="media"><img src="${gallery[0]}" alt="${esc(h.name)}" fetchpriority="high"></div>`
      : `<div class="media media-empty"><span>${esc(brand.name)}</span><small>${esc(h.city)} &middot; Photography coming soon</small></div>`;

    root.innerHTML = `
      <section class="page-hero">
        ${heroMedia}
        <div class="container-xxl page-hero-inner">
          <ol class="crumbs">${crumbs}</ol>
          <span class="eyebrow">${esc(brand.name)} &middot; ${esc(h.city)}</span>
          <h1>${esc(h.name)}</h1>
          <p class="lead-hero"><i class="bi bi-geo-alt" aria-hidden="true"></i> ${esc(locLine(h))}</p>
        </div>
      </section>

      <div class="container-xxl">
        <div class="hotel-book-strip">
          ${live
        ? `<div id="hotelBookingInline"></div>`
        : `<div class="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
                <div><span class="badge-x badge-soon me-2">Opening soon</span><strong>Be the first to stay at ${esc(h.name)}</strong></div>
                <a class="btn btn-orchid" href="contact.html?topic=booking&hotel=${h.id}">Register interest</a>
              </div>`}
        </div>

        <div class="row g-5 mt-2">
          <div class="col-lg-8">
            <section class="detail-block" id="overview">
              <span class="eyebrow">Overview</span>
              <h2 class="mt-2">About the property</h2>
              <p class="lead-muted">${esc(h.summary || `${h.name} offers comfortable accommodation and warm hospitality in ${h.city}.`)}</p>
              ${amenities.length ? `
              <div class="amenity-grid mt-4">
                ${amenities.map((a) => `<div class="amenity"><i class="bi ${AMENITIES[a][0]}" aria-hidden="true"></i>${AMENITIES[a][1]}</div>`).join('')}
              </div>` : ''}
            </section>

            ${extraGallery.length ? `
            <section class="detail-block" id="gallery">
              <span class="eyebrow">Photographs</span>
              <h2 class="mt-2">Property gallery</h2>
              <div class="gallery-grid">
                ${extraGallery.slice(0, 6).map((src, i) => `
                  <button type="button" class="media position-relative" data-gallery="${i + 1}" aria-label="Open photo ${i + 2} of ${gallery.length}">
                    <img src="${src}" alt="${esc(h.name)} view ${i + 2}" loading="lazy">
                    ${i === Math.min(5, extraGallery.length - 1) && gallery.length > 6 ? `<span class="btn btn-gold btn-sm gallery-more"><i class="bi bi-images" aria-hidden="true"></i> All ${gallery.length} photos</span>` : ''}
                  </button>`).join('')}
              </div>
            </section>` : ''}

            <section class="detail-block" id="rooms">
              <span class="eyebrow">Accommodation</span>
              <h2 class="mt-2">Rooms &amp; suites</h2>
              ${verifiedRooms.length
        ? verifiedRooms.map((m) => `
                  <div class="room-card">
                    <div class="media"><img src="${m.thumb}" alt="${esc(m.label)} at ${esc(h.name)}" width="${m.thumbWidth || 760}" height="${m.thumbHeight || 507}" loading="lazy"></div>
                    <div class="room-card-body">
                      <h3>${esc(m.label)}</h3>
                      <p>Thoughtfully appointed accommodation with Wi-Fi, air conditioning and tea/coffee facilities.</p>
                      <div>${live ? `<a class="btn btn-ghost-dark btn-sm" href="${RCH.bookingUrl(h)}" target="_blank" rel="noopener">Check availability</a>` : ''}</div>
                    </div>
                  </div>`).join('')
        : `<div class="row g-3">
                    ${indicativeRooms.map(([name, text]) => `
                      <div class="col-md-4">
                        <div class="glance h-100">
                          <h3 class="h5 mb-2">${esc(name)}</h3>
                          <p class="text-muted small mb-0">${esc(text)}</p>
                        </div>
                      </div>`).join('')}
                  </div>
                  <p class="small text-muted mt-3 mb-0"><i class="bi bi-info-circle" aria-hidden="true"></i> Room categories are indicative. Live room availability and rates appear on the reservations engine.</p>`}
            </section>

            ${(h.dining && h.dining.length) || verifiedDining.length ? `
            <section class="detail-block" id="dining">
              <span class="eyebrow">Eat &amp; drink</span>
              <h2 class="mt-2">Dining</h2>
              <div class="row g-4">
                ${verifiedDining.length ? verifiedDining.map((m) => `
                  <div class="col-md-6">
                    <div class="dine-card">
                      <div class="media"><img src="${m.thumb}" alt="${esc(m.label)}" loading="lazy"></div>
                      <div class="dine-card-body"><h3>${esc(m.label)}</h3><p>Authentic culinary experiences served in a refined setting.</p></div>
                    </div>
                  </div>`).join('') : ''}
                ${(h.dining || []).map(([name, text]) => `
                  <div class="col-md-6">
                    <div class="glance h-100">
                      <h3 class="h5 mb-2">${esc(name)}</h3>
                      <p class="text-muted small mb-0">${esc(text)}</p>
                    </div>
                  </div>`).join('')}
              </div>
            </section>` : ''}

            <section class="detail-block" id="location">
              <span class="eyebrow">Getting here</span>
              <h2 class="mt-2">Location &amp; access</h2>
              <div class="row g-4">
                <div class="col-md-6">
                  <p class="fw-semibold mb-1"><i class="bi bi-geo-alt text-orchid" aria-hidden="true"></i> Address</p>
                  <p class="text-muted">${esc(address)}</p>
                  ${h.distances?.length ? `
                    <ul class="distance-list">
                      ${h.distances.map(([place, dist, kind]) => `
                        <li><span><i class="bi ${kind === 'airport' ? 'bi-airplane' : 'bi-train-front'}" aria-hidden="true"></i> ${esc(place)}</span><strong>${esc(dist)}</strong></li>`).join('')}
                    </ul>` : ''}
                  <a class="arrow-link mt-3" href="https://www.google.com/maps/search/?api=1&query=${mapQuery}" target="_blank" rel="noopener">Open in Google Maps <i class="bi bi-arrow-up-right" aria-hidden="true"></i></a>
                </div>
                <div class="col-md-6">
                  <div class="map-embed map-placeholder" id="hotelMapSlot">
                    <p class="fw-semibold mb-1">Interactive map</p>
                    <p class="text-muted small mb-2">Load the Google Map for ${esc(h.name)}.</p>
                    <button type="button" class="btn btn-ghost-dark btn-sm" id="loadHotelMapBtn"><i class="bi bi-map" aria-hidden="true"></i> Load map</button>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <aside class="col-lg-4">
            <div class="book-card">
              <span class="eyebrow">Direct booking</span>
              <h3>${live ? 'Book with confidence' : 'Opening soon'}</h3>
              <p class="note">${live ? 'Save up to 15% on eligible direct rates, or up to 25% as a Regenta Rewards member.' : 'Register your interest for opening updates.'}</p>
              ${live
        ? `<a class="btn btn-gold w-100 mt-2" href="${RCH.bookingUrl(h)}" target="_blank" rel="noopener">Book direct now</a>`
        : `<a class="btn btn-orchid w-100 mt-2" href="contact.html?topic=booking&hotel=${h.id}">Register interest</a>`}
              <ul class="perks">
                <li><i class="bi bi-check2-circle" aria-hidden="true"></i>Instant book-direct savings</li>
                <li><i class="bi bi-telephone" aria-hidden="true"></i>Reservations: <a href="${RCH.contact.phoneHref}">${RCH.contact.phone}</a></li>
                <li><i class="bi bi-geo-alt" aria-hidden="true"></i><a href="${RCH.cityPage(h.citySlug)}">All hotels in ${esc(h.city)}</a></li>
              </ul>
            </div>
          </aside>
        </div>
      </div>

      ${nearbyFallback.length ? `
      <section class="section section-sand mt-4" id="nearby">
        <div class="container-xxl">
          <div class="section-head">
            <span class="eyebrow">Continue exploring</span>
            <h2 class="section-title">${nearby.length ? `More stays in ${esc(h.city)}` : `More in ${esc(regionById[h.region].name)}${h.region === 'international' ? '' : ' India'}`}</h2>
          </div>
          <div class="hotel-grid">${nearbyFallback.map(hotelCard).join('')}</div>
        </div>
      </section>` : ''}

      <div class="modal fade lightbox" id="lightbox" tabindex="-1" aria-label="Photo gallery" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered modal-xl">
          <div class="modal-content">
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
            <div id="lightboxCarousel" class="carousel slide">
              <div class="carousel-inner">
                ${gallery.map((src, i) => `<div class="carousel-item ${i === 0 ? 'active' : ''}"><img src="${src}" alt="${esc(h.name)} photo ${i + 1}" loading="lazy"></div>`).join('')}
              </div>
              <button class="carousel-control-prev" type="button" data-bs-target="#lightboxCarousel" data-bs-slide="prev"><span class="carousel-control-prev-icon" aria-hidden="true"></span><span class="visually-hidden">Previous</span></button>
              <button class="carousel-control-next" type="button" data-bs-target="#lightboxCarousel" data-bs-slide="next"><span class="carousel-control-next-icon" aria-hidden="true"></span><span class="visually-hidden">Next</span></button>
            </div>
          </div>
        </div>
      </div>`;

    if (live) {
      const mount = $('#hotelBookingInline');
      mount.innerHTML = RCH.ui.hotelBookingBarHtml(h, 'inline');
      initBookingForm($('[data-booking-form]', mount));
    }

    $('#loadHotelMapBtn')?.addEventListener('click', () => {
      $('#hotelMapSlot').outerHTML = `<div class="map-embed"><iframe title="Map of ${esc(h.name)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${mapQuery}&output=embed"></iframe></div>`;
    });

    const lb = $('#lightbox');
    root.addEventListener('click', (e) => {
      const tile = e.target.closest('[data-gallery]');
      if (!tile) return;
      const carousel = bootstrap.Carousel.getOrCreateInstance($('#lightboxCarousel'));
      carousel.to(Number(tile.dataset.gallery));
      bootstrap.Modal.getOrCreateInstance(lb).show();
    });
  }

  /* ---------------------------------------------------------------------
     Weddings, offers, about, contact
     --------------------------------------------------------------------- */

  function initWeddings() {
    const venues = sortHotels(RCH.hotels.filter((h) => h.types.includes('wedding') && isLive(h)));
    const chips = $('#venueChips');
    const grid = $('#venueGrid');
    const cities = [...new Set(venues.map((h) => h.city))].sort();
    chips.innerHTML = ['All', ...cities].map((c, i) => `<button type="button" class="chip ${i === 0 ? 'is-active' : ''}" data-city="${esc(c)}">${esc(c)}</button>`).join('');
    const draw = (city) => {
      grid.innerHTML = venues.filter((h) => city === 'All' || h.city === city).slice(0, 9).map(hotelCard).join('');
    };
    chips.addEventListener('click', (e) => {
      const c = e.target.closest('.chip');
      if (!c) return;
      $$('.chip', chips).forEach((x) => x.classList.toggle('is-active', x === c));
      draw(c.dataset.city);
    });
    draw('All');
  }

  function initOffers() {
    const grid = $('#offersGrid');
    const tabs = $('#offerTabs');
    const draw = (filter) => {
      grid.innerHTML = RCH.offers
        .filter((o) => filter === 'all' || o.cat === filter)
        .map((o) => `<div class="col-md-6 col-lg-4">${offerCard(o)}</div>`).join('');
    };
    tabs.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      $$('button', tabs).forEach((x) => x.classList.toggle('is-active', x === b));
      draw(b.dataset.filter);
    });
    draw('all');
  }

  function initAbout() {
    renderStats();
    renderBrands();
  }

  function initContact() {
    const topic = params.get('topic');
    const hotel = params.get('hotel');
    const topicSel = $('#cTopic');
    const hotelSel = $('#cHotel');
    if (topic && [...topicSel.options].some((o) => o.value === topic)) topicSel.value = topic;
    if (hotel && hotelById[hotel]) {
      hotelSel.value = hotel;
      const msg = $('#cMsg');
      if (hotelById[hotel].status === 'upcoming' && !msg.value) {
        msg.value = `Please let me know when ${hotelById[hotel].name}, ${hotelById[hotel].city} opens for bookings.`;
      }
    }
  }

  const PAGES = {
    home: initHome,
    destinations: initDestinations,
    destination: initDestination,
    city: initCity,
    hotels: initHotels,
    hotel: initHotel,
    weddings: initWeddings,
    offers: initOffers,
    about: initAbout,
    contact: initContact
  };
  PAGES[page]?.();
})();
