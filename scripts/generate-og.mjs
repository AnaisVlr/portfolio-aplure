// Génère l'image de partage public/og.jpg (1200×630) : `node scripts/generate-og.mjs`.
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';

const font = (f) =>
  `url(data:font/woff2;base64,${readFileSync(`public/fonts/${f}`).toString('base64')})`;
const html = `<style>
@font-face{font-family:F;src:${font('fraunces-normal.woff2')};font-weight:400 700}
@font-face{font-family:I;src:${font('inter.woff2')};font-weight:400 700}
@font-face{font-family:C;src:${font('caveat.woff2')};font-weight:400 700}
body{margin:0;width:1200px;height:630px;background:#f6f2ea;color:#0b1d51;font-family:I;display:flex;flex-direction:column;justify-content:center;padding:0 88px;box-sizing:border-box;
background-image:linear-gradient(to right,rgb(111 134 214/30%) 1px,transparent 1px);background-size:100px 100%}
.h{font:700 40px C;color:#c41e63;rotate:-2deg;margin:0 0 12px}
.t{font:600 104px/1 F;letter-spacing:-2px;margin:0}.t span{color:#c41e63}
.n{margin:40px 0 0;font:600 30px F}.r{font:400 24px I;color:rgb(11 29 81/78%);margin:8px 0 0}
</style><p class="h">Anaïs Velcker</p><p class="t">J'écoute<span>.</span><br>Je traduis<span>.</span><br>Je construis<span>.</span></p>
<p class="r">Product owner · Product designer · Ingénieure informatique</p>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.waitForTimeout(300);
await page.screenshot({ path: 'public/og.jpg', type: 'jpeg', quality: 82 });
await browser.close();
