// A static tree drawn on the same character grid as the terminal.
import { el, sp, attr } from './base.js';

const tree = String.raw`             \ | /
            -- * --
              /^\
             / * \
            /o .~.\
           /_~___O_\
           / o  *  \
         ./* .~.   o\.
        / .~  O ~. *  \
       /_~__o____*~____\
        / *   .~.   O \
      ./  .~.   *~.  o \.
     / o~   *  o   ~.   *\
    /_~___O______*___~____\
     /  *   .~o~.   o    \
   ./ o  .~  *   ~.     * \.
  / * .~   o    O  ~.   o   \
/__~___*____o____*__~___O_____\
              |#|
             _|#|_`;

export function christmasTree() {
  const logo = attr(el('pre', 'ff-logo'), { role: 'img', 'aria-label': 'Christmas tree' });
  const colors = { o: 'red', O: 'blue', '*': 'gold', '~': 'gold', '|': 'trunk', '#': 'trunk' };
  const rows = tree.split('\n');
  logo.append(sp('gold', rows.slice(0, 2).join('\n') + '\n'));
  for (const part of rows.slice(2).join('\n').split(/([oO*~|#])/)) {
    logo.append(colors[part] ? sp(colors[part], part) : part);
  }
  return logo;
}
