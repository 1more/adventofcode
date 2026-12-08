const input = document.querySelector('pre')?.textContent ?? document.body.innerText;
const lines = input.split(/\r\n|\n|\r/);

if (lines.at(-1) === '') {
  lines.pop();
}

const resultMap = Object.create(null);
const coordMap = Object.create(null);

for (const line of lines) {
  const [key, instruction] = line.split(' is ');
  resultMap[key] = instruction;
}

function parseCoords(value) {
  return value.split(',').map((coordinate) => parseInt(coordinate));
}

function calcInstruction(key, inst, coordMap) {
  if (coordMap[key]) {
    return coordMap[key];
  }

  if (inst.includes('at')) {
    coordMap[key] = parseCoords(inst.replace('at ', ''));
  } else if (inst.includes('from')) {
    const [offset, origin] = inst.split(' from ');
    const prev = calcInstruction(origin, resultMap[origin], coordMap);
    const coords = parseCoords(offset);
    coordMap[key] = [prev[0] + coords[0], prev[1] + coords[1]];
  } else {
    const [first, second] = inst.replace('between ', '').split(' and ');
    const a = calcInstruction(first, resultMap[first], coordMap);
    const b = calcInstruction(second, resultMap[second], coordMap);
    coordMap[key] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  }

  return coordMap[key];
}

const result = calcInstruction('SHOVEL', resultMap.SHOVEL, coordMap);
console.log('Shovel at :', result);
