// atlas.js: small helpers shared by every AeroLex launch page (built 28 Nov 2026, Phase 1).
// 1. Picture spots: each <figure class="slot"> holds one named picture from the image checklist (A1, C1…).
//    If the real picture isn't there yet, a stand-in is shown (only while previewing on this computer, because
//    stand-ins live in an underscore folder the public site never serves), or else a labelled placeholder.
// 2. "Back to top" links scroll smoothly to the top.
(function () {
  document.querySelectorAll('figure.slot img').forEach(function (img) {          // every picture spot on the page
    var slot = img.closest('figure.slot');                                         // the box around the picture
    function missing() {                                                           // runs when a picture can't load
      var standin = img.getAttribute('data-standin');                              // a borrowed picture to show meanwhile, if any
      if (standin && !slot.classList.contains('is-standin')) {                     // try the stand-in once
        slot.classList.add('is-standin');                                          // the box says "Stand-in"
        img.src = standin;                                                         // swap in the borrowed picture
        return;
      }
      slot.classList.remove('is-standin');                                         // the stand-in failed too (e.g. on the live site)...
      slot.classList.add('is-empty');                                              // ...so show the striped placeholder with the picture's name
    }
    img.addEventListener('error', missing);                                        // listen for a picture that fails to load
    if (img.complete && img.naturalWidth === 0) missing();                         // it may already have failed before this ran
  });
  document.querySelectorAll('[data-back-top]').forEach(function (link) {           // every "Back to top" link
    link.addEventListener('click', function (e) {
      e.preventDefault();                                                          // don't add #top to the address
      window.scrollTo({ top: 0 });                                                 // the page's smooth-scroll setting does the gliding
    });
  });
})();

// 3. (2026-12-01, NZ) "Other featured stories": at the foot of each story page, a row of picture cards for the OTHER stories.
//    The list lives here once, so every page shows the same names, lines and pictures. A page asks for the bar with
//    <section class="more-stories" data-more-stories hidden></section>; the story you're reading is left out.
(function () {
  var STORIES = [                                                                  // every launch story: address, name, one line, picture
    { href: '/about/', name: 'My story', line: 'The designer and builder behind AeroLex.', img: '/assets/atlas-art/story-my-story.webp' },
    { href: '/stories/la-rutina/', name: 'La Laguna', line: 'How a spreadsheet of 8,000 words became a morning routine.', img: '/assets/atlas-art/story-rutina-hero.webp' } // Feature the La Laguna story at launch.
  ];
  var here = location.pathname.replace(/index\.html$/, '');                        // this page's address, without a trailing index.html
  document.querySelectorAll('[data-more-stories]').forEach(function (bar) {        // every bar on the page (normally one)
    var cards = STORIES.filter(function (s) { return s.href !== here; }).map(function (s) {   // all stories except this one...
      return '<a class="more-card" href="' + s.href + '"><img src="' + s.img + '" alt="" loading="lazy"><b>' + s.name + '</b><span>' + s.line + '</span></a>';   // ...each as picture, name and line in one link
    }).join('');
    bar.innerHTML = '<h2>Other featured stories</h2><div class="more-grid">' + cards + '</div>';   // the heading NZ asked for, then the cards
    bar.hidden = false;                                                            // show it now that it has something in it
  });
})();
