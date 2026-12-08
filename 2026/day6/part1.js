const input = document.querySelector('pre')?.textContent ?? document.body.innerText;
const lines = input.split(/\r\n|\n|\r/);

if (lines.at(-1) === '') {
  lines.pop();
}

const mapData = Object.create(null);

function addNeighbors(node, neighbors) {
  mapData[node] = [...new Set([...(mapData[node] ?? []), ...neighbors])];
}

for (const line of lines) {
  const [from, destinations] = line.split('-');
  const neighbors = destinations.split(',');

  addNeighbors(from, neighbors);
  for (const to of neighbors) {
    addNeighbors(to, [from]);
  }
}

let shells = [];
const round = Math.floor(Math.sqrt(Object.keys(mapData).length) / 2);

for (let i = 0; i < round; i++) {
  const nextShells = [];

  for (const [node, neighbors] of Object.entries(mapData)) {
    if (neighbors.length < 4 || shells.some((shell) => neighbors.includes(shell))) {
      nextShells.push(node);
      delete mapData[node];
    }
  }

  shells = nextShells;
}

console.log('Center: ', { ...mapData });
