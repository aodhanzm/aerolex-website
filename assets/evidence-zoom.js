(() => { // Enhance full-image links only on pages that contain evidence.
  const links = document.querySelectorAll("a.evidence-full"); // Keep navigation and decorative hero images unchanged.
  if (!links.length || typeof HTMLDialogElement === "undefined") return; // Plain links still open the original when dialogs are unavailable.
  const dialog = document.createElement("dialog"); dialog.className = "evidence-zoom"; dialog.setAttribute("aria-label", "Enlarged image"); // The native dialog confines keyboard focus while the picture is open.
  const close = document.createElement("button"); close.type = "button"; close.textContent = "Close image"; // Keep an explicit close action on every screen size.
  const picture = document.createElement("img"); const caption = document.createElement("p"); // The full-size copy uses the same published picture and its caption.
  dialog.append(close, picture, caption); document.body.append(dialog); // Create the viewer once no matter how many figures the article has.
  let opener = null; // Return keyboard focus to the exact picture the reader opened.
  for (const link of links) link.addEventListener("click", event => { // Preserve the browser's usual behavior for modified clicks.
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button !== 0) return; // Readers can still choose a new tab.
    event.preventDefault(); opener = link; const thumbnail = link.querySelector("img"); // Keep the place in the article as the full picture opens.
    picture.src = link.href; picture.alt = thumbnail?.alt || ""; caption.textContent = link.closest("figure")?.querySelector("figcaption")?.textContent || ""; // Retain meaningful lettered details and image description.
    dialog.showModal(); close.focus(); // The first keyboard action closes the enlargement.
  }); // End the image links.
  close.addEventListener("click", () => dialog.close()); // Clicking Close returns to the article.
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); }); // Clicking empty space closes the picture too.
  dialog.addEventListener("close", () => { picture.removeAttribute("src"); opener?.focus(); }); // Native Escape and Close both restore the same focus.
})(); // End the article enhancement.

