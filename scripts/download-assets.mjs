import { mkdir, writeFile } from 'fs/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PUBLIC = join(__dirname, '..', 'public');

const FONT_BASE = 'https://www.audemarspiguet.com/etc.clientlibs/ap-com/ui/clientlibs/publish/resources/fonts/';
const STATIC_BASE = 'https://www.audemarspiguet.com/etc.clientlibs/ap-com/ui/clientlibs/publish/resources/static/';
const DM = 'https://dynamicmedia.audemarspiguet.com/is/';
const DAM = 'https://www.audemarspiguet.com/content/dam/ap/com/';

const fontFiles = [
  'Neue-Helvetica-25-Ultra-Light.woff2',
  'Neue-Helvetica-26-Ultra-Light-Italic.woff2',
  'Neue-Helvetica-35-Thin.woff2',
  'Neue-Helvetica-36-Thin-Italic.woff2',
  'Neue-Helvetica-45-Light.woff2',
  'Neue-Helvetica-46-Light-Italic.woff2',
  'Neue-Helvetica-55-Regular.woff2',
  'Neue-Helvetica-56-Regular-Italic.woff2',
  'Neue-Helvetica-65-Medium.woff2',
  'Neue-Helvetica-66-Medium-Italic.woff2',
  'Neue-Helvetica-75-Bold.woff2',
  'Neue-Helvetica-76-Bold-Italic.woff2',
  'TimesNow-ExtraLightItalic.woff',
];

const logos = [
  'audemars-piguet-logo.svg',
  'audemars-piguet-logo-white.svg',
  'audemars-piguet-logo-mini.svg',
  'audemars-piguet-logo-mini-white.svg',
];

const assets = [
  ...fontFiles.map(f => ({ url: FONT_BASE + f, dest: 'fonts/' + f })),
  ...logos.map(f => ({ url: STATIC_BASE + f, dest: 'logos/' + f })),
  // Anniversary 150 logo
  { url: DM + 'content/audemarspiguet/AUDEMARS_PIGUET_150_YEARS_LOGOTYPE_BLACK_RGB_RS?size=512,0&wid=512&fmt=png-alpha&dpr=off', dest: 'logos/ap-150-years-black.png' },
  { url: DM + 'content/audemarspiguet/AUDEMARS_PIGUET_150_YEARS_LOGOTYPE_BLACK_RGB_RS?size=512,0&wid=512&fmt=png-alpha&dpr=off', dest: 'logos/ap-150-years-white.png' }, // we'll invert via CSS
  // Hero videos
  { url: DM + 'content/audemarspiguet/header_v_etablisseurs_atelier_v3?dpr=off', dest: 'videos/hero-experiences-etablisseurs.mp4' },
  { url: DM + 'content/audemarspiguet/header_ITD_7?dpr=off', dest: 'videos/hero-inside-the-dream.mp4' },
  { url: DAM + 'homepage/2026/brand-campaign-f%C3%A9vrier/AP_ICONS_PRODUCT_RO_QP_15s_1080x1080.mp4', dest: 'videos/hero-brand-campaign-ro-qp.mp4' },
  // S1 Experiences (masterclasses)
  { url: DM + 'image/audemarspiguet/header_HP_masterclasses_04e?wid=1920&dpr=off', dest: 'images/hero-experiences-masterclasses.jpg' },
  { url: DM + 'image/audemarspiguet/header_HP_masterclasses_narrow_04f?wid=768&dpr=off', dest: 'images/hero-experiences-masterclasses-mobile.jpg' },
  // Brand campaign poster (S0 / video thumbnail)
  { url: DAM + 'homepage/2026/brand-campaign-f%C3%A9vrier/lookbookHP_brandCampaign_videothumbnail.jpg', dest: 'images/hero-brand-campaign-poster.jpg' },
  // Crafting since 1875 / dualtext likely image (Royal Oak vert)
  { url: DM + 'image/audemarspiguet/lb_img_26665SG.ZZ.D209CR.01?size=1920,0&wid=1920&fmt=jpg&dpr=off', dest: 'images/dualtext-code1159.jpg' },
  { url: DM + 'image/audemarspiguet/lookbookHP_brandCampaign_horiz01?size=1920,0&wid=1920&fmt=jpg&dpr=off', dest: 'images/lookbook-horiz-code1159.jpg' },
  { url: DM + 'image/audemarspiguet/lookbookHP_brandCampaign_horiz02?size=1920,0&wid=1920&fmt=jpg&dpr=off', dest: 'images/lookbook-horiz-royal-oak-offshore.jpg' },
  { url: DM + 'image/audemarspiguet/lookbookHP_brandCampaign_vert?size=1920,0&wid=1920&fmt=jpg&dpr=off', dest: 'images/lookbook-vert-royal-oak.jpg' },
  // Carousel novelty card 1: Établisseurs Galets (caliber 3098 image; using dualtext royal oak as placeholder)
  // The actual product image URLs may differ — using DAM lookbook horizontals as placeholders for product imagery.
];

async function download(url, dest) {
  const fullPath = join(PUBLIC, dest);
  await mkdir(dirname(fullPath), { recursive: true });
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (!res.ok) { console.warn(`SKIP ${dest}: ${res.status}`); return; }
    const buf = await res.arrayBuffer();
    await writeFile(fullPath, Buffer.from(buf));
    console.log(`OK  ${dest} (${Math.round(buf.byteLength/1024)}KB)`);
  } catch (e) {
    console.warn(`ERR ${dest}: ${e.message}`);
  }
}

console.log(`Downloading ${assets.length} assets…`);
for (let i = 0; i < assets.length; i += 4) {
  await Promise.all(assets.slice(i, i + 4).map(a => download(a.url, a.dest)));
}
console.log('Done.');
