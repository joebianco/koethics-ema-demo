/**
 * Portal forms — the NAVEX portal's two native forms (stardust/dynamic-features.md rows 1–2,
 * rebuild-native, interim: they post to the EthicsPoint service on secure.ethicspoint.com).
 *
 * Authored: one row per form, one cell each —
 *   heading (h1 / h2)  the form title
 *   paragraphs         one per field, in order: the field's label
 *   link paragraph     the submit control; its href is the form action, its text the label
 * The action URL picks the backend contract (field names, hidden inputs) from FORMS below;
 * a row whose link matches no known action keeps its content and renders no form.
 *
 * Decode tier: template-slotted — the prototype's form DOM (stardust/prototypes/
 * index-proposed.html) as empty containers, the authored heading, label paragraphs and the
 * submit paragraph MOVED into them. The submit link itself is the submit control (it calls
 * requestSubmit with the form's hidden named submitter, so the posted fields match the source).
 */

const FORMS = {
  'report_company.asp': {
    id: 'companyform',
    fields: [{ name: 'CompanyName', type: 'text' }],
    spacer: true,
    submitter: 'submit',
    hidden: [['command', 'submit']],
  },
  'login_reporter.asp': {
    id: 'LoginForm',
    fields: [
      { name: 'username', type: 'text', autocomplete: 'off' },
      {
        name: 'password', type: 'password', maxlength: '80', autocomplete: 'off', spellcheck: 'false',
      },
    ],
    spacer: false,
    submitter: 'submit3',
    hidden: [
      ['RedirectToDefaultReporter', 'yes'],
      ['TimeZoneOffset', String(new Date().getTimezoneOffset() / 60), 'timeZoneOffset'],
      ['BrowserConfiguredLanguage', navigator.language || 'en-US', 'browserConfiguredLanguage'],
      ['Language', 'en'],
      ['PageType', ''],
    ],
  },
};

const el = (tag, attrs = {}, ...children) => {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  node.append(...children);
  return node;
};

const formFor = (href) => {
  try {
    const file = new URL(href, window.location).pathname.split('/').pop();
    return FORMS[file] || null;
  } catch {
    return null;
  }
};

const row = (...children) => el('div', { class: 'form-grid-row' }, ...children);

function buildForm(cell, side) {
  const heading = cell.querySelector('h1, h2, h3, h4, h5, h6');
  const paragraphs = [...cell.querySelectorAll('p')];
  const submitP = paragraphs.find((p) => p.querySelector('a[href]'));
  const link = submitP?.querySelector('a[href]');
  const spec = link ? formFor(link.href) : null;

  const formBox = el('div', { class: `portal-form portal-form-${side}` });
  if (heading) formBox.append(heading);
  if (!spec) {
    formBox.append(...[...cell.childNodes]);
    return formBox;
  }

  const labels = paragraphs.filter((p) => p !== submitP);
  const form = el('form', {
    class: 'form-grid',
    action: link.href,
    method: 'post',
    name: spec.id,
    id: spec.id,
  });
  const hidden = spec.hidden.map(([name, value, id]) => el('input', {
    type: 'hidden', name, value, ...(id ? { id } : {}),
  }));

  spec.fields.forEach((field, i) => {
    const { name, type, ...rest } = field;
    const label = labels[i];
    const cellBox = el('div', { class: 'form-grid-cell' });
    if (i === 0) cellBox.append(...hidden);
    const input = el('input', {
      type, name, id: name, class: 'form-field', size: '30', value: '', ...rest,
    });
    if (label) {
      label.id = label.id || `${spec.id}-${name}-label`;
      input.setAttribute('aria-labelledby', label.id);
      cellBox.append(label);
    }
    cellBox.append(input);
    form.append(row(cellBox));
  });
  // leftovers: label paragraphs beyond the backend's fields stay visible above the form
  labels.slice(spec.fields.length).forEach((p) => formBox.append(p));

  if (spec.spacer) {
    form.append(el('div', { class: 'form-grid-row form-grid-row-spacer' }, el('div', { class: 'form-grid-cell' })));
  }
  const submitter = el('input', {
    type: 'submit', name: spec.submitter, value: link.textContent, class: 'form-submitter', tabindex: '-1', 'aria-hidden': 'true',
  });
  link.classList.add('submit-button');
  link.setAttribute('role', 'button');
  link.addEventListener('click', (e) => {
    e.preventDefault();
    form.requestSubmit(submitter);
  });
  form.append(row(el('div', { class: 'form-grid-cell submit-container' }, submitP, submitter)));

  formBox.append(el('div', { class: 'form-container' }, form));
  return formBox;
}

/**
 * @param {HTMLElement} block
 */
export default function decorate(block) {
  if (block.querySelector(':scope > .portal-forms-cell')) return;
  const cells = [...block.children].map((r) => r.querySelector(':scope > div') || r);
  const built = cells.map((cell, i) => {
    const side = i === 0 ? 'left' : 'right';
    return el('div', { class: `portal-forms-cell portal-forms-cell-${side}` }, buildForm(cell, side));
  });
  block.replaceChildren(...built);
}
