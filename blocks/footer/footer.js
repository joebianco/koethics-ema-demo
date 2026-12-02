import { loadFragment } from '../fragment/fragment.js';
import { chromeDocPath } from '../../scripts/scripts.js';

/*
 * Footer — template-slotted chrome; authored nodes are MOVED into the prototype's DOM.
 *
 * Hotline footer document (/footer, /<lang>/footer), two sections:
 *   1. the attention notice (one paragraph)
 *   2. the NAVEX line: the NAVEX logo image, the copyright paragraph, the links paragraph
 * Portal footer document (/portal/footer), one section:
 *   the NAVEX logo image link, the links paragraph, the copyright paragraph and the TRUSTe
 *   seal link (its validation URL; the seal image is the vendor's own, loaded from its host
 *   as on the source — dynamic-features row t-truste-seal, embed-passthrough).
 */

const el = (tag, attrs = {}, ...children) => {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  node.append(...children);
  return node;
};

/** Wraps each link with the separator text after it, as the source's per-link spans. */
function spanLinks(line) {
  [...line.querySelectorAll(':scope > a')].forEach((a) => {
    const span = document.createElement('span');
    const sep = a.nextSibling?.nodeType === Node.TEXT_NODE ? a.nextSibling : null;
    a.before(span);
    span.append(a);
    if (sep) span.append(sep);
  });
  return line;
}

const moveChildren = (from, to) => {
  if (from) to.append(...from.childNodes);
  return to;
};

/** Paragraphs that hold no image — the text lines of a section. */
const textParas = (sec) => [...(sec?.querySelectorAll('p') || [])]
  .filter((p) => !p.querySelector('picture, img'));

function buildHotline(fragment) {
  const [noticeSec, navexSec] = fragment.querySelectorAll(':scope > .section');
  const root = el('div', { class: 'site-footer fill' });

  const notice = noticeSec?.querySelector('p');
  if (notice) {
    // the source keeps the space after "Attention:" inside the bold run
    const strong = notice.querySelector('strong');
    const next = strong?.nextSibling;
    if (next?.nodeType === Node.TEXT_NODE && /^\s/.test(next.textContent)) {
      next.textContent = next.textContent.replace(/^\s+/, '');
      strong.append(' ');
    }
    notice.className = 'contain ep-attention';
    notice.id = 'ep-attention';
    root.append(notice);
  }

  const [copyright, links] = textParas(navexSec);
  const logo = navexSec?.querySelector('picture, img');
  const row = el(
    'tr',
    {},
    el('th', {}, el('div', {}, ...(logo ? [logo] : []))),
    el(
      'td',
      {},
      moveChildren(copyright, el('div', { class: 'line1' })),
      spanLinks(moveChildren(links, el('div', { class: 'line2' }))),
    ),
  );
  const table = el('table', { role: 'presentation' }, el('tbody', {}, row));
  root.append(el('div', { id: 'ep-navex-footer' }, table));
  return root;
}

function sealImage(href) {
  let rid = '';
  try {
    rid = new URL(href).searchParams.get('rid') || '';
  } catch {
    return null;
  }
  if (!/^[0-9a-f-]+$/i.test(rid)) return null;
  const img = el('img', {
    src: `https://privacy-policy.truste.com/privacy-seal/seal?rid=${rid}`,
    width: '104',
    height: '33',
    loading: 'lazy',
  });
  return img;
}

function buildPortal(fragment) {
  const sec = fragment.querySelector(':scope > .section');
  const root = el('div', { class: 'portal-footer' });
  const inner = el('div', { class: 'portal-footer-inner' });

  const paras = textParas(sec);
  const logoLink = sec?.querySelector('a:has(picture, img)');
  if (logoLink) {
    logoLink.classList.add('portal-footer-logo');
    logoLink.target = '_blank';
    inner.append(el('div', { class: 'portal-footer-img' }, logoLink));
  }

  const sealPara = paras.find((p) => p.querySelector('a[href*="truste.com"]'));
  const [links, copyright] = paras.filter((p) => p !== sealPara);
  const text = moveChildren(links, el('div', { class: 'portal-footer-text' }));
  // the source's trailing spacing after the last link (the pipeline trims authored &nbsp;)
  text.append(' \u00a0\u00a0\u00a0\u00a0 ');
  text.querySelectorAll('a').forEach((a) => { a.target = '_blank'; });
  text.append(moveChildren(copyright, el('div', { class: 'portal-footer-copyright' })));
  // the source's inter-element whitespace between the three inline-block cells
  inner.append(' ', text, ' ');

  const sealLink = sealPara?.querySelector('a');
  const img = sealLink && sealImage(sealLink.href);
  if (img) {
    img.alt = sealLink.textContent.trim();
    sealLink.textContent = '';
    sealLink.append(img);
    sealLink.target = '_blank';
    inner.append(el(
      'div',
      { class: 'portal-footer-img' },
      el('div', { class: 'portal-footer-seal' }, sealLink),
    ));
  }

  root.append(inner);
  return root;
}

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  const fragment = await loadFragment(chromeDocPath('footer'));
  block.textContent = '';
  if (!fragment) return;
  const portal = document.body.classList.contains('navex-portal');
  block.append(portal ? buildPortal(fragment) : buildHotline(fragment));
}
