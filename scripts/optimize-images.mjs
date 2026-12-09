// Optimise les ressources fournies par le client pour le web.
// Lit ECO_COMPANY_ASSETS_ORGANISES/ (jamais modifié) et écrit dans public/assets/eco-company/
// + src/content/media-manifest.json (dimensions, variantes, placeholder flou).
// Usage : npm run images
import { mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(import.meta.dirname, '..');
const SRC = path.join(ROOT, 'ECO_COMPANY_ASSETS_ORGANISES');
const OUT = path.join(ROOT, 'public', 'assets', 'eco-company');
const MANIFEST = path.join(ROOT, 'src', 'content', 'media-manifest.json');

/** id → source + dossier de destination + recadrage optionnel { left, top, width, height } */
const IMAGES = {
  'equipe-chantier-coffrage': { src: '01-identite-et-equipe/01-equipe-chantier-photo-marquee-eco-company.jpg', dir: 'equipe' },
  'equipe-revue-de-plans': { src: '01-identite-et-equipe/02-equipe-revue-de-plans.jpg', dir: 'equipe' },
  // 03-presentation-plan-construction-evenement.jpg : écartée (logo tiers GROUPE EICG + filigrane clideo).
  'ferraillage-dalle-beton': { src: '02-chantiers-et-travaux-a-confirmer/01-ferraillage-dalle-beton.jpg', dir: 'chantiers' },
  'batiment-r1-en-construction': {
    src: '02-chantiers-et-travaux-a-confirmer/02-batiment-en-construction-vue-exterieure.jpg',
    dir: 'chantiers',
    crop: { left: 4, top: 10, width: 577, height: 238 }, // retire les coins blancs de capture d'écran
  },
  'coffrage-escalier-beton': { src: '02-chantiers-et-travaux-a-confirmer/03-travaux-coffrage-et-escalier.jpg', dir: 'chantiers' },
  'charpente-metallique-pose-poteaux': { src: '02-chantiers-et-travaux-a-confirmer/04-chantier-charpente-metallique-detail-01.jpg', dir: 'chantiers' },
  'charpente-metallique-platines-ancrage': { src: '02-chantiers-et-travaux-a-confirmer/05-chantier-charpente-metallique-detail-02.jpg', dir: 'chantiers' },
  'essai-sol-terrain-01': { src: '02-chantiers-et-travaux-a-confirmer/06-equipe-inspection-terrain-01.jpg', dir: 'chantiers' },
  'essai-sol-terrain-02': { src: '02-chantiers-et-travaux-a-confirmer/07-equipe-inspection-terrain-02.jpg', dir: 'chantiers' },
  'coulage-beton-plancher': { src: '02-chantiers-et-travaux-a-confirmer/08-chantier-beton-et-equipe.jpg', dir: 'chantiers' },
  'maconnerie-mur-parpaings': { src: '02-chantiers-et-travaux-a-confirmer/09-travaux-maconnerie-mur.jpg', dir: 'chantiers' },
  'villa-contemporaine-rendu-3d': { src: '03-architecture-et-projets-a-confirmer/01-villa-contemporaine-exterieur.jpg', dir: 'conception' },
  'pavillon-charpente-metallique-rendu-3d': { src: '03-architecture-et-projets-a-confirmer/02-pavillon-structure-metallique.jpg', dir: 'conception' },
  'salle-reunion-rendu-3d': { src: '03-architecture-et-projets-a-confirmer/03-rendu-interieur-salle-reunion.jpg', dir: 'conception' },
  'bureau-salle-reunion-vitree-rendu-3d': { src: '03-architecture-et-projets-a-confirmer/04-rendu-interieur-bureau.jpg', dir: 'conception' },
  'elevation-mosquee-planche-c01': { src: '04-plans-et-modelisation/01-plan-coupe-architecturale.jpg', dir: 'plans' },
  'maquette-bim-revit': { src: '04-plans-et-modelisation/02-maquette-numerique-bim-3d.jpg', dir: 'plans' },
};

const SMALL_WIDTH = 480;

async function processImage(id, { src, dir, crop }) {
  const input = path.join(SRC, src);
  if (!existsSync(input)) throw new Error(`Source introuvable : ${src}`);
  await mkdir(path.join(OUT, dir), { recursive: true });

  let base = sharp(input).rotate();
  if (crop) base = base.extract(crop);
  const buffer = await base.toBuffer();
  const { width, height } = await sharp(buffer).metadata();

  // Jamais d'agrandissement : la plus grande variante = largeur d'origine.
  const widths = width > SMALL_WIDTH + 120 ? [SMALL_WIDTH, width] : [width];
  const variants = { avif: [], webp: [] };

  for (const w of widths) {
    const resized = sharp(buffer).resize({ width: w, withoutEnlargement: true });
    const name = `${id}-${w}`;
    await resized.clone().avif({ quality: 58, effort: 6 }).toFile(path.join(OUT, dir, `${name}.avif`));
    await resized.clone().webp({ quality: 80, effort: 6 }).toFile(path.join(OUT, dir, `${name}.webp`));
    variants.avif.push({ w, src: `/assets/eco-company/${dir}/${name}.avif` });
    variants.webp.push({ w, src: `/assets/eco-company/${dir}/${name}.webp` });
  }

  const tiny = await sharp(buffer).resize({ width: 20 }).blur(0.6).webp({ quality: 40 }).toBuffer();
  return {
    width,
    height,
    variants,
    placeholder: `data:image/webp;base64,${tiny.toString('base64')}`,
  };
}

async function processVideo() {
  const dir = path.join(OUT, 'video');
  await mkdir(dir, { recursive: true });
  const input = path.join(
    SRC,
    '05-videos/02-video-hero-illustrative-grue-ville-stock-a-ne-pas-presenter-comme-chantier-client.mp4',
  );
  const run = (args) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args], { stdio: 'inherit' });
  const common = ['-an', '-c:v', 'libx264', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart'];
  run(['-i', input, '-vf', 'scale=1920:-2', '-crf', '31', ...common, path.join(dir, 'hero-illustration-1920.mp4')]);
  run(['-i', input, '-vf', 'scale=960:-2', '-crf', '30', ...common, path.join(dir, 'hero-illustration-960.mp4')]);
  run(['-ss', '0.5', '-i', input, '-frames:v', '1', '-vf', 'scale=1920:-2', '-q:v', '4', path.join(dir, 'hero-illustration-poster.jpg')]);
  await sharp(path.join(dir, 'hero-illustration-poster.jpg'))
    .webp({ quality: 70 })
    .toFile(path.join(dir, 'hero-illustration-poster.webp'));
}

async function processSocial() {
  // Image Open Graph (JPEG pour compatibilité maximale des réseaux sociaux).
  await sharp(path.join(SRC, '01-identite-et-equipe/02-equipe-revue-de-plans.jpg'))
    .resize({ width: 1200, height: 630, fit: 'cover', position: 'attention' })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(ROOT, 'public', 'og-image.jpg'));
}

const manifest = {};
for (const [id, cfg] of Object.entries(IMAGES)) {
  manifest[id] = await processImage(id, cfg);
  console.log(`✓ ${id} (${manifest[id].width}×${manifest[id].height})`);
}
await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
await processSocial();
console.log('✓ og-image.jpg');

if (process.argv.includes('--skip-video')) {
  console.log('… vidéo ignorée (--skip-video)');
} else {
  await processVideo();
  console.log('✓ vidéo hero (1920 + 960 + poster)');
}
