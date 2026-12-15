// Small DOM helpers shared by the calculators. All text goes through
// textContent; only our own dictionary strings may use innerHTML.

export function h(tag, attrs = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'class') n.className = v;
    else if (k === 'text') n.textContent = v;
    else if (k.startsWith('on') && typeof v === 'function') n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat()) if (kid !== null && kid !== undefined && kid !== false) n.append(kid);
  return n;
}

/** Parse a user number: accepts a decimal comma, spaces and a trailing unit. NaN when empty. */
export function num(raw) {
  const s = String(raw ?? '').trim().replace(/\s+/g, '').replace(',', '.').replace(/[^\d.+\-eE]+$/, '');
  if (s === '') return NaN;
  const v = Number(s);
  return Number.isFinite(v) ? v : NaN;
}

/** Format a number for the UI language with a number of decimals. */
export function fmtn(v, lang, digits = 1) {
  if (!Number.isFinite(v)) return '–';
  return new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', { maximumFractionDigits: digits, minimumFractionDigits: 0 }).format(v);
}

/**
 * Print one element as a clean sheet: a title, the element (every <details>
 * opened, interactive controls removed) and the numbered source list. The page
 * is hidden by a print-only stylesheet; clean-up runs on afterprint.
 */
export function printNode({ title, subtitle = '', node, sources = [] }) {
  const area = document.createElement('div');
  area.className = 'print-area';
  area.append(h('header', { class: 'print-head' },
    h('h1', { text: title }),
    subtitle ? h('p', { class: 'print-sub', text: subtitle }) : null));

  const clone = node.cloneNode(true);
  clone.querySelectorAll('details').forEach((d) => { d.open = true; });
  // Sort buttons carry their column title: keep the title, drop the control.
  clone.querySelectorAll('button.gm-sort, button.bt-sort').forEach((b) => {
    b.replaceWith(document.createTextNode(b.textContent.replace(/\s*[▲▼]\s*$/, '').trim()));
  });
  clone.querySelectorAll('button, input, select, .gm-controls, .bt-controls, .gm-toolbar, .bt-toolbar, .gm-actions, .bt-actions, .gm-print, .bt-print, .gm-view, .bt-view').forEach((el) => el.remove());
  area.append(clone);

  if (sources.length) {
    area.append(h('section', { class: 'print-sources' },
      h('h2', { text: 'Sources' }),
      h('ol', {}, ...sources.map((s) => h('li', {},
        `${s.text} `,
        h('a', { href: s.url, rel: 'noopener' }, s.url.replace(/^https?:\/\//, '').replace(/\/$/, '')))))));
  }

  document.body.append(area);
  document.body.classList.add('is-printing');
  let cleaned = false;
  const clean = () => {
    if (cleaned) return;
    cleaned = true;
    document.body.classList.remove('is-printing');
    area.remove();
    window.removeEventListener('afterprint', clean);
  };
  window.addEventListener('afterprint', clean);
  window.print();
  // Some browsers do not fire afterprint (or block the dialog); do not leave
  // the print layer in the page forever.
  setTimeout(clean, 60000);
}

/** Numbered citations for one page. sources: [{id, text, url}] in page order. */
export function citer(sources) {
  const index = new Map(sources.map((s, i) => [s.id, i + 1]));
  const cite = (...ids) => ids.map((id) => {
    const i = index.get(id);
    if (!i) throw new Error(`unknown source ${id}`);
    return h('a', { class: 'src', href: `#src-${id}`, 'aria-label': `source ${i}` }, `[${i}]`);
  });
  const list = () => h('ol', {}, ...sources.map((s) => h('li', { id: `src-${s.id}` }, `${s.text} `,
    h('a', { href: s.url, rel: 'noopener', target: '_blank' }, s.url.replace(/^https?:\/\//, '').replace(/\/$/, '')))));
  return { cite, list };
}
