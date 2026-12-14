document.querySelectorAll('.portfolio-gallery').forEach(gallery => { // Work with each screenshot row independently.
  const track = gallery.querySelector('.gallery-track'); // Use the ordinary swiping surface.
  const slides = [...track.children]; // Keep captions next to their own screenshots.
  const label = gallery.querySelector('output'); // Announce position after a swipe or click.
  const buttons = [...gallery.querySelectorAll('button')]; // Let keyboard and pointer users use the same controls.
  const locationOf = slide => slide.offsetLeft - slides[0].offsetLeft; // Measure from the first screenshot.
  const current = () => slides.reduce((best, slide, index) => Math.abs(locationOf(slide) - track.scrollLeft) < Math.abs(locationOf(slides[best]) - track.scrollLeft) ? index : best, 0); // Find the screenshot nearest the current scroll position.
  function update() { // Keep the position and edge controls accurate.
    const index = current(); // Take the actual position after resizing or scrolling.
    const value = (index + 1) + ' / ' + slides.length; // Use one short, readable position label.
    if (label.value !== value) label.value = value; // Avoid repeated announcements during smooth scroll.
    buttons[0].setAttribute('aria-disabled', String(index === 0)); // Keep focus on the button even at the edge.
    buttons[1].setAttribute('aria-disabled', String(index === slides.length - 1)); // Indicate the last screenshot.
  } // End the position update.
  buttons.forEach(button => button.addEventListener('click', () => { // Scroll only the image row.
    const slide = slides[current() + Number(button.dataset.step)]; // Use the neighbouring screenshot when it exists.
    if (slide) track.scrollTo({left:locationOf(slide), behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'}); // Respect reduced motion.
  })); // End the button actions.
  track.addEventListener('scroll', update, {passive:true}); // Update the number when someone swipes.
  new ResizeObserver(update).observe(track); // Follow changes in the available width.
  update(); // Set the initial controls.
}); // End all portfolio galleries.