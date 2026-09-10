const sharp = require('sharp');

sharp('C:/Users/raosh/Downloads/BAS Website/Images/Photoshoot/WhatsApp Image 2025-12-18 at 11.42.50 AM.jpeg')
  .extract({ left: 0, top: 60, width: 1280, height: 660 })
  .resize(800, null, { withoutEnlargement: true })
  .webp({ quality: 80 })
  .toFile('public/images/photos/early-years.webp')
  .then(() => {
    console.log('Successfully cropped and converted to early-years.webp');
  })
  .catch(err => {
    console.error('Error converting image:', err);
  });
