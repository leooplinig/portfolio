(() => {
  // ─── Index of all projects (for related cards & artist lookup) ───
  // Lightweight: id → { title, artist, thumb, year, type }
  const PROJECT_INDEX = {
    "atraco-be-ka":                          { title: "Atraco",                       artist: "Be Ka",                                          thumb: "assets/thumbnails/atraco-be-ka.jpg",                                                                                            year: 2023, type: "Videoclip" },
    "magnates-be-ka-skinny-xero":            { title: "Magnates",                     artist: "Be Ka × Skinny Xero",                            thumb: "assets/thumbnails/magnates-be-ka-skinny-xero.jpg",                                                                              year: 2025, type: "Videoclip" },
    "micro-docta-cypher-vol-1":              { title: "Micro Docta Cypher Vol. 1",    artist: "Tiel · Be Ka · Natasha Fei · Simon",             thumb: "assets/thumbnails/micro-docta-cypher-vol-1.jpg",                                                                                year: 2023, type: "Cypher" },
    "micro-docta-cypher-vol-2":              { title: "Micro Docta Cypher Vol. 2",    artist: "Lokura · Sticky Banger · La Prima · Keidi",      thumb: "assets/thumbnails/micro-docta-cypher-vol-2.jpg",                                                                                year: 2023, type: "Cypher" },
    "micro-docta-cypher-vol-3":              { title: "Micro Docta Cypher Vol. 3",    artist: "High on Helium",                                 thumb: "media/Micro%20Docta%20Cypher%20Vol.%203/portadas/portada_spoty_col.3_3.1.1.jpg",                                                year: 2024, type: "Cypher" },
    "micro-docta-cypher-vol-4":              { title: "Micro Docta Cypher Vol. 4",    artist: "Sirio · Tommy Zam · N.A43 · Be Ka",              thumb: "media/Micro%20Docta%20Cypher%20Vol.%204%20(Sirio%2C%20Tommy%20Zam%2C%20N.A43%2C%20Be%20Ka)/frames/cypher_4_spoty_portada_sirio00088277.png", year: 2025, type: "Cypher" },
    "sin-remedio-lego-skillz-x-fianru-x-dj-destroy": { title: "Sin Remedio",          artist: "Lego Skillz × Fianru × DJ Destroy",              thumb: "assets/thumbnails/sin-remedio-lego-skillz-x-fianru-x-dj-destroy.jpg",                                                            year: 2022, type: "Videoclip" },
    "porter-notz":                           { title: "Porter",                       artist: "Notz",                                            thumb: "assets/thumbnails/porter-notz.jpg",                                                                                              year: 2023, type: "Videoclip" },
    "like-50-notz":                          { title: "Like 50",                      artist: "Notz",                                            thumb: "media/Like%2050%20-%20Notz/like%2050%201.gif",                                                                                   year: 2023, type: "Videoclip" },
    "multiplique-south-jamael-unreleased":   { title: "Multiplique",                  artist: "South Jamael",                                    thumb: "assets/thumbnails/multiplique-south-jamael-unreleased.jpg",                                                                       year: 2025, type: "Videoclip" },
    "quien-te-lo-trae-asi-bentz":            { title: "¿Quien Te Lo Trae Asi?",       artist: "Bentz",                                           thumb: "media/Quien%20Te%20Lo%20Trae%20Asi%3F%20-%20Bentz/frames%20(1)/quien_te_lo_trae_asi_8.9.1.jpg",                                  year: 2023, type: "Videoclip" },
    "escrache-be-ka":                        { title: "Escrache",                     artist: "Be Ka",                                           thumb: "assets/thumbnails/escrache-be-ka.jpg",                                                                                            year: 2023, type: "Videoclip" },
    "inspiracion-kifykify":                  { title: "Inspiracion",                  artist: "KifyKify",                                        thumb: "assets/thumbnails/inspiracion-kifykify.jpg",                                                                                     year: 2023, type: "Videoclip" },
    "lego-skillz-skillismo-2":               { title: "Skillismo 2",                  artist: "Lego Skillz",                                     thumb: "assets/thumbnails/lego-skillz-skillismo-2.jpg",                                                                                  year: 2024, type: "Videoclip" },
    "lego-skillz-skillismo-3":               { title: "Skillismo 3",                  artist: "Lego Skillz",                                     thumb: "assets/thumbnails/lego-skillz-skillismo-3.jpg",                                                                                  year: 2024, type: "Videoclip" },
    "mira-mam-powa":                         { title: "Mira Mam Powa",                artist: "High on Helium",                                  thumb: "assets/thumbnails/mira-mam-powa.jpg",                                                                                            year: 2025, type: "Videoclip" },
    "misterio-kapsul":                       { title: "Misterio",                     artist: "Kapsul",                                          thumb: "assets/thumbnails/misterio-kapsul.jpg",                                                                                          year: 2023, type: "Videoclip" },
    "skillismo-1-lego-skillz-x-fresh-soul":  { title: "Skillismo 1",                  artist: "Lego Skillz × Fresh Soul",                        thumb: "assets/thumbnails/skillismo-1-lego-skillz-x-fresh-soul.jpg",                                                                     year: 2023, type: "Videoclip" },
    "sociedad-kifykify":                     { title: "Sociedad",                     artist: "KifyKify",                                        thumb: "assets/thumbnails/sociedad-kifykify.jpg",                                                                                        year: 2023, type: "Videoclip" },
    "underrated-lego-skillz":                { title: "Underrated",                   artist: "Lego Skillz",                                     thumb: "assets/thumbnails/underrated-lego-skillz.jpg",                                                                                   year: 2023, type: "Videoclip" }
  };

  const root = document.getElementById('project-root');
  if (!root) return;

  const params = new URLSearchParams(window.location.search);
  const projectId = params.get('id') || 'sin-remedio';

  const formatDate = (iso) => {
    if (!iso) return '';
    const [y, m, d] = iso.split('-');
    const meses = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
    return `${parseInt(d)} ${meses[parseInt(m) - 1]} ${y}`;
  };

  const esc = (str) => String(str ?? '').replace(/[&<>"']/g, (c) => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
  const isVideo = (src) => /\.(mp4|webm|mov)(\?|$)/i.test(src || '');

  const mediaTag = (src, extra = '') => {
    if (isVideo(src)) {
      return `<video loop muted playsinline preload="metadata" ${extra}><source src="../${esc(src)}" type="video/mp4"></video>`;
    }
    return `<img src="../${esc(src)}" alt="" loading="lazy" ${extra}>`;
  };

  const renderMedia = (media = []) => media.map((block) => {
    if (block.type === 'fullbleed' || block.type === 'main') {
      return `<div class="media-block media-fullbleed">${mediaTag(block.src)}</div>`;
    }
    if (block.type === 'banner') {
      return `<div class="media-block media-banner">${mediaTag(block.src)}</div>`;
    }
    if (block.type === 'grid') {
      const cols = block.cols || 3;
      const cells = (block.items || []).map(src => `<div>${mediaTag(src)}</div>`).join('');
      return `<div class="media-block media-grid" data-cols="${cols}">${cells}</div>`;
    }
    return '';
  }).join('');

  const renderCredits = (credits = []) => credits.map((c) => {
    const names = (c.names || []).join(' · ');
    const handles = (c.handles || []).map(h => `<a href="https://instagram.com/${esc(h)}" target="_blank" rel="noopener">@${esc(h)}</a>`).join('');
    return `<div class="proj-credit-row">
      <span class="proj-credit-role">${esc(c.role)}</span>
      <div class="proj-credit-names">
        ${esc(names)}
        ${handles ? `<div class="proj-credit-handles">${handles}</div>` : ''}
      </div>
    </div>`;
  }).join('');

  /** Pick N random project ids excluding the current one. */
  const pickRandomRelated = (excludeId, n = 3) => {
    const pool = Object.keys(PROJECT_INDEX).filter(id => id !== excludeId);
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, n);
  };

  const renderRelated = (ids = [], currentId = '') => {
    let list = ids.filter(id => PROJECT_INDEX[id]);
    if (!list.length) list = pickRandomRelated(currentId, 3);
    if (!list.length) return '';

    const cards = list.map(id => {
      const p = PROJECT_INDEX[id];
      return `<a href="project-v3.html?id=${id}" class="proj-related-card">
        <div class="thumb">${mediaTag(p.thumb)}</div>
        <div class="meta">
          <span class="artist">${esc(p.artist)}</span>
          <span class="title">${esc(p.title)}</span>
        </div>
      </a>`;
    }).join('');

    return `<section class="proj-related">
      <div class="proj-related-header">
        <span>Otros proyectos</span>
        <a href="../index-v2.html#projects">ver todos →</a>
      </div>
      <div class="proj-related-grid">${cards}</div>
    </section>`;
  };

  const ytEmbed = (id, title) =>
    `<iframe src="https://www.youtube.com/embed/${esc(id)}?modestbranding=1&rel=0"
       title="${esc(title || '')}"
       allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
       allowfullscreen></iframe>`;

  const renderPage = (p) => {
    document.title = `${p.title} — ${p.artist} | High on Helium`;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', `${p.title} de ${p.artist}. Producido por High on Helium. ${p.premiereLocation || ''}`.trim());

    const video = p.video?.id
      ? `<section class="proj-main-video">
          <div class="proj-main-video-frame">${ytEmbed(p.video.id, p.video.title || p.title)}</div>
        </section>`
      : '';

    const premiere = (p.premiere || p.premiereLocation)
      ? `<div class="proj-premiere">
          ${p.premiere ? `<span class="proj-premiere-label">Estreno</span><span>${formatDate(p.premiere)}</span>` : ''}
          ${p.premiereLocation ? `<span>·</span><span>${esc(p.premiereLocation)}</span>` : ''}
        </div>`
      : '';

    root.innerHTML = `
      <section class="proj-intro">
        <div class="proj-intro-text">
          <span class="proj-eyebrow">
            ${esc(p.type || 'Videoclip')}
            <span class="proj-eyebrow-dot"></span>
            ${p.year || ''}
          </span>
          <h1 class="proj-title">${esc(p.title)}</h1>
          <div class="proj-byline">
            <span class="proj-byline-role">Artista</span>
            <span class="proj-byline-name">${esc(p.artist)}</span>
          </div>
          <div class="proj-byline">
            <span class="proj-byline-role">Dirección</span>
            <span class="proj-byline-name">${esc(p.director || '')}</span>
          </div>
        </div>
        <aside class="proj-intro-aside">
          ${p.year ? `<span class="year">${p.year}</span>` : ''}
          ${p.premiereLocation ? `<span>${esc(p.premiereLocation)}</span>` : ''}
        </aside>
      </section>

      ${video}

      <section class="proj-media">
        ${renderMedia(p.media)}
      </section>

      <section class="proj-credits">
        <span class="proj-credits-label">Créditos</span>
        <div class="proj-credits-list">
          ${renderCredits(p.credits)}
        </div>
        ${premiere}
      </section>

      ${renderRelated(p.related, p.id)}
    `;

    // Scroll reveal for media blocks
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), i * 60);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
    document.querySelectorAll('.media-block').forEach((el) => obs.observe(el));

    // Autoplay videos when in viewport
    const playObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const v = entry.target;
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      });
    }, { threshold: 0.25 });
    document.querySelectorAll('.proj-media video, .proj-related-card video').forEach((v) => {
      v.muted = true;
      playObs.observe(v);
    });
  };

  fetch(`../data/projects/${projectId}.json`)
    .then(r => {
      if (!r.ok) throw new Error('Project not found');
      return r.json();
    })
    .then(renderPage)
    .catch(() => {
      root.innerHTML = `
        <section class="proj-intro">
          <div class="proj-intro-text">
            <span class="proj-eyebrow">Error</span>
            <h1 class="proj-title">Proyecto no encontrado</h1>
            <div class="proj-byline">
              <a href="../index-v2.html" class="proj-byline-name">← Volver al inicio</a>
            </div>
          </div>
        </section>`;
    });
})();
