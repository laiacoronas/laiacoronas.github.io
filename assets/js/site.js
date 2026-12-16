const toggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('#menu');

function setMenu(open) {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  toggle.textContent = open ? '×' : '☰';
}

toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.site-header')) setMenu(false);
});

const filters = document.querySelector('.filters');
filters?.addEventListener('click', event => {
  const selected = event.target.closest('button');
  if (!selected) return;
  for (const button of filters.querySelectorAll('button')) {
    button.classList.toggle('active', button === selected);
    button.setAttribute('aria-pressed', String(button === selected));
  }
  const filter = selected.textContent;
  let count = 0;
  for (const card of document.querySelectorAll('.project-card')) {
    card.hidden = filter !== 'All' && !card.dataset.categories.split('|').includes(filter);
    if (!card.hidden) count++;
  }
  filters.nextElementSibling.textContent = count + (count === 1 ? ' project' : ' projects');
});
