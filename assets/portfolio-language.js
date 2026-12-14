(() => { // Public pages share one local language preference without setting an account or cookie.
  const path = location.pathname.replace(/\/index\.html$/i, '/'); // Handle an older bookmark ending in the document name.
  const folder = path.endsWith('/') ? path : path + '/'; // Align with static hosting on both websites.
  const pages = new Set(['/','/about/','/contact/','/projects/','/resume/','/cv/','/hq/','/la-laguna/','/la-laguna/story/','/privacy/','/witchful/','/witchful/story/','/witchful/beta/']); // Only published bilingual documents are eligible.
  const es = folder.startsWith('/es/'); // Spanish bookmarks always open directly.
  const english = es ? folder.slice(3) : folder; // Pair the Spanish path with its English original.
  if (!pages.has(english)) return; // Stay away from all game, invite redemption and sign-in controls.
  const selected = new URLSearchParams(location.search).get('lang'); // Read only the choice of language.
  const first = navigator.languages?.[0] || navigator.language || 'en'; // Unsupported or unavailable preferences fall back to English.
  const anchor = /^#[\w-]+$/.test(location.hash) ? location.hash : ''; // Retain simple public section links without passing tokens.
  const destination = es ? english + '?lang=en' : '/es' + english; // Choosing English explicitly wins over a Spanish browser.
  if (es ? selected === 'en' : selected === 'es' || (selected !== 'en' && /^es(?:-|$)/i.test(first))) { // Follow the preferred language once.
    location.replace(destination + anchor); // Leave private query data on the original document.
    return; // Avoid drawing the previous language's controls during a redirect.
  } // Direct bookmarks and all other languages are ready to display.
  document.addEventListener('DOMContentLoaded', () => { // Add one visible language choice outside the mobile menu.
    const host = document.querySelector('.mvp-head > .mvp-wrap, .mast > .wrap'); // Reuse both the map and Witchful headers.
    if (!host) return; // Public text remains available in a minimal document.
    const a = document.createElement('a'); // A real link also supports opening the other language in a new tab.
    a.className = 'air-language'; // Isolate the language link from navigation buttons.
    a.lang = a.hreflang = es ? 'en' : 'es-MX'; // Read each language name correctly.
    a.textContent = es ? 'English' : 'Español'; // Name the available destination.
    a.setAttribute('aria-label',a.textContent); // Keep the full label when the visual text is abbreviated.
    a.title = a.textContent; // Explain the abbreviation on smaller screens.
    a.dataset.short = es ? 'EN' : 'ES'; // Preserve an unmistakable label even at 320 pixels.
    const setTarget = () => { a.href = destination + (/^#[\w-]+$/.test(location.hash) ? location.hash : ''); }; // Stay on the matching public section.
    setTarget(); // Set the address before a visitor can use it.
    window.addEventListener('hashchange',setTarget); // Follow late clicks on a privacy or story section.
    host.append(a); // Keep the language choice outside the collapsed menu.
    if (selected !== 'en' || es) return; // Spanish pages already link directly to their Spanish siblings.
    for (const link of document.querySelectorAll('a[href^="/"]')) { // Carry explicit English through portfolio navigation.
      if (link.origin !== location.origin || !pages.has(link.pathname)) continue; // Exclude games, account doors and invitations with private parameters.
      const dest = new URL(link.href); // Retain each public section link.
      dest.searchParams.set('lang','en'); // Prevent an automatic redirect back to Spanish.
      link.href = dest.href; // Ordinary links work with the keyboard, mouse or a new tab.
    } // Keep unrelated links unchanged.
  },{once:true}); // Only build the switch once for this document.
})(); // No network requests or sign-in are involved.
