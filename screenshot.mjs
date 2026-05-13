import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const url = process.argv[2];
const label = process.argv[3];
const width = process.argv[4] ? parseInt(process.argv[4], 10) : 1440;

if (!url) {
  console.error('Usage: node screenshot.mjs <url> [label] [viewportWidth]');
  process.exit(1);
}

const dir = path.join(__dirname, 'temporary screenshots');
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

const existing = fs.readdirSync(dir).filter(f => f.startsWith('screenshot-'));
const nums = existing.map(f => parseInt(f.match(/screenshot-(\d+)/)?.[1] || '0', 10));
const next = (nums.length ? Math.max(...nums) : 0) + 1;

const filename = label ? `screenshot-${next}-${label}.png` : `screenshot-${next}.png`;
const filepath = path.join(dir, filename);

const browser = await puppeteer.launch({ headless: 'new' });
const page = await browser.newPage();
await page.setViewport({ width, height: 900, deviceScaleFactor: 2 });
await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });

// Scroll through the page so lazy-loaded images and scroll-reveal animations fire,
// then return to the top before capturing the full page.
await page.evaluate(async () => {
  await new Promise((resolve) => {
    let y = 0;
    const step = Math.max(300, Math.floor(window.innerHeight * 0.85));
    const timer = setInterval(() => {
      window.scrollTo(0, y);
      y += step;
      if (y >= document.body.scrollHeight) { clearInterval(timer); resolve(); }
    }, 80);
  });
  window.scrollTo(0, 0);
});
await new Promise(r => setTimeout(r, 800));
try {
  await page.evaluate(() => Promise.all(
    Array.from(document.images).filter(i => !i.complete).map(i => i.decode().catch(() => {}))
  ));
} catch {}
await new Promise(r => setTimeout(r, 350));

await page.screenshot({ path: filepath, fullPage: true });
await browser.close();

console.log(`Saved: ${filepath}`);
