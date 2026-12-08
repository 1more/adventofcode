const input = document.querySelector('pre')?.textContent ?? document.body.innerText;

const lines = input.split(/\r\n|\n|\r/);

if (lines.at(-1) === '') {
  lines.pop();
}

function getDistance(from, to, mapData) {
  let visited = [from];
  let step = 0;

  let prevNodes = visited;
  while (!visited.includes(to)) {
    let nextNodes = [];
    prevNodes.forEach((node) => {
      const connectedNodes = mapData[node];
      const newNodes = connectedNodes.filter(n => !visited.includes(n));
      nextNodes = [...nextNodes, ...newNodes];
    });
    prevNodes = [...new Set(nextNodes)];
    visited = [...new Set([...visited, ...nextNodes])];
    step ++;
  }

  return step;
}

function bfs(fromArray, to, mapData) {
  let nextFromArray = [];

  let matched;
  fromArray.forEach((node) => {
    if (mapData[node].includes(to)) matched = node;
    nextFromArray = [...nextFromArray, ...mapData[node]];
  });
  nextFromArray = [...new Set(nextFromArray)];

  if (nextFromArray.includes(to)) {
    return [matched];
  }

  const found = bfs(nextFromArray, to, mapData);

  matched = fromArray.find((node) => {
    if (mapData[node].includes(found[0])) return true;
    return false;
  });

  return [matched, ...found];
}

function drawSquare(orient, vX, vY, opposite, mapData) {
  const width = Math.sqrt(Object.keys(mapData).length);
  const coords = Array.from({ length: width }, () => new Array(width).fill(0));

  coords[0][0] = orient;
  coords[0][width - 1] = vX;
  coords[width - 1][0] = vY;
  coords[width - 1][width - 1] = opposite;

  // shortest path of 0-0 to 0-x
  const pathX = bfs([orient], vX, mapData);
  for (let i = 1; i < width - 1; i++) {
    coords[0][i] = pathX[i];
  }

  // shortest path of 0-0 to y-0
  const pathY = bfs([orient], vY, mapData);
  for (let i = 1; i < width - 1; i++) {
    coords[i][0] = pathY[i];
  }

  for (let i = 0; i < width; i++) {
    for (let j = 0; j < width; j++) {

      const connectedNodes = mapData[coords[i][j]];

      const firstSeen = connectedNodes.filter((n) => {
        return coords?.[i]?.[j - 1] !== n && coords?.[i - 1]?.[j] !== n && coords?.[i + 1]?.[j] !== n && coords?.[i]?.[j + 1] !== n;
      });
      if (firstSeen.length) {
        coords[i + 1][j] = firstSeen[0];
      }
    }
  }

  return coords;
}

const mapData = {};

lines.forEach((line) => {
  const splitted = line.split('-');
  const from = String(splitted[0]);
  const toArray = splitted[1].split(',');

  const prevData = mapData[from] || [];
  mapData[from] = [...new Set([...prevData, ...toArray])];

  toArray.forEach((toVal) => {
    const prevData = mapData[toVal] || [];
    mapData[toVal] = [...new Set([...prevData, from])];
  });
});

// 모서리 4개를 찾는다
const vertexes = Object.entries(mapData).filter(([, val]) => val.length === 2);

// 0번째거를 그냥 찍고, 나머지 3개중 도달 거리가 짧은 2개를 고른다
const orient = vertexes[0][0];
const d1 = getDistance(orient, vertexes[1][0], mapData);
const d2 = getDistance(orient, vertexes[2][0], mapData);

const vX = (d1 > d2) ? vertexes[2][0] : vertexes[1][0];
const vY = (d1 === d2) ? vertexes[2][0] : vertexes[3][0];
const opposite = (d1 === d2) ? vertexes[3][0] : (d1 > d2 ? vertexes[1][0] : vertexes[2][0]);

const coords = drawSquare(orient, vX, vY, opposite, mapData);

// 1 -> 47, 30
// 2 -> 29, 59
// 3 -> 56, 35
// 2026 -> ?
const row = coords.findIndex(subArr => subArr.includes('1'));
const col = row !== -1 ? coords[row].indexOf('1') : -1;

const dR1 = 47 - col;
const dC1 = 30 - row;

const row2 = coords.findIndex(subArr => subArr.includes('2'));
const col2 = row2 !== -1 ? coords[row2].indexOf('2') : -1;

const dR2 = 29 - col2;
const dC2 = 59 - row2;

const row3 = coords.findIndex(subArr => subArr.includes('3'));
const col3 = row3 !== -1 ? coords[row3].indexOf('3') : -1;

const dR3 = 56 - col3;
const dC3 = 35 - row3;

const dX = Math.max(Math.max(dR1, dR2), dR3);
const dY = Math.max(Math.max(dC1, dC2), dC3);
let isXReversed = false;
let isYReversed = false;
if (dR1 !== dR2 || dR2 !== dR3) {
  isXReversed = true;
}
if (dC1 !== dC2 || dC2 !== dC3) {
  isYReversed = true;
}

const corY = coords.findIndex(subArr => subArr.includes('2026'));
const corX = corY !== -1 ? coords[corY].indexOf('2026') : -1;

const resultX = (isXReversed ? -1 : 1) * corX + dX;
const resultY = (isYReversed ? -1 : 1) * corY + dY;

console.log('Result: ', resultX, ', ', resultY);
