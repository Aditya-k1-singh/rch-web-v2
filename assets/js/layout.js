(function () {
  'use strict';

  const RCH = window.RCH;
  const page = document.body.dataset.page || '';
  const { phone, phoneHref, reservationsUrl, manageBookingUrl } = RCH.contact;

  const BRAND_LOGO = `<img class="brand-logo" src="assets/img/royal-orchid-regenta-logo.webp" alt="Royal Orchid &amp; Regenta Hotels" width="624" height="67">`;

  const NAV = [
    { key: 'destinations', href: 'destinations.html', label: 'Destinations', mega: true },
    { key: 'manage', href: manageBookingUrl, label: 'Manage Booking' },
    { key: 'weddings', href: 'weddings.html', label: 'Weddings' },
    { key: 'offers', href: 'offers.html', label: 'Offers' },
    { key: 'about', href: 'about.html', label: 'About' },
    { key: 'contact', href: 'contact.html', label: 'Contact' }
  ];

  const activeKey = {
    destination: 'destinations',
    city: 'destinations',
    hotel: 'hotels'
  }[page] || page;

  function megaMenu() {
    const regionCols = RCH.regions.map((reg) => {
      const list = RCH.cities
        .filter((c) => c.region === reg.id && c.count)
        .sort((a, b) => (b.hasStory ? 1 : 0) - (a.hasStory ? 1 : 0) || b.count - a.count || a.name.localeCompare(b.name))
        .slice(0, 5);
      return `
        <div class="mega-region-col">
          <h4>${reg.name}</h4>
          <ul>${list.map((c) => `<li><a href="${RCH.cityPage(c.slug)}">${c.name} <small>${c.count}</small></a></li>`).join('')}</ul>
        </div>`;
    }).join('');

    const featured = RCH.destinations.find((d) => d.id === 'goa');
    return `
      <div class="mega-panel" id="destinationsMenu" role="region" aria-label="Destinations directory">
        <div class="container-xxl mega-inner">
          <div class="mega-main" data-city-search-scope>
            <div class="mega-top">
              <label class="mega-search">
                <i class="bi bi-search" aria-hidden="true"></i>
                <input type="search" placeholder="Search 80+ cities or hotels" aria-label="Search destinations and hotels" data-city-search>
              </label>
              <a class="arrow-link" href="destinations.html">All destinations <i class="bi bi-arrow-right" aria-hidden="true"></i></a>
            </div>
            <div data-mega-pane="india" class="is-active">
              <div class="mega-regions">${regionCols}</div>
            </div>
            <div data-mega-pane="results" hidden>
              <div class="search-results" data-search-results></div>
            </div>
          </div>
          <a class="mega-feature" href="${RCH.cityPage(featured.id)}">
            <img src="${featured.image}" alt="Royal Orchid Beach Resort and Spa, Goa" width="480" height="270" loading="lazy">
            <span class="mega-feature-copy">
              <span class="eyebrow">Featured escape</span>
              <strong>${featured.name}</strong>
              <span>${featured.tagline}</span>
            </span>
          </a>
        </div>
      </div>`;
  }

  function headerHtml() {
    const links = NAV.map((item) => {
      const cls = item.key === activeKey ? 'nav-link-x is-active' : 'nav-link-x';
      if (item.mega) {
        return `<li class="nav-item-x has-mega" data-mega-item>
          <div class="d-inline-flex align-items-center">
            <a class="${cls}" href="${item.href}">${item.label}</a>
            <button type="button" class="nav-link-x px-1" data-mega-toggle aria-expanded="false" aria-controls="destinationsMenu" aria-label="Toggle destinations menu">
              <i class="bi bi-chevron-down" aria-hidden="true"></i>
            </button>
          </div>
          ${megaMenu()}
        </li>`;
      }
      return `<li class="nav-item-x"><a class="${cls}" href="${item.href}">${item.label}</a></li>`;
    }).join('');

    return `
      <a class="skip-link" href="#main-content">Skip to main content</a>
      <header class="site-header" id="siteHeader">
        <nav class="container-xxl nav-shell" aria-label="Primary navigation">
          <a class="brand" href="index.html" aria-label="Royal Orchid and Regenta Hotels home">
            ${BRAND_LOGO}
          </a>
          <ul class="nav-links">${links}</ul>
          <div class="nav-actions">
            <button type="button" class="d-none d-xl-inline-flex link-btn nav-member-btn" data-member>Member Login</button>
            <a class="btn btn-gold" href="${reservationsUrl}" target="_blank" rel="noopener">Book Now</a>
            <button class="nav-toggle" type="button" data-bs-toggle="offcanvas" data-bs-target="#mobileNav" aria-controls="mobileNav" aria-label="Open menu">
              <span></span><span></span>
            </button>
          </div>
        </nav>
      </header>

      <div class="offcanvas offcanvas-end mobile-nav" tabindex="-1" id="mobileNav" aria-label="Mobile menu">
        <div class="offcanvas-header">
          <a class="brand" href="index.html">${BRAND_LOGO}</a>
          <button type="button" class="btn-close btn-close-white" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>
        <div class="offcanvas-body" data-city-search-scope>
          <label class="mega-search mobile-search">
            <i class="bi bi-search" aria-hidden="true"></i>
            <input type="search" placeholder="Search city or hotel" aria-label="Search destinations and hotels" data-city-search>
          </label>
          <div data-mega-pane="results" hidden><div class="search-results" data-search-results></div></div>
          <div data-mega-pane="india" class="is-active">
            <ul class="mobile-links">
              ${NAV.map((n) => `<li><a class="${n.key === activeKey ? 'is-active' : ''}" href="${n.href}">${n.label}</a></li>`).join('')}
            </ul>
          </div>
          <div class="mobile-cta">
            <a class="btn btn-gold w-100" href="${reservationsUrl}" target="_blank" rel="noopener">Book Now</a>
            <a class="btn btn-ghost-light w-100" href="${phoneHref}"><i class="bi bi-telephone" aria-hidden="true"></i> ${phone}</a>
            <button type="button" class="btn btn-ghost-light w-100" data-member>Member Login / Sign Up</button>
          </div>
        </div>
      </div>`;
  }

  function footerHtml() {
    const year = new Date().getFullYear();
    const official = 'https://www.royalorchidhotels.com';
    return `
      <footer class="site-footer">
        <div class="container-xxl footer-main">
          <div class="row g-5">
            <div class="col-lg-4">
              <a class="brand mb-3" href="index.html">${BRAND_LOGO}</a>
              <p class="footer-lead">Distinctly warm Indian hospitality across 120+ hotels in India, Nepal and Sri Lanka. Headquartered in Bengaluru since 2001.</p>
              <form class="newsletter mt-4" novalidate data-newsletter>
                <label for="newsletterEmail" class="form-label">Receive seasonal letters &amp; member offers</label>
                <div class="newsletter-row">
                  <input type="email" id="newsletterEmail" class="form-control" placeholder="Your email address" required>
                  <button class="btn btn-gold" type="submit" aria-label="Subscribe"><i class="bi bi-arrow-right" aria-hidden="true"></i></button>
                </div>
                <div class="newsletter-msg" aria-live="polite"></div>
              </form>
            </div>
            <div class="col-6 col-lg-2 offset-lg-1">
              <h3 class="footer-title">Explore</h3>
              <ul class="footer-links">
                <li><a href="destinations.html">Destinations</a></li>
                <li><a href="hotels.html">All Hotels</a></li>
                <li><a href="weddings.html">Weddings &amp; Events</a></li>
                <li><a href="offers.html">Offers</a></li>
                <li><a href="destinations.html?region=international">International</a></li>
              </ul>
            </div>
            <div class="col-6 col-lg-2">
              <h3 class="footer-title">Company</h3>
              <ul class="footer-links">
                <li><a href="about.html">About Us</a></li>
                <li><a href="contact.html?topic=partner">Partner With Us</a></li>
                <li><a href="${official}/" target="_blank" rel="noopener">Investors</a></li>
                <li><a href="${official}/" target="_blank" rel="noopener">Careers</a></li>
              </ul>
            </div>
            <div class="col-lg-3">
              <h3 class="footer-title">Reservations</h3>
              <ul class="footer-links">
                <li><a href="${phoneHref}"><i class="bi bi-telephone" aria-hidden="true"></i> ${phone}</a></li>
                <li><a href="${manageBookingUrl}">Manage Booking</a></li>
                <li><a href="contact.html">Contact &amp; Feedback</a></li>
                <li><button type="button" class="link-btn" data-member>Member Login / Sign Up</button></li>
              </ul>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <div class="container-xxl d-flex flex-column flex-md-row justify-content-between gap-2">
            <span>&copy; ${year} Royal Orchid &amp; Regenta Hotels. All rights reserved.</span>
            <span>
              <a href="${official}/" target="_blank" rel="noopener">Terms &amp; Conditions</a>
              <a href="${official}/" target="_blank" rel="noopener">Privacy Policy</a>
            </span>
          </div>
        </div>
      </footer>

      <button type="button" class="to-top" aria-label="Back to top"><i class="bi bi-arrow-up" aria-hidden="true"></i></button>
      <div class="toast-container position-fixed bottom-0 end-0 p-3" id="toastStack"></div>
      ${memberModalHtml()}`;
  }

  function memberModalHtml() {
    return `
      <div class="modal fade member-modal" id="memberModal" tabindex="-1" aria-labelledby="memberModalTitle" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered modal-lg">
          <div class="modal-content">
            <div class="row g-0">
              <div class="col-md-5 member-aside">
                <span class="eyebrow">Regenta Rewards</span>
                <h2 class="display-serif" id="memberModalTitle">Members save up to <em>25%</em></h2>
                <ul class="check-list">
                  <li>Instant savings on every direct booking</li>
                  <li>Reward points on every stay</li>
                  <li>Access to member-only seasonal offers</li>
                </ul>
              </div>
              <div class="col-md-7 member-body">
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                <ul class="nav seg-tabs" role="tablist">
                  <li class="nav-item" role="presentation"><button class="nav-link active" data-bs-toggle="tab" data-bs-target="#memberLogin" type="button" role="tab">Log in</button></li>
                  <li class="nav-item" role="presentation"><button class="nav-link" data-bs-toggle="tab" data-bs-target="#memberSignup" type="button" role="tab">Sign up</button></li>
                </ul>
                <div class="tab-content">
                  <form class="tab-pane fade show active" id="memberLogin" novalidate data-member-form>
                    <div class="form-floating mb-3">
                      <input type="text" class="form-control" id="loginId" placeholder="Email or mobile" required>
                      <label for="loginId">Email or mobile number</label>
                      <div class="invalid-feedback">Enter your email or mobile number.</div>
                    </div>
                    <div class="form-floating mb-3">
                      <input type="password" class="form-control" id="loginPass" placeholder="Password" required minlength="6">
                      <label for="loginPass">Password</label>
                      <div class="invalid-feedback">Password must be at least 6 characters.</div>
                    </div>
                    <button class="btn btn-orchid w-100" type="submit">Log in</button>
                  </form>
                  <form class="tab-pane fade" id="memberSignup" novalidate data-member-form>
                    <div class="row g-3">
                      <div class="col-sm-6 form-floating">
                        <input type="text" class="form-control" id="suName" placeholder="Full name" required>
                        <label for="suName">Full name</label>
                        <div class="invalid-feedback">Tell us your name.</div>
                      </div>
                      <div class="col-sm-6 form-floating">
                        <input type="tel" class="form-control" id="suPhone" placeholder="Mobile" required pattern="[0-9+ ]{10,15}">
                        <label for="suPhone">Mobile number</label>
                        <div class="invalid-feedback">Enter a valid mobile number.</div>
                      </div>
                      <div class="col-12 form-floating">
                        <input type="email" class="form-control" id="suEmail" placeholder="Email" required>
                        <label for="suEmail">Email</label>
                        <div class="invalid-feedback">Enter a valid email.</div>
                      </div>
                    </div>
                    <button class="btn btn-orchid w-100 mt-3" type="submit">Create account</button>
                  </form>
                </div>
                <div class="member-success d-none" aria-live="polite">
                  <i class="bi bi-check2-circle" aria-hidden="true"></i>
                  <h3>Welcome aboard</h3>
                  <p>This is a design preview. Membership accounts connect to the live loyalty system.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>`;
  }

  function guestDropdownHtml() {
    return `
      <div class="bb-field dropdown">
        <label id="bbGuestsLabel"><i class="bi bi-people" aria-hidden="true"></i> Guests</label>
        <button class="bb-guests" type="button" aria-labelledby="bbGuestsLabel" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-expanded="false">
          <span data-guest-summary>1 Room, 2 Adults</span> <i class="bi bi-chevron-down" aria-hidden="true"></i>
        </button>
        <div class="dropdown-menu guest-menu">
          ${stepper('rooms', 'Rooms', 1, 1, 5)}
          ${stepper('adults', 'Adults', 2, 1, 12)}
          ${stepper('children', 'Children', 0, 0, 8)}
        </div>
      </div>`;
  }

  function bookingBarHtml(variant) {
    const groups = RCH.cities.filter((c) => c.count).map((c) => {
      const hotels = RCH.hotels.filter((h) => h.citySlug === c.slug && h.status !== 'upcoming');
      return `<optgroup label="${c.name}">
        ${hotels.length > 1 ? `<option value="city:${c.slug}">All ${hotels.length} hotels in ${c.name}</option>` : ''}
        ${hotels.map((h) => `<option value="hotel:${h.id}">${h.name}</option>`).join('')}
      </optgroup>`;
    }).join('');

    return `
      <form class="booking-bar ${variant === 'compact' ? 'is-compact' : ''}" novalidate data-booking-form>
        <div class="bb-field bb-where">
          <label for="bbWhere"><i class="bi bi-geo-alt" aria-hidden="true"></i> Where</label>
          <select id="bbWhere" class="form-select" required>
            <option value="">Choose destination or hotel</option>
            ${groups}
          </select>
        </div>
        <div class="bb-field">
          <label for="bbIn"><i class="bi bi-calendar-event" aria-hidden="true"></i> Check in</label>
          <input id="bbIn" type="date" class="form-control" required>
        </div>
        <div class="bb-field">
          <label for="bbOut"><i class="bi bi-calendar-check" aria-hidden="true"></i> Check out</label>
          <input id="bbOut" type="date" class="form-control" required>
        </div>
        ${guestDropdownHtml()}
        <button class="btn btn-gold bb-submit" type="submit">Check availability <i class="bi bi-arrow-right" aria-hidden="true"></i></button>
      </form>`;
  }

  function hotelBookingBarHtml(hotel, variant = 'inline') {
    return `
      <form class="booking-bar ${variant === 'compact' ? 'is-compact' : ''}" novalidate data-booking-form data-fixed-hotel="${hotel.id}">
        <div class="bb-field">
          <label for="bbIn-${hotel.id}"><i class="bi bi-calendar-event" aria-hidden="true"></i> Check in</label>
          <input id="bbIn-${hotel.id}" type="date" class="form-control" required>
        </div>
        <div class="bb-field">
          <label for="bbOut-${hotel.id}"><i class="bi bi-calendar-check" aria-hidden="true"></i> Check out</label>
          <input id="bbOut-${hotel.id}" type="date" class="form-control" required>
        </div>
        ${guestDropdownHtml()}
        <button class="btn btn-gold bb-submit" type="submit">Book this hotel <i class="bi bi-arrow-right" aria-hidden="true"></i></button>
      </form>`;
  }

  function stepper(key, label, value, min, max) {
    return `<div class="stepper" data-stepper="${key}" data-min="${min}" data-max="${max}">
      <span>${label}</span>
      <div class="stepper-ctrl">
        <button type="button" data-step="-1" aria-label="Fewer ${label}"><i class="bi bi-dash" aria-hidden="true"></i></button>
        <output>${value}</output>
        <button type="button" data-step="1" aria-label="More ${label}"><i class="bi bi-plus" aria-hidden="true"></i></button>
      </div>
    </div>`;
  }

  const headerMount = document.getElementById('site-header');
  const footerMount = document.getElementById('site-footer');
  if (headerMount) headerMount.outerHTML = headerHtml();
  if (footerMount) footerMount.outerHTML = footerHtml();
  document.querySelectorAll('[data-booking-bar]').forEach((el) => {
    el.innerHTML = bookingBarHtml(el.dataset.bookingBar);
  });

  // Accessible click/keyboard + hover-intent mega menu
  const megaItem = document.querySelector('[data-mega-item]');
  if (megaItem) {
    const toggle = megaItem.querySelector('[data-mega-toggle]');
    let closeTimer = null;
    const setOpen = (open) => {
      megaItem.classList.toggle('is-open', open);
      toggle?.setAttribute('aria-expanded', String(open));
    };
    toggle?.addEventListener('click', (e) => {
      e.preventDefault();
      setOpen(!megaItem.classList.contains('is-open'));
    });
    megaItem.addEventListener('mouseenter', () => { clearTimeout(closeTimer); setOpen(true); });
    megaItem.addEventListener('mouseleave', () => { closeTimer = setTimeout(() => setOpen(false), 180); });
    document.addEventListener('click', (e) => { if (!megaItem.contains(e.target)) setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && megaItem.classList.contains('is-open')) { setOpen(false); toggle?.focus(); } });
  }

  function searchHtml(q) {
    const term = q.toLowerCase();
    const cities = RCH.cities.filter((c) => (c.count || c.upcoming) && `${c.name} ${c.state}`.toLowerCase().includes(term)).slice(0, 8);
    const hotels = RCH.hotels.filter((h) => `${h.name} ${h.city} ${h.address || ''}`.toLowerCase().includes(term)).slice(0, 8);
    if (!cities.length && !hotels.length) return `<p class="search-empty">No destinations or hotels match “${q.replace(/</g, '&lt;')}”.</p>`;
    return `
      ${cities.length ? `<p class="search-label">Destinations</p>${cities.map((c) => `
        <a class="search-hit" href="${RCH.cityPage(c.slug)}"><i class="bi bi-geo-alt" aria-hidden="true"></i><span>${c.name}<small>${c.state} · ${c.count ? `${c.count} ${c.count === 1 ? 'hotel' : 'hotels'}` : 'opening soon'}</small></span></a>`).join('')}` : ''}
      ${hotels.length ? `<p class="search-label">Hotels</p>${hotels.map((h) => `
        <a class="search-hit" href="hotel.html?id=${h.id}"><i class="bi bi-building" aria-hidden="true"></i><span>${h.name}<small>${h.city}${h.status === 'upcoming' ? ' · opening soon' : ''}</small></span></a>`).join('')}` : ''}`;
  }

  document.querySelectorAll('[data-city-search]').forEach((input) => {
    const scope = input.closest('[data-city-search-scope]');
    const resultsPane = scope.querySelector('[data-mega-pane="results"]');
    const defaultPane = scope.querySelector('[data-mega-pane="india"]');
    const results = scope.querySelector('[data-search-results]');
    input.addEventListener('input', () => {
      const q = input.value.trim();
      if (q) {
        defaultPane?.classList.remove('is-active');
        if (defaultPane) defaultPane.hidden = true;
        if (resultsPane) { resultsPane.hidden = false; resultsPane.classList.add('is-active'); }
        results.innerHTML = searchHtml(q);
      } else {
        if (resultsPane) { resultsPane.hidden = true; resultsPane.classList.remove('is-active'); }
        if (defaultPane) { defaultPane.hidden = false; defaultPane.classList.add('is-active'); }
      }
    });
    input.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      const first = results.querySelector('a');
      if (first) location.href = first.href;
    });
  });

  RCH.ui = { bookingBarHtml, hotelBookingBarHtml };
})();
