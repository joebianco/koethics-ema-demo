#!/usr/bin/env node
// harvest-assets.mjs — save the stylesheets, fonts and images each captured page loads,
// read from the browser's own responses (the origin's edge challenges plain curl).
// Usage: node stardust/scripts/harvest-assets.mjs [--widths 1440,360] [--out stardust/current/assets]
// Writes: <out>/css/, <out>/fonts/, <out>/media/ and <out>/_harvest.json (url → file, type, page).
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
if (args.includes('--help') || args.includes('-h')) {
  console.log('Usage: node harvest-assets.mjs [--widths 1440,360] [--out stardust/current/assets]\nWrites: <out>/css/, <out>/fonts/, <out>/media/, <out>/_harvest.json');
  process.exit(0);
}
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const widths = opt('--widths', '1440,360').split(',').map(Number);
const out = opt('--out', 'stardust/current/assets');
const { openBrowser, newLiveContext, gotoLive } = await import(pathToFileURL('stardust/scripts/stardust/browser.mjs').href);

const state = JSON.parse(fs.readFileSync('stardust/state.json', 'utf8'));
const dirFor = { stylesheet: 'css', font: 'fonts', image: 'media' };
for (const d of Object.values(dirFor)) fs.mkdirSync(path.join(out, d), { recursive: true });
const manifestPath = path.join(out, '_harvest.json');
const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : {};

const browser = await openBrowser({ mode: 'chrome' });
try {
  for (const p of state.pages) {
    for (const width of widths) {
      const context = await newLiveContext(browser, { viewport: { width, height: 900 }, stateUrl: p.url });
      const page = await context.newPage();
      const pending = [];
      page.on('response', (res) => {
        const type = res.request().resourceType();
        const dir = dirFor[type];
        if (!dir || res.status() !== 200) return;
        const url = res.url();
        if (manifest[url]) { if (!manifest[url].pages.includes(p.slug)) manifest[url].pages.push(p.slug); return; }
        pending.push(res.body().then((buf) => {
          const u = new URL(url);
          const base = path.basename(u.pathname) || 'index';
          const ext = path.extname(base);
          const hash = crypto.createHash('sha1').update(url).digest('hex').slice(0, 8);
          const file = path.join(out, dir, `${path.basename(base, ext)}-${hash}${ext}`);
          fs.writeFileSync(file, buf);
          manifest[url] = { file, type, contentType: res.headers()['content-type'] || '', bytes: buf.length, pages: [p.slug] };
        }).catch(() => {}));
      });
      await gotoLive(page, p.url);
      await page.waitForTimeout(2500);
      await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 200)); } window.scrollTo(0, 0); });
      await page.waitForTimeout(800);
      await Promise.all(pending);
      console.error(`[harvest] ${p.slug} @${width}: ${Object.keys(manifest).length} assets so far`);
      await context.close();
    }
  }
} finally {
  await browser.close();
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
}
