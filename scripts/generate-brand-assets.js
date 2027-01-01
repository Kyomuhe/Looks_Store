// Renders the logo into assets/brand/*.svg and the PNGs app.json points at.
// Run with: node scripts/generate-brand-assets.js (Node 22.12+)
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const brand = require('../constants/brandMark.js');
const { colors } = require('../constants/theme.js');

const IMAGES_DIR = path.join(__dirname, '..', 'assets', 'images');
const BRAND_DIR = path.join(__dirname, '..', 'assets', 'brand');
const TRANSPARENT = { r: 0, g: 0, b: 0, alpha: 0 };
const ICON_WIRE_WIDTH = 11;

const LOCKUP = { d: `${brand.HANGER_PATH} ${brand.WORDMARK_PATH}`, wire: brand.WIRE_WIDTH };
const MARK = { d: brand.CLOSED_HANGER_PATH, wire: ICON_WIRE_WIDTH };

function wireSvg({ d, wire }, { width = brand.LOGO_WIDTH, stroke = 'url(#wire)' } = {}) {
  const { x1, y1, x2, y2 } = brand.GRADIENT_LINE;
  const height = Math.round(width * (brand.LOGO_HEIGHT / brand.LOGO_WIDTH));
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${brand.LOGO_WIDTH} ${brand.LOGO_HEIGHT}">
  <defs>
    <linearGradient id="wire" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">
      <stop offset="0" stop-color="${colors.pink}" />
      <stop offset="1" stop-color="${colors.purple}" />
    </linearGradient>
  </defs>
  <path d="${d}" fill="none" stroke="${stroke}" stroke-width="${wire}" stroke-linecap="round" stroke-linejoin="round" />
</svg>
`;
}

async function writeSquareIcon(file, { size, markWidth, background = TRANSPARENT, stroke }) {
  const mark = await sharp(Buffer.from(wireSvg(MARK, { width: markWidth, stroke }))).png().toBuffer();
  const icon = sharp({ create: { width: size, height: size, channels: 4, background } }).composite([
    { input: mark, gravity: 'centre' },
  ]);
  if (background !== TRANSPARENT) icon.removeAlpha();
  await icon.png().toFile(path.join(IMAGES_DIR, file));
}

async function run() {
  fs.mkdirSync(BRAND_DIR, { recursive: true });
  fs.writeFileSync(path.join(BRAND_DIR, 'logo.svg'), wireSvg(LOCKUP));
  fs.writeFileSync(path.join(BRAND_DIR, 'hanger.svg'), wireSvg(MARK));

  await writeSquareIcon('icon.png', { size: 1024, markWidth: 860, background: colors.background });
  await writeSquareIcon('favicon.png', { size: 196, markWidth: 190 });
  await writeSquareIcon('android-icon-foreground.png', { size: 1024, markWidth: 640 });
  await writeSquareIcon('android-icon-monochrome.png', { size: 1024, markWidth: 640, stroke: '#000000' });
  await sharp({ create: { width: 1024, height: 1024, channels: 3, background: colors.background } })
    .png()
    .toFile(path.join(IMAGES_DIR, 'android-icon-background.png'));
  await sharp(Buffer.from(wireSvg(LOCKUP, { width: 1200 })))
    .png()
    .toFile(path.join(IMAGES_DIR, 'splash-icon.png'));
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
