// Narrow screens: the Menu button in the top bar shows and hides the list of pages.
(() => {
  const sidebar = document.querySelector('[data-sidebar]');
  if (!sidebar) return;
  const toggle = sidebar.querySelector('.menu-toggle');
  const setOpen = (open) => {
    sidebar.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };
  toggle.addEventListener('click', () => setOpen(!sidebar.classList.contains('is-open')));
  // Tapping outside the menu, or pressing Escape, closes it.
  document.addEventListener('click', (event) => {
    if (!sidebar.contains(event.target)) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setOpen(false);
  });
})();
