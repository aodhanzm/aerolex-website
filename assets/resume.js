// The Resume and CV pages (rebuilt 2026-12-01): the "Print / save as PDF" button prints whichever document is open.
// The print look (one Letter page for the resume, two for the CV) lives in resume.css under "Printing".
document.querySelectorAll('[data-print]').forEach(button => {     // every print button on the page (there is one)
  button.addEventListener('click', () => window.print());          // opens the browser's print window, where "Save as PDF" is one of the choices
});
