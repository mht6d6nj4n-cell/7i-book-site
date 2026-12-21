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
  // Vidéo de l'accueil : lancée seulement si l'on n'a pas demandé moins d'animations ; un bouton la met en pause.
  document.querySelectorAll('.hero-video').forEach((f) => {
    const v = f.querySelector('video'), b = f.querySelector('.video-toggle');
    const show = (playing) => { b.textContent = playing ? '❚❚' : '▶'; b.setAttribute('aria-label', playing ? b.dataset.pause : b.dataset.play); };
    b.addEventListener('click', () => { if (v.paused) v.play(); else v.pause(); });
    v.addEventListener('play', () => show(true));
    v.addEventListener('pause', () => show(false));
    show(false); b.hidden = false;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) v.play().catch(() => show(false));
  });
})();
