const input = document.querySelector('pre')?.textContent ?? document.body.innerText;
const lines = input.split(/\r\n|\n|\r/);
const order = 'roygbv';

if (lines.at(-1) === '') {
  lines.pop();
}

const data = lines[0];
let i = 0;
let prev = 'r';
const counter = [0, 0, 0, 0, 0, 0];

while (i < data.length) {
  const val = data[i];
  const currIdx = order.indexOf(val);

  counter[currIdx] += 1;
  i++;
}

i = 0;
let rst = 0;

const longest = [0, 5, 4, 3, 2, 1];
for (const q of longest) {
  const cnt = counter[q];
  const val = order[q];

  if (cnt > 0) {
    const currIdx = order.indexOf(val);
    const prevIdx = order.indexOf(prev);

    if (currIdx > prevIdx) {
      const delta = currIdx - prevIdx;
      rst += delta;
    } else {
      const delta = (5 - prevIdx) + currIdx + 1;
      rst += delta;
    }

    if (cnt > 1) {
      rst += (cnt - 1) * 6;
    }

    prev = val;
  }

  i++;
}

console.log('Result: ', rst);
