const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');
const url = require('url');

const BASE_URL = 'https://www.margaropoulos.com';
const OUTPUT_DIR = '/home/user/turbovec/website-scrape';
const BROWSER_EXE = '/opt/pw-browsers/chromium-1194/chrome-linux/chrome';

// Track visited URLs and collected assets
const visitedPages = new Set();
const collectedAssets = new Set();
const pagesToVisit = [BASE_URL];

// Helper: sanitize URL to local file path
function urlToLocalPath(rawUrl, baseDir) {
  try {
    const parsed = new url.URL(rawUrl);
    let filePath = parsed.pathname;
    if (filePath.endsWith('/') || filePath === '') {
      filePath = filePath + 'index.html';
    }
    // Remove leading slash
    filePath = filePath.replace(/^\//, '');
    return path.join(baseDir, filePath);
  } catch (e) {
    return null;
  }
}

// Helper: download a binary asset
function downloadAsset(assetUrl) {
  return new Promise((resolve) => {
    if (collectedAssets.has(assetUrl)) return resolve(null);
    collectedAssets.add(assetUrl);

    let parsedUrl;
    try {
      parsedUrl = new url.URL(assetUrl);
    } catch (e) {
      return resolve(null);
    }

    let filePath = parsedUrl.pathname.replace(/^\//, '');
    if (!filePath) filePath = 'index.html';

    // Handle query string for uniqueness in some asset URLs
    if (parsedUrl.search) {
      const ext = path.extname(filePath).replace('.', '');
      if (!ext) filePath += '.bin';
    }

    const localPath = path.join(OUTPUT_DIR, 'assets', parsedUrl.hostname, filePath);
    fs.mkdirSync(path.dirname(localPath), { recursive: true });

    const proto = parsedUrl.protocol === 'https:' ? https : http;
    const options = {
      headers: {
        'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36'
      }
    };

    const req = proto.get(assetUrl, options, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        collectedAssets.delete(assetUrl);
        return downloadAsset(res.headers.location).then(resolve);
      }
      if (res.statusCode !== 200) {
        console.log(`  [SKIP] ${res.statusCode} ${assetUrl}`);
        return resolve(null);
      }
      const chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('end', () => {
        const buf = Buffer.concat(chunks);
        fs.writeFileSync(localPath, buf);
        console.log(`  [ASSET] ${assetUrl} -> ${localPath} (${buf.length} bytes)`);
        resolve(localPath);
      });
    });
    req.on('error', (e) => {
      console.log(`  [ERROR] ${assetUrl}: ${e.message}`);
      resolve(null);
    });
    req.setTimeout(30000, () => {
      req.destroy();
      resolve(null);
    });
  });
}

async function scrapePage(browser, pageUrl) {
  if (visitedPages.has(pageUrl)) return [];
  visitedPages.add(pageUrl);

  console.log(`\n[PAGE] ${pageUrl}`);

  const page = await browser.newPage();
  const assetDownloads = [];
  const newLinks = [];

  // Intercept all requests to log assets
  await page.route('**/*', async (route) => {
    const req = route.request();
    const reqUrl = req.url();
    const resourceType = req.resourceType();

    if (['image', 'font', 'stylesheet', 'media'].includes(resourceType)) {
      if (!collectedAssets.has(reqUrl)) {
        assetDownloads.push(reqUrl);
      }
    }
    await route.continue();
  });

  try {
    await page.goto(pageUrl, {
      waitUntil: 'networkidle',
      timeout: 60000
    });

    // Wait a bit more for Wix lazy loading
    await page.waitForTimeout(3000);

    // Scroll to trigger lazy-loaded content
    await page.evaluate(async () => {
      for (let i = 0; i < 5; i++) {
        window.scrollBy(0, window.innerHeight);
        await new Promise(r => setTimeout(r, 800));
      }
    });

    await page.waitForTimeout(2000);

    // Get rendered HTML
    const html = await page.content();

    // Save page HTML
    const parsed = new url.URL(pageUrl);
    let savePath = parsed.pathname.replace(/^\//, '') || 'index';
    if (savePath.endsWith('/')) savePath += 'index';
    if (!path.extname(savePath)) savePath += '.html';

    const localFile = path.join(OUTPUT_DIR, 'pages', savePath);
    fs.mkdirSync(path.dirname(localFile), { recursive: true });
    fs.writeFileSync(localFile, html, 'utf8');
    console.log(`  [SAVED] ${localFile}`);

    // Extract all internal links
    const links = await page.evaluate((base) => {
      const anchors = Array.from(document.querySelectorAll('a[href]'));
      return anchors.map(a => a.href).filter(href => href.startsWith(base));
    }, BASE_URL);

    for (const link of links) {
      const cleanLink = link.split('#')[0].split('?')[0];
      if (!visitedPages.has(cleanLink) && cleanLink.startsWith(BASE_URL)) {
        newLinks.push(cleanLink);
      }
    }

    // Extract all image sources
    const images = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll('img[src], img[data-src]'));
      return imgs.map(img => img.src || img.dataset.src).filter(Boolean);
    });
    assetDownloads.push(...images);

    // Extract stylesheets
    const styles = await page.evaluate(() => {
      const links = Array.from(document.querySelectorAll('link[rel="stylesheet"]'));
      return links.map(l => l.href).filter(Boolean);
    });
    assetDownloads.push(...styles);

    // Extract scripts
    const scripts = await page.evaluate(() => {
      const scs = Array.from(document.querySelectorAll('script[src]'));
      return scs.map(s => s.src).filter(Boolean);
    });
    assetDownloads.push(...scripts);

    // Extract video sources
    const videos = await page.evaluate(() => {
      const vids = Array.from(document.querySelectorAll('video source[src], video[src]'));
      return vids.map(v => v.src).filter(Boolean);
    });
    assetDownloads.push(...videos);

  } catch (err) {
    console.log(`  [ERROR] Failed to load ${pageUrl}: ${err.message}`);
  } finally {
    await page.close();
  }

  // Download all collected assets
  const downloadQueue = [...new Set(assetDownloads)].filter(u => !collectedAssets.has(u));
  console.log(`  [ASSETS] ${downloadQueue.length} assets to download`);

  // Download in batches of 5
  for (let i = 0; i < downloadQueue.length; i += 5) {
    const batch = downloadQueue.slice(i, i + 5);
    await Promise.all(batch.map(u => downloadAsset(u)));
  }

  return newLinks;
}

async function main() {
  fs.mkdirSync(path.join(OUTPUT_DIR, 'pages'), { recursive: true });
  fs.mkdirSync(path.join(OUTPUT_DIR, 'assets'), { recursive: true });

  console.log(`Starting Wix scrape of ${BASE_URL}`);
  console.log(`Output: ${OUTPUT_DIR}`);

  const browser = await chromium.launch({
    executablePath: BROWSER_EXE,
    headless: true,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--disable-gpu',
      '--no-zygote',
      '--ignore-certificate-errors',
      '--ignore-certificate-errors-spki-list',
    ]
  });

  // Process pages in a BFS queue
  const queue = [BASE_URL];
  const visited = new Set();

  while (queue.length > 0) {
    const pageUrl = queue.shift();
    if (visited.has(pageUrl)) continue;
    visited.add(pageUrl);

    const newLinks = await scrapePage(browser, pageUrl);
    for (const link of newLinks) {
      if (!visited.has(link)) {
        queue.push(link);
      }
    }

    // Safety limit
    if (visited.size > 100) {
      console.log('\n[LIMIT] Reached 100 page limit, stopping.');
      break;
    }
  }

  await browser.close();

  console.log('\n=== SCRAPE COMPLETE ===');
  console.log(`Pages saved: ${visited.size}`);
  console.log(`Assets downloaded: ${collectedAssets.size}`);
}

main().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
