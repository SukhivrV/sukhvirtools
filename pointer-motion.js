/* Lightweight pointer-following spotlight and card depth. */
(() => {
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(pointer: fine)');
  if (motionQuery.matches || !finePointer.matches) return;

  const hero = document.querySelector('.hero');
  if (hero) {
    hero.addEventListener('pointermove', event => {
      const rect = hero.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      hero.style.setProperty('--hero-x', x + '%');
      hero.style.setProperty('--hero-y', y + '%');
    }, { passive: true });
  }

  const cards = document.querySelectorAll('.tool-num-card, .tool-card, .feature-card, .workflow-step, .stat-card, .info-panel, .download-action, .contact-info, .contact-side');
  cards.forEach(card => {
    card.classList.add('pointer-spotlight');
    card.addEventListener('pointermove', event => {
      if (event.pointerType === 'touch') return;
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      card.style.setProperty('--pointer-x', (x * 100) + '%');
      card.style.setProperty('--pointer-y', (y * 100) + '%');
      card.style.setProperty('--tilt-x', ((0.5 - y) * 5) + 'deg');
      card.style.setProperty('--tilt-y', ((x - 0.5) * 5) + 'deg');
      card.classList.add('is-pointer-active');
    }, { passive: true });
    card.addEventListener('pointerleave', () => {
      card.classList.remove('is-pointer-active');
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
    }, { passive: true });
  });
})();
