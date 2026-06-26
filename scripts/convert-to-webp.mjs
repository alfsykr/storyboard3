import sharp from 'sharp';
import { readdir, unlink } from 'fs/promises';
import { join, extname, basename } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const assetsDir = join(__dirname, '../src/assets');

const files = await readdir(assetsDir);
const pngFiles = files.filter(f => extname(f).toLowerCase() === '.png');

console.log(`Found ${pngFiles.length} PNG files to convert...\n`);

let totalOriginal = 0;
let totalConverted = 0;

for (const file of pngFiles) {
  const inputPath = join(assetsDir, file);
  const outputName = basename(file, '.png') + '.webp';
  const outputPath = join(assetsDir, outputName);

  try {
    const { size: origSize } = await import('fs').then(fs => fs.promises.stat(inputPath));
    
    await sharp(inputPath)
      .webp({ quality: 85, effort: 4 })
      .toFile(outputPath);

    const { size: newSize } = await import('fs').then(fs => fs.promises.stat(outputPath));
    const saved = (((origSize - newSize) / origSize) * 100).toFixed(1);
    
    totalOriginal += origSize;
    totalConverted += newSize;

    console.log(`✅ ${file} → ${outputName}`);
    console.log(`   ${(origSize/1024).toFixed(0)}KB → ${(newSize/1024).toFixed(0)}KB  (saved ${saved}%)`);

    // Delete original PNG
    await unlink(inputPath);
    console.log(`   🗑  Deleted original PNG\n`);

  } catch (err) {
    console.error(`❌ Failed: ${file} — ${err.message}`);
  }
}

console.log('─'.repeat(50));
console.log(`Total: ${(totalOriginal/1024/1024).toFixed(2)}MB → ${(totalConverted/1024/1024).toFixed(2)}MB`);
console.log(`Overall saved: ${(((totalOriginal - totalConverted)/totalOriginal)*100).toFixed(1)}%`);
console.log('\n✅ All done! Update your imports from .png → .webp');
