/* ═══════════════════════════════════════════════════════════════
   HOMEPAGE JS — Nav badge, scroll text reveal, project reveals
   ═══════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  // ─── Nav badge toggle ───
  const badge = document.getElementById('navBadge');
  const toggle = document.getElementById('navToggle');
  if (toggle && badge) {
    toggle.addEventListener('click', () => badge.classList.toggle('open'));
    // Close on link click
    badge.querySelectorAll('.nav-badge-menu a').forEach(a => {
      a.addEventListener('click', () => badge.classList.remove('open'));
    });
    // Close on outside click
    document.addEventListener('click', e => {
      if (!badge.contains(e.target)) badge.classList.remove('open');
    });
  }

  // ─── Statement scroll-linked text reveal ───
  const stText = document.getElementById('statementText');
  if (stText) {
    // Wrap each word in a span
    const html = stText.innerHTML;
    const words = html.split(/\s+/).filter(w => w.length > 0);
    stText.innerHTML = words.map(w => `<span class="word">${w}</span>`).join(' ');

    const wordEls = stText.querySelectorAll('.word');

    function updateStatement() {
      const section = stText.closest('.statement');
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;

      // Progress: 0 when top of section hits bottom of viewport,
      // 1 when bottom of section hits top of viewport
      const progress = Math.max(0, Math.min(1,
        (vh - rect.top) / (vh + rect.height)
      ));

      // Map progress to word index with some easing
      const litCount = Math.floor(progress * wordEls.length * 1.8);
      wordEls.forEach((w, i) => {
        w.classList.toggle('lit', i < litCount);
      });
    }

    window.addEventListener('scroll', updateStatement, { passive: true });
    updateStatement();
  }

  // ─── Project cards scroll reveal ───
  const projCards = document.querySelectorAll('.proj-card');
  if (projCards.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

    projCards.forEach(card => observer.observe(card));
  }
});
