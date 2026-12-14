// A compact profile and clickable contact links for each terminal pane.
import { el, sp, attr, SITE, USER, HOST } from './base.js';
import { P } from './state.js';
import { christmasTree } from './tree.js';

export function fastfetch() {
  const ff = el('div', 'ff'), info = el('div', 'ff-info');
  const line = (...parts) => {
    const row = el('div', 'l');
    row.append(...parts);
    info.append(row);
  };

  const host = USER + '@' + HOST;
  line(sp('u', host));
  line('-'.repeat(host.length));
  for (const value of SITE.fetch) line(value);
  line();
  for (const [label, text, href] of SITE.contacts) {
    const link = attr(el('a', '', text), { href });
    if (href.startsWith('https:')) attr(link, { target: '_blank', rel: 'noopener noreferrer' });
    line(sp('k', label.padEnd(10)), link);
  }

  info.append(attr(el('div', 'palette'), { 'aria-hidden': 'true' }));
  ff.append(christmasTree(), info);
  P.out.append(ff);
}

export function clear() { P.out.textContent = ''; }
