/*
 * Report cards — the report-options page's two white cards ("Report a Concern Online",
 * "Report a Concern by Phone"), each with a red pill CTA.
 * Decode tier: reconstructive (repeat group). One row per card, classified by content:
 *   - a heading: the card title
 *   - paragraphs: the card text
 *   - a paragraph holding only a link: the CTA (moved as its <p> into the red pill)
 * Authored nodes are MOVED into the card, never rebuilt. The line break between the text
 * and the pill is presentational (the source's <br>).
 */

const HEADING = 'h1, h2, h3, h4, h5, h6';

const isCta = (el) => {
  const link = el.querySelector('a[href]');
  return !!link && el.textContent.trim() === link.textContent.trim();
};

function buildCard(row) {
  const card = document.createElement('div');
  card.className = 'report-card';
  const pills = [];
  // the delivered page may unwrap a lone link paragraph: a bare <a> in the cell is a CTA too
  [...row.querySelectorAll(':scope > div > *, :scope > div > a')].forEach((el) => {
    if (el.matches('a[href]') || (el.tagName === 'P' && isCta(el))) pills.push(el);
    else if (el.matches(HEADING) || el.textContent.trim() || el.querySelector('img')) {
      card.append(el);
    }
  });
  if (pills.length) {
    card.append(document.createElement('br'));
    pills.forEach((el) => {
      const pill = document.createElement('span');
      pill.className = 'red';
      pill.append(el);
      card.append(pill);
    });
  }
  return card;
}

/**
 * @param {Element} block the report-cards block
 */
export default function decorate(block) {
  if (block.querySelector(':scope > .report-cards-row')) return; // re-entrant
  const flex = document.createElement('div');
  flex.className = 'report-cards-row';
  [...block.querySelectorAll(':scope > div')].forEach((row) => {
    flex.append(buildCard(row));
    row.remove();
  });
  block.append(flex);
}
