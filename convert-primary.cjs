const sharp = require('sharp');

sharp('C:/Users/raosh/Downloads/BAS Website/Images/Photoshoot/WhatsApp Image 2025-12-18 at 11.39.47 AM.jpeg')
  .resize(800, null, { withoutEnlargement: true })
  .webp({ quality: 80 })
  .toFile('public/images/photos/primary.webp')
  .then(() => {
    console.log('Successfully converted to primary.webp');
  })
  .catch(err => {
    console.error('Error converting image:', err);
  });
