(() => { // The language preference applies only to the listed public documents.
  const path = location.pathname.replace(/\/index\.html$/i, '/'); // Handle bookmarks saved with the document name.
  const folder = path.endsWith('/') ? path : path + '/'; // GitHub Pages serves each language from a folder.
  const publicPages = new Set(['/','/about/','/contact/','/projects/','/resume/','/cv/','/hq/','/la-laguna/','/la-laguna/story/','/privacy/','/witchful/','/witchful/story/']); // Guest rooms, private links and games retain their own paths.
  const spanishPath = folder.startsWith('/es/'); // Spanish bookmarks stay in Spanish on every browser.
  const english = spanishPath ? folder.slice(3) : folder; // Determine the matching English page on the current host.
  if (!publicPages.has(english)) return; // Stay away from authentication callbacks and unrelated documents.
  const selected = new URLSearchParams(location.search).get('lang'); // An explicit English bookmark overrides automatic selection.
  if (selected === 'en') { // Allow a reader to return to English without a language button or a cookie.
    if (spanishPath) { location.replace(english + location.search + location.hash); return; } // The same anchor stays selected after the language change.
    document.addEventListener('DOMContentLoaded', () => { // Carry this explicit choice along public navigation links.
      for (const link of document.querySelectorAll('a[href^="/"]')) { // Keep fragment actions and external pages unchanged.
        if (link.origin !== location.origin || !publicPages.has(link.pathname)) continue; // An account, invitation or game never receives this setting.
        const dest = new URL(link.href); dest.searchParams.set('lang','en'); link.href = dest.href; // Preserve any section link while navigating in English.
      } // All other actions remain intact.
    },{once:true}); // This only affects the current document.
    return; // Retain the requested original.
  } // End the explicit English choice.
  if (spanishPath) return; // Direct Spanish links always work, even with no JavaScript.
  const first = navigator.languages?.[0] || navigator.language || 'en'; // If preference data is unavailable, the default is English.
  if (selected !== 'es' && !/^es(?:-|$)/i.test(first)) return; // English is also the fallback for every unsupported language.
  location.replace('/es' + folder + location.search + location.hash); // Carry section links and campaigns through without adding a Back loop.
})(); // No profile, sign-in or tracking permission is needed for language selection.
