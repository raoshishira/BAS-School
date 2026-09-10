const sharp = require('sharp');
const src = 'C:\\\\Users\\\\raosh\\\\Downloads\\\\WhatsApp Image 2026-09-07 at 6.33.22 PM.jpeg';
const dest = 'D:\\\\Websites\\\\bas-school\\\\BAS-School\\\\public\\\\images\\\\photos\\\\leaders\\\\sumangala-biradar.webp';

sharp(src)
  .resize({ width: 600, withoutEnlargement: true })
  .webp({ quality: 85 })
  .toFile(dest)
  .then(() => console.log('Converted to ' + dest))
  .catch(err => console.error(err));
