document.querySelectorAll("[data-story-slider]").forEach((slider) => { // Connect each card row to its own controls.
  const track = slider.querySelector(".story-track"); // Find the element whose cards slide.
  const tools = slider.querySelector(".story-slider-tools"); // Find the arrows and live page count.
  const slides = [...track.children]; // Keep the cards in the same order as the page.
  const buttons = [...tools.querySelectorAll("button")]; // Use the two native buttons for keyboard and mouse.
  const count = tools.querySelector("output"); // Announce which card is in view.
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)"); // Respect the browser’s motion preference.
  let current = 0; // Start on the first card before measuring the layout.
  const leftOf = (card) => card.offsetLeft - slides[0].offsetLeft; // Measure each card from the first one.
  const update = () => { // Read the current position when a reader swipes or resizes.
    const active = track.scrollWidth > track.clientWidth + 2; // The desktop chapter grid fits without scrolling.
    tools.hidden = !active; // Show controls only when another card can come into view.
    current = slides.reduce((nearest, slide, index) => Math.abs(leftOf(slide) - track.scrollLeft) < Math.abs(leftOf(slides[nearest]) - track.scrollLeft) ? index : nearest, 0); // Pick the nearest card during a swipe.
    if (!active) return; // Keep all desktop chapters available without carousel controls.
    const label = (current + 1) + " / " + slides.length; // Compute the position in this row alone.
    if (count.textContent !== label) count.textContent = label; // Announce only a position change.
    buttons[0].setAttribute("aria-disabled", String(current === 0)); // Mark the first card’s back arrow unavailable.
    buttons[1].setAttribute("aria-disabled", String(current === slides.length - 1)); // Mark the final card’s forward arrow unavailable.
  }; // Finish measuring and updating the row.
  buttons.forEach((button) => button.addEventListener("click", () => { // Move one card in the chosen direction.
    const target = slides[current + Number(button.dataset.step)]; // Select the adjacent card, if one exists.
    if (target) track.scrollTo({ left: leftOf(target), behavior: reducedMotion.matches ? "auto" : "smooth" }); // Scroll only the card row.
  })); // Finish wiring the arrows.
  track.addEventListener("scroll", update, { passive: true }); // Follow natural touch and trackpad gestures.
  new ResizeObserver(update).observe(track); // Recheck the layout when the viewport width changes.
  update(); // Display the correct controls and position on load.
}); // Finish setting up both rows.
