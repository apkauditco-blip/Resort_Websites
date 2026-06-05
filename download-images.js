const fs = require('fs');
const https = require('https');
const path = require('path');

const imageDestDir = path.join(__dirname, 'public', 'images');

if (!fs.existsSync(imageDestDir)) {
  fs.mkdirSync(imageDestDir, { recursive: true });
}

// 7 Consolidated unique WebP assets with optimized compression parameters (fm=webp, q=65)
const imagesToDownload = {
  'beach_scenery.webp': 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=65&fm=webp',
  'sunset_hammock.webp': 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=65&fm=webp',
  'ocean_pool_villa.webp': 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=65&fm=webp',
  'garden_cottage.webp': 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=65&fm=webp',
  'jacuzzi_suite.webp': 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=65&fm=webp',
  'scuba_adventure.webp': 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=65&fm=webp',
  'wellness_retreat.webp': 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=65&fm=webp',
};

const download = (url, dest) => {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (response) => {
      if (response.statusCode !== 200) {
        reject(new Error(`Failed to download ${url}: status code ${response.statusCode}`));
        return;
      }
      response.pipe(file);
      file.on('finish', () => {
        file.close(resolve);
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
};

async function downloadAll() {
  console.log('Starting image downloads...');
  for (const [filename, url] of Object.entries(imagesToDownload)) {
    const dest = path.join(imageDestDir, filename);
    try {
      await download(url, dest);
      console.log(`Downloaded ${filename} successfully.`);
    } catch (err) {
      console.error(`Error downloading ${filename}:`, err);
    }
  }
  console.log('All image downloads completed!');
}

downloadAll();
