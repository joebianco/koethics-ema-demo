<!-- stardust provenance: skill=stardust:dynamics · phase=plan draft · 2026-12-01T00:25:23.256Z · input stardust/current/_dynamics.json (5 pages, 4 findings) · target probe https://main--e13aac51--aemcoder.aem.page · reconciled against stardust/migrated -->
# Dynamic features — draft inventory (curate into `stardust/dynamic-features.md`)

One row per detected finding. Merge duplicates, drop noise, keep every axis honest. Columns: disposition = what we do · target = the delivery form (widget where no authored rows remain) · reproducibility = what it needs · status = where it stands (reference/triage.md).

| # | id | class | feature | pages | disposition | target | reproducibility | status | pattern | decision needed | notes |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | a-first-party-api-post-ocena-seize-anot-abouths-why-the-bell | A | first-party API POST /ocena-Seize-anot-abouths-Why-The-Bell-Treath-any | 5/5 (reach 9/9) | data-fed | block | needs-business-decision | pending | off-origin-data | which tier for the target host; consumer on the migrated pages? | **dead on target (404)** |
| 2 | f-form-companyform-origin-domain-en-report-company-asp-1-fie | F | form "companyform" → origin /domain/en/report_company.asp (1 fields) | 1/5 | rebuild-native | block | needs-backend | delivered-by-capture | forms | production endpoint; interim capture ships now | output already carries "command" |
| 3 | f-form-loginform-origin-domain-en-login-reporter-asp-2-field | F | form "LoginForm" → origin /domain/en/login_reporter.asp (2 fields) | 1/5 | rebuild-native | block | needs-backend | pending | forms | production endpoint; interim capture ships now |  |
| 4 | t-unknown-third-party-host-privacy-policy-truste-com | T | unknown third-party host privacy-policy.truste.com | 1/5 | embed-passthrough | embed | needs-business-decision | delivered-by-capture | consent-gated-tags | which tags run on the new host; property ids | output already carries "privacy-policy.truste.com" |

## Triage

- **Ships autonomously (reproducibility `self`):** 0 row(s) — none.
- **One owner decision batch:** 2 row(s) — which tier for the target host; consumer on the migrated pages? · production endpoint; interim capture ships now.
- **Already delivered by the capture pipeline:** 2 row(s) — no work.
- **Host-bound on the target:** 1 of 1 probed API paths — the off-origin data work.

## Phases

- **forms** — 2
- **off-origin data** — 1
- **tags** — 1
