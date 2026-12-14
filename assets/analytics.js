// Public marketing measurement. This first-party file can run without contacting Google.
(() => { // Keep the consent controls separate from the rest of the site.
  'use strict'; // Surface accidental changes to browser globals during development.
  if (window.AeroLexConsent) return; // A duplicated script tag must never count the same visit twice.
  const id = 'G-KKEJ0GQJ9Z'; // This public identifier belongs to the AeroLex website stream.
  const key = 'aerolex_consent'; // Keep honoring refusals stored by the earlier notice.
  const lifetime = 365 * 86400000; // Remember the visitor's choice on this browser for one year.
  const pages = new Map(Object.entries({ // Only these launch pages have permission to measure a visit.
    '/': 'Home', '/projects/': 'Projects', '/about/': 'My Story', '/contact/': 'Contact', // The four navigation destinations.
    '/resume/': 'Résumé', '/cv/': 'CV', '/privacy/': 'Privacy', // The career documents and the privacy notice.
    '/la-rutina/': 'La Laguna', '/la-laguna/': 'La Laguna' // The source address and its intended public address.
  })); // A retired story, tool, reviewer or game route is deliberately absent.
  const path = location.pathname.replace(/\/index\.html$/, '/').replace(/([^/])$/, '$1/'); // Use the canonical landing path in reports.
  const pageName = pages.get(path); // A fixed title prevents personal details from entering a report through a page title.
  const production = location.origin === 'https://aerolex.dev' && window.self === window.top; // No previews, frames, ports or subdomains use the public stream.
  const eligible = Boolean(production && pageName); // Check both the website and the page before creating any Google tag.
  let frame = null, send = null, pending = [], observer = null, opener = null; // Only the active consented visit can send an action.
  let localChoice = null; // If storage is unavailable, keep a refusal in memory and leave measurement off.
  function readChoice() { // Consent defaults to off when an old or unreadable value is found.
    try { // Some privacy settings block access to local storage.
      const saved = JSON.parse(localStorage.getItem(key) || 'null'); // Read the preference on this origin only.
      const age = Date.now() - saved?.timestamp; // Never trust a future date or an expired date.
      if (!Number.isFinite(age) || age < 0 || age >= lifetime) return null; // An expired choice needs a fresh decision.
      if (saved.value === 'denied') return 'denied'; // Carry an earlier refusal forward.
      return saved.version === 2 && saved.value === 'granted' ? 'granted' : null; // Re-ask older grants before using the new measurements.
    } catch { return localChoice; } // A broken or inaccessible store cannot grant permission.
  } // End the stored-choice check.
  function remember(value) { // Store both choices in the same format, without a visitor ID.
    try { localStorage.setItem(key, JSON.stringify({version: 2, value, timestamp: Date.now()})); } // Record the choice for future visits.
    catch { localChoice = 'denied'; } // If permission cannot be saved, keep analytics off.
  } // End the preference update.
  function safeReferrer() { // Preserve broad source attribution without passing a referring page or private hostname.
    try { // Direct visits and unusual referrers may have no usable origin.
      const host = new URL(document.referrer).hostname.toLowerCase(); // Drop the path, query, credentials and fragment immediately.
      const known = ['google.com','google.es','bing.com','duckduckgo.com','search.yahoo.com','linkedin.com','substack.com','youtube.com','instagram.com','facebook.com','aerolex.dev']; // Keep only broad, recognizable sources.
      const source = known.find(d => host === d || host.endsWith('.' + d)); // Never return the original hostname or a personal subdomain.
      return source ? 'https://' + source + '/' : ''; // Unknown origins remain unattributed.
    } catch { return ''; } // A missing referrer is ordinary for direct visits.
  } // End the broad source check.
  function publicCampaign() { // Preserve existing public campaign tags without forwarding arbitrary links or values.
    const params = new URLSearchParams(location.search); // This object stays in the visitor's browser.
    const sets = {source:['linkedin','substack','signature','email'],medium:['profile','about','email','post','dm'],name:['evergreen','boutique-advisory-2026q2']}; // The previously published campaign vocabulary.
    const result = {}; // Only explicitly recognized vocabulary leaves this page.
    for (const [field, allowed] of Object.entries(sets)) { // Check each field independently.
      const value = params.get(field === 'name' ? 'utm_campaign' : 'utm_' + field); // Read just the conventional campaign label.
      if (allowed.includes(value)) result['campaign_' + field] = value; // Drop arbitrary campaign IDs, personal text and invite details.
    } // End the vocabulary checks.
    return result; // All other URL parameters and fragments are omitted.
  } // End the campaign check.
  function deleteCookies() { // Remove the stream's first-party identifiers when a visitor refuses or withdraws.
    if (!production) return; // Leave unrelated development and reviewer cookies alone.
    for (const name of ['_ga', '_ga_KKEJ0GQJ9Z']) { // Delete only the two cookies used by this stream.
      for (const domain of ['', '; Domain=aerolex.dev']) document.cookie = name + '=; Path=/; Max-Age=0; Secure; SameSite=Lax' + domain; // Cover host-only and domain cookies.
    } // End cookie cleanup.
  } // End identifier removal.
  function stop() { // Stop automatically scheduled work as well as future button events.
    send = null; pending = []; // Nothing from before acceptance or after withdrawal is replayed.
    if (frame) { // A consented visit may already have loaded the vendor library.
      const w = frame.contentWindow; // Refer only to our first-party measurement document.
      if (w) { // Stop both the destination and network access before unloading its remaining handlers.
        w['ga-disable-' + id] = true; if (w.dataLayer) w.dataLayer.length = 0; // Disable Google's destination and discard queued work.
        const block = w.document.createElement('meta'); block.httpEquiv = 'Content-Security-Policy'; block.content = "default-src 'none'; connect-src 'none'; img-src 'none'; script-src 'none';"; // Browser-enforce a network stop in the tag's document.
        w.document.head?.append(block); // This restrictive policy applies to any unload handlers as well.
      } // End the tag shutdown.
      frame.remove(); frame = null; // Remove the document that owns the library, timers and automatic event listeners.
    } // End active-frame cleanup.
    deleteCookies(); // A returning refusal also cleans up identifiers from the previous website version.
  } // End measurement shutdown.
  function start() { // Create the measurement environment only after an affirmative choice on an approved page.
    if (!eligible || frame || readChoice() !== 'granted') return; // This is the single gate for every Google request.
    const f = document.createElement('iframe'); // Isolate Google's automatic click and form listeners from the real page.
    frame = f; f.tabIndex = -1; f.title = 'Website analytics'; f.setAttribute('aria-hidden','true'); // Keep the empty document out of keyboard and screen-reader navigation.
    f.style.cssText='position:fixed;inset:0 auto auto 0;width:1px;height:1px;border:0;clip-path:inset(100%);pointer-events:none;'; // A clipped one-pixel viewport avoids counting a false scroll on an empty page.
    f.referrerPolicy = 'no-referrer'; // The frame cannot inherit a private page address in its HTTP referrer.
    f.addEventListener('load', () => { // Configure the empty frame before loading any outside code.
      if (f !== frame || readChoice() !== 'granted') return; // A refusal during loading cancels this visit.
      const w = f.contentWindow; // The frame contains no links, forms, player data or page content.
      const permitted = () => frame === f && readChoice() === 'granted'; // Recheck the stored choice even before another tab delivers its withdrawal notification.
      const request = w.fetch?.bind(w); if (request) w.fetch = (...args) => permitted() ? request(...args) : w.Promise.reject(new DOMException('Consent withdrawn','AbortError')); // A late fetch cannot race a withdrawal from another tab.
      const beacon = w.navigator.sendBeacon?.bind(w.navigator); if (beacon) w.navigator.sendBeacon = (...args) => permitted() && beacon(...args); // Drop even a late unload beacon without contacting Google.
      const transmit = w.XMLHttpRequest.prototype.send; w.XMLHttpRequest.prototype.send = function (...args) { if (permitted()) return transmit.apply(this,args); this.abort(); }; // Also guard the tag's fallback request method.
      w.dataLayer = []; // Create a queue used only for this consented visit.
      const tag = function () { w.dataLayer.push(arguments); }; // Use Google's documented queue format.
      w.gtag = tag; // Give the vendor library access to this frame's queue only.
      tag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'}); // Analytics is the only permission granted.
      tag('js', new Date()); // Initialize this consented tag instance.
      const details = {page_location: location.origin + path, page_title: pageName, page_referrer: safeReferrer(), ...publicCampaign()}; // Only approved public values may be reported.
      tag('set', details); // Apply the same safe page identity to automatic events as well.
      tag('config',id,{...details,send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_domain:'aerolex.dev',cookie_path:'/'}); // Avoid duplicate views and cross-device advertising signals.
      send = (name,done) => tag('event',name,{...details,send_to:id,...(done ? {event_callback:done,event_timeout:500} : {})}); // A same-tab lesson click may finish sending before navigation.
      send('page_view'); // Count one view of the public page when consent starts.
      for (const [action,done] of pending) send(action,done); // Preserve only consented actions taken while this frame loaded.
      pending = []; // Do not count those actions again.
      const script = w.document.createElement('script'); // Only this isolated document ever requests the Google tag.
      script.async = true; script.referrerPolicy = 'no-referrer'; // The vendor request carries no referring page.
      script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id; // Use the public AeroLex measurement ID.
      w.document.head.appendChild(script); // The tag begins only after the final consent check above.
    }, {once:true}); // One frame can configure a single instance of the tag.
    f.src = '/assets/analytics-frame.html'; document.body.appendChild(f); // Request our own empty page before any third-party script.
  } // End measurement startup.
  const spanish = document.documentElement.lang?.toLowerCase().startsWith('es'); // Preserve the choice controls for older Spanish pages.
  const words = spanish ? ['¿Permites que AeroLex use Google Analytics para contar visitas y clics?', 'Rechazar','Aceptar','Privacidad','Configurar cookies','En esta página no se recopilan estadísticas.','Cerrar'] : ['May I use Google Analytics to count page visits and clicks on this site?', 'Reject','Accept','Privacy','Cookie settings','Analytics is off on this page.','Close']; // Explain the choice in the visitor's language.
  function dismiss() { // Return space and keyboard focus to the page after the choice.
    observer?.disconnect(); observer = null; // Release the banner size observer.
    document.getElementById('aerolex-consent')?.remove(); // Remove the notice from the page.
    document.documentElement.style.setProperty('--consent-h','0px'); // Restore the space used by the homepage map.
    if (opener?.isConnected) opener.focus({preventScroll:true}); opener = null; // Restore focus to the footer link when applicable.
  } // End notice dismissal.
  function choose(value) { // Both buttons save a choice and apply it immediately.
    remember(value); // Persist the visitor's choice before notifying or creating any trackers.
    if (value === 'granted' && readChoice() === 'granted') start(); else stop(); // A failed storage write or refusal always leaves tracking off.
    dismiss(); // Both answers close the same notice.
  } // End the explicit choice.
  function show(trigger) { // Show the notice on first visit or when Cookie settings is selected.
    if (document.getElementById('aerolex-consent')) return; // Avoid two banners if the footer link is pressed twice.
    opener = trigger || null; // Remember where a keyboard visitor opened the settings.
    const box = document.createElement('div'); box.id = 'aerolex-consent'; // Use the existing site's banner layout.
    box.setAttribute('role','region'); box.setAttribute('aria-label',words[4]); // This is a nonmodal preference region.
    const inner = document.createElement('div'); inner.className = 'cb-inner'; // Keep the existing responsive wrapper.
    const msg = document.createElement('p'); msg.className = 'cb-msg'; msg.textContent = (eligible ? words[0] : words[5]) + ' '; // Previews and private routes clearly say analytics is off.
    const policy = document.createElement('a'); policy.href = document.documentElement.lang==='es-MX' ? '/es/privacy/' : '/privacy/'; policy.className = 'cb-link'; policy.textContent = words[3]; msg.append(policy); // Offer the full public privacy notice.
    const actions = document.createElement('div'); actions.className = 'cb-actions'; // Place equal buttons together.
    function button(text, cls, click) { const b=document.createElement('button'); b.type='button'; b.className='cb-btn ' + cls; b.textContent=text; b.addEventListener('click',click); actions.append(b); return b; } // Keep both choices equally usable.
    const first = eligible ? button(words[1],'cb-decline',()=>choose('denied')) : button(words[6],'cb-close',dismiss); // Reject is as easy to find as Accept.
    if (eligible) button(words[2],'cb-accept',()=>choose('granted')); // A test page never pretends that tracking will start.
    inner.append(msg,actions); box.append(inner); document.body.append(box); // Insert controls once the document is ready.
    const resize=()=>document.documentElement.style.setProperty('--consent-h',box.offsetHeight+'px'); resize(); // Keep the map clear of the banner.
    if (window.ResizeObserver) { observer = new ResizeObserver(resize); observer.observe(box); } // Update the reserved height on mobile rotation.
    if (trigger) first.focus(); // Settings opened with a keyboard move focus to the first real choice.
  } // End the preference region.
  function actionFor(link) { // Map recognisable public controls to fixed event names.
    const href = link.getAttribute('href'); if (!href || link.closest('[hidden]')) return null; // A disabled or unreleased Play control must never count.
    if (/^mailto:noah@aerolex\.dev(?:\?|$)/i.test(href)) return 'email_click'; // Sending a message is separate from selecting this link.
    const url = new URL(href,location.href); // Read the destination locally without sending it anywhere.
    if (url.origin === 'https://calendly.com' && /^\/nzepter(?:\/|$)/.test(url.pathname)) return 'book_call_click'; // Measure interest without claiming a completed booking.
    if (['/la-rutina/','/la-laguna/'].includes(path) && (link.id === 'laguna-local-play' || link.dataset.analyticsAction === 'play-day-one')) return 'play_day_1_click'; // Keep the lesson URL or invite out of all reports.
    return null; // Ordinary links, search terms and typed content are never inspected by Google on the main page.
  } // End the allowed public outcomes.
  document.addEventListener('click', e => { // Use the same handler for keyboard activation and pointer clicks.
    const link = e.target.closest?.('a'); if (!link) return; // Buttons unrelated to consent and ordinary text are irrelevant.
    if (link.dataset.action === 'cookie-settings') { e.preventDefault(); show(link); return; } // Reopen without changing the existing answer.
    if (!eligible || !frame || readChoice() !== 'granted') return; // Do not queue or transmit anything without current permission.
    let action; try { action = actionFor(link); } catch { return; } // A malformed link should still behave normally.
    if (!action) return; // Normal browsing never waits for analytics.
    let done; // Only an ordinary same-tab lesson launch needs a completion callback.
    if (action==='play_day_1_click' && !e.defaultPrevented && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey && e.button===0 && (!link.target || link.target==='_self') && !link.hasAttribute('download')) { // Preserve browser conventions for other click types.
      e.preventDefault(); const destination=link.href; let followed=false; // Keep the real lesson address local to navigation.
      done=()=>{ // Notify the measurement document of a genuine departure while its browser context is still alive.
        if (followed) return; followed=true; // Follow the link exactly once even if both timers finish.
        window.setTimeout(()=>{ const w=frame?.contentWindow; if (w && readChoice()==='granted') w.dispatchEvent(new w.PageTransitionEvent('pagehide',{persisted:false})); },0); // Let the tag send its pending click before the frame is discarded.
        window.setTimeout(()=>location.assign(destination),100); // Give the browser a brief opportunity to queue the pending beacon without holding the visitor up.
      }; // End the ordinary lesson navigation.
      window.setTimeout(done,450); // Even a completely blocked tag must release the lesson link in at most 550 ms.
    } // End the optional same-tab handoff.
    if (send) send(action,done); else pending.push([action,done]); // Count a permitted public control once.
  }); // End the public click listener.
  function sync() { // Recheck stored permission on load, browser history restoration and another tab's changes.
    const choice=readChoice(); // An expired or externally cleared grant no longer permits measurement.
    if (eligible && choice === 'granted') { dismiss(); start(); } // Start a consented public page once.
    else { if (production && choice !== 'granted') stop(); if (eligible && !choice) show(); else dismiss(); } // An unmeasured page must not erase a valid choice or identifiers from measured pages.
  } // End consent synchronization.
  window.addEventListener('storage',e=>{ if (e.key===key || e.key===null) sync(); }); // A refusal or storage clear in another tab stops this one too.
  window.addEventListener('pageshow',sync); // Restored tabs must honor withdrawals as well.
  window.AeroLexConsent = {reopen:()=>show(document.activeElement)}; // Keep existing footer controls compatible without exposing a tracking API.
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',sync,{once:true}); else sync(); // The banner and frame both need a real document body.
})(); // End the public marketing measurement module.
