---
name: EthicsPoint — The Coca-Cola Company
description: Speak Up. Your Voice Matters. (descriptive snapshot of the live hotline site)
colors:
  coke-red: "#f40000"
  black: "#000000"
  white: "#ffffff"
  ink: "#333333"
  ink-soft: "#414042"
  divider: "#d2d2d7"
  grey: "#808080"
  pill-grey: "#f1f1f1"
  navex-orange: "#f57c20"
  navex-blue: "#003863"
typography:
  heading:
    fontFamily: "UnityBold, sans-serif"
    fontSize: "24px"
    fontWeight: 700
  heading-index:
    fontFamily: "UnityBold, sans-serif"
    fontSize: "20px"
    fontWeight: 700
  nav:
    fontFamily: "UnityRegular, sans-serif"
    fontSize: "15px"
    fontWeight: 600
  body:
    fontFamily: "UnityRegular, sans-serif"
    fontSize: "16px"
    fontWeight: 400
  footer:
    fontFamily: "UnityRegular, sans-serif"
    fontSize: "12px"
    fontWeight: 400
  portal:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "12px"
    fontWeight: 400
rounded:
  card: "20px"
  pill: "50px"
  button: "5px"
spacing:
  card: "20px"
  container: "1000px"
components:
  action-tile:
    backgroundColor: "{colors.black}"
    textColor: "{colors.white}"
    rounded: "{rounded.card}"
    height: "100px"
    padding: "15px 15px 15px 100px"
  card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.black}"
    rounded: "{rounded.card}"
    padding: "{spacing.card}"
  cta-red:
    backgroundColor: "{colors.coke-red}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "10px 80px"
  site-header:
    backgroundColor: "{colors.black}"
    textColor: "{colors.white}"
  site-footer:
    backgroundColor: "{colors.black}"
    textColor: "{colors.white}"
---

# EthicsPoint — The Coca-Cola Company (current state)

## Overview

A small hosted ethics-hotline site in The Coca-Cola Company's brand: black header and footer bands framing a full-bleed photograph (a Coca-Cola pour, `background.jpeg`) or a soft pastel gradient (`gradient.jpg`, compliance page). Content sits in white rounded cards or black rounded action tiles inside a fixed 1000px column. A rainbow gradient rule sits above the footer. The site root is a different product: the generic NAVEX EthicsPoint portal (grey page, orange accents, Arial).

## Colors

Coca-Cola red `#f40000` is the single accent (CTA pills, compliance-tile borders, language accent). Black `#000` carries header, footer and action tiles; white cards carry dark text `#000`/`#333`. FAQ rows divide on `#d2d2d7`. The portal uses NAVEX orange `#f57c20` and navy `#003863`.

## Typography

Unity (proprietary Coca-Cola face, self-hosted TTF): UnityBold for headings (24px; 20px on the home page), UnityRegular for nav (15px/600, 13px in Spanish), body 16px and footer 12px. The portal page uses Arial/Helvetica 12px.

## Layout

Fixed `.contain` column 1000px centred; header and footer `.fill` bands span full width with `min-width: 1000px`. Source breakpoints: `max-width: 1024px` (container 90 %, nav collapses behind a hamburger, tiles full width), `768px` and `480px` (type steps down). The home banner keeps `min-height: 100vh`.

## Elevation & Depth

Flat. The only shadow is the "Ask a Question" flyout (`0 4px 6px rgba(0,0,0,.1)`); the portal uses inset bevel shadows on its form boxes.

## Shapes

20px radius on cards and tiles, 50px pills for red/grey CTAs, 5px on form buttons, 3px red border on compliance tiles.

## Components

- Site header: logo (white Coca-Cola wordmark SVG), nav links Home · Code of Business Conduct · Privacy Policy · FAQs · Ask a Question (hover flyout), language globe (full-screen chooser modal); centred strapline "Speak Up. Your Voice Matters."
- Action tiles (home): three black rounded tiles with outline icons; on hover the title swaps for a roll-text description.
- Report cards: two white cards with heading, sentence and red pill CTA.
- Compliance tiles: four white cards with red border, icon and title; hover shows roll-text.
- FAQ accordion: white card with rows divided by hairlines, `+`/`x` toggles.
- Footer: Attention notice, copyright line left, legal links right; rainbow rule above.

## Do's and Don'ts

- Do keep the photo background and black chrome exactly as captured.
- Don't introduce new colours beyond the red/black/white set on the Coca-Cola pages.
