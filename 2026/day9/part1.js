const input = document.querySelector('pre')?.textContent ?? document.body.innerText;
const lines = input.split(/\r\n|\n|\r/);

if (lines.at(-1) === '') {
  lines.pop();
}

const map = lines.map((line) => line.split(''));
const tileTypes = {
  '|': { time: 2, directions: ['top', 'bottom'] },
  '-': { time: 3, directions: ['left', 'right'] },
  F: { time: 5, directions: ['bottom', 'right'] },
  '7': { time: 7, directions: ['bottom', 'left'] },
  L: { time: 11, directions: ['top', 'right'] },
  J: { time: 13, directions: ['top', 'left'] },
};
const shapes = Object.entries(tileTypes);

function calcPrintTime(map) {
  const height = map.length;
  const width = map[0].length;
  let result = 0;

  for (let i = 0; i < height; i++) {
    for (let j = 0; j < width; j++) {
      const tile = map[i][j];
      if (tile !== '.' && tile !== '#') {
        const weight = 1 + i + 1000 * j;
        result += weight * tileTypes[tile]?.time;
      }
    }
  }

  return result;
}

// 0: closed, 1: possible, 10: open
function isOpen(tile, direction) {
  if (!tile || tile === '#') {
    return 0;
  }
  if (tile === '.') {
    return 1;
  }
  if (tileTypes[tile]) {
    return tileTypes[tile].directions.includes(direction) ? 10 : 0;
  }
}

function guess(map) {
  const height = map.length;
  const width = map[0].length;
  let isSomethingChanged = false;

  for (let i = 0; i < height; i++) {
    for (let j = 0; j < width; j++) {
      if (map[i][j] === '.') {
        const openings = {
          top: isOpen(map[i - 1]?.[j], 'bottom'),
          bottom: isOpen(map[i + 1]?.[j], 'top'),
          left: isOpen(map[i][j - 1], 'right'),
          right: isOpen(map[i][j + 1], 'left'),
        };
        const sum = openings.top + openings.bottom + openings.left + openings.right;
        const fixed = Math.floor(sum / 10);
        const possible = sum % 10;

        if (fixed === 2 || fixed + possible === 2) {
          const shape = shapes.find(([, { directions }]) =>
            directions.every((direction) => fixed === 2 ? openings[direction] === 10 : openings[direction] > 0),
          );

          if (shape) {
            map[i][j] = shape[0];
            isSomethingChanged = true;
          }
        }
      }
    }
  }

  return isSomethingChanged;
}

while (guess(map)) {
  // Each pass fills tiles in place for the next pass.
}

const time = calcPrintTime(map);
console.log('Result :', time);
