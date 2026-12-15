const toggle = document.querySelector('.menu-toggle');
const header = document.querySelector('header');
const closeMenu = () => toggle.setAttribute('aria-expanded', 'false');
toggle.hidden = false;
toggle.addEventListener('click', () => {
  toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') !== 'true'));
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    toggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!header.contains(event.target)) closeMenu();
});
header.addEventListener('focusout', event => {
  if (event.relatedTarget && !header.contains(event.relatedTarget)) closeMenu();
});
matchMedia('(max-width: 800px)').addEventListener('change', closeMenu);

const viewer = document.querySelector('.viewer');
if (viewer && typeof viewer.showModal === 'function') {
  const items = Array.from(document.querySelectorAll('.installation'));
  const image = viewer.querySelector('img');
  let index = 0;
  function show(next) {
    index = (next + items.length) % items.length;
    const item = items[index];
    image.src = item.href;
    image.alt = item.querySelector('img').alt;
    viewer.querySelector('h2').textContent = item.querySelector('strong').textContent;
    viewer.querySelector('[aria-live]').textContent = item.querySelector('small').textContent;
  }
  items.forEach((item, position) => item.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    show(position);
    viewer.showModal();
  }));
  viewer.querySelector('.close-viewer').addEventListener('click', () => viewer.close());
  viewer.querySelector('.previous').addEventListener('click', () => show(index - 1));
  viewer.querySelector('.next').addEventListener('click', () => show(index + 1));
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') show(index + 1);
    if (event.key === 'ArrowLeft') show(index - 1);
  });
}
