const input = document.querySelector('pre')?.textContent ?? document.body.innerText;

const maps = [];
const coords = [];

for (const block of input.replace(/\r\n?/g, '\n').trim().split(/\n{2,}/)) {
  const map = block.split('\n').map((line) => line.split(''));

  const robots = [];
  const shelters = [];

  map.forEach((row, i) => {
    row.forEach((tile, j) => {
      if (tile === '@') {
        robots.push([i, j]);
        row[j] = '.';
      } else if (tile === 'S') {
        shelters.push([i, j]);
      }
    });
  });

  maps.push(map);
  coords.push({ robots, shelters });
}

function sectionPosition(points, left, right) {
  const matches = points.filter(([, column]) => left <= column && column < right);

  const [[row, column]] = matches;
  return [row, column - left];
}

function splitSections(map, { robots, shelters }) {
  const width = map[0].length;
  const walls = [0];

  for (let column = 0; column < width; column++) {
    if (map.every((row) => row[column] === '#')) {
      walls.push(column);
    }
  }
  walls.push(width);

  const sections = [];
  for (let i = 1; i < walls.length; i++) {
    const left = walls[i - 1] + 1;
    const right = walls[i];

    if (left < right) {
      sections.push({
        map: map.map((row) => row.slice(left, right)),
        start: sectionPosition(robots, left, right),
        goal: sectionPosition(shelters, left, right),
      });
    }
  }

  return sections;
}

const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];

function shortestDistance(map, start, [goalRow, goalColumn]) {
  const visited = map.map((row) => new Uint8Array(row.length));
  visited[start[0]][start[1]] = 1;
  let currentStack = [start];
  let distance = 0;

  while (currentStack.length) {
    const nextStack = [];

    while (currentStack.length) {
      const [row, column] = currentStack.pop();

      if (row === goalRow && column === goalColumn) {
        return distance;
      }

      for (const [dy, dx] of directions) {
        const nextRow = row + dy;
        const nextColumn = column + dx;
        const tile = map[nextRow]?.[nextColumn];

        if (tile && tile !== '#' && !visited[nextRow][nextColumn]) {
          visited[nextRow][nextColumn] = 1;
          nextStack.push([nextRow, nextColumn]);
        }
      }
    }

    currentStack = nextStack;
    distance++;
  }

  throw new Error('no way');
}

const results = maps.map((map, index) => {
  const distances = splitSections(map, coords[index])
    .map(({ map, start, goal }) => shortestDistance(map, start, goal));

  return { distances, total: distances.reduce((acc, distance) => acc + distance, 0) };
});

const product = results.reduce((acc, { total }) => acc * total, 1);
console.log('Result: ', product);
