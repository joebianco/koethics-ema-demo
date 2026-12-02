# Journal — secure.ethicspoint.com replica

## replica extract (2026-11-30)

- Scope fixed by stardust/.labs/site-plan.json: 9 pages (EN/ES × home, FAQ, compliance, report; plus the site root). No discovery beyond the plan.
- crawl.mjs (real Chrome headless, technique=chrome): 9/9 captured live, 0 failed, waitMode medium 2500 ms, all HTTP 200. Root `/` redirects to `/domain/en/default_reporter.asp` (generic NAVEX portal).
- Imperva edge answers plain curl with a JS challenge; the browser loads pages normally. Stylesheets, Unity fonts and media were therefore saved from the browser's own responses (stardust/scripts/harvest-assets.mjs → assets/_harvest.json). Not a bot wall for the browser.
- Style census at 1440+360 → _computed-styles.json. Brand surface → _brand-extraction.json. Descriptive PRODUCT.md / DESIGN.md / DESIGN.json written; cap-probe merged extensions.breakpoints (per-template containers 1000 / 1400 / 850 — kept per template, no register entry under hands-off).
- Page types (site catalog): hotline-home, faq, compliance-tools, report-options (each EN+ES), navex-portal (root). 5 archetypes.
- Header contract: chrome-explore found 5 link controls, 0 states on the Coca-Cola header — the "Ask a Question" CSS-hover flyout and the language globe modal are not native controls and were not exercised; recorded for dynamics triage. Portal header recorded separately (header-contract-portal.json).
- Vision check: 9 ok. Capture gaps: none (no locale root captured).

## detect — dynamics detector over 5 archetypes (2026-11-30)

4 raw findings: 3 first-party beacon endpoints (noise), 2 portal POST forms, 1 third-party host (TRUSTe seal).

## triage — curated dynamic-features.md (2026-11-30)

8 rows, every row with a disposition: 2 portal forms rebuild-native/interim (submit to the source EthicsPoint endpoints, named assumption), TRUSTe seal embed-passthrough, 5 self rebuild-native interactions (Ask-a-Question flyout, language modal, hamburger, FAQ accordion, tile roll-text). Beacons dropped as noise.

## replica preserve-direction (2026-11-30)

Promoted current/PRODUCT.md, DESIGN.md, DESIGN.json verbatim to the project root. direction.md written (preserve mode, hands-off assumptions). Register empty — pure replica. No target breakpoints. Dynamic surface triaged (8 rows). Publish decision recorded in eds-conversion-log.md.

## recreate — hotline-home archetype gated (2026-12-01)

Shared canon (shared/canon.css, shared/chrome.js) + home prototype. 1440: pixel 0.00 %, Δh 0, clipped 0, content 0/0, no overflow (3 rounds). 360: 0.00 %, Δh 0 (2 rounds). cap-probe PASS @2560; chrome-parity quiet; header contract 0 errors. Motion: no animations on live; hamburger .active parity; modal/flyout/tile hover as source :hover/display swaps. Approved hands-off. Notes: Unity TTFs proprietary (deploy licensing alert); unnamed hamburger button replicated (a11y candidate, not registered).

## recreate — navex-portal archetype gated (2026-12-01)

Self-contained portal prototype (index-proposed.html + index.css; Helvetica/Arial as captured). 1440: pixel 0.05 %, Δh 0, clipped 0, content 0/0. 360: 0.00 %, Δh 0, content 0/0, overflow handled by register R-01 (applied). cap-probe PASS @2560; chrome-parity quiet with explicit regions. Motion: submit hover colour parity; language dropdown via source :hover. Forms post to the source EthicsPoint endpoints (dynamics rows 1–2 interim). Approved hands-off.

## recreate — compliance-tools archetype gated (2026-12-01)

Imports shared canon unchanged; per-archetype CSS for gradient background, Ethics & Compliance bottom logo, 4 red-bordered tiles. 1440 and 360: pixel 0.00 %, Δh 0, clipped 0, content 0/0, no overflow (1 counted round each). cap-probe PASS; chrome-parity quiet (--main main). Footer compensation (#epNAVEXFooter without .contain) kept per-archetype — back-port candidate for the foundation. Approved hands-off.

## recreate — faq archetype gated (2026-12-01)

Imports shared canon unchanged; FAQ accordion (class swap expand-*-closed/opened, as live). 1440: pixel 0.00 %, Δh 0, content 0/0, rows 9/9 (3 rounds). 360: 0.00 %, Δh 0 (2 rounds). cap-probe PASS; chrome-parity quiet; motion-compare parity on both class changes. Footer #epNAVEXFooter compensation again per-archetype → foundation back-port. Approved hands-off.

## recreate — report-options archetype gated (2026-12-01)

Imports shared canon unchanged; two white report cards with red pill CTAs. 1440 and 360: pixel 0.00 %, Δh 0, content 0/0, clipped 0 (1 counted round + post-motion pixel round each). cap-probe PASS; chrome-parity within tolerance; motion parity. Same #epNAVEXFooter back-port as faq/compliance. Approved hands-off.

## replica recreate (2026-12-01)

All five archetypes recreated as standalone prototypes (shared canon + per-archetype CSS for the four Coca-Cola templates; self-contained portal).

## replica source-fidelity-gate (2026-12-01)

Per-archetype gates passed at 1440 and 360 (see recreate sections). Prototype tables: gates/prototypes-1440 and prototypes-360 — 5 PASS / 0 FAIL each (pixel ≤ 0.05 %, Δh 0). Repeated units declared for faq-rows and report-cards; 3 archetypes without declared units (tiles) — advisory. Foundation back-port for Phase 5: #epNAVEXFooter carries .contain on the home template only.

## A-inventory — 9 pages, 5 templates (2026-12-01)
Archetypes rendered through `migrate.mjs render` (branch A, 5 pages; modules[] filled). ES siblings carry
`representative` in state.json so they group under their EN archetype; inventory --state: 5 pending,
4 content-pending. rollout.json DA coordinates aemcoder/e13aac51@main, live host main--e13aac51--aemcoder.aem.live.
Note: inventory maps `/…/51294/index.html` to the folder path `/domain/media/{en,es}/gui/51294`.

## B-block — 7 distinct blocks, 18 instances (2026-12-01)
blocks.mjs + plan.mjs: compliance-tiles, faq, hotline-banner, report-cards, portal-forms, portal-intro and the shared
bottom-logo (8 instances; converts on the compliance representative, reused elsewhere — a cross-cluster dependency).
Chrome (header/footer) is the C0 foundation, not a plan module.

## B2-dynamic — inventory verified, no new rows (2026-12-01)
Fresh detect over the 5 page types returned the same 4 findings as the triage; dynamics-plan against the preview host
and the migrated archetypes adds nothing. stardust/dynamic-features.md stands at 8 dispositioned rows (pre-import gate open).

## C-deliver unit foundation (C0) — foundation live, chrome gated at the published origin (2026-12-01)
styles/ (tokens, Unity @font-face self-hosted, canon + portal base, template grounds), header/footer blocks
(template-slotted: hotline EN/ES, NAVEX portal), chrome documents /nav /footer /es/nav /es/footer /portal/nav
/portal/footer published live (Robots noindex). Gated on preview-only shells (removed afterwards): header/footer
crops 1440 ≤ 0.14 %, 360 ≤ 0.03 %; chrome-parity 0 deltas; header contract chrome-compare (published) PASS.
Full-page pixel is the archetype units' (no page content in C0). Frozen with foundation-freeze.mjs.
Font licensing alert raised (stardust/eds-conversion-log.md, fonts/LICENSING.md).

## rollout C-deliver — foundation unit (2026-12-01)

A-inventory (9 pages, 5 templates), B-block (7 blocks), B2-dynamic (8 rows confirmed). C0: styles/, Unity fonts self-hosted (licensing alert recorded), header/footer blocks, nav/footer docs EN/ES/portal published live. Gates on preview: chrome bands ≤0.14 % (1440) / 0.03 % (360), chrome-parity 0, header contract 0 errors. Foundation frozen (23 files).

## rollout C-deliver — archetype unit navex-portal (2026-12-01)

`/` (index) live; blocks portal-intro, portal-forms (native forms posting to the source endpoints). gate-all row on preview: 1440 0.05 % Δh0, 360 0 % Δh0, PASS; crops ≤ 0.08 %; chrome parity 0. One h1 deviation (second form title h2), clearSession() not reproduced.

## rollout C-deliver — archetype unit hotline-home (2026-12-01)

/domain/media/en/gui/51294/ live; blocks hotline-banner, bottom-logo (shared encoder, `start` variant for compliance). gate-all row on preview: 1440 0.07 % Δh0, 360 0.24 % Δh0, PASS; crops ≤ 0.01 %; chrome parity in tolerance. Source robots noindex not carried (sitemap); redirect row pending for D-site.

## rollout C-deliver — archetype unit report-options (2026-12-01)

/domain/media/en/gui/51294/report live; block report-cards (bottom-logo reused). gate-all on preview: 1440 0.01 %, 360 0.02 %, Δh0, PASS (round 2; round 1 5.83 % fixed with source padding). units.json eds selector added for report-cards.

## rollout C-deliver — archetype unit faq (2026-12-01)

/domain/media/en/gui/51294/faq live; block faq (accordion verified on preview), bottom-logo reused. gate-all on preview 1440 0.01 % / 360 0.02 %, Δh0, PASS; chrome parity 0. Second source h1 authored as h2 (one-h1 rule); delivery-lint one-cta-per-p on the source disclaimer logged as false positive.

## rollout C-deliver — archetype unit compliance-tools (2026-12-01)

/domain/media/en/gui/51294/compliance live; block compliance-tiles, bottom-logo `start` variant (ethics mark). gate-all on preview 1440 0 % / 360 0.21 %, Δh0, PASS (round 2; main padding fix). All 5 archetypes now done; clusters (ES siblings) follow.

## rollout C-deliver — cluster unit hotline-home (2026-12-01)

/domain/media/es/gui/51294/ live (sibling tier, archetype encoder reused). gate-all on preview 1440 0.07 % / 360 0.24 %, Δh0, PASS; crops 0.00 %. Variance probe: only title wrap from longer Spanish strings, no variant.

## rollout C-deliver — cluster unit report-options (2026-12-01)

/domain/media/es/gui/51294/report live (sibling tier). gate-all on preview 1440 0.01 % / 360 0.02 %, Δh0, PASS; crops 0.00 %. Variance: CTA pill wider from the longer Spanish label, no variant. redirects.tsv started.

## rollout C-deliver — cluster unit faq (2026-12-01)

/domain/media/es/gui/51294/faq live (sibling tier). gate-all on preview 1440 0.01 % / 360 0.02 %, Δh0, PASS; crops 0.00 %; chrome parity 0; accordion probe pass. Variance: taller card from longer Spanish text, no variant.

## rollout C-deliver — cluster unit compliance-tools (2026-12-01)

/domain/media/es/gui/51294/compliance live (sibling tier). gate-all on preview 1440 0 % / 360 0.19 %, Δh0, PASS; crops 0.00 %. All 9 pages deployed and published; C-final (gate-all on the live host) next.

## rollout C-deliver — C-final (2026-12-01)

Foundation-freeze check unchanged (23 files); no foundation requests queued. gate-all on the live host: 1440 9/9 PASS (max 2.81 % es compliance, 2.46 % en compliance), 360 9/9 PASS (max 0.24 %), wide 2560 9/9 (max 1.4 %); all Δh 0. The compliance pair's live residual is a stale edge copy of compliance-tiles.css (pre-padding-fix; preview 0 %); admin code+cache purge answered 200 but the edge still HITs until max-age 7200 lapses (~03:25Z) — re-gate the compliance pair at 1440 after that. update-coverage --gate 1440+360: 9/9, 0 flips.

## rollout D-site — sitemap served 9 = assembled 9 (2026-12-01)

redirects.tsv (8 `.html` → extensionless rows + /domain/en/default_reporter.asp → /) PUT as /redirects.json, previewed + published; faq.html answers 301. `/` 200 on preview and live. Chrome documents carry Robots noindex (served sitemap has no extras).

## rollout D2-dynamic — parity 12/12 on the live host (2026-12-01)

stardust/dynamics/parity.json: 9 features, 12 checks (dom-count + no-page-errors on 9 pages), all PASS. Portal forms stay `interim` (owner to confirm source endpoints); submissions not replayed against production endpoints. D3 multilingual: not needed — the ES pages were delivered as template siblings.

## rollout E-full-site — 9/9 verified (2026-12-01)

verify.mjs on the live host: 9/9 verified after adding no-slash → slash redirect rows for the two folder-index pages (/domain/media/{en,es}/gui/51294 → …/), sheet re-published (11 rows). Render covered by gate-all 1440/360/wide 9/9 PASS; no autoplay/carousel restoreAtDelivery entries.

## rollout E2-link-audit — 8/8 internal 200, out-of-scope targets absolute (2026-12-01)

localize-links --check PASS; internal hrefs 8/8 200 on live; scope-extension targets stay absolute (decision in direction.md).

## F-optimize — health 100/100, 0 open findings (2026-12-01)

optimize.mjs on live: P1 0 · P2 0 · P3 0; 14 P2 source-parity items (shared title, no meta description, no JSON-LD — as on the source), informational.

## G-aem — nothing to fix (2026-12-01)

autofix-aem dry run: 0 candidates.

## H-report — 9/9 delivered (2026-12-01)

Pages 9/9 live and verified (5 templates, 7 blocks + header/footer); gates 1440 9/9, 360 9/9, wide 9/9; optimize 100/100, 0 open findings; dynamics parity 12/12; redirects 11 rows; sitemap 9 = 9. To deliver: nothing. Owner items: portal form endpoints stay on secure.ethicspoint.com (interim, as dispositioned); Unity font licensing alert (eds-conversion-log).

## I-dashboard — written (2026-12-01)

stardust/rollout/dashboard/: 9 identified · 9 prototyped · 9 deployed · 9 optimised.

## replica handoff — complete (2026-12-01)

done-check complete, 0 gaps. 9/9 pages live on main--e13aac51--aemcoder.aem.live, all gates PASS at 1440/360 (+ wide report). Follow-up only: re-gate the compliance pair at 1440 on live once the edge copy of compliance-tiles.css expires (~03:25Z) — preview shows 0 %.
