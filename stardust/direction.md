---
_provenance:
  writtenBy: stardust:replica
  writtenAt: 2026-11-30T23:41:16Z
  againstInput: https://secure.ethicspoint.com/
  readArtifacts:
    - stardust/current/PRODUCT.md
    - stardust/current/DESIGN.md
    - stardust/current/DESIGN.json
---

# Direction — preserve mode (same-design migration)

Mode: PRESERVE. The target spec is the captured current state of https://secure.ethicspoint.com/,
promoted verbatim (no direct invocation, no creative decisions).

Promoted: current/PRODUCT.md → PRODUCT.md · current/DESIGN.md → DESIGN.md ·
current/DESIGN.json → DESIGN.json (at 2026-11-30T23:41:16Z).

Permitted deltas: ONLY the entries of stardust/replica/inconsistency-register.md
(1 entry — R-01 portal narrow-width overflow).

Fidelity: ia verbatim · design verbatim · content verbatim.

## Hands-off activation

2026-11-30T23:41:16Z — run invoked with `--hands-off` (state.json.handsOff: true). Interactive gates auto-resolve; quality gates unchanged.

Named assumptions:
- Scope: the 9 pages of stardust/.labs/site-plan.json (runner-fixed); no volume cap applies beyond it.
- First page first: not used — this is a fixed 9-page scope, not a full-site run; all five archetypes run through Phases 3–4 in one track.
- Gate widths: desktop,mobile → 1440,360 (run.json "breakpoints").
- No target breakpoints: the source's own breakpoints (1024/768/480 max-width) are kept.
- Register: no audit requested → empty register (hands-off adopts none). cap-probe's per-template container divergence (1000 / 1400 / 850) is recreated per template as captured, not normalised.
- Publish decision: publish (runner-made); see stardust/eds-conversion-log.md.

## E2 link audit decision (2026-12-01, hands-off)

Internal links: 8 distinct root-relative hrefs across the 9 pages and 6 chrome documents, all 200 on the live host. Every other target is outside the run's fixed 9-page scope (SCOPE EXTENSION, not a capture gap): the 23 language-chooser targets `/domain/<lang>/report_custom.asp`, the report flows (`report_company.asp`, `login_reporter.asp`, `phone.html`, …) and external hosts (TRUSTe, NAVEX) — all stay absolute to their source host (`localize-links --check`: 0 localizable left). No locale root was captured, so none is delivered.
