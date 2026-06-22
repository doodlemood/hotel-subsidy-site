import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outPath = join(__dirname, '..', 'public', 'og-image.png');

const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      width: 1200px;
      height: 630px;
      font-family: system-ui, -apple-system, sans-serif;
      background: linear-gradient(135deg, #0a0f18 0%, #111827 45%, #1a2332 100%);
      color: #fff;
      display: flex;
      flex-direction: column;
      justify-content: center;
      padding: 72px 80px;
      position: relative;
      overflow: hidden;
    }
    body::before {
      content: '';
      position: absolute;
      top: -120px;
      right: -80px;
      width: 480px;
      height: 480px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(201,169,110,0.18) 0%, transparent 70%);
    }
    .badge {
      display: inline-block;
      font-size: 22px;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: #c9a96e;
      margin-bottom: 28px;
    }
    h1 {
      font-size: 58px;
      font-weight: 800;
      line-height: 1.1;
      max-width: 900px;
      margin-bottom: 24px;
    }
    p {
      font-size: 28px;
      line-height: 1.45;
      color: #94a3b8;
      max-width: 820px;
    }
    .mark {
      position: absolute;
      bottom: 56px;
      right: 72px;
      width: 88px;
      height: 88px;
      border-radius: 18px;
      background: linear-gradient(135deg, #c9a96e, #a67c52);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 32px;
      font-weight: 800;
      color: #0a0f18;
    }
  </style>
</head>
<body>
  <div class="badge">Maharashtra Tourism Policy 2024</div>
  <h1>Hotel Subsidy Solutions</h1>
  <p>FSI waiver · Stamp duty exemption · Capital subsidy · SGST refund for hotel developers</p>
  <div class="mark">HS</div>
</body>
</html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html, { waitUntil: 'load' });
await page.screenshot({ path: outPath, type: 'png' });
await browser.close();

console.log('OG image written to public/og-image.png');
