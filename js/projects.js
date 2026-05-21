/* ═══════════════════════════════════════════════════════════════
   HIGH ON HELIUM — Datos de proyectos
   Para agregar un proyecto: copiar un bloque, completar los campos.
   Para actualizar un clip: reemplazar la ruta en "clips".
   ═══════════════════════════════════════════════════════════════ */

const HoH_PROJECTS = [

  /* ─────────────────────────────────────────────────────────────
     MAGNATES — Be Ka & Skinny Xero (2025)
  ───────────────────────────────────────────────────────────── */
  {
    id: "magnates-be-ka-skinny-xero",
    titulo: "Magnates",
    tipo: "videoclip",
    año: 2025,
    locacion: "Córdoba",
    thumbnail: "assets/thumbnails/magnates-be-ka-skinny-xero.jpg",

    yt: {
      hero:      "ROHvLwINKBY",   // videoclip final — canal artista
      principal: "ROHvLwINKBY",
      teaser:    "rTKAxZrD8b0",   // teaser — canal HoH
      extras:    []
    },

    spotify: "track/7kT4jGqJOZ5fxrjV3BAJp6",

    clips: [],   // MP4 Formato A/B/C — completar al exportar desde DaVinci

    mediaLegacy: [
      { src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400/2d0882222667667.67ead7db28dc3.gif",  formato: "banner"   },
      { src: "https://mir-s3-cdn-cf.behance.net/project_modules/fs/a81366222667667.67ead4ea3e042.gif",   formato: "grande"   },
      { src: "https://mir-s3-cdn-cf.behance.net/project_modules/fs/a86ab6222667667.67ead4ea3e89f.gif",   formato: "cuadrado" }
    ],

    creditos: [
      { rol: "Letra & Interpretación", nombre: "BE KA",         ig: ["beka.wav"]                              },
      { rol: "Letra & Interpretación", nombre: "SKINNY XERO",   ig: ["skinnyxero"]                            },
      { rol: "Prod. Audiovisual",       nombre: "HIGH ON HELIUM", ig: ["highonhelium.av", "soto.raw"]          }
    ]
  },

  /* ─────────────────────────────────────────────────────────────
     MIRA MAMÁ — POWA (2025)
  ───────────────────────────────────────────────────────────── */
  {
    id: "mira-mam-powa",
    titulo: "Mira Mamá",
    tipo: "videoclip",
    año: 2025,
    locacion: "Córdoba",
    thumbnail: "assets/thumbnails/mira-mam-powa.jpg",

    yt: {
      hero:      "ElJNUltImoo",
      principal: "ElJNUltImoo",
      teaser:    "52lvLVBZp-M",
      extras:    ["5A0MzQcGMA0", "9fHU4UR8aX8"]
    },

    spotify: "track/7EYwo3QC8BEikZBEayEhro",

    clips: [],

    mediaLegacy: [
      { src: "https://mir-s3-cdn-cf.behance.net/project_modules/fs/24fde2220951533.67cbee220bcaa.gif",        formato: "banner"   },
      { src: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/910df8220951533.67cbee220b5b5.gif",  formato: "grande"   },
      { src: "https://mir-s3-cdn-cf.behance.net/project_modules/max_632/860968220951533.67cbee220a534.gif",   formato: "cuadrado" },
      { src: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/a5ef6c220951533.67cbee220c63c.gif",  formato: "banner"   }
    ],

    creditos: [
      { rol: "Letra & Interpretación", nombre: "POWA",          ig: ["powa.music"]                                          },
      { rol: "Prod. Audiovisual",       nombre: "HIGH ON HELIUM", ig: ["highonhelium.av", "soto.raw", "guillexsanchez"]      }
    ]
  },

  /* ─────────────────────────────────────────────────────────────
     MULTIPLIQUE — South Jamael (2025, UNRELEASED)
  ───────────────────────────────────────────────────────────── */
  {
    id: "multiplique-south-jamael-unreleased",
    titulo: "Multiplique",
    tipo: "videoclip",
    unreleased: true,
    año: 2025,
    locacion: "Córdoba",
    thumbnail: "assets/thumbnails/multiplique-south-jamael-unreleased.jpg",

    yt: {
      hero:      "HF6V-Thipko",
      principal: "HF6V-Thipko",
      teaser:    "H3pA0yEqr_s",
      extras:    ["E6Y-1o7dyvY"]
    },

    spotify: null,

    clips: [],

    mediaLegacy: [
      { src: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/66bf23220935465.67cb79ca16cc6.gif",       formato: "banner"   },
      { src: "https://mir-s3-cdn-cf.behance.net/project_modules/fs/451a45220935465.67cb79ca170e7.gif",             formato: "grande"   },
      { src: "https://mir-s3-cdn-cf.behance.net/project_modules/max_632/802090220935465.67cb7c7e8fb3c.gif",        formato: "cuadrado" },
      { src: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/8776d7220935465.67cb7c7e8e3f0.jpg", formato: "banner"   }
    ],

    creditos: [
      { rol: "Letra & Interpretación", nombre: "SOUTH JAMAEL",  ig: ["southjamael"]                           },
      { rol: "Prod. Audiovisual",       nombre: "HIGH ON HELIUM", ig: ["highonhelium.av", "soto.raw"]          }
    ]
  },

  /* ─────────────────────────────────────────────────────────────
     MICRO DOCTA CYPHER VOL. 4 — Sirio / Tommy Zam / N.A43 / Be Ka (2025)
  ───────────────────────────────────────────────────────────── */
  {
    id: "micro-docta-cypher-vol-4",
    titulo: "Micro Docta Cypher Vol. 4",
    tipo: "cypher",
    año: 2025,
    locacion: "Córdoba",
    thumbnail: "assets/thumbnails/micro-docta-cypher-vol-4.jpg",

    yt: {
      hero:      null,
      principal: null,
      teaser:    null,
      extras:    []
    },

    localTeaser: "media/Micro%20Docta%20Cypher%20Vol.%204%20(Sirio%2C%20Tommy%20Zam%2C%20N.A43%2C%20Be%20Ka)/teaser%204.mov",

    spotify: null,

    clips: [],

    mediaLegacy: [
      { src: "media/Micro%20Docta%20Cypher%20Vol.%204%20(Sirio%2C%20Tommy%20Zam%2C%20N.A43%2C%20Be%20Ka)/frames/cypher_4_spoty_portada_sirio00088277.png",        formato: "cuadrado" },
      { src: "media/Micro%20Docta%20Cypher%20Vol.%204%20(Sirio%2C%20Tommy%20Zam%2C%20N.A43%2C%20Be%20Ka)/frames/cypher_4_spoty_portada_tommy_zam00090499.png",    formato: "cuadrado" },
      { src: "media/Micro%20Docta%20Cypher%20Vol.%204%20(Sirio%2C%20Tommy%20Zam%2C%20N.A43%2C%20Be%20Ka)/frames/cypher_4_spoty_portada_n_a34_00092592.png",       formato: "cuadrado" },
      { src: "media/Micro%20Docta%20Cypher%20Vol.%204%20(Sirio%2C%20Tommy%20Zam%2C%20N.A43%2C%20Be%20Ka)/frames/cypher_4_spoty_portada_be_ka00096228.png",        formato: "cuadrado" }
    ],

    creditos: [
      { rol: "Artistas",          nombre: "SIRIO × TOMMY ZAM",  ig: ["sirio.cordoba", "tommyzam"]                           },
      { rol: "Artistas",          nombre: "N.A43 × BE KA",       ig: ["n.a43istheeye", "beka.wav"]                           },
      { rol: "Dirección General", nombre: "MICRO DOCTA",         ig: ["microdocta"]                                          },
      { rol: "Prod. Audiovisual", nombre: "HIGH ON HELIUM",      ig: ["highonhelium.av", "soto.raw"]                         }
    ]
  },

  /* ─────────────────────────────────────────────────────────────
     SKILLISMO #3 — Lego Skillz (2024)
  ───────────────────────────────────────────────────────────── */
  {
    id: "lego-skillz-skillismo-3",
    titulo: "Skillismo #3",
    tipo: "videoclip",
    año: 2024,
    locacion: "Córdoba",
    thumbnail: "assets/thumbnails/lego-skillz-skillismo-3.jpg",

    yt: {
      hero:      "Y0osixOV4JU",
      principal: "Y0osixOV4JU",
      teaser:    "FAmACdv_ij8",
      extras:    ["70rElH8GCBY", "aH9QDgNHMFA"]
    },

    spotify: "track/5E4uco9jNYu3UQe4nZR5XL",

    clips: [],

    mediaLegacy: [
      { src: "https://mir-s3-cdn-cf.behance.net/project_modules/fs/ff6d3f199975399.665a4f523ca38.gif",     formato: "banner"   },
      { src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400/16a94f199975399.665a57445beba.gif",   formato: "grande"   },
      { src: "https://mir-s3-cdn-cf.behance.net/project_modules/disp/d0648f199975399.665a573ca0549.gif",   formato: "cuadrado" }
    ],

    creditos: [
      { rol: "Letra & Interpretación", nombre: "LEGO SKILLZ",   ig: ["legoskillz_"]                                          },
      { rol: "Prod. Audiovisual",       nombre: "HIGH ON HELIUM", ig: ["highonhelium.av", "soto.raw", "guillexsanchez"]      }
    ]
  },

  /* ─────────────────────────────────────────────────────────────
     SKILLISMO #2 — Lego Skillz (2024)
  ───────────────────────────────────────────────────────────── */
  {
    id: "lego-skillz-skillismo-2",
    titulo: "Skillismo #2",
    tipo: "videoclip",
    año: 2024,
    locacion: "Córdoba",
    thumbnail: "assets/thumbnails/lego-skillz-skillismo-2.jpg",

    yt: {
      hero:      "sCcQrgluhKY",
      principal: "sCcQrgluhKY",
      teaser:    "43Ej9c_MoeA",
      extras:    ["tcw15GbUPEs", "SUQhHyyWlE0"]
    },

    spotify: "track/3PYQ0ut5FmreHqzxr33u3m",

    clips: [],

    mediaLegacy: [
      { src: "https://mir-s3-cdn-cf.behance.net/project_modules/fs/3bb9fa199977999.665a63c40ae4f.gif", formato: "banner" },
      { src: "https://mir-s3-cdn-cf.behance.net/project_modules/fs/3c4963199977999.665a63c40a091.gif", formato: "banner" }
    ],

    creditos: [
      { rol: "Letra & Interpretación", nombre: "LEGO SKILLZ",   ig: ["legoskillz_"]                                     },
      { rol: "Prod. Audiovisual",       nombre: "HIGH ON HELIUM", ig: ["highonhelium.av", "soto.raw", "guillexsanchez"] }
    ]
  },

  /* ─────────────────────────────────────────────────────────────
     MICRO DOCTA CYPHER VOL. 3 — High on Helium (2024)
  ───────────────────────────────────────────────────────────── */
  {
    id: "micro-docta-cypher-vol-3",
    titulo: "Micro Docta Cypher Vol. 3",
    tipo: "cypher",
    año: 2024,
    locacion: "Córdoba",
    thumbnail: "assets/thumbnails/micro-docta-cypher-vol-3.jpg",

    yt: {
      hero:      null,
      principal: null,
      teaser:    null,
      extras:    []
    },

    localTeaser: "media/Micro%20Docta%20Cypher%20Vol.%203/teaser_cypher_vol_3_v3.mov",

    spotify: null,

    clips: [],

    mediaLegacy: [
      { src: "media/Micro%20Docta%20Cypher%20Vol.%203/gifs/title.gif",                        formato: "banner" },
      { src: "media/Micro%20Docta%20Cypher%20Vol.%203/portadas/portada_spoty_col.3_3.1.1.jpg", formato: "wide"   }
    ],

    creditos: [
      { rol: "Dirección General",           nombre: "MICRO DOCTA",   ig: ["microdocta", "_.eliannna"]                      },
      { rol: "Filmación & Edición",         nombre: "HIGH ON HELIUM", ig: ["highonhelium.av", "soto.raw", "guillexsanchez"] },
      { rol: "Grabación, Mezcla & Máster",  nombre: "DEL CHURRO",     ig: ["delchurrobeatz"]                                }
    ]
  },

  /* ─────────────────────────────────────────────────────────────
     ATRACO — Be Ka (2023)
  ───────────────────────────────────────────────────────────── */
  {
    id: "atraco-be-ka",
    titulo: "Atraco",
    tipo: "videoclip",
    año: 2023,
    locacion: "Córdoba",
    thumbnail: "assets/thumbnails/atraco-be-ka.jpg",

    yt: {
      hero:      "9W_N8ra5z4g",
      principal: "9W_N8ra5z4g",
      teaser:    "io2DVIeuknU",
      extras:    []
    },

    spotify: "track/4p5oGyx3Dfq47yUuVkjLG2",

    clips: [],

    mediaLegacy: [
      { src: "media/Atraco%20-%20Be%20Ka/title.gif", formato: "banner" }
    ],

    creditos: [
      { rol: "Letra & Interpretación", nombre: "BE KA",         ig: ["beka.wav"]                                          },
      { rol: "Beat",                    nombre: "JOC BEATS",     ig: ["jocbeats_96"]                                       },
      { rol: "Mezcla & Máster",         nombre: "THE EYE",       ig: ["n.a43istheeye", "lameccastudio"]                    },
      { rol: "Prod. Audiovisual",        nombre: "HIGH ON HELIUM", ig: ["highonhelium.av", "soto.raw", "guillexsanchez"]   },
      { rol: "Elenco",                   nombre: "STARRING",      ig: ["agus.vdg", "manuuu.soto", "rufu.og"]               }
    ]
  },

  /* ─────────────────────────────────────────────────────────────
     PORTER — Notz (2023)
  ───────────────────────────────────────────────────────────── */
  {
    id: "porter-notz",
    titulo: "Porter",
    tipo: "videoclip",
    año: 2023,
    locacion: "Córdoba",
    thumbnail: "assets/thumbnails/porter-notz.jpg",

    yt: {
      hero:      "VZH99gvXCqw",
      principal: "VZH99gvXCqw",
      teaser:    "TQRQjqXcbt4",
      extras:    ["PFrUZdX45vc", "jUvGZY1iPIY"]
    },

    spotify: "track/4cceoAy7iSLXJI4xiJFH8S",

    clips: [],
    mediaLegacy: [],

    creditos: [
      { rol: "Letra & Interpretación", nombre: "NOTZ",          ig: ["notz.music"]                              },
      { rol: "Prod. Audiovisual",       nombre: "HIGH ON HELIUM", ig: ["highonhelium.av", "soto.raw"]            }
    ]
  },

  /* ─────────────────────────────────────────────────────────────
     LIKE 50 — Notz (2023)
  ───────────────────────────────────────────────────────────── */
  {
    id: "like-50-notz",
    titulo: "Like 50",
    tipo: "videoclip",
    año: 2023,
    locacion: "Córdoba",
    thumbnail: "assets/thumbnails/like-50-notz.jpg",

    yt: {
      hero:      null,
      principal: null,
      teaser:    null,
      extras:    []
    },

    spotify: null,

    clips: [],

    mediaLegacy: [
      { src: "media/Like%2050%20-%20Notz/like%2050%201.gif", formato: "banner" }
    ],

    creditos: [
      { rol: "Letra & Interpretación", nombre: "NOTZ",          ig: ["notz.music"]                              },
      { rol: "Prod. Audiovisual",       nombre: "HIGH ON HELIUM", ig: ["highonhelium.av", "soto.raw"]            }
    ]
  },

  /* ─────────────────────────────────────────────────────────────
     MICRO DOCTA CYPHER VOL. 2 — Lokura / Sticky Banger / La Prima / Keidi (2023)
  ───────────────────────────────────────────────────────────── */
  {
    id: "micro-docta-cypher-vol-2",
    titulo: "Micro Docta Cypher Vol. 2",
    tipo: "cypher",
    año: 2023,
    locacion: "Córdoba",
    thumbnail: "assets/thumbnails/micro-docta-cypher-vol-2.jpg",

    yt: {
      hero:      "zksuRKnT5VY",
      principal: "zksuRKnT5VY",
      teaser:    "PGg8vLwCGJA",
      extras:    ["ZeZf-Ykhk9Y", "mkyMY9PwweM", "ui-x1WB8d1s", "I-Csbd9qpXU"]
    },

    spotify: "album/6kMegnwpBOpIV9fkqFrXji",

    clips: [],
    mediaLegacy: [],

    creditos: [
      { rol: "Artistas",          nombre: "LOKURA × STICKY BANGER × LA PRIMA × KEIDI", ig: []                               },
      { rol: "Dirección General", nombre: "MICRO DOCTA",  ig: ["microdocta"]                                                 },
      { rol: "Prod. Audiovisual", nombre: "HIGH ON HELIUM", ig: ["highonhelium.av", "soto.raw"]                              }
    ]
  },

  /* ─────────────────────────────────────────────────────────────
     MICRO DOCTA CYPHER VOL. 1 — Tiel / Be Ka / Natasha Fei / Simon (2023)
  ───────────────────────────────────────────────────────────── */
  {
    id: "micro-docta-cypher-vol-1",
    titulo: "Micro Docta Cypher Vol. 1",
    tipo: "cypher",
    año: 2023,
    locacion: "Córdoba",
    thumbnail: "assets/thumbnails/micro-docta-cypher-vol-1.jpg",

    yt: {
      hero:      "KFRGry4e0NA",
      principal: "KFRGry4e0NA",
      teaser:    "MkZ_4oEcfjM",
      extras:    ["_8FiQEytB2E", "9HSBB5QkBVM", "MnoNvz4j2M0", "VE4SXxNA1VM"]
    },

    spotify: null,

    clips: [],
    mediaLegacy: [],

    creditos: [
      { rol: "Artistas",          nombre: "TIEL × BE KA × NATASHA FEI × SIMON", ig: ["beka.wav"]                            },
      { rol: "Dirección General", nombre: "MICRO DOCTA",   ig: ["microdocta"]                                                },
      { rol: "Prod. Audiovisual", nombre: "HIGH ON HELIUM", ig: ["highonhelium.av", "soto.raw"]                              }
    ]
  },

  /* ─────────────────────────────────────────────────────────────
     MISTERIO — KAPSUL (2023)
  ───────────────────────────────────────────────────────────── */
  {
    id: "misterio-kapsul",
    titulo: "Misterio",
    tipo: "videoclip",
    año: 2023,
    locacion: "Córdoba",
    thumbnail: "assets/thumbnails/misterio-kapsul.jpg",

    yt: {
      hero:      "mhUM9JHjPak",
      principal: "mhUM9JHjPak",
      teaser:    "HoKTypjXtUU",
      extras:    ["Lig3teULQnw"]
    },

    spotify: "track/0mn3FBsUwXQIR0Jwspmq4x",

    clips: [],

    mediaLegacy: [
      { src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400/b995b1177417739.64d5acba19717.gif",  formato: "banner"   },
      { src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400/0fef76177417739.64d5bb455f3bb.gif",  formato: "grande"   },
      { src: "https://mir-s3-cdn-cf.behance.net/project_modules/fs/ade5ea177417739.64d5acba1d38d.gif",    formato: "cuadrado" }
    ],

    creditos: [
      { rol: "Letra & Interpretación", nombre: "KAPSUL",        ig: ["kapsul.music"]                           },
      { rol: "Prod. Audiovisual",       nombre: "HIGH ON HELIUM", ig: ["highonhelium.av", "soto.raw"]           }
    ]
  },

  /* ─────────────────────────────────────────────────────────────
     SOCIEDAD — KIFYKIFY (2023)
  ───────────────────────────────────────────────────────────── */
  {
    id: "sociedad-kifykify",
    titulo: "Sociedad",
    tipo: "videoclip",
    año: 2023,
    locacion: "Córdoba",
    thumbnail: "assets/thumbnails/sociedad-kifykify.jpg",

    yt: {
      hero:      "O4gMPcX0E9Q",
      principal: "O4gMPcX0E9Q",
      teaser:    "wXpQwT2m-gA",
      extras:    ["jSOyfrlVY7Q"]
    },

    spotify: "track/3bOPvFhqg1uI494L4gN6tr",

    clips: [],

    mediaLegacy: [
      { src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400/714fd5161826351.64d82aca93269.gif",    formato: "banner" },
      { src: "https://mir-s3-cdn-cf.behance.net/project_modules/disp/5f334f161826351.67ccebf00178d.jpg",   formato: "banner" },
      { src: "https://mir-s3-cdn-cf.behance.net/project_modules/fs/a8d063161826351.64d82f62c9d23.gif",     formato: "banner" }
    ],

    creditos: [
      { rol: "Letra & Interpretación", nombre: "KIFYKIFY",      ig: ["kifykify"]                             },
      { rol: "Prod. Audiovisual",       nombre: "HIGH ON HELIUM", ig: ["highonhelium.av", "soto.raw"]         }
    ]
  },

  /* ─────────────────────────────────────────────────────────────
     SIN REMEDIO — Lego Skillz × Fianru × DJ Destroy (2022)
  ───────────────────────────────────────────────────────────── */
  {
    id: "sin-remedio-lego-skillz-x-fianru-x-dj-destroy",
    titulo: "Sin Remedio",
    tipo: "videoclip",
    año: 2022,
    fecha: "2022-09-23",   // AAAA-MM-DD — fecha de estreno en YouTube
    locacion: "Buenos Aires",
    thumbnail: "assets/thumbnails/sin-remedio-lego-skillz-x-fianru-x-dj-destroy.jpg",

    yt: {
      hero:      "be9ztD17p44",   // video oficial — canal artista
      principal: "be9ztD17p44",
      teaser:    "L-XZC0TWmx8",   // trailer — canal HoH
      extras:    ["rp2cxTZlVPU", "acmRncyeRDc", "iMn6ISUlOJQ", "cjjrv1k1Fxg"]
    },

    spotify: "track/67DoFHrv5TErWHPprDJTjU",

    clips: [
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/banner-insert.mp4",                 formato: "banner"   },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/grande-titulo-principal.mp4",        formato: "grande"   },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/cuadrado-fragmento-3-lego.mp4",      formato: "cuadrado" },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/banner-titulo-directed-by-soto.mp4", formato: "banner"   },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/grande-fragmento-1.mp4",             formato: "grande"   },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/cuadrado-fragmento-9.mp4",           formato: "cuadrado" },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/banner-titulo-dj-destroy-nego.mp4",  formato: "banner"   },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/grande-fragmento-6-lego.mp4",        formato: "grande"   },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/cuadrado-fragmento-4-lego.mp4",      formato: "cuadrado" },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/grande-fragmento-7-fianru.mp4",      formato: "grande"   },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/cuadrado-fragmento-5-fianru.mp4",    formato: "cuadrado" },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/banner-fragmento-13.mp4",            formato: "banner"   },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/grande-fragmento-11.mp4",            formato: "grande"   },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/cuadrado-fragmento-10.mp4",          formato: "cuadrado" },

      // ── Fotos fijas (Rec.709 → sRGB, WebP 2560px) ────────────────
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_1.82.1.webp",    formato: "grande"   },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_1.88.1.webp",    formato: "cuadrado" },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_1.112.1.webp",   formato: "grande"   },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_2.46.1.webp",    formato: "cuadrado" },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_3.34.1.webp",    formato: "grande"   },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_3.51.1.webp",    formato: "cuadrado" },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_3.112.3.webp",   formato: "grande"   },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_4.61.1.webp",    formato: "cuadrado" },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_4.113.1.webp",   formato: "grande"   },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_5.15.1.webp",    formato: "cuadrado" },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_5.75.2.webp",    formato: "grande"   },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_5.102.1.webp",   formato: "cuadrado" },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_5.109.1.webp",   formato: "grande"   },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_6.3.1.webp",     formato: "cuadrado" },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_6.70.1.webp",    formato: "grande"   },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_7.109.1.webp",   formato: "cuadrado" },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_7.112.1.webp",   formato: "grande"   },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_7.113.1.webp",   formato: "cuadrado" },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_8.8.1.webp",     formato: "grande"   },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_8.17.1.webp",    formato: "cuadrado" },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_9.7.1.webp",     formato: "grande"   },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_9.12.1.webp",    formato: "cuadrado" },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_9.51.1.webp",    formato: "grande"   },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_9.52.1.webp",    formato: "cuadrado" },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_9.59.1.webp",    formato: "grande"   },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_9.62.2.webp",    formato: "cuadrado" },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_10.48.1.webp",   formato: "grande"   },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_10.49.1.webp",   formato: "cuadrado" },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_10.61.1.webp",   formato: "grande"   },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_10.64.2.webp",   formato: "cuadrado" },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_11.56.1.webp",   formato: "grande"   },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_11.59.1.webp",   formato: "cuadrado" },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_11.71.3.webp",   formato: "grande"   },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_12.51.2.webp",   formato: "cuadrado" },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_12.61.1.webp",   formato: "grande"   },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_13.4.1.webp",    formato: "cuadrado" },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_13.15.1.webp",   formato: "grande"   },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_13.19.1.webp",   formato: "cuadrado" },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_14.19.1.webp",   formato: "grande"   },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_14.32.2.webp",   formato: "cuadrado" },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_15.14.1.webp",   formato: "grande"   },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_16.3.1.webp",    formato: "cuadrado" },
      { src: "assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos/web/sin_remedio_16.9.1.webp",    formato: "grande"   }
    ],

    mediaLegacy: [
      { src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400/aaf882161825677.64d5391276bcb.gif",   formato: "banner"   },
      { src: "https://mir-s3-cdn-cf.behance.net/project_modules/fs/5b21db161825677.64d5391275e87.gif",    formato: "grande"   },
      { src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400/31256c161825677.64d5391277922.gif",   formato: "cuadrado" },
      { src: "https://mir-s3-cdn-cf.behance.net/project_modules/max_632/acdafc161825677.64d539127866a.gif", formato: "banner"  }
    ],

    creditos: [
      { rol: "Letra & Interpretación", nombre: "LEGO SKILLZ",         ig: ["legoskillz_"]                                           },
      { rol: "Letra & Interpretación", nombre: "FIANRU",               ig: ["fianru_"]                                               },
      { rol: "Producción Musical",      nombre: "DJ DESTROY × NEGO B", ig: ["djdestroyarms", "negob._"]                              },
      { rol: "Mezcla & Máster",         nombre: "EL TRIÁNGULO ESTUDIO", ig: ["eltrianguloestudio"]                                   },
      { rol: "Dirección General",        nombre: "HIGH ON HELIUM",      ig: ["highonhelium.av", "soto.raw"]                          },
      { rol: "Dir. de Fotografía",       nombre: "GUILLE SÁNCHEZ",      ig: ["guillexsanchez"]                                       },
      { rol: "Asist. Cámara",            nombre: "EQUIPO TÉCNICO",      ig: ["killerlula", "rufu.og", "_malemendoza"]                },
      { rol: "Foto Fija",                nombre: "FOTO FIJA",           ig: ["thomasochoa_", "leechuuga"]                            },
      { rol: "Elenco",                   nombre: "ELENCO",              ig: ["kidmarki", "cba.mtd", "tomas.rlx"]                     }
    ]
  },

  /* ─────────────────────────────────────────────────────────────
     UNDERRATED — Lego Skillz (2023)
  ───────────────────────────────────────────────────────────── */
  {
    id: "underrated-lego-skillz",
    titulo: "Underrated",
    tipo: "videoclip",
    año: 2023,
    locacion: "Córdoba",
    thumbnail: "assets/thumbnails/underrated-lego-skillz.jpg",

    yt: {
      hero:      "_x8Ayz8UE0U",
      principal: "_x8Ayz8UE0U",
      teaser:    "j0nJTVbqNls",
      extras:    ["hnJ12oKz0dI", "M2VQiZTEmbA"]
    },

    spotify: null,

    clips: [],

    mediaLegacy: [
      { src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400/fe512c179165145.64f54b7e3c015.gif",   formato: "banner"   },
      { src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400/229c87179165145.64f54eeaf0c6e.gif",   formato: "grande"   },
      { src: "https://mir-s3-cdn-cf.behance.net/project_modules/fs/31ed0e179165145.64f54b7e42f61.gif",     formato: "cuadrado" }
    ],

    creditos: [
      { rol: "Letra & Interpretación", nombre: "LEGO SKILLZ",   ig: ["legoskillz_"]                              },
      { rol: "Prod. Audiovisual",       nombre: "HIGH ON HELIUM", ig: ["highonhelium.av", "soto.raw"]            }
    ]
  },

  /* ─────────────────────────────────────────────────────────────
     INSPIRACIÓN — KIFYKIFY (2023)
  ───────────────────────────────────────────────────────────── */
  {
    id: "inspiracion-kifykify",
    titulo: "Inspiración",
    tipo: "videoclip",
    año: 2023,
    locacion: "Córdoba",
    thumbnail: "assets/thumbnails/inspiracion-kifykify.jpg",

    yt: {
      hero:      "GIEnQzPygb8",
      principal: "GIEnQzPygb8",
      teaser:    null,
      extras:    []
    },

    spotify: null,

    clips: [],

    mediaLegacy: [
      { src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400/24773f161826133.64d84b0a645cd.gif",          formato: "banner"   },
      { src: "https://mir-s3-cdn-cf.behance.net/project_modules/fs/8c4e96161826133.64d846ea43a06.gif",            formato: "grande"   },
      { src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/18f9b2161826133.64d846ea42cc8.png",    formato: "cuadrado" },
      { src: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/8580da161826133.64d846e9d8bb0.png", formato: "banner"   }
    ],

    creditos: [
      { rol: "Letra & Interpretación", nombre: "KIFYKIFY",      ig: ["kifykify"]                              },
      { rol: "Prod. Audiovisual",       nombre: "HIGH ON HELIUM", ig: ["highonhelium.av", "soto.raw"]         }
    ]
  },

  /* ─────────────────────────────────────────────────────────────
     SKILLISMO #1 — Lego Skillz × Fresh Soul (2023)
  ───────────────────────────────────────────────────────────── */
  {
    id: "skillismo-1-lego-skillz-x-fresh-soul",
    titulo: "Skillismo #1",
    tipo: "videoclip",
    año: 2023,
    locacion: "Córdoba",
    thumbnail: "assets/thumbnails/skillismo-1-lego-skillz-x-fresh-soul.jpg",

    yt: {
      hero:      "gJVJ4OOXroo",
      principal: "gJVJ4OOXroo",
      teaser:    "gx11If0efCk",
      extras:    []
    },

    spotify: null,

    clips: [],

    mediaLegacy: [
      { src: "https://mir-s3-cdn-cf.behance.net/project_modules/fs/0858d8177310289.64d4613422d3e.gif",      formato: "banner"   },
      { src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400/cf1f60177310289.64dbc5b8e7be8.jpg",    formato: "grande"   },
      { src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400/660b8d177310289.64dbc5b8e6b86.jpg",    formato: "cuadrado" }
    ],

    creditos: [
      { rol: "Letra & Interpretación", nombre: "LEGO SKILLZ",   ig: ["legoskillz_"]                              },
      { rol: "Letra & Interpretación", nombre: "FRESH SOUL",    ig: []                                            },
      { rol: "Prod. Audiovisual",       nombre: "HIGH ON HELIUM", ig: ["highonhelium.av", "soto.raw"]             }
    ]
  },

  /* ─────────────────────────────────────────────────────────────
     ESCRACHE — Be Ka (2023)
  ───────────────────────────────────────────────────────────── */
  {
    id: "escrache-be-ka",
    titulo: "Escrache",
    tipo: "videoclip",
    año: 2023,
    locacion: "Córdoba",
    thumbnail: "assets/thumbnails/escrache-be-ka.jpg",

    yt: { hero: null, principal: null, teaser: null, extras: [] },
    spotify: null,
    clips: [],
    mediaLegacy: [],

    creditos: [
      { rol: "Letra & Interpretación", nombre: "BE KA",         ig: ["beka.wav"]                              },
      { rol: "Prod. Audiovisual",       nombre: "HIGH ON HELIUM", ig: ["highonhelium.av", "soto.raw"]          }
    ]
  },

  /* ─────────────────────────────────────────────────────────────
     ¿QUIEN TE LO TRAE ASÍ? — Bentz (2023)
  ───────────────────────────────────────────────────────────── */
  {
    id: "quien-te-lo-trae-asi-bentz",
    titulo: "¿Quien Te Lo Trae Asi?",
    tipo: "videoclip",
    año: 2023,
    locacion: "Córdoba",
    thumbnail: "assets/thumbnails/quien-te-lo-trae-asi-bentz.jpg",

    yt: { hero: null, principal: null, teaser: null, extras: [] },
    spotify: null,
    clips: [],

    mediaLegacy: [
      { src: "media/Quien%20Te%20Lo%20Trae%20Asi%3F%20-%20Bentz/gifs%20(1)/01title.gif", formato: "banner" },
      { src: "media/Quien%20Te%20Lo%20Trae%20Asi%3F%20-%20Bentz/gifs%20(1)/gif1.gif",    formato: "wide"   },
      { src: "media/Quien%20Te%20Lo%20Trae%20Asi%3F%20-%20Bentz/gifs%20(1)/gif2.gif",    formato: "wide"   }
    ],

    creditos: [
      { rol: "Letra & Interpretación", nombre: "BENTZ",         ig: ["bentz.rap"]                                         },
      { rol: "Prod. Audiovisual",       nombre: "HIGH ON HELIUM", ig: ["highonhelium.av", "soto.raw", "guillexsanchez"]    }
    ]
  }

];
