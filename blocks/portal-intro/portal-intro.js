/**
 * Portal intro — the tagline and the reporting instructions under the portal forms
 * (stardust/prototypes/index-proposed.html .portal-intro).
 *
 * Authored rows, classified by content (never by position):
 *   a row holding a single paragraph and no list  → the tagline
 *   any other row (paragraphs, an ordered list…) → the instructions
 * Decode tier: template-slotted; authored nodes are MOVED into the wrappers.
 */

/**
 * @param {HTMLElement} block
 */
export default function decorate(block) {
  if (block.querySelector(':scope > .portal-intro-tagline, :scope > .instructions')) return;
  const tagline = document.createElement('div');
  tagline.className = 'portal-intro-tagline';
  const instructions = document.createElement('div');
  instructions.className = 'instructions';

  [...block.children].forEach((row) => {
    const cells = [...row.children];
    const nodes = cells.flatMap((cell) => [...cell.childNodes]);
    const elements = nodes.filter((n) => n.nodeType === Node.ELEMENT_NODE);
    const isTagline = !tagline.hasChildNodes()
      && elements.length === 1
      && elements[0].tagName === 'P';
    (isTagline ? tagline : instructions).append(...nodes);
  });

  block.replaceChildren(...[tagline, instructions].filter((n) => n.hasChildNodes()));
}
