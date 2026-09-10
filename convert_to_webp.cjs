const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

async function processDirectory(srcDir, destDir) {
  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }

  const entries = fs.readdirSync(srcDir, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = path.join(srcDir, entry.name);
    
    if (entry.isDirectory()) {
      const newDestDir = path.join(destDir, entry.name);
      await processDirectory(srcPath, newDestDir);
    } else {
      const ext = path.extname(entry.name).toLowerCase();
      if (ext === '.jpg' || ext === '.jpeg' || ext === '.png' || ext === '.webp') {
        const basename = path.basename(entry.name, path.extname(entry.name));
        const destPath = path.join(destDir, basename + '.webp');
        
        console.log(`Converting ${srcPath} -> ${destPath}`);
        try {
          await sharp(srcPath)
            .resize({ width: 1200, withoutEnlargement: true })
            .webp({ quality: 80 })
            .toFile(destPath);
        } catch (e) {
          console.error(`Failed to process ${srcPath}:`, e);
        }
      }
    }
  }
}

const sourceFolder = "C:\\Users\\raosh\\Downloads\\BAS Website\\Images\\Gallery";
const destFolder = path.join(__dirname, "public", "images", "photos", "gallery");

processDirectory(sourceFolder, destFolder).then(() => {
  console.log("Done converting gallery images to WebP.");
});
