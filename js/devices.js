const keySize = 40;

const keyboardRows = [
  [
    { name: 'Esc' }, { gap: 1 }, { name: 'F1' }, { name: 'F2' }, { name: 'F3' },
    { name: 'F4' }, { gap: 0.5 }, { name: 'F5' }, { name: 'F6' }, { name: 'F7' },
    { name: 'F8' }, { gap: 0.5 }, { name: 'F9' }, { name: 'F10' }, { name: 'F11' },
    { name: 'F12' }, { gap: 0.25 }, { name: 'PrtSc' }, { name: 'ScrLk' }, { name: 'Pause' }
  ],
  [
    { name: '`' }, { name: '1' }, { name: '2' }, { name: '3' }, { name: '4' },
    { name: '5' }, { name: '6' }, { name: '7' }, { name: '8' }, { name: '9' },
    { name: '0' }, { name: '-' }, { name: '=' }, { name: 'Backspace', width: 2 }, { gap: 0.25 },
    { name: 'Insert' }, { name: 'Home' }, { name: 'PgUp' }, { gap: 0.25 }, { name: 'Num Lock' },
    { name: 'Num /' }, { name: 'Num *' }, { name: 'Num -' }
  ],
  [
    { name: 'Tab', width: 1.5 }, { name: 'Q' }, { name: 'W' }, { name: 'E' }, { name: 'R' },
    { name: 'T' }, { name: 'Y' }, { name: 'U' }, { name: 'I' }, { name: 'O' },
    { name: 'P' }, { name: '[' }, { name: ']' }, { name: '\\', width: 1.5 }, { gap: 0.25 },
    { name: 'Delete' }, { name: 'End' }, { name: 'PgDn' }, { gap: 0.25 }, { name: 'Num 7' },
    { name: 'Num 8' }, { name: 'Num 9' }, { name: 'Num +', height: 2 }
  ],
  [
    { name: 'Caps', width: 1.75 }, { name: 'A' }, { name: 'S' }, { name: 'D' }, { name: 'F' },
    { name: 'G' }, { name: 'H' }, { name: 'J' }, { name: 'K' }, { name: 'L' },
    { name: ';' }, { name: "'" }, { name: 'Enter', width: 2.25 }, { gap: 3.5 }, { name: 'Num 4' },
    { name: 'Num 5' }, { name: 'Num 6' }
  ],
  [
    { name: 'Shift', width: 2.25 }, { name: 'Z' }, { name: 'X' }, { name: 'C' }, { name: 'V' },
    { name: 'B' }, { name: 'N' }, { name: 'M' }, { name: ',' }, { name: '.' },
    { name: '/' }, { name: 'Right Shift', width: 2.75 }, { gap: 1.25 }, { name: 'Up' }, { gap: 1.25 },
    { name: 'Num 1' }, { name: 'Num 2' }, { name: 'Num 3' }, { name: 'Num Enter', height: 2 }
  ],
  [
    { name: 'Ctrl', width: 1.25 }, { name: 'Win', width: 1.25 }, { name: 'Alt', width: 1.25 }, { name: 'Space', width: 6.25 }, { name: 'Right Alt', width: 1.25 },
    { name: 'Right Win', width: 1.25 }, { name: 'Menu', width: 1.25 }, { name: 'Right Ctrl', width: 1.25 }, { gap: 0.25 }, { name: 'Left' },
    { name: 'Down' }, { name: 'Right' }, { gap: 0.25 }, { name: 'Num 0', width: 2 }, { name: 'Num .' }
  ]
];

const shortKeyNames = {
  'Up': '↑',
  'Down': '↓',
  'Left': '←',
  'Right': '→',
  'Backspace': 'Back',
  'Insert': 'Ins',
  'Delete': 'Del',
  'Right Shift': 'Shift',
  'Right Ctrl': 'Ctrl',
  'Right Alt': 'Alt',
  'Right Win': 'Win',
  'Num Lock': 'Num',
  'Num Enter': 'Ent'
};

const otherKeyNames = {
  'up arrow': 'up',
  'arrow up': 'up',
  'down arrow': 'down',
  'arrow down': 'down',
  'left arrow': 'left',
  'arrow left': 'left',
  'right arrow': 'right',
  'arrow right': 'right',
  'spacebar': 'space',
  'left shift': 'shift',
  'left ctrl': 'ctrl',
  'left alt': 'alt',
  'caps lock': 'caps',
  'page up': 'pgup',
  'page down': 'pgdn',
  'return': 'enter',
  'escape': 'esc',
  'numlock': 'num lock'
};

function fixKeyName(key) {
  let name = String(key).trim().toLowerCase();
  if (otherKeyNames[name]) {
    return otherKeyNames[name];
  }
  if (name.startsWith('numpad')) {
    name = 'num ' + name.replace('numpad', '').trim();
  } else if (name.startsWith('num') && !name.startsWith('num ')) {
    name = 'num ' + name.replace('num', '');
  }
  return name;
}

function fixButtonName(button) {
  const name = String(button).trim().toLowerCase();
  if (name === 'left' || name === 'm1') {
    return 'left click';
  }
  if (name === 'right' || name === 'm2') {
    return 'right click';
  }
  if (name === 'middle' || name === 'm3' || name === 'scroll wheel') {
    return 'middle click';
  }
  return name;
}

function getKeyText(name) {
  if (shortKeyNames[name]) {
    return shortKeyNames[name];
  }
  return name.replace('Num ', '');
}

function drawKey(x, y, width, height, text, isPressed) {
  let className = 'key';
  if (isPressed) {
    className = 'key pressed';
  }

  let html = '<g class="' + className + '">';
  html += '<rect x="' + (x + 2) + '" y="' + (y + 2) + '" width="' + (width - 4) + '" height="' + (height - 4) + '" rx="3"/>';
  html += '<text x="' + (x + width / 2) + '" y="' + (y + height / 2 + 4) + '">' + cleanText(text) + '</text>';
  html += '</g>';
  return html;
}

function drawKeyboard(keys) {
  const pressedKeys = [];
  for (let i = 0; i < keys.length; i++) {
    pressedKeys.push(fixKeyName(keys[i]));
  }

  let html = '<svg class="input-picture keyboard-picture" viewBox="-8 -8 916 266" role="img" aria-label="Keyboard">';

  for (let i = 0; i < keyboardRows.length; i++) {
    const row = keyboardRows[i];
    let x = 0;
    let y = i * keySize;
    if (i > 0) {
      y = y + 10;
    }

    for (let j = 0; j < row.length; j++) {
      const key = row[j];
      if (key.gap) {
        x = x + key.gap * keySize;
        continue;
      }

      let width = keySize;
      let height = keySize;
      if (key.width) {
        width = key.width * keySize;
      }
      if (key.height) {
        height = key.height * keySize;
      }

      const isPressed = pressedKeys.includes(key.name.toLowerCase());
      html += drawKey(x, y, width, height, getKeyText(key.name), isPressed);
      x = x + width;
    }
  }

  html += '</svg>';
  return html;
}

function drawKeypad(keys, keyCount) {
  const pressedKeys = [];
  let count = 3;
  if (Number(keyCount) > 0) {
    count = Number(keyCount);
  }

  for (let i = 0; i < keys.length; i++) {
    const number = Number(String(keys[i]).replace(/[^0-9]/g, ''));
    pressedKeys.push(number);
    if (number > count) {
      count = number;
    }
  }

  const width = count * keySize + 16;
  let html = '<svg class="input-picture" style="width:' + width + 'px" viewBox="-8 -8 ' + width + ' 56" role="img" aria-label="Keypad">';
  for (let number = 1; number <= count; number++) {
    html += drawKey((number - 1) * keySize, 0, keySize, keySize, number, pressedKeys.includes(number));
  }
  html += '</svg>';
  return html;
}

function drawMouse(buttons) {
  let leftClass = 'key';
  let rightClass = 'key';
  let middleClass = 'key';

  for (let i = 0; i < buttons.length; i++) {
    const button = fixButtonName(buttons[i]);
    if (button === 'left click') {
      leftClass = 'key pressed';
    }
    if (button === 'right click') {
      rightClass = 'key pressed';
    }
    if (button === 'middle click') {
      middleClass = 'key pressed';
    }
  }

  let html = '<svg class="input-picture" style="width:130px" viewBox="0 0 130 196" role="img" aria-label="Mouse">';
  html += '<g class="key"><path d="M15 84v46a50 50 0 0 0 100 0V84z"/></g>';
  html += '<g class="' + leftClass + '"><path d="M63 10a48 48 0 0 0-48 48v22h48z"/></g>';
  html += '<g class="' + rightClass + '"><path d="M67 10a48 48 0 0 1 48 48v22H67z"/></g>';
  html += '<g class="' + middleClass + '"><rect x="58" y="30" width="14" height="32" rx="7"/></g>';
  html += '</svg>';
  return html;
}

function drawInput(input) {
  const keys = getKeys(input);
  if (keys.length === 0) {
    return '';
  }
  if (input.device === 'keyboard') {
    return drawKeyboard(keys);
  }
  if (input.device === 'keypad') {
    return drawKeypad(keys, input.keyCount);
  }
  if (input.device === 'mouse') {
    return drawMouse(keys);
  }
  return '';
}
