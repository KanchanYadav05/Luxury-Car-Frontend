/* ===== ABOUT.JS ===== */
// Simple scroll reveal
function initScrollReveal() {
  const items = document.querySelectorAll('.team-card, .value-card, .service-card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('fade-up'), i * 80);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  items.forEach(el => observer.observe(el));
}

document.addEventListener('DOMContentLoaded', initScrollReveal);
