// Starts the terminal (registers the shell's commands, opens the plain shell, logs in to tmux); imports every terminal module so browsers without modulepreload fetch them in one round.
import { root, SITE, el, scr, lightq, onMQ } from './base.js';
import { setP, setPlain } from './state.js';
import { HOMEN, mountHome } from './fs.js';
import { mountProbe, measure, viewport, themeGet, themeChanged, fontsReady } from './metrics.js';
import { renderPrompt } from './output.js';
import { refresh } from './screen.js';
import { tick } from './status.js';
import { CMDS, done } from './shell.js';
import { mkPane, draw } from './pane.js';
import { login } from './tmux.js';
import { listen } from './input.js';
import { startSnow } from './snow.js';
import { FILE_COMMANDS } from './file-commands.js';
import { SYSTEM_COMMANDS } from './system-commands.js';
import './bindings.js';
import './tree.js';
import './novig.js';
import './tmux-commands.js';
import './view.js';

export function boot() {
  if (!SITE.fs) { root.classList.remove('js'); return; }
  Object.assign(CMDS, FILE_COMMANDS, SYSTEM_COMMANDS);
  mountHome();
  mountProbe();
  listen();
  startSnow();
  let rz = 0;
  const resized = () => { if (!rz) rz = requestAnimationFrame(() => { rz = 0; viewport(); measure(); refresh(); }); };
  addEventListener('resize', resized);
  if (window.visualViewport) { visualViewport.addEventListener('resize', resized); visualViewport.addEventListener('scroll', resized); }
  onMQ(lightq, () => { if (themeGet() === 'auto') themeChanged(); });

  const plainWin = el('div', 'win'), plain = mkPane(HOMEN);
  setPlain(plain, plainWin);
  plain.el.classList.add('act'); plainWin.append(plain.el); scr.append(plainWin);
  setP(plain);
  renderPrompt(plain); draw(plain);
  viewport(); measure();
  plain.busy = true; plain.cmd.classList.add('busy');
  login().then(v => done(plain, v));
  themeChanged();
  tick();
  fontsReady.then(() => { measure(); refresh(); });
}
