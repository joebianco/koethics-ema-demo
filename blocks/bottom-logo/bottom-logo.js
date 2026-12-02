/*
 * Bottom logo — the hotline sign-off above the footer: a brand mark in a row
 * (.bottom-logo-row) and the rainbow rule (hr.rainbow) under it.
 * Shared by every hotline template (home, FAQ, compliance tools, report options).
 *
 * Content: one cell holding the logo image (an editorial image, authored with its alt).
 * Variants: default — the mark sits at the end of the row (right; left on ar/ur);
 *           `start` — the mark sits at the start of the row (the compliance tools page's
 *           "Ethics & Compliance" mark, taller box).
 * The image is MOVED into the mark box; the empty box and the rule are presentational.
 */

const div = (cls) => {
  const node = document.createElement('div');
  node.className = cls;
  return node;
};

/**
 * @param {Element} block the bottom-logo block
 */
export default function decorate(block) {
  if (block.querySelector(':scope > .bottom-logo-row')) return; // re-entrant
  const media = block.querySelector('picture') || block.querySelector('img');
  const container = div('bottom-logo-row');
  const mark = div('bottom-logo-mark');
  if (media) mark.append(media);
  const empty = div('bottom-logo-empty');
  if (block.classList.contains('start')) container.append(mark, empty);
  else container.append(empty, mark);

  const rule = document.createElement('hr');
  rule.className = 'rainbow';
  block.replaceChildren(container, rule);
}
