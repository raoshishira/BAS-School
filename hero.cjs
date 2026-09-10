const sharp = require('sharp');
const src = 'C:\\\\Users\\\\raosh\\\\Downloads\\\\05.png';
const dest = 'D:\\\\Websites\\\\bas-school\\\\BAS-School\\\\public\\\\images\\\\hero.webp';

sharp(src)
  .webp({ quality: 85 })
  .toFile(dest)
  .then(() => console.log('Converted to ' + dest))
  .catch(err => console.error(err));
