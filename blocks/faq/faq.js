/*
 * FAQ — the hotline FAQ page's white card: a title and an accordion of questions.
 * Decode tier: reconstructive (repeat group), rows classified by content, never by index:
 *   - a row holding only a heading, before any question: the card title
 *     ("Frequently Asked Questions");
 *   - a question row: [the question heading | the answer — one or more paragraphs].
 *     A single cell is accepted too: its first heading is the question, the rest the answer.
 * Authored nodes stay in their cells (cells and rows are the wrappers); the block is the
 * card, the accordion state is presentational. Rows start collapsed; a question (click, or Enter /
 * Space when focused) toggles its answer and the + / x marker — the source ciCommon3.js
 * expand-button behaviour, without animation (none on the source).
 */

const HEADING = 'h1, h2, h3, h4, h5, h6';
let uid = 0;

const isEmpty = (el) => !el.textContent.trim() && !el.querySelector('img, picture');

function setOpen(item, question, answer, open) {
  item.classList.toggle('expand-opened', open);
  item.classList.toggle('expand-closed', !open);
  question.setAttribute('aria-expanded', open ? 'true' : 'false');
  answer.hidden = !open;
}

function buildItem(row, cells) {
  const qCell = cells[0];
  let aCell = cells[1];
  const heading = qCell.querySelector(HEADING);
  if (!aCell) {
    // one cell: the content after the question heading is the answer
    aCell = document.createElement('div');
    let node = heading.nextSibling;
    while (node) {
      const next = node.nextSibling;
      aCell.append(node);
      node = next;
    }
    row.append(aCell);
  }
  cells.slice(2).forEach((extra) => aCell.append(...extra.childNodes)); // leftovers
  cells.slice(2).forEach((extra) => extra.remove());

  row.className = 'faq-item';
  qCell.className = 'faq-question';
  aCell.className = 'faq-answer';
  // granularity of the source: several paragraphs sit in a padded box (div.expand-text),
  // a single paragraph is the answer itself; a cell the pipeline unwrapped holds bare text
  const blocks = [...aCell.children].filter((el) => !el.matches('a, strong, em, b, i, span, br'));
  if (blocks.length > 1 || aCell.querySelector(':scope > div')) aCell.classList.add('faq-answer-box');
  else if (!blocks.length) aCell.classList.add('faq-answer-text');

  uid += 1;
  aCell.id = aCell.id || `faq-a${uid}`;
  heading.tabIndex = 0;
  heading.setAttribute('aria-controls', aCell.id);
  setOpen(row, heading, aCell, false);

  const toggle = () => setOpen(row, heading, aCell, row.classList.contains('expand-closed'));
  heading.addEventListener('click', toggle);
  heading.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle();
    }
  });
}

/**
 * @param {Element} block the faq block
 */
export default function decorate(block) {
  if (block.querySelector(':scope > :is(.faq-head, .faq-item)')) return; // re-entrant
  let items = 0;

  [...block.children].forEach((row) => {
    const cells = [...row.children].filter((cell) => !isEmpty(cell));
    const first = cells[0];
    const heading = first?.querySelector(HEADING);
    if (!first) {
      row.remove();
      return;
    }
    const onlyHeading = cells.length === 1 && heading
      && [...first.childNodes].every((n) => n === heading || !n.textContent.trim());
    if (onlyHeading && !items) {
      row.className = 'faq-head';
      return;
    }
    if (heading) {
      buildItem(row, cells);
      items += 1;
    } else {
      row.className = 'faq-text'; // leftovers pass: authored text without a question
    }
  });
}
