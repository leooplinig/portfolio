(() => {
  // ─── Top nav: add .scrolled class once user scrolls past hero a bit ───
  const nav = document.querySelector('.top-nav');
  if (nav) {
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ─── Hero carousel ───
  const carousel = document.querySelector('.hero-carousel');
  if (carousel) {
    const track  = carousel.querySelector('.hero-track');
    const slides = [...carousel.querySelectorAll('.hero-slide')];
    const dots   = [...carousel.querySelectorAll('.hero-dot')];
    const prev   = carousel.querySelector('.hero-nav.prev');
    const next   = carousel.querySelector('.hero-nav.next');
    const meta       = carousel.querySelector('.hero-meta');
    const metaArtist = carousel.querySelector('.hero-meta-artist');
    const metaTitle  = carousel.querySelector('.hero-meta-title');
    const counterEl  = carousel.querySelector('.hero-meta-counter');
    const progressFill = carousel.querySelector('.hero-progress-fill');
    let idx = 0;
    let timer = null;
    let endedHandler = null;
    let endedTarget = null;
    let timeUpdateHandler = null;
    let timeUpdateTarget = null;
    let progressRaf = null;
    let inView = true;
    const IMG_MS = 6500;     // for image slides
    const MAX_MS = 30000;    // safety cap if a video stalls or is super long

    const pad = (n) => String(n).padStart(2, '0');

    const setProgress = (pct) => {
      if (!progressFill) return;
      progressFill.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    };

    const playOnly = (n) => {
      slides.forEach((slide, i) => {
        const v = slide.querySelector('video');
        if (!v) return;
        if (i === n) {
          v.currentTime = 0;
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      });
    };

    const updateMeta = (n) => {
      const slide = slides[n];
      const artist = slide.dataset.artist || '';
      const title  = slide.dataset.title  || '';
      if (!meta) return;
      meta.classList.add('is-changing');
      setTimeout(() => {
        if (metaArtist) metaArtist.textContent = artist;
        if (metaTitle)  metaTitle.textContent  = title;
        meta.classList.remove('is-changing');
      }, 200);
    };

    const clearAdvance = () => {
      if (timer) { clearTimeout(timer); timer = null; }
      if (endedHandler && endedTarget) {
        endedTarget.removeEventListener('ended', endedHandler);
        endedHandler = null;
        endedTarget = null;
      }
      if (timeUpdateHandler && timeUpdateTarget) {
        timeUpdateTarget.removeEventListener('timeupdate', timeUpdateHandler);
        timeUpdateHandler = null;
        timeUpdateTarget = null;
      }
      if (progressRaf) { cancelAnimationFrame(progressRaf); progressRaf = null; }
    };

    /** Schedule next slide: wait for video `ended` if there's a video, else timer.
     *  Also drives the progress bar (video time for video, RAF for image). */
    const scheduleNext = () => {
      clearAdvance();
      setProgress(0);
      if (!inView) return;
      const v = slides[idx].querySelector('video');
      if (v) {
        // Progress driven by video time
        timeUpdateTarget = v;
        timeUpdateHandler = () => {
          if (!v.duration) return;
          setProgress((v.currentTime / v.duration) * 100);
        };
        v.addEventListener('timeupdate', timeUpdateHandler);

        endedTarget = v;
        endedHandler = () => go(idx + 1);
        v.addEventListener('ended', endedHandler, { once: true });

        // Safety cap
        timer = setTimeout(() => go(idx + 1), MAX_MS);
      } else {
        // Image slide: progress driven by RAF timer
        const start = performance.now();
        const tick = (now) => {
          const elapsed = now - start;
          setProgress((elapsed / IMG_MS) * 100);
          if (elapsed < IMG_MS) progressRaf = requestAnimationFrame(tick);
        };
        progressRaf = requestAnimationFrame(tick);
        timer = setTimeout(() => go(idx + 1), IMG_MS);
      }
    };

    const go = (n) => {
      idx = (n + slides.length) % slides.length;
      track.style.transform = `translateX(-${idx * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === idx));
      if (counterEl) counterEl.textContent = `${pad(idx + 1)} — ${pad(slides.length)}`;
      updateMeta(idx);
      playOnly(idx);
      scheduleNext();
    };

    prev?.addEventListener('click', () => go(idx - 1));
    next?.addEventListener('click', () => go(idx + 1));
    dots.forEach((d, i) => d.addEventListener('click', () => go(i)));

    window.addEventListener('keydown', (e) => {
      const r = carousel.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      if (e.key === 'ArrowLeft')  go(idx - 1);
      if (e.key === 'ArrowRight') go(idx + 1);
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) clearAdvance();
      else scheduleNext();
    });

    const visObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        inView = entry.isIntersecting;
        if (inView) {
          // resume: re-play current video and schedule advance
          const v = slides[idx].querySelector('video');
          if (v) v.play().catch(() => {});
          scheduleNext();
        } else {
          clearAdvance();
          const v = slides[idx].querySelector('video');
          if (v) v.pause();
        }
      });
    }, { threshold: 0.2 });
    visObs.observe(carousel);

    go(0);
  }

  // ─── Feed reveal on scroll ───
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 60);
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.feed-card').forEach((el) => revealObs.observe(el));

  // ─── Feed video: only play when in viewport (perf) ───
  const playObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const v = entry.target;
      if (entry.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
  }, { threshold: 0.25 });
  document.querySelectorAll('.feed-card-thumb video').forEach((v) => {
    v.muted = true;
    v.playsInline = true;
    playObs.observe(v);
  });
})();
