# EDS conversion log — secure.ethicspoint.com

- 2026-11-30T23:41:16Z — **Publish decision: publish.** Made by the run (runner instruction, hands-off). Every delivered page, the redirects sheet and the chrome documents (nav, footer and their locale variants) go live on the aem.live origin.

## C0 foundation (rollout C-deliver unit `foundation`, 2026-12-01)

- **⚠️ FONT LICENSING ALERT.** UnityRegular / UnityBold (© 2017 The Coca-Cola Company, proprietary) are self-hosted
  as captured TTF in `fonts/unity-regular.ttf`, `fonts/unity-bold.ttf` (declared in `styles/fonts.css`). The
  embedding licence for the EDS origin is NOT confirmed — confirm with the brand owner before production; remove
  path in `fonts/LICENSING.md` (stacks fall back to the metric-adjusted `unity-fallback` Arial faces). Also flagged in
  the banner of `styles/styles.css`. The chrome documents are published live under the run's publish decision.
- Foundation files: `styles/styles.css` (tokens, fallback faces, canon base under `:where(body:not(.navex-portal))`,
  portal base under `:where(.navex-portal)`, template grounds), `styles/fonts.css`, `styles/images/*` (decorative CSS
  grounds), `fonts/*`, `blocks/header/*`, `blocks/footer/*`, `scripts/scripts.js` (`pageLanguage()` sets `html lang`,
  `chromeDocPath()` picks the chrome document), `favicon.ico` (the captured source icon), `stardust/runtime-contract.json`.
- Templates (page metadata `Template` → body class): `hotline-home`, `faq-page`, `compliance-tools`, `report-options`,
  `navex-portal`. Grounds: background.jpeg (hotline default), gradient.jpg (compliance-tools), portal-background.png.
- Back-port applied: `#epNAVEXFooter` sits in the 1000px container on `hotline-home` only (`footer.css`, rule keyed on
  `body.hotline-home`); faq/compliance/report keep it full-width — the per-archetype compensations are no longer needed.
- Chrome documents (published live, `Robots: noindex`): `/nav`, `/footer`, `/es/nav`, `/es/footer`, `/portal/nav`,
  `/portal/footer`. Chrome images uploaded to DA `media/chrome/` (nglogo.png, bu-globe.png, two NAVEX SVGs).
  TRUSTe seal: authored as its validation link; the footer block mounts the vendor's seal image (row t-truste-seal).
- Decode tier: chrome is template-slotted (authored nodes moved into the prototype DOM; ids/classes kebab-cased).
- Strapline contract for page authors: each hotline page's first section holds its h1 ("Speak Up. Your Voice
  Matters." / "No se quede callado. Su voz es importante.") with Section Metadata `Style | speak`; it is hidden in
  main and moved into the header band (source position) — `.plain.html` keeps the page's h1.
- Not foundation: `.bottom-logo-container` + `hr.rainbow` (the bottom-logo block; token `--cc-rainbow`); `main`
  paddings and containers (block-owned — sections carry no spacing).
- Lint: `npm run lint` (eslint + stylelint + breakpoint-lint) clean; `stardust/` added to `.eslintignore` (prototype
  and capture JS, not runtime). Breakpoints: source steps written mobile-first (481 / 769 / 1025; portal 850).

## C-archetype navex-portal (`index` → `/`, 2026-12-01)

- Blocks: `portal-forms` (template-slotted; dynamic-features rows 1–2 rebuild-native, interim POST to the absolute
  secure.ethicspoint.com endpoints — field set verified identical to the source by an intercepted submit:
  `command, CompanyName, submit` / `RedirectToDefaultReporter, TimeZoneOffset, BrowserConfiguredLanguage, Language,
  PageType, username, password, submit3`), `portal-intro` (template-slotted, rows classified by content).
- Content model (portal-forms): one row per form — heading, one paragraph per field label, a link paragraph whose
  href is the form action (picks the backend contract in code) and whose text is the submit label. The authored link
  IS the submit control (styled as the source `.submit-button`, calls `requestSubmit` with a visually hidden named
  submitter) — no value-slotting; labels bind by `aria-labelledby`.
- Deviation (one-h1 contract): the source has two `h1.form-title`; the second ("Follow-up on an Existing Report") is
  authored as h2 and styled identically (pixel 0.05% / 0%).
- D1 🟡 (davids-model-lint) for both blocks: genuine bespoke components (native forms; the fixed-column intro box).
- Section spacing of `#mainContent` / `#feature` (0 20px, 2px grid, 20px bottom) is carried by the block margins
  (sections carry no spacing). R-01 narrow-width overflow is the foundation's body scroller — no block rule.
- Local qa-gate on the harness: structural PASS except schema-unit counts (the schema reads the prototype's two
  `<section class="portal-form">` as sections, not the EDS block split) and the 1400px hotline cap (the portal is a
  fixed 850px column) — harness/schema artefacts; block-roundtrip --ew 12/12 editable, 0 structural.
- Gate sidecar: `stardust/replica/gates/all-{1440,360}/presence.json` `index.main = #mainContent=main` (the live page
  has no header/footer landmarks — without it the footer links read as MISSING in main).

## C-archetype hotline-home (rollout C-deliver unit `archetype-hotline-home`, 2026-12-01)

- Page: `/domain/media/en/gui/51294/index` (DA `content/domain/media/en/gui/51294/index.html`; served at
  `/domain/media/en/gui/51294/`), published live. Metadata: Title, `Template | hotline-home`. Source meta robots
  `noindex, nofollow` NOT carried (would drop the page from the served sitemap) — coordinator decision to confirm.
  Redirect row for Phase D: `/domain/media/en/gui/51294/index.html` → `/domain/media/en/gui/51294/`.
- Section 1: strapline h1 + Section Metadata `Style | speak` (foundation contract).
- `hotline-banner` — reconstructive tier (repeat group). Row = [icon image | one paragraph with the tile link];
  inside the link the bold run is the title, the text after it the roll-over text
  (`<a href><strong>Report a Concern</strong> Click here …</a>`). Card-as-link (EW6): tile `<a>` takes the href,
  authored anchor unwrapped; the delivered pipeline drops a lone `<p>`, so the cell itself can host the text.
  Chosen over title/roll-text as two paragraphs: that form reads as a card link whose CTA text no longer matches the
  prototype's single-anchor label (block-roundtrip MISSING CTA x3). Icons are authored images (DA `media/hotline/`).
- `bottom-logo` — template-slotted; SHARED by all hotline templates. One cell: the logo image (authored, alt "The
  Coca-Cola Company"; `media/hotline/logo-white.svg`, pure vector 13.7 KB — D4 checked). Renders
  `.bottom-logo-row` (empty box + `.bottom-logo-mark`) and `hr.rainbow`. Variant `start` = mark at the row start in an
  80px box, left 50px >=1025 (the compliance page's "Ethics & Compliance" mark — compliance cluster authors
  `bottom-logo (start)` with `ethics.png`). D1 (single-cell block) justified: bespoke sign-off component with the rule.
- qa-gate: 18 ok, 1 fail = DESIGN.json site cap 1400 vs this template's source cap 1000 (`body.index > banner.fill
  > div.contain`, DESIGN.json caps) — source behaviour, not a defect. section-schema: 0 sections (prototype has no
  `<section>`); block-roundtrip run with `--map hotline-banner=main.banner --map bottom-logo=.bottom-logo-container`.

## C-archetype report-options (rollout C-deliver unit `archetype-report-options`, 2026-12-01)

- Page: `/domain/media/en/gui/51294/report` (DA `content/domain/media/en/gui/51294/report.html`), published live.
  Metadata: Title, `Template | report-options`. Source meta robots `noindex, nofollow` NOT carried (same call as
  hotline-home). Redirect row for Phase D: `/domain/media/en/gui/51294/report.html` → `/domain/media/en/gui/51294/report`.
- Section 1: strapline h1 + Section Metadata `Style | speak` (foundation contract). Section 3: shared `bottom-logo`
  (default variant, `media/hotline/logo-white.svg`) reused as-is + page metadata.
- `report-cards` — reconstructive tier (repeat group). One row per card, one cell: heading (title), paragraph(s)
  (text), a paragraph holding only a link (the CTA, moved as its `<p>` into the `.red` pill). Classified by content,
  not position; a bare `<a>` left by pipeline unwrapping is a CTA too. The source `<br>` before the pill is a
  presentational `<br>`. The block is the source `main.containReport` and owns the canon `main` padding
  (30px 0 70px at >=1025; 10px below); `.report-cards-row` is `section.flex`. D1 🟡 justified: bespoke card
  component (white cards with the over-wide rounded title and pill CTA).
- Links: "Report Online" → https://cocacola.intake.app.navexone.com/where; "Report by Phone" stays absolute
  https://secure.ethicspoint.com/domain/media/en/gui/51294/phone.html (phone.html not in scope).
- Units: `stardust/replica/units.json` family `report-cards` gained `"eds": "main .report-cards .report-card"`
  (published-stage served selector; the prototype `build` selector cannot match the EDS DOM).
- Chain: delivery-lint 0/0/0, media-reconcile 1 hosted, davids-model-lint 0 🔴, sanitise unchanged, block-roundtrip
  --ew 6/6 editable 0 structural, qa-gate 18 ok / 0 fail, ai-readability code 100%.
- Gate (preview origin): 1440 0.01% Δh0, 360 0.02% Δh0, units 0 off, content 0/0 — PASS both. Round 1 at 1440
  was 5.83% (cards 30px high: the canon main padding) — fixed in block CSS. Crops header/footer 0.00%/0.00% (1440),
  0.00%/0.01% (360); chrome parity within tolerance at both widths.

## C-archetype faq (rollout C-deliver unit `archetype-faq`, 2026-12-01)

- Page: `/domain/media/en/gui/51294/faq` (DA `content/domain/media/en/gui/51294/faq.html`), published live. Metadata:
  Title, `Template | faq-page`. Source meta robots `noindex, nofollow` not carried (same open decision as hotline-home).
  Redirect row for Phase D: `/domain/media/en/gui/51294/faq.html` → `/domain/media/en/gui/51294/faq`.
- Section 1: strapline h1 + Section Metadata `Style | speak` (foundation contract). `bottom-logo` reused as-is
  (default variant, `media/hotline/logo-white.svg`).
- `faq` — reconstructive tier (repeat group), rows classified by content: a heading-only row before any question =
  the card title; a question row = [question heading | answer]. The block element is the white card (`.col-100`),
  rows are `.faq > .faq-item` (the gate's units family `div.faq > div=.faq > .faq-item`); `.faq-wrapper` stands
  for `main.contain` (90% / 1000px, 30px / 70px). Answer granularity kept: several paragraphs → padded
  `.faq-answer-box` (source `div.expand-text`); one paragraph → no padding; the delivered pipeline unwraps a lone
  `<p>`, so a bare-text cell gets `.faq-answer-text` (the p rules: 1em margins, justify). Accordion (dynamic
  feature row 7): collapsed on load, click / Enter / Space on the focusable question heading toggles
  `expand-closed/-opened` on the row, `hidden` on the answer, `aria-expanded`, + / x marker — verified on the
  preview (probe: click opens/closes, Enter opens the last row, marker "x", 0 pageerror). No height animation (none
  on source).
- Deviation (one-h1 contract, as navex-portal): the source's second h1 "Frequently Asked Questions" is authored as h2
  and styled as the source h1 (18/20/24px bold, black, 10px bottom padding) — content diff MISSING 0, pixel 0.01%.
- Lint: davids-model-lint 0 🔴; 🟡 D3 (title row 1 cell vs question rows 2 cells — the title is part of the card,
  justified), D1 bottom-logo (as hotline-home), D4 svg (pure vector, checked by hotline-home). delivery-lint P1
  `one-cta-per-p` is a false positive: the CodeGPT "Disclaimer" paragraph is verbatim prose with a bold label and
  four inline links (no CTAs) — splitting it would alter content. block-roundtrip --ew 20/20 editable, 0 structural.
- Published-origin gate (preview host): 1440 pixel 0.01% Δh 0 PASS, 360 pixel 0.02% Δh 0 PASS (content MISSING 0,
  units 9/9); crop-compare header 0.00% / footer 0.00% (1440), 0.00% / 0.01% (360); chrome parity 0 deltas both
  widths. ai-readability code 100%. Foundation requests: none.
- 2026-12-01 — **Robots decision (coordinator, hands-off):** the source pages' `robots: noindex, nofollow` meta is NOT carried to delivered pages — the pages must be published and listed in the served sitemap (D-site `assemble.mjs --verify-origin`). Applies to all 9 pages; chrome documents keep `Robots: noindex`.

## C-archetype compliance-tools (rollout C-deliver unit `archetype-compliance-tools`, 2026-12-01)

- Page: `/domain/media/en/gui/51294/compliance` (DA `content/domain/media/en/gui/51294/compliance.html`), published
  live. Metadata: Title, `Template | compliance-tools` (gradient ground, full-width `#epNAVEXFooter` from C0).
  Source meta robots `noindex, nofollow` NOT carried (same coordinator decision as hotline-home). Redirect row for
  Phase D: `/domain/media/en/gui/51294/compliance.html` → `/domain/media/en/gui/51294/compliance`.
- Section 1: strapline h1 + Section Metadata `Style | speak` (foundation contract).
- `compliance-tiles` — reconstructive tier (repeat group), same row encoding as hotline-banner: row = [icon image |
  one paragraph with the tile link; bold run = title, text after it = roll-over text]. The source tile is a box
  holding ONE link, so the authored anchor stays the link (no card-as-link unwrap); the roll-over span regroups the
  text nodes after the bold run inside it. Tiles grouped two per `.tiles-row` (the source's `section.flex`). The
  block owns `.containReport` + the canon `main` padding (30px 0 70px >=1025; 10px below). Icons authored images
  (DA `media/compliance/{yesno,badge,transparency,questions}.png`, alt "" — decorative CSS backgrounds in source).
- `bottom-logo (start)` — shared block, NO code change: the hotline-home `start` variant renders the source
  `.bottom-logo-ethics` box as-is. Image `media/compliance/ethics.png` (captured ethics-c8086010.png), alt
  "Coca-Cola Ethics & Compliance". D1 🟡 as for hotline-home (bespoke sign-off component with the rule).
- Chain: delivery-lint 0/0/0, media-reconcile 5 hosted, davids-model-lint 0 🔴 / 1 🟡 (D1 above), sanitise clean,
  block-roundtrip --ew (`--map compliance-tiles=main.containReport --map bottom-logo=.bottom-logo-container`)
  0 structural, EW 4/4 editable; ai-readability code 100%. Fix round 1: tiles 30px high at 1440 (2.46%) — the
  canon `main` padding was not carried; added to the block → 0%.
- Gate (preview): 1440 0% Δh 0, 360 0.21% Δh 0 (logo resampling in the bottom band); crop-compare header/footer
  0.00% / 0.00% (1440), 0.00% / 0.01% (360); chrome parity within tolerance at both widths.

## C-cluster report-options (rollout C-deliver unit `cluster-report-options`, 2026-12-01)

- Sibling `domain-media-es-gui-51294-report-html` → `/domain/media/es/gui/51294/report` (lang es from the path;
  chrome `/es/nav`, `/es/footer`), published live. Same encoder as the archetype (report-cards + bottom-logo), no
  block code change. Robots noindex not carried (coordinator decision).
- Variance probe @1440 (`stardust/migrate/variance-report-options.json`): exit 2 with one delta — CTA pill width
  280 → 438 (longer Spanish label; content-driven) — cloned as-is, no variant.
- Migrate: Path A′ structural clone of the EN prototype with the capture's Spanish strings
  (`migrate.mjs render … --source <clone> --canon-css stardust/prototypes/shared/canon.css`), sidecar
  fidelityTier sibling, archetypeSource/template = EN archetype; content-diff capture vs render 🔴 0 / 🟡 0.
  "Presentar una denuncia en línea" → navexone `?sitename=&lang=es-MX&que=false` (source href);
  phone link absolute https://secure.ethicspoint.com/domain/media/es/gui/51294/phone.html (out of scope).
- Units: the sibling slug added to the `report-cards` family's `pages` (template id in coverage is the archetype
  slug, so the family did not match by template).
- Gate (preview origin): 1440 0.01% Δh0, 360 0.02% Δh0, units 0 off, content 0/0 — PASS. Crops header/footer
  0.00% at both widths; chrome parity within tolerance at both widths. Redirect rows in `stardust/redirects.tsv`.

## C-cluster faq (rollout C-deliver unit `cluster-faq`, 2026-12-01)

- Sibling `/domain/media/es/gui/51294/faq` (DA `content/domain/media/es/gui/51294/faq.html`, lang es from the path,
  chrome `/es/nav` + `/es/footer`), published live. Redirect row added to `stardust/redirects.tsv` (EN + ES faq).
- Variance probe (`stardust/migrate/variance-faq.json`): exit 2, one delta `faq` rect h 780→808 = longer Spanish
  text (content, not style) — no variant class. Structural clone (Path A′) = archetype prototype + ES chrome (the
  hotline ES clone) + ES main slots from the capture (whitespace collapsed as rendered, e.g. "asistencia ( … )."),
  rendered by `migrate.mjs render --source`; content-diff capture vs render looks-same 0 / nothing-lost 0.
- Encoder: the archetype's content fork (`stardust/.work/rollout/cluster-faq/probes/encode-faq.py`); no block code
  change. Same justified delivery-lint P1 `one-cta-per-p` false positive (verbatim "Exclusión de responsabilidad"
  prose paragraph). block-roundtrip --ew 20/20 editable, 0 structural.
- Published-origin gate (preview host): 1440 pixel 0.01% Δh 0 PASS, 360 0.02% Δh 0 PASS (MISSING 0 / HIDDEN 0);
  crop-compare header/footer 0.00% / 0.00% at both widths; chrome parity 0 deltas; accordion probe click/Enter/marker
  OK, 0 pageerror; ai-readability code 100%. Foundation requests: none.

## Cluster compliance-tools (rollout C-deliver unit `cluster-compliance-tools`, 2026-12-01)

- Sibling `/domain/media/es/gui/51294/compliance` (lang es from the path; `/es/nav` + `/es/footer`), published live.
  Variance probe (`stardust/migrate/variance-compliance-tools.json`, exit 2): tile/row height 190→200 / 230→240 =
  longer Spanish titles wrapping (content, not style) — no variant class. Render: ES source built from the EN
  prototype + ES chrome (cluster-faq sibling header/footer) + capture strings, `migrate.mjs render --source`;
  content-diff capture vs render looks-same 0 / nothing-lost 0. Content forked from the EN encoder (strings + the
  `/domain/ES/link.asp` hrefs of the capture); same `ethics.png` (ES page loads the same ciCLIENT.css), alt kept
  as the image's own text. No block code change. Redirect rows (EN + ES compliance) appended to redirects.tsv.
- Gate (preview): 1440 0% Δh 0 (first run FAIL fonts: transient `unitybold` not loaded on the EDS capture, font
  200 on re-check, re-run PASS), 360 0.19% Δh 0; crop header/footer 0.00% at both widths; chrome parity quiet.
