# Dynamic features — secure.ethicspoint.com (replica, 9 pages)

<!-- stardust provenance: skill=stardust:dynamics · phase=triage (curated) · 2026-11-30 · input stardust/dynamics/dynamic-features.generated-plan.md + stardust/chrome/header-contract*.json + source CSS/HTML read -->

## Listings contract

none — no listing, search or index-fed blocks on any page in scope.

## Features

| # | id | feature | class | reach | disposition | target | reproducibility | status | pattern | decision / owner | evidence |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | f-form-companyform | portal "File a New Report" organisation search (CompanyName → POST /domain/en/report_company.asp) | F | 1/9 (root) | rebuild-native | block | needs-backend | interim | forms | production endpoint: the EthicsPoint service stays on secure.ethicspoint.com — interim posts to the absolute source endpoint (named assumption) | _dynamics.json; index.html form#companyform |
| 2 | f-form-loginform | portal "Follow-up on an Existing Report" (Report Key + Password → POST /domain/en/login_reporter.asp) | F | 1/9 (root) | rebuild-native | block | needs-backend | interim | forms | session-bound credentials: UI rebuilt, submission goes to the absolute source endpoint (no capture on the new host) — owner to confirm | _dynamics.json; index.html form#LoginForm |
| 3 | t-truste-seal | TRUSTe privacy seal image link (privacy-policy.truste.com) | T | 1/9 (root) | embed-passthrough | embed | self | interim | consent-gated-tags | none — a static seal image + link, no script | portal footer img |
| 4 | chrome-ask-a-question | header "Ask a Question" hover flyout (2 links) | M | 8/9 | rebuild-native | runtime | self | pending | chrome | — | ciCLIENT.css .resources:hover #epResources |
| 5 | chrome-language-modal | header globe → full-screen language chooser (23 links to /domain/<lang>/report_custom.asp) | M | 8/9 | rebuild-native | runtime | self | pending | chrome | links stay absolute to the source (pages outside the plan) | index.html #epLangModal; ciCommon3.js |
| 6 | chrome-hamburger | mobile nav hamburger toggles .nav-links.active (≤1024px) | M | 8/9 | rebuild-native | runtime | self | pending | chrome | — | ciCLIENT.css @media (max-width:1024px) |
| 7 | faq-accordion | FAQ question rows expand/collapse answer (+ / x) | M | 2/9 (faq en/es) | rebuild-native | block | self | pending | modal-loader | — | ciCLIENT.css .faq .expand-button-* |
| 8 | tile-roll-text | action/compliance tiles swap title → roll-text on hover | M | 4/9 | rebuild-native | block | self | pending | chrome | — | ciCLIENT.css .buttons a:hover |

Noise dropped (not features): first-party POST `/ocena-Seize-…` and `/domain/rb_bf86045ali` (edge bot-management and RUM beacons injected by the origin's CDN/APM), `/_Incapsula_Resource` (edge challenge script). They carry no page behaviour and have no consumer on the migrated pages.

## Decision batch

One message to the owner (hands-off: recorded, interim ships, named assumptions):
1. **Portal forms (rows 1–2):** the EthicsPoint report and follow-up services remain hosted by NAVEX. Assumption: the rebuilt forms submit to `https://secure.ethicspoint.com/domain/en/report_company.asp` and `…/login_reporter.asp` as today. Confirm, or name a different production endpoint.
2. **TRUSTe seal (row 3):** kept as the same image link.

## Register (decided-out)

| feature | reason | production statement |
|---|---|---|
| — | — | — |

## Verification (rollout B2, 2026-12-01)

Re-detected from state (`dynamics-detect.mjs --from-state --reach`) and re-planned against the target
(`dynamics-plan.mjs --target-origin https://main--e13aac51--aemcoder.aem.page --migrated stardust/migrated --chrome`):
the same 4 findings as the triage input (edge beacon = noise, companyform, LoginForm, TRUSTe) — no new rows; all 8 rows stand.
