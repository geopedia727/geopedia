const UNIT = 40;

const KEY_ROWS = [
  ['Esc', null, 'F1', 'F2', 'F3', 'F4', [null, 0.5], 'F5', 'F6', 'F7', 'F8', [null, 0.5], 'F9', 'F10', 'F11', 'F12', [null, 0.25], 'PrtSc', 'ScrLk', 'Pause'],
  ['`', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', ['Backspace', 2], [null, 0.25], 'Insert', 'Home', 'PgUp', [null, 0.25], 'Num Lock', 'Num /', 'Num *', 'Num -'],
  [['Tab', 1.5], 'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '[', ']', ['\\', 1.5], [null, 0.25], 'Delete', 'End', 'PgDn', [null, 0.25], 'Num 7', 'Num 8', 'Num 9', ['Num +', 1, 2]],
  [['Caps', 1.75], 'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';', "'", ['Enter', 2.25], [null, 3.5], 'Num 4', 'Num 5', 'Num 6'],
  [['Shift', 2.25], 'Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', '/', ['Right Shift', 2.75], [null, 1.25], 'Up', [null, 1.25], 'Num 1', 'Num 2', 'Num 3', ['Num Enter', 1, 2]],
  [['Ctrl', 1.25], ['Win', 1.25], ['Alt', 1.25], ['Space', 6.25], ['Right Alt', 1.25], ['Right Win', 1.25], ['Menu', 1.25], ['Right Ctrl', 1.25], [null, 0.25], 'Left', 'Down', 'Right', [null, 0.25], ['Num 0', 2], 'Num .']
];

const KEY_CAPS = {
  'Up': '↑', 'Down': '↓', 'Left': '←', 'Right': '→',
  'Backspace': 'Back', 'Insert': 'Ins', 'Delete': 'Del',
  'Right Shift': 'Shift', 'Right Ctrl': 'Ctrl', 'Right Alt': 'Alt', 'Right Win': 'Win',
  'Num Enter': 'Ent'
};

const KEY_ALIASES = {
  'up arrow': 'up', 'arrow up': 'up', 'down arrow': 'down', 'arrow down': 'down',
  'left arrow': 'left', 'arrow left': 'left', 'right arrow': 'right', 'arrow right': 'right',
  'spacebar': 'space', 'left shift': 'shift', 'left ctrl': 'ctrl', 'left alt': 'alt',
  'caps lock': 'caps', 'page up': 'pgup', 'page down': 'pgdn', 'return': 'enter', 'escape': 'esc',
  'numlock': 'num lock'
};

const BUTTON_ALIASES = {
  'm1': 'left click', 'left': 'left click', 'm2': 'right click', 'right': 'right click',
  'm3': 'middle click', 'middle': 'middle click', 'scroll wheel': 'middle click'
};

function keyName(key) {
  const name = String(key).trim().toLowerCase().replace(/^num(?:pad)? ?(?=[^l]|lock)/, 'num ');
  return KEY_ALIASES[name] || name;
}

function drawKey(x, y, width, height, text, used) {
  return `<g class="key${used ? ' used' : ''}">` +
    `<rect x="${x + 2}" y="${y + 2}" width="${width - 4}" height="${height - 4}" rx="3"/>` +
    `<text x="${x + width / 2}" y="${y + height / 2 + 4}">${escapeHtml(text)}</text></g>`;
}

function drawKeyboard(keys) {
  const used = keys.map(keyName);
  let svg = '';
  KEY_ROWS.forEach((row, index) => {
    const y = index * UNIT + (index ? 10 : 0);
    let x = 0;
    row.forEach(key => {
      const [name, width = 1, height = 1] = Array.isArray(key) ? key : [key];
      if (name) {
        const cap = KEY_CAPS[name] || name.replace(/^Num (?!Lock)/, '').replace('Num Lock', 'Num');
        svg += drawKey(x * UNIT, y, width * UNIT, height * UNIT, cap, used.includes(name.toLowerCase()));
      }
      x += width;
    });
  });
  return `<svg class="input-image input-image-keyboard" viewBox="-8 -8 ${22.5 * UNIT + 16} ${6 * UNIT + 26}" role="img" aria-label="Keyboard">${svg}</svg>`;
}

function drawKeypad(keys, keyCount) {
  const used = keys.map(key => Number(String(key).replace(/\D/g, '')));
  const count = Math.max(Number(keyCount) || 3, ...used);
  const width = count * UNIT + 16;
  let svg = '';
  for (let i = 0; i < count; i++) {
    svg += drawKey(i * UNIT, 0, UNIT, UNIT, String(i + 1), used.includes(i + 1));
  }
  return `<svg class="input-image" style="width:${width}px" viewBox="-8 -8 ${width} ${UNIT + 16}" role="img" aria-label="Keypad">${svg}</svg>`;
}

function drawMouse(buttons) {
  const used = buttons.map(button => {
    const name = String(button).trim().toLowerCase();
    return BUTTON_ALIASES[name] || name;
  });
  const cls = name => used.includes(name) ? 'key used' : 'key';
  return `<svg class="input-image" style="width:130px" viewBox="0 0 130 196" role="img" aria-label="Mouse">
<g class="key"><path d="M15 84v46a50 50 0 0 0 100 0V84z"/></g>
<g class="${cls('left click')}"><path d="M63 10a48 48 0 0 0-48 48v22h48z"/></g>
<g class="${cls('right click')}"><path d="M67 10a48 48 0 0 1 48 48v22H67z"/></g>
<g class="${cls('middle click')} wheel"><rect x="58" y="30" width="14" height="32" rx="7"/></g>
</svg>`;
}

function drawDevice(input, keys) {
  if (!keys.length) return '';
  if (input.device === 'keyboard') return drawKeyboard(keys);
  if (input.device === 'keypad') return drawKeypad(keys, input.keyCount);
  if (input.device === 'mouse') return drawMouse(keys);
  return '';
}
