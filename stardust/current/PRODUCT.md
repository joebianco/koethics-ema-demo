<!-- stardust:provenance writtenBy=stardust:extract writtenAt=2026-11-30T23:45:00Z readArtifacts=stardust/current/pages/*.json,stardust/current/_brand-extraction.json -->
# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Employees, contractors and third parties of The Coca-Cola Company who want to raise an ethics or compliance concern, follow up on a concern they filed, or (employees only) reach internal compliance tools. A second audience reaches the generic NAVEX EthicsPoint portal at the site root (`/` → `/domain/en/default_reporter.asp`), which serves any NAVEX client organisation.

_provenance: inferred — from the captured copy ("Report a Concern", "Follow Up", "Compliance Tools (Employees Only)", the Attention footer notice).

## Product Purpose

A hosted ethics hotline intake site ("Speak Up. Your Voice Matters."): route people to online or phone reporting, to follow-up of a filed report, to FAQs about anonymity and retaliation, and to compliance tools (disclosures, GDAT, Securimate due diligence, CodeGPT). Offered in English and Spanish (and 20+ further languages via the language selector).

## Positioning

"This site is maintained by an independent third party for the purpose of gathering questions and concerns regarding The Coca-Cola Company's ethics and compliance program." — trust through independence and anonymity.

## Capabilities and Constraints

- Static information pages; the report intake, follow-up and compliance tools live on other hosts (NAVEX One intake app, Coca-Cola tools) and are linked out.
- The root portal page carries two POST forms (organisation search, report-key follow-up login) targeting EthicsPoint ASP endpoints.
- FAQ answers expand and collapse in place; "Ask a Question" reveals a flyout on hover; a globe opens a full-screen language chooser.

## Brand Commitments

- Register: `product` (a service/tool surface, not marketing).
- Personality: calm, reassuring, corporate; Coca-Cola brand red (#F40000), black chrome, Unity typeface, the signature bottle-pour photograph.
- Anti-references: nothing playful or salesy; no tracking-heavy marketing patterns.

## Evidence on Hand

- `stardust/current/pages/*.json|html` — 9 live captures (Playwright, 2026-11-30).
- `stardust/current/assets/screenshots/` — full-page screenshots.
- `stardust/current/assets/css/`, `fonts/`, `media/` — source stylesheets, Unity fonts, backgrounds and icons (`assets/_harvest.json`).
- `stardust/current/_computed-styles.json`, `_brand-extraction.json`, `_crawl-log.json`.
- `stardust/chrome/header-contract*.json` — recorded header behaviour.

## Product Principles

- Anonymity and safety first: every route says reports may be confidential and anonymous.
- Few, obvious choices: three large actions on the home page.

_provenance: inferred — from page copy.

## Accessibility & Inclusion

Bilingual pages (EN/ES) plus a 23-language selector with RTL (ar, ur) rules in the source CSS.
