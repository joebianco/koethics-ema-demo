# Inconsistency register — secure.ethicspoint.com replica

Everything not listed here is frozen; any design delta found by the gate is a defect, not an improvement.

## R-01 — Portal page overflows the viewport sideways on narrow screens

- **Evidence:** source-spec / gate overflow assert at 360 on https://secure.ethicspoint.com/ (→ /domain/en/default_reporter.asp): fixed 850px `#page` column and no viewport meta, so the document scrolls 490px horizontally (stardust/replica/gates/index-360/, progress-navex-portal.json).
- **Finding:** a defect of the source at mobile widths — the page is wider than the viewport; the delivered platform always emits a viewport meta, so the source's whole-document sideways scroll cannot be reproduced as-is.
- **Minimal change:** below 850px the portal column sits in a wrapper (`.portal-scroller`) that scrolls horizontally instead of the document; pixels of the first viewport are unchanged; no other portal change.
- **Status:** applied
- **Where:** navex-portal (site root) at widths < 850px. Gate note: source-spec compare @360 lists the right-hand form's 6 nodes as outside the visible area — justified by this entry.
