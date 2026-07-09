/* ============================================
   SCROLL REVEALS + COUNTERS + SKILL BARS
   ============================================ */

(function () {
  // hero elements reveal immediately on load
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.hero .reveal-up').forEach((el, i) => {
      el.style.transitionDelay = `${0.15 + i * 0.1}s`;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => el.classList.add('is-visible'));
      });
    });
  });

  function animateCount(el) {
    const target = parseInt(el.dataset.count, 10) || 0;
    const duration = 1200;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');

        // trigger counters within this element
        entry.target.querySelectorAll('.stat-num').forEach(animateCount);
        if (entry.target.classList.contains('stat-num')) animateCount(entry.target);

        // trigger skill bar fill
        entry.target.querySelectorAll('.skill-fill').forEach((fill) => {
          fill.style.width = fill.dataset.fill + '%';
        });

        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.2, rootMargin: '0px 0px -8% 0px' }
  );

  document.querySelectorAll('.reveal-up:not(.hero .reveal-up)').forEach((el) => {
    observer.observe(el);
  });
})();
