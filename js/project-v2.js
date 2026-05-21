/* ═══════════════════════════════════════════════════════════════
   PROJECT V2 — Scroll-driven interactions
   Hero blur/darken + scroll-triggered reveals
   ═══════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  const heroBg = document.querySelector('.proj-hero-bg');
  const heroOverlay = document.querySelector('.proj-hero-overlay');
  const heroContent = document.querySelector('.proj-hero-content');
  const heroSection = document.querySelector('.proj-hero');

  // ─── Parallax + Blur on Scroll ──────────────────────────────
  if (heroBg && heroOverlay && heroSection) {
    const heroH = heroSection.offsetHeight;

    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      const progress = Math.min(scrollY / heroH, 1);

      const blur = progress * 20;
      const dark = 0.4 + progress * 0.5;
      const shift = scrollY * 0.3;

      heroBg.style.filter = `blur(${blur}px)`;
      heroBg.style.transform = `translateY(${shift}px) scale(${1 + progress * 0.1})`;
      heroOverlay.style.background = `rgba(0, 0, 0, ${dark})`;

      if (heroContent) {
        const contentFade = 1 - Math.min(scrollY / (heroH * 0.5), 1);
        heroContent.style.opacity = contentFade;
        heroContent.style.transform = `translateY(${scrollY * 0.15}px)`;
      }
    }, { passive: true });
  }

  // ─── Scroll-triggered reveal — ALL animated elements ───────
  const revealEls = document.querySelectorAll(
    '.credit-item, .section-label, .embed-row, .info-block, ' +
    '.short-item, .artist-section, .branding-clip, ' +
    '.production-row > div, .final-branding, .credits-hero, ' +
    '.credits-text-block, .title-clip, .seamless-block, .production-stacked > div'
  );

  if (revealEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const siblings = entry.target.parentElement.children;
          const idx = Array.from(siblings).indexOf(entry.target);
          const delay = (idx % 4) * 80;
          setTimeout(() => entry.target.classList.add('visible'), delay);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

    revealEls.forEach(el => observer.observe(el));
  }

  // ─── Lazy load videos (play when visible, pause when not) ──
  const videos = document.querySelectorAll('video[data-autoplay]');
  if (videos.length) {
    const vidObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.play().catch(() => {});
        } else {
          entry.target.pause();
        }
      });
    }, { threshold: 0.25 });
    videos.forEach(v => vidObserver.observe(v));
  }

  // ─── YouTube autoplay with sound ───────────────────────────
  // Browsers block unmuted autoplay. We start muted, then
  // unmute on first user interaction (click/scroll/key).
  const heroIframe = document.querySelector('.proj-hero-video iframe');
  if (heroIframe) {
    let unmuted = false;
    const unmute = () => {
      if (unmuted) return;
      unmuted = true;
      // Replace iframe src to remove mute param
      const src = heroIframe.src;
      heroIframe.src = src.replace('mute=1', 'mute=0');
      document.removeEventListener('click', unmute);
      document.removeEventListener('scroll', unmute);
      document.removeEventListener('keydown', unmute);
    };
    document.addEventListener('click', unmute, { once: true });
    document.addEventListener('scroll', unmute, { once: true });
    document.addEventListener('keydown', unmute, { once: true });
  }

});
