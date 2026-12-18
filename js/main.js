document.addEventListener('DOMContentLoaded', () => {

  /* ---- Marca o link de navegação ativo ---- */
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.site-nav a').forEach((link) => {
    const href = link.getAttribute('href');
    if (href && (href === currentPath || href.endsWith('/' + currentPath))) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });

  /* ---- Header ganha fundo sólido ao rolar (estilo Netflix) ---- */
  const header = document.querySelector('.site-header');
  if (header) {
    const toggleHeader = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    toggleHeader();
    window.addEventListener('scroll', toggleHeader, { passive: true });
  }

  /* ---- Setas do trilho de personagens ---- */
  if (location.pathname.includes('/personagens/')) {
    const link = document.querySelector('.site-nav a[href$="#personagens"]');
    if (link) link.classList.add('active');
  }
  const track = document.getElementById('rail-track');
  const rail = track ? track.closest('.rail') : null;

  if (track && rail) {
    const prevBtn = rail.querySelector('.rail__arrow--prev');
    const nextBtn = rail.querySelector('.rail__arrow--next');

    const scrollByCard = (direction) => {
      const card = track.querySelector('.rail-card');
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const distance = card ? card.offsetWidth + gap : 300;
      track.scrollBy({ left: direction * distance, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    };

    if (prevBtn) prevBtn.addEventListener('click', () => scrollByCard(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => scrollByCard(1));

    const updateArrows = () => {
      const maxScroll = track.scrollWidth - track.clientWidth - 4;
      if (prevBtn) prevBtn.style.visibility = track.scrollLeft <= 4 ? 'hidden' : 'visible';
      if (nextBtn) nextBtn.style.visibility = track.scrollLeft >= maxScroll ? 'hidden' : 'visible';
    };

    updateArrows();
    track.addEventListener('scroll', updateArrows, { passive: true });
    window.addEventListener('resize', updateArrows);
  }

});
