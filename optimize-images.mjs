import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const PUBLIC_DIR = './public';
const MAX_WIDTH = 1920;
const QUALITY = 82;
const IMAGE_EXTS = new Set(['.webp', '.webp', '.webp', '.webp']);

async function walkAndOptimize(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      if (entry.name === 'videos') continue; // Skip videos folder
      await walkAndOptimize(fullPath);
      continue;
    }

    const ext = path.extname(entry.name).toLowerCase();
    if (!IMAGE_EXTS.has(ext)) continue;

    const originalSize = fs.statSync(fullPath).size;
    const parsed = path.parse(fullPath);
    const webpPath = path.join(parsed.dir, `${parsed.name}.webp`);

    try {
      const buffer = await sharp(fullPath)
        .rotate() // Preserves EXIF orientation
        .resize({ width: MAX_WIDTH, withoutEnlargement: true })
        .webp({ quality: QUALITY })
        .toBuffer();

      fs.writeFileSync(webpPath, buffer);

      // Remove the old heavy .webp/.webp if we converted it to .webp
      if (ext !== '.webp') {
        fs.unlinkSync(fullPath);
      }

      const newSizeMB = (buffer.length / (1024 * 1024)).toFixed(2);
      const oldSizeMB = (originalSize / (1024 * 1024)).toFixed(2);
      console.log(`✔ ${fullPath} (${oldSizeMB} MB -> ${newSizeMB} MB)`);
    } catch (err) {
      console.error(`✖ Failed on ${fullPath}:`, err.message);
    }
  }
}

walkAndOptimize(PUBLIC_DIR);