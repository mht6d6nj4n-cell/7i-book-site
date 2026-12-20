(() => {
  const top = document.querySelector('.top'), btn = top.querySelector('.menu-btn');
  const set = (open) => { top.classList.toggle('open', open); btn.setAttribute('aria-expanded', String(open)); };
  btn.addEventListener('click', () => set(!top.classList.contains('open')));
  top.querySelectorAll('.menu a').forEach((a) => a.addEventListener('click', () => set(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
  document.addEventListener('click', (e) => { if (!top.contains(e.target)) set(false); });
  // Un lien vers une section repliée (aide.html#messagerie) l'ouvre, puis la montre.
  const reveal = () => {
    const el = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    const d = el && el.closest('details');
    if (d && !d.open) { d.open = true; el.scrollIntoView(); }
  };
  reveal(); addEventListener('hashchange', reveal);
})();
