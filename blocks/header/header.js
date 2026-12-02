import { loadFragment } from '../fragment/fragment.js';
import { chromeDocPath } from '../../scripts/scripts.js';

/*
 * Header — template-slotted chrome. The authored nav document's nodes are MOVED into the
 * prototype's DOM (stardust/prototypes/*-proposed.html), never rebuilt from text.
 *
 * Hotline nav document (/nav, /<lang>/nav), three sections:
 *   1. brand  — one link (the logo; its text stays as the accessible label)
 *   2. links  — one list; a plain item is a nav link, an item with a nested list is the
 *               "Ask a Question" flyout (its label, then its links)
 *   3. tools  — the language chooser: a heading, then one list of language links
 * Portal nav document (/portal/nav), two sections:
 *   1. brand  — the logo image link
 *   2. languages — the globe image, then one list of language links (shown in columns of 23)
 *
 * Behaviour (stardust/chrome/header-contract.json): the hamburger toggles the link list at
 * narrow widths; the globe opens a full-screen language dialog closed by its ✖ button,
 * Escape or a backdrop click; "Ask a Question" opens on hover and keyboard focus.
 */

const el = (tag, attrs = {}, ...children) => {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  node.append(...children);
  return node;
};

const sectionsOf = (fragment) => [...fragment.querySelectorAll(':scope > .section')];

/** Child list items of a list, with the pipeline's <p> wrapper around a trigger unwrapped. */
function itemsOf(list) {
  return [...(list?.children || [])].filter((li) => li.tagName === 'LI');
}

/** The direct link of a list item (`li > a` authored, `li > p > a` delivered). */
function itemLink(li) {
  return li.querySelector(':scope > a, :scope > p > a');
}

/** Moves the label of a flyout item (text before its nested list) into a <p>. */
function itemLabel(li) {
  const p = li.querySelector(':scope > p');
  if (p) return p;
  const label = document.createElement('p');
  [...li.childNodes].forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) label.append(node);
  });
  return label;
}

function wireDialog(modal, opener) {
  const closer = modal.querySelector('.close-modal');
  const close = () => {
    if (!modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    opener.setAttribute('aria-expanded', 'false');
    opener.focus();
  };
  opener.addEventListener('click', () => {
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    opener.setAttribute('aria-expanded', 'true');
    closer.focus();
  });
  closer.addEventListener('click', close);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
}

/** Moves the page's strapline (first section, style `speak`) into the header band. */
function takeStrapline(root) {
  const section = document.querySelector('main > .section.speak');
  const h1 = section?.querySelector('h1');
  if (!h1) return;
  h1.classList.add('speak', 'top', 'center');
  root.append(h1);
  section.remove();
}

function buildHotline(fragment) {
  const [brandSec, linksSec, toolsSec] = sectionsOf(fragment);
  const root = el('div', { class: 'site-header fill' });
  const navBg = el('div', { class: 'fill', id: 'nav-bg' });

  const logo = brandSec?.querySelector('a');
  if (logo) {
    logo.className = 'logo contain';
    logo.title = logo.title || logo.textContent.trim();
    logo.target = '_blank';
    logo.rel = 'noopener';
    const label = el('span', { class: 'logo-label' });
    label.append(...logo.childNodes);
    logo.append(label);
    navBg.append(logo);
  }

  const links = el('div', { class: 'nav-links', id: 'nav-links' });
  itemsOf(linksSec?.querySelector('ul')).forEach((li) => {
    const nested = li.querySelector(':scope > ul');
    if (!nested) {
      const a = itemLink(li);
      if (a) links.append(a);
      return;
    }
    const flyout = el('span', { id: 'ep-resources' });
    itemsOf(nested).forEach((sub) => {
      const a = itemLink(sub);
      if (a) flyout.append(a);
    });
    links.append(el('div', { class: 'resources', tabindex: '0' }, itemLabel(li), flyout));
  });

  const title = toolsSec?.querySelector('h1, h2, h3, h4, h5, h6, p');
  if (title) {
    const heading = title.tagName === 'H2' ? title : el('h2', {}, ...title.childNodes);
    heading.id = 'ep-lang-title';
    const drop = el(
      'div',
      { id: 'ep-lang-drop' },
      el('button', {
        class: 'close-modal', type: 'button', 'aria-label': 'close language selection',
      }, '✖'),
      heading,
    );
    itemsOf(toolsSec.querySelector('ul')).forEach((li) => {
      const a = itemLink(li);
      if (!a) return;
      const code = a.pathname.match(/^\/domain\/([^/]+)\//);
      if (code) a.classList.add(code[1].toLowerCase());
      drop.append(a);
    });
    const modal = el('div', {
      id: 'ep-lang-modal', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'ep-lang-title', 'aria-hidden': 'true',
    }, drop);
    const opener = el('button', {
      id: 'ep-lang-button',
      type: 'button',
      'aria-labelledby': 'ep-lang-title',
      'aria-haspopup': 'dialog',
      'aria-expanded': 'false',
      'aria-controls': 'ep-lang-modal',
    }, el('span', { id: 'ep-lang-globe' }), '\u00a0 ', el('span', { class: 'lang-blue' }, '\u00a0'));
    links.append(el(
      'div',
      { class: 'ep-lang-container contain' },
      el('div', { class: 'contain', id: 'ep-lang' }, opener, modal),
    ));
    wireDialog(modal, opener);
  }

  const burger = el(
    'button',
    {
      class: 'hamburger', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'nav-links',
    },
    el('span', { class: 'line' }),
    el('span', { class: 'line' }),
    el('span', { class: 'line' }),
  );
  burger.addEventListener('click', () => {
    const on = links.classList.toggle('active');
    burger.setAttribute('aria-expanded', on ? 'true' : 'false');
  });

  // off-site nav and flyout links open a new window, as on the source
  links.querySelectorAll(':scope > a, #ep-resources a').forEach((a) => {
    if (a.hostname === window.location.hostname) return;
    a.target = '_blank';
    a.rel = 'noopener';
  });

  navBg.append(el('nav', { class: 'contain' }, burger, links));
  root.append(navBg, document.createElement('hr'));
  takeStrapline(root);
  return root;
}

function buildPortal(fragment) {
  const [brandSec, langSec] = sectionsOf(fragment);
  const root = el('div', { class: 'portal-header' });

  const item = el('li', { class: 'lang-picker-item', tabindex: '0' });
  const flags = langSec?.querySelector('picture, img');
  if (flags) item.append(el('span', { class: 'lang-picker-flags' }, flags));
  const menu = el('div', { class: 'lang-menu' });
  const langs = itemsOf(langSec?.querySelector('ul'));
  for (let i = 0; i < langs.length; i += 23) {
    menu.append(el('ul', { class: 'lang-menu-col' }, ...langs.slice(i, i + 23)));
  }
  item.append(menu);
  root.append(el(
    'nav',
    { class: 'portal-topnav', 'aria-label': 'Language' },
    el('div', { class: 'langselect' }, el('ul', { class: 'lang-picker' }, item)),
  ));

  const brand = el('div', { class: 'portal-brandbar' });
  const logo = brandSec?.querySelector('a');
  if (logo) {
    logo.classList.add('portal-brandbar-logo');
    brand.append(logo);
  }
  root.append(brand);
  return root;
}

/**
 * loads and decorates the header
 * @param {Element} block The header block element
 */
export default async function decorate(block) {
  const fragment = await loadFragment(chromeDocPath('nav'));
  block.textContent = '';
  if (!fragment) return;
  const portal = document.body.classList.contains('navex-portal');
  block.append(portal ? buildPortal(fragment) : buildHotline(fragment));
}
