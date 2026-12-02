/*
 * Hotline banner — the hotline home's action tiles ("Report a Concern", "Follow Up", …).
 * Decode tier: reconstructive (repeat group). One row per tile:
 *   - an image: the tile icon (at the tile's left edge, hidden on hover)
 *   - one paragraph holding the tile link; inside the link, the BOLD run is the tile title
 *     and the text after it is the roll-over text shown instead of the title on hover:
 *     <p><a href="…"><strong>Report a Concern</strong> Click here to file a report …</a></p>
 *   (delivered, the pipeline unwraps a lone <p>: the cell itself then holds the link)
 * Card-as-link: the tile is the link (href read from the authored anchor, which is then
 * unwrapped — its nodes stay in the authored paragraph). Authored nodes are MOVED, never
 * rebuilt; the roll-over wrapper only regroups the text nodes that follow the title.
 */

const TEXT = 'h1, h2, h3, h4, h5, h6, p';

function rollOver(para, title) {
  const roll = document.createElement('span');
  roll.className = 'roll-text';
  let node = title.nextSibling;
  while (node) {
    const next = node.nextSibling;
    roll.append(node);
    node = next;
  }
  if (roll.textContent.trim()) para.append(roll);
}

function buildTile(row) {
  const media = row.querySelector('picture') || row.querySelector('img');
  const link = row.querySelector('a[href]');
  // the delivered page drops the <p> of a single-paragraph cell: the cell then hosts the text
  const para = link?.closest(TEXT) || link?.parentElement
    || [...row.querySelectorAll(TEXT)].find((el) => el.textContent.trim());

  const tile = document.createElement(link ? 'a' : 'div');
  tile.className = 'tile';
  if (link) {
    tile.href = link.getAttribute('href');
    if (link.target) tile.target = link.target;
    if (link.rel) tile.rel = link.rel;
    link.replaceWith(...link.childNodes); // card-as-link: the authored text stays in place
  }

  if (media) {
    const icon = document.createElement('div');
    icon.className = 'tile-icon';
    icon.append(media);
    tile.append(icon);
  }
  if (para) {
    const title = para.querySelector('strong, b');
    if (para.tagName === 'DIV') para.classList.add('tile-text');
    if (title && title.parentElement === para) rollOver(para, title);
    tile.append(para);
  }
  // leftovers pass: any further authored text joins the tile after the title paragraph
  [...row.querySelectorAll(TEXT)].forEach((el) => {
    if (el !== para && !el.closest('.tile') && el.textContent.trim()) tile.append(el);
  });
  return tile;
}

/**
 * @param {Element} block the hotline-banner block
 */
export default function decorate(block) {
  if (block.querySelector(':scope > .contain')) return; // re-entrant
  const contain = document.createElement('div');
  contain.className = 'contain';
  const buttons = document.createElement('div');
  buttons.className = 'buttons';
  [...block.querySelectorAll(':scope > div')].forEach((row) => {
    buttons.append(buildTile(row));
    row.remove();
  });
  contain.append(buttons);
  block.classList.add('fill');
  block.append(contain);
}
