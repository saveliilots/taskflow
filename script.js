const faqSection = document.querySelector('.faq-cta');

const heroPreview = document.querySelector('.hero-product');
const proofPoints = document.querySelector('.proof-points');
const compactLayout = window.matchMedia('(width < 1280px)');

if (heroPreview && proofPoints) {
  const hero = heroPreview.closest('.hero');
  const social = proofPoints.closest('.social');

  function alignProofPoints() {
    if (!compactLayout.matches) return;

    // Measure the badges' layout position before their visual shift.
    const badgesTop = social.getBoundingClientRect().top + proofPoints.offsetTop;
    const gap = badgesTop - heroPreview.getBoundingClientRect().bottom;
    proofPoints.style.setProperty('--proof-points-shift', `${Math.min(0, 32 - gap)}px`);
  }

  const layoutObserver = new ResizeObserver(alignProofPoints);
  layoutObserver.observe(hero);
  layoutObserver.observe(heroPreview);
  compactLayout.addEventListener('change', alignProofPoints);
  alignProofPoints();
}

document.querySelectorAll('.faq-list details').forEach((item) => {
  item.addEventListener('toggle', () => {
    if (item.open) {
      document.querySelectorAll('.faq-list details').forEach((other) => {
        if (other !== item) other.open = false;
      });
    }


  });
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    if (link.matches('.hero-primary, .footer-cta')) {
      link.classList.add('is-pressed');
      window.setTimeout(() => link.classList.remove('is-pressed'), 1100);
    }
    const headerHeight = document.querySelector('.site-header')?.getBoundingClientRect().height ?? 0;
    const targetTop = target.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: Math.max(0, targetTop - headerHeight), behavior: 'smooth' });
  });
});
