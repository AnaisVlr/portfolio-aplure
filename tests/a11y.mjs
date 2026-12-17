// Audit axe-core (WCAG 2.2 AA) de chaque page du build, en clair et en sombre, sur mobile et desktop.
// Usage : npm run build && npm run test:a11y
import AxeBuilder from '@axe-core/playwright';
import { chromium } from 'playwright';
import { readdirSync } from 'node:fs';
import { serve } from './serve.mjs';

const port = 4322;
const pages = readdirSync('dist', { recursive: true })
  .map(String)
  .filter((f) => f.endsWith('index.html') || f === '404.html')
  .map((f) => `/${f.replace(/index\.html$/, '')}`);

const server = await serve(port);

const browser = await chromium.launch();
let failures = 0;
try {
  for (const path of pages) {
    for (const theme of ['light', 'dark']) {
      for (const width of [375, 1440]) {
        const context = await browser.newContext({ viewport: { width, height: 900 } });
        const page = await context.newPage();
        await page.addInitScript((t) => localStorage.setItem('theme', t), theme);
        await page.goto(`http://localhost:${port}${path}`);
        const { violations } = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
          .analyze();
        const label = `${path} [${theme}, ${width}px]`;
        if (violations.length === 0) console.log(`✓ ${label}`);
        for (const v of violations) {
          failures++;
          console.error(`✗ ${label} ${v.id}: ${v.help}`);
          for (const node of v.nodes.slice(0, 3)) console.error(`    ${node.target.join(' ')}`);
        }
        await context.close();
      }
    }
  }
} finally {
  await browser.close();
  server.close();
}
process.exit(failures ? 1 : 0);
