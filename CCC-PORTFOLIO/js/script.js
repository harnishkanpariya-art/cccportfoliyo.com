/* ============================================
   SITE SCRIPT
   Header state, mobile nav, top progress bar,
   circuit rail fill + active node tracking.
   ============================================ */

(function () {
  const header = document.getElementById('siteHeader');
  const navToggle = document.getElementById('navToggle');
  const siteNav = document.getElementById('siteNav');
  const yearEl = document.getElementById('year');
  const progressBar = document.getElementById('progressBar');
  const circuitFill = document.getElementById('circuitFill');
  const circuitNodes = document.querySelectorAll('.circuit-node');
  const sections = ['hero', 'about', 'modules', 'skills', 'certificate', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (yearEl) yearEl.textContent = new Date().getFullYear();

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (progressBar) progressBar.style.width = pct + '%';
    if (circuitFill) circuitFill.setAttribute('y2', (pct / 100) * 1000);
    header.classList.toggle('is-scrolled', scrollTop > 12);

    // active section -> active node
    let activeId = sections[0] ? sections[0].id : null;
    sections.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.5) activeId = sec.id;
    });
    circuitNodes.forEach((node) => {
      node.classList.toggle('is-active', node.dataset.node === activeId);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // mobile nav toggle
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = siteNav.classList.toggle('is-open');
      navToggle.classList.toggle('is-open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        siteNav.classList.remove('is-open');
        navToggle.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  window.addEventListener('resize', () => {
    if (window.innerWidth > 860 && siteNav.classList.contains('is-open')) {
      siteNav.classList.remove('is-open');
      navToggle.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
})();
