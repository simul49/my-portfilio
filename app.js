const main = document.querySelector('main');
const sections = [...main.querySelectorAll('section')];
const nav = document.querySelectorAll('nav a');

// Use regular fragment links so every view works from a local copy, too.
function showPage(moveFocus) {
  const page = sections.find(section => '#' + section.id === location.hash) || sections[0];
  for (const section of sections) section.hidden = section !== page;
  for (const link of nav) {
    if (link.hash === '#' + page.id) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  const label = document.querySelector('nav [aria-current="page"]').textContent.trim();
  document.title = page.id === 'about' ? label : label + ' | Simul';
  if (moveFocus) {
    const heading = page.querySelector('h1, h2');
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }
  window.scrollTo(0, 0);
}

main.classList.add('single');
showPage(false);
window.addEventListener('hashchange', () => showPage(true));
