#!/usr/bin/env node
/**
 * Migrate legacy js/projects.js → data/projects/<id>.json files (new schema).
 *
 * Run from portfolio dir:  node scripts/migrate-projects.mjs
 *
 * For each legacy entry, write a JSON with:
 *   - id, type, title, artist, director, year, premiereLocation
 *   - video: { platform: "youtube", id }
 *   - media: derived from clips + mediaLegacy (best-effort)
 *   - credits: flattened
 *   - related: empty (filled manually later)
 *
 * Does NOT overwrite existing JSONs (so the curated sin-remedio.json stays).
 */

import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SRC  = path.join(ROOT, 'js', 'projects.js');
const OUT  = path.join(ROOT, 'data', 'projects');

const raw = await fs.readFile(SRC, 'utf8');

// projects.js declares `const HoH_PROJECTS = [...]`. Eval in a sandbox-ish way.
const fn = new Function(`${raw}; return HoH_PROJECTS;`);
const LEGACY = fn();

const slugId = (id) => id;

/** Derive a single artist string from credits. */
function deriveArtist(creditos) {
  const productionRoles = /^(Prod\. Audiovisual|Dirección|Filmación|Edición|Grabación|Mezcla|Máster|Color|Fotograf|Cámara|Foto Fija|Asistencia|Producción Musical|Elenco|Mezcla & Máster)/i;
  const artists = creditos
    .filter(c => !productionRoles.test(c.rol))
    .map(c => c.nombre);
  if (artists.length) return artists.join(' × ');
  return creditos[0]?.nombre || '';
}

/** Derive a director string from credits. */
function deriveDirector(creditos) {
  const candidates = creditos.filter(c =>
    /(Dirección|Director|Filmación & Edición|Prod\. Audiovisual)/i.test(c.rol)
  );
  if (candidates.length) return candidates[0].nombre;
  return 'High on Helium';
}

/** Convert legacy media items to new media blocks. */
function convertMedia(p) {
  const items = (p.clips && p.clips.length) ? p.clips : (p.mediaLegacy || []);
  if (!items.length) return [];

  const blocks = [];
  let i = 0;
  while (i < items.length) {
    const it = items[i];
    const fmt = it.formato;
    if (fmt === 'banner') {
      blocks.push({ type: 'banner', src: it.src });
      i++;
    } else if (fmt === 'grande' || fmt === 'wide') {
      blocks.push({ type: 'fullbleed', src: it.src });
      i++;
    } else if (fmt === 'cuadrado') {
      blocks.push({ type: 'fullbleed', src: it.src });
      i++;
    } else {
      // Unknown formato → skip
      i++;
    }
  }
  return blocks;
}

/** Convert one legacy project. */
function convert(p) {
  const credits = (p.creditos || []).map(c => ({
    role: c.rol,
    names: (c.nombre || '').split(/\s*\/\s*/).map(s => s.trim()).filter(Boolean),
    handles: c.ig || []
  }));

  return {
    id: slugId(p.id),
    type: p.tipo === 'cypher' ? 'Cypher' : 'Videoclip',
    title: p.titulo,
    artist: deriveArtist(p.creditos || []),
    director: deriveDirector(p.creditos || []),
    year: p.año || null,
    premiereLocation: p.locacion ? `${p.locacion}, Argentina` : null,
    video: p.yt?.principal ? { platform: 'youtube', id: p.yt.principal } : null,
    media: convertMedia(p),
    credits,
    related: []
  };
}

await fs.mkdir(OUT, { recursive: true });

let written = 0, skipped = 0;
for (const proj of LEGACY) {
  const outPath = path.join(OUT, `${proj.id}.json`);
  try {
    await fs.access(outPath);
    console.log(`✓ skip (exists): ${proj.id}.json`);
    skipped++;
    continue;
  } catch { /* doesn't exist, ok */ }

  const data = convert(proj);
  await fs.writeFile(outPath, JSON.stringify(data, null, 2) + '\n', 'utf8');
  console.log(`→ wrote: ${proj.id}.json`);
  written++;
}

console.log(`\nDone. Wrote ${written}, skipped ${skipped}.`);
