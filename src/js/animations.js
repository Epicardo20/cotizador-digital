// animations.js — Scroll reveal e interacciones

export function initReveal() {
  const observer = new IntersectionObserver(
    entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
    { threshold: 0.1 }
  );
  document.querySelectorAll('.reveal').forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.08}s`;
    observer.observe(el);
  });
}

export function animateCardSelect(card) {
  card.style.transform = 'scale(0.97)';
  setTimeout(() => { card.style.transform = ''; }, 150);
}

export function animateCheckmark(card) {
  const check = card.querySelector('.extra-card__check');
  if (!check) return;
  check.classList.remove('check-pop');
  void check.offsetWidth;
  check.classList.add('check-pop');
}
