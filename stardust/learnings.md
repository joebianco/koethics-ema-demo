
## 2026-12-01 — rollout of secure.ethicspoint.com (replica, 9 pages)

- The aem.live edge kept serving a pre-fix block CSS (Cf-Cache-Status HIT, max-age 7200) after an admin code + cache purge both answered 200; preview showed 0 % while live showed 2.5–2.8 % on the compliance pair. Gate the preview host per unit and expect the live table to lag a late CSS fix by up to the max-age.
- Folder-index documents (`…/index`) serve only at `…/`; the no-slash path 404s — add `/folder` → `/folder/` rows to the redirects sheet or verify.mjs fails the page.
- `migrate.mjs render` refuses a sibling without a source prototype; each cluster built the Spanish source from the EN prototype + captured strings + ES chrome.
