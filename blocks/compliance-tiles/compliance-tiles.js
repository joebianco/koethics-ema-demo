/*
 * Compliance tiles — the compliance tools page's red-bordered tool cards, two per row.
 * Decode tier: reconstructive (repeat group). One row per tile:
 *   - an image: the tile icon (above the title)
 *   - one paragraph holding the tile link; inside the link, the BOLD run is the tile title
 *     and the text after it is the roll-over text shown instead of the title on hover:
 *     <p><a href="…"><strong>Disclosures and Approvals</strong> Make disclosures …</a></p>
 *   (delivered, the pipeline unwraps a lone <p>: the cell itself then holds the link)
 * The authored anchor stays the link (the source tile is a box holding one link); authored
 * nodes are MOVED, never rebuilt; the roll-over wrapper only regroups the text nodes that
 * follow the title inside the link. Tiles are grouped two per row (the source's rows).
 */

const TEXT = 'h1, h2, h3, h4, h5, h6, p';
const PER_ROW = 2;

function rollOver(link, title) {
  const roll = document.createElement('span');
  roll.className = 'roll-text';
  let node = title.nextSibling;
  while (node) {
    const next = node.nextSibling;
    roll.append(node);
    node = next;
  }
  if (roll.textContent.trim()) link.append(roll);
}

function buildTile(row) {
  const media = row.querySelector('picture') || row.querySelector('img');
  const link = row.querySelector('a[href]');
  const para = link?.closest(TEXT) || link?.parentElement
    || [...row.querySelectorAll(TEXT)].find((el) => el.textContent.trim());

  const tile = document.createElement('div');
  tile.className = 'tile';

  if (media) {
    const icon = document.createElement('div');
    icon.className = 'tile-icon';
    icon.append(media);
    tile.append(icon);
  }
  if (para) {
    if (para.tagName === 'DIV') para.classList.add('tile-text');
    const title = link?.querySelector('strong, b');
    if (title && title.parentElement === link) rollOver(link, title);
    tile.append(para);
  }
  // leftovers pass: any further authored text joins the tile after the link paragraph
  [...row.querySelectorAll(TEXT)].forEach((el) => {
    if (el !== para && !el.closest('.tile') && el.textContent.trim()) tile.append(el);
  });
  return tile;
}

/**
 * @param {Element} block the compliance-tiles block
 */
export default function decorate(block) {
  if (block.querySelector(':scope > .tiles-row')) return; // re-entrant
  const rows = [...block.querySelectorAll(':scope > div')];
  let group;
  rows.forEach((row, i) => {
    if (i % PER_ROW === 0) {
      group = document.createElement('div');
      group.className = 'tiles-row';
      block.append(group);
    }
    group.append(buildTile(row));
    row.remove();
  });
}
