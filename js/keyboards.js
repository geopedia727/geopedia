// I usually do not comment my code but this is the most miserable thing ever and i think im not gonna add special layouts for keyboards again like i did for the wooting it takes SO MUCH TIME

const keyboardLayouts = {
  'full': {
    name: 'Full size',
    width: 22.5,
    gapAfterFirstRow: true,
    rows: [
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
    ]
  },
  'tkl': {
    name: 'TKL',
    width: 18.25,
    gapAfterFirstRow: true,
    rows: [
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
        { name: 'Insert' }, { name: 'Home' }, { name: 'PgUp' }
      ],
      [
        { name: 'Tab', width: 1.5 }, { name: 'Q' }, { name: 'W' }, { name: 'E' }, { name: 'R' },
        { name: 'T' }, { name: 'Y' }, { name: 'U' }, { name: 'I' }, { name: 'O' },
        { name: 'P' }, { name: '[' }, { name: ']' }, { name: '\\', width: 1.5 }, { gap: 0.25 },
        { name: 'Delete' }, { name: 'End' }, { name: 'PgDn' }
      ],
      [
        { name: 'Caps', width: 1.75 }, { name: 'A' }, { name: 'S' }, { name: 'D' }, { name: 'F' },
        { name: 'G' }, { name: 'H' }, { name: 'J' }, { name: 'K' }, { name: 'L' },
        { name: ';' }, { name: "'" }, { name: 'Enter', width: 2.25 }
      ],
      [
        { name: 'Shift', width: 2.25 }, { name: 'Z' }, { name: 'X' }, { name: 'C' }, { name: 'V' },
        { name: 'B' }, { name: 'N' }, { name: 'M' }, { name: ',' }, { name: '.' },
        { name: '/' }, { name: 'Right Shift', width: 2.75 }, { gap: 1.25 }, { name: 'Up' }
      ],
      [
        { name: 'Ctrl', width: 1.25 }, { name: 'Win', width: 1.25 }, { name: 'Alt', width: 1.25 }, { name: 'Space', width: 6.25 }, { name: 'Right Alt', width: 1.25 },
        { name: 'Right Win', width: 1.25 }, { name: 'Menu', width: 1.25 }, { name: 'Right Ctrl', width: 1.25 }, { gap: 0.25 }, { name: 'Left' },
        { name: 'Down' }, { name: 'Right' }
      ]
    ]
  },
  '68': {
    name: '68%',
    width: 16,
    gapAfterFirstRow: false,
    rows: [
      [
        { name: 'Esc' }, { name: '1' }, { name: '2' }, { name: '3' }, { name: '4' },
        { name: '5' }, { name: '6' }, { name: '7' }, { name: '8' }, { name: '9' },
        { name: '0' }, { name: '-' }, { name: '=' }, { name: 'Backspace', width: 2 }, { name: 'Insert' }
      ],
      [
        { name: 'Tab', width: 1.5 }, { name: 'Q' }, { name: 'W' }, { name: 'E' }, { name: 'R' },
        { name: 'T' }, { name: 'Y' }, { name: 'U' }, { name: 'I' }, { name: 'O' },
        { name: 'P' }, { name: '[' }, { name: ']' }, { name: '\\', width: 1.5 }, { name: 'Delete' }
      ],
      [
        { name: 'Caps', width: 1.75 }, { name: 'A' }, { name: 'S' }, { name: 'D' }, { name: 'F' },
        { name: 'G' }, { name: 'H' }, { name: 'J' }, { name: 'K' }, { name: 'L' },
        { name: ';' }, { name: "'" }, { name: 'Enter', width: 2.25 }, { name: 'PgUp' }
      ],
      [
        { name: 'Shift', width: 2.25 }, { name: 'Z' }, { name: 'X' }, { name: 'C' }, { name: 'V' },
        { name: 'B' }, { name: 'N' }, { name: 'M' }, { name: ',' }, { name: '.' },
        { name: '/' }, { name: 'Right Shift', width: 1.75 }, { name: 'Up' }, { name: 'PgDn' }
      ],
      [
        { name: 'Ctrl', width: 1.25 }, { name: 'Win', width: 1.25 }, { name: 'Alt', width: 1.25 }, { name: 'Space', width: 6.25 }, { name: 'Right Alt' },
        { name: 'Fn' }, { name: 'Right Ctrl' }, { name: 'Left' }, { name: 'Down' }, { name: 'Right' }
      ]
    ]
  },
  '60': {
    name: '60%',
    width: 15,
    gapAfterFirstRow: false,
    rows: [
      [
        { name: 'Esc' }, { name: '1' }, { name: '2' }, { name: '3' }, { name: '4' },
        { name: '5' }, { name: '6' }, { name: '7' }, { name: '8' }, { name: '9' },
        { name: '0' }, { name: '-' }, { name: '=' }, { name: 'Backspace', width: 2 }
      ],
      [
        { name: 'Tab', width: 1.5 }, { name: 'Q' }, { name: 'W' }, { name: 'E' }, { name: 'R' },
        { name: 'T' }, { name: 'Y' }, { name: 'U' }, { name: 'I' }, { name: 'O' },
        { name: 'P' }, { name: '[' }, { name: ']' }, { name: '\\', width: 1.5 }
      ],
      [
        { name: 'Caps', width: 1.75 }, { name: 'A' }, { name: 'S' }, { name: 'D' }, { name: 'F' },
        { name: 'G' }, { name: 'H' }, { name: 'J' }, { name: 'K' }, { name: 'L' },
        { name: ';' }, { name: "'" }, { name: 'Enter', width: 2.25 }
      ],
      [
        { name: 'Shift', width: 2.25 }, { name: 'Z' }, { name: 'X' }, { name: 'C' }, { name: 'V' },
        { name: 'B' }, { name: 'N' }, { name: 'M' }, { name: ',' }, { name: '.' },
        { name: '/' }, { name: 'Right Shift', width: 2.75 }
      ],
      [
        { name: 'Ctrl', width: 1.25 }, { name: 'Win', width: 1.25 }, { name: 'Alt', width: 1.25 }, { name: 'Space', width: 6.25 }, { name: 'Right Alt', width: 1.25 },
        { name: 'Right Win', width: 1.25 }, { name: 'Menu', width: 1.25 }, { name: 'Right Ctrl', width: 1.25 }
      ]
    ]
  },
  'wooting80he': {
    name: 'Wooting 80HE',
    width: 17.25,
    gapAfterFirstRow: true,
    rows: [
      [
        { name: 'Esc' }, { gap: 0.25 }, { name: 'F1' }, { name: 'F2' }, { name: 'F3' },
        { name: 'F4' }, { gap: 0.25 }, { name: 'F5' }, { name: 'F6' }, { name: 'F7' },
        { name: 'F8' }, { gap: 0.25 }, { name: 'F9' }, { name: 'F10' }, { name: 'F11' },
        { name: 'F12' }, { gap: 0.25 }, { name: 'Mode' }, { gap: 0.25 }, { name: 'PrtSc' },
        { name: 'Pause' }
      ],
      [
        { name: '`' }, { name: '1' }, { name: '2' }, { name: '3' }, { name: '4' },
        { name: '5' }, { name: '6' }, { name: '7' }, { name: '8' }, { name: '9' },
        { name: '0' }, { name: '-' }, { name: '=' }, { name: 'Backspace', width: 2 }, { gap: 0.25 },
        { name: 'Insert' }, { name: 'PgUp' }
      ],
      [
        { name: 'Tab', width: 1.5 }, { name: 'Q' }, { name: 'W' }, { name: 'E' }, { name: 'R' },
        { name: 'T' }, { name: 'Y' }, { name: 'U' }, { name: 'I' }, { name: 'O' },
        { name: 'P' }, { name: '[' }, { name: ']' }, { name: '\\', width: 1.5 }, { gap: 0.25 },
        { name: 'Delete' }, { name: 'PgDn' }
      ],
      [
        { name: 'Caps', width: 1.75 }, { name: 'A' }, { name: 'S' }, { name: 'D' }, { name: 'F' },
        { name: 'G' }, { name: 'H' }, { name: 'J' }, { name: 'K' }, { name: 'L' },
        { name: ';' }, { name: "'" }, { name: 'Enter', width: 2.25 }
      ],
      [
        { name: 'Shift', width: 2.25 }, { name: 'Z' }, { name: 'X' }, { name: 'C' }, { name: 'V' },
        { name: 'B' }, { name: 'N' }, { name: 'M' }, { name: ',' }, { name: '.' },
        { name: '/' }, { name: 'Right Shift', width: 2.75 }, { gap: 0.25 }, { name: 'Up' }
      ],
      [
        { name: 'Ctrl', width: 1.25 }, { name: 'Win', width: 1.25 }, { name: 'Alt', width: 1.25 }, { name: 'Space', width: 6.25 }, { name: 'Right Alt', width: 1.25 },
        { name: 'Fn', width: 1.25 }, { name: 'Right Ctrl', width: 1.25 }, { gap: 0.5 }, { name: 'Left' }, { name: 'Down' },
        { name: 'Right' }
      ]
    ]
  }
};
