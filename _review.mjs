import puppeteer from 'puppeteer';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const url = process.argv[2] || 'http://localhost:3000';
const tag = process.argv[3] || 'sec';
const width = process.argv[4] ? parseInt(process.argv[4], 10) : 1440;
const vh = 1000;

const browser = await puppeteer.launch({ headless: 'new' });
const page = await browser.newPage();
await page.setViewport({ width, height: vh, deviceScaleFactor: 1 });
await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });

// trigger lazy images + reveals
await page.evaluate(async () => {
  await new Promise((resolve) => {
    let y = 0; const step = 600;
    const t = setInterval(() => { window.scrollTo(0, y); y += step; if (y >= document.body.scrollHeight) { clearInterval(t); resolve(); } }, 60);
  });
  window.scrollTo(0, 0);
});
await new Promise(r => setTimeout(r, 700));
try { await page.evaluate(() => Promise.all(Array.from(document.images).filter(i=>!i.complete).map(i=>i.decode().catch(()=>{})))); } catch {}

const total = await page.evaluate(() => document.body.scrollHeight);
const dir = path.join(__dirname, 'temporary screenshots');
let i = 0;
for (let y = 0; y < total; y += vh) {
  i++;
  await page.evaluate((yy) => window.scrollTo(0, yy), y);
  await new Promise(r => setTimeout(r, 200));
  const h = Math.min(vh, total - y);
  await page.screenshot({ path: path.join(dir, `review-${tag}-${String(i).padStart(2,'0')}.png`), clip: { x: 0, y: 0, width, height: h } });
}
await browser.close();
console.log(`Captured ${i} sections at ${width}px → temporary screenshots/review-${tag}-NN.png`);
