// Character cell size, the client area in cells, the colour theme and the terminal font.
import { D, root, el, sp, attr, term, scr, lightq } from './base.js';

export const cell = { w: 8, h: 20 };
const probe = sp('', '0'.repeat(64)), probeBox = attr(el('div', 'probe'), { 'aria-hidden': 'true' });
export function mountProbe() { probeBox.append(probe); term.append(probeBox); }
export function measure() {
  const w = probe.getBoundingClientRect().width / 64, cs = getComputedStyle(scr);
  if (w > 0) cell.w = w;
  cell.h = parseFloat(cs.lineHeight) || cell.h;
}

export let GW = 80, GH = 24;
export function viewport() {
  const v = window.visualViewport;
  if (!v || v.scale > 1.01) return;
  term.style.height = v.height + 'px'; term.style.top = v.offsetTop + 'px';
}
export function grid() {
  const r = scr.getBoundingClientRect();
  GW = Math.max(1, Math.floor(r.width / cell.w + 0.01));
  GH = Math.max(1, Math.floor(r.height / cell.h + 0.01));
}

// Default to Gruvbox Dark. The theme command can still follow the OS.
let theme = root.getAttribute('data-theme') || 'dark';
export const themeGet = () => theme;
export const themeEff = () => theme === 'auto' ? (lightq.matches ? 'light' : 'dark') : theme;
export function themeChanged() {
  root.setAttribute('data-theme', themeEff());
  D.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue('--bg').trim();
}
export function setTheme(t) {
  theme = t;
  try { localStorage.setItem('theme', t); } catch (e) {}
  themeChanged();
}

export const fontsReady = D.fonts && D.fonts.load
  ? D.fonts.load('400 16px "Iosevka Term"').catch(() => {})
  : Promise.resolve();
