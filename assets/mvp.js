// mvp.js: the little bit of behaviour the launch pages need (built 7 Dec 2026).
// 1. The phone menu button opens and closes the full-page menu.
// 2. On the home page, the first visit of a browsing session opens with clouds that drift off the map.

// ---------- 1. The phone menu ----------
const head = document.querySelector('.mvp-head'); // the top bar
const menuBtn = document.querySelector('.mvp-menu-btn'); // the three-line button (shown on phones only)
if (head && menuBtn) { // only on pages that have both
  menuBtn.addEventListener('click', () => { // when the button is pressed...
    const open = head.classList.toggle('is-open'); // ...open the menu, or close it if it was open
    document.querySelectorAll('main,footer').forEach(part => { part.inert = open; }); // Keep keyboard focus clear of content covered by the full-screen menu.
    if (!open) menuBtn.focus(); // Return keyboard users to the menu control when it closes.
    menuBtn.setAttribute('aria-expanded', String(open)); // tell screen readers whether it is open
    menuBtn.setAttribute('aria-label', document.documentElement.lang === 'es-MX' ? (open ? 'Cerrar menú' : 'Abrir menú') : (open ? 'Close menu' : 'Open menu')); // and what pressing it again will do
    document.body.style.overflow = open ? 'hidden' : ''; // stop the page behind from scrolling while the menu is open
    menuBtn.querySelector('path').setAttribute('d', open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'); // three lines become an ✕ while open, as in the phone design
  });
  matchMedia('(max-width:860px)').addEventListener('change', e => { if (!e.matches && head.classList.contains('is-open')) menuBtn.click(); }); // Release the page when rotation brings back the desktop menu.
  document.addEventListener('keydown', (e) => { // Escape closes the menu
    if (e.key === 'Escape' && head.classList.contains('is-open')) menuBtn.click(); // same as pressing the button again
  });
}

// ---------- 2. The opening clouds on the home page ----------
const intro = document.querySelector('.home-intro'); // the cloud layer over the wide map
const wideVisible = intro && getComputedStyle(intro.closest('.home-wide')).display !== 'none'; // only on computers, where the wide map shows
const root = document.documentElement; // the page itself; its head script marked it 'mvp-intro' if this is a first visit
if (intro && !wideVisible) root.classList.remove('mvp-intro'); // phones never get the clouds

if (intro && wideVisible && root.classList.contains('mvp-intro')) { // first visit, on a computer, motion allowed
  fetch('/assets/mvp/clouds.json').then((r) => r.json()).then((clouds) => { // the list of clouds and where each sat on the sheet
    clouds.forEach((c, i) => { // for each cloud...
      const img = new Image(); // ...make a picture
      img.src = '/assets/mvp/' + c.src; // of that cloud
      img.alt = ''; // decoration only, screen readers skip it
      const middle = c.x + c.w / 2; // the cloud's centre, across the map (in %)
      img.style.left = (c.x - c.w * 0.3) + '%'; // place it where it sat on the sheet, a little to the left...
      img.style.top = (c.y - 4) + '%'; // ...and a little higher...
      img.style.width = (c.w * 1.6) + '%'; // ...and larger, so the clouds close over the whole map
      img.style.setProperty('--dx', middle < 50 ? '-80%' : '80%'); // clouds on the left leave to the left, the rest to the right
      img.style.setProperty('--i', i); // the order they leave in
      intro.appendChild(img); // add it to the cloud layer
    });
    const open = () => { // part the clouds
      if (intro.classList.contains('is-open')) return; // only once
      intro.classList.add('is-open'); // starts the drift and the fade (the look is in mvp.css)
      setTimeout(() => intro.classList.add('is-gone'), 3400); // remove the layer once everything has drifted away
    };
    setTimeout(open, 700); // a short pause on the clouds, then they part on their own
    addEventListener('pointerdown', open, { once: true }); // a click skips the wait
    addEventListener('keydown', open, { once: true }); // so does any key
  }).catch(() => root.classList.remove('mvp-intro')); // if the list can't load, simply show the map without clouds
}
