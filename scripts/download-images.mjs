import fs from 'fs';
import path from 'path';
import https from 'https';
import http from 'http';

const images = {
  'src/assets/images/hero/banner1.jpg': 'https://mountsinaicog.org/wp-content/themes/fse-church/assets/images/banner2.jpg',
  'src/assets/images/hero/banner2.jpg': 'https://mountsinaicog.org/wp-content/themes/fse-church/assets/images/banner3.jpg',
  'src/assets/images/services/ladies-prayer.jpg': 'https://mountsinaicog.org/wp-content/uploads/2026/04/PHOTO-2026-01-12-15-12-30-4.jpg',
  'src/assets/images/services/intercessory-prayer.jpg': 'https://mountsinaicog.org/wp-content/uploads/2026/04/PHOTO-2026-01-12-15-12-30-3.jpg',
  'src/assets/images/services/fasting-prayer.jpg': 'https://mountsinaicog.org/wp-content/uploads/2026/04/PHOTO-2026-01-12-15-12-39.jpg',
  'src/assets/images/services/youth-meeting.jpg': 'https://mountsinaicog.org/wp-content/uploads/2026/04/PHOTO-2026-01-12-15-12-47-2.jpg',
  'src/assets/images/gallery/gallery-1.jpg': 'https://mountsinaicog.org/wp-content/uploads/2026/04/PHOTO-2026-01-12-15-12-29.jpg',
  'src/assets/images/gallery/gallery-2.jpg': 'https://mountsinaicog.org/wp-content/uploads/2026/04/PHOTO-2026-01-12-15-13-01-2.jpg',
  'src/assets/images/gallery/gallery-3.jpg': 'https://mountsinaicog.org/wp-content/uploads/2026/04/PHOTO-2026-01-12-15-13-00.jpg',
  'src/assets/images/gallery/gallery-4.jpg': 'https://mountsinaicog.org/wp-content/uploads/2026/04/PHOTO-2026-01-12-15-12-57.jpg',
  'src/assets/images/gallery/gallery-5.jpg': 'https://mountsinaicog.org/wp-content/uploads/2026/04/PHOTO-2026-01-12-15-12-53.jpg',
  'src/assets/images/gallery/gallery-6.jpg': 'https://mountsinaicog.org/wp-content/uploads/2026/04/PHOTO-2026-01-12-15-12-48.jpg',
  'src/assets/images/gallery/gallery-7.jpg': 'https://mountsinaicog.org/wp-content/uploads/2026/04/PHOTO-2026-01-12-15-12-47.jpg',
  'src/assets/images/gallery/gallery-8.jpg': 'https://mountsinaicog.org/wp-content/uploads/2026/04/PHOTO-2026-01-12-15-12-47-3.jpg',
  'src/assets/images/gallery/gallery-9.jpg': 'https://mountsinaicog.org/wp-content/uploads/2026/04/PHOTO-2026-01-12-15-12-46.jpg',
  'src/assets/images/gallery/gallery-10.jpg': 'https://mountsinaicog.org/wp-content/uploads/2026/04/PHOTO-2026-01-12-15-12-46-2.jpg',
  'src/assets/images/gallery/gallery-11.jpg': 'https://mountsinaicog.org/wp-content/uploads/2026/04/PHOTO-2026-01-12-15-12-31-3.jpg',
  'src/assets/images/gallery/gallery-12.jpg': 'https://mountsinaicog.org/wp-content/uploads/2026/04/PHOTO-2026-01-12-15-12-31-2.jpg'
};

function download(url, dest) {
  return new Promise((resolve, reject) => {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    const file = fs.createWriteStream(dest);
    const client = url.startsWith('https') ? https : http;

    client.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return download(res.headers.location, dest).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        file.close();
        fs.unlinkSync(dest);
        return reject(new Error(`Failed with HTTP ${res.statusCode} on ${url}`));
      }
      res.pipe(file);
      file.on('finish', () => {
        file.close(resolve);
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => { });
      reject(err);
    });
  });
}

async function run() {
  for (const [dest, url] of Object.entries(images)) {
    try {
      await download(url, dest);
      console.log(`Downloaded: ${dest}`);
    } catch (e) {
      console.warn(`Error downloading ${dest} from ${url}:`, e.message);
    }
  }
}

run();
