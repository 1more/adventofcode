const input = document.querySelector('pre')?.textContent ?? document.body.innerText;
const lines = input.split(/\r\n|\n|\r/);

if (lines.at(-1) === '') {
  lines.pop();
}

let result = 0;
let j = 0;

for (const line of lines) {
  const width = line.length;
  let i = 0;

  while (i < width) {
    if (line[i] === '#') {
      const remains = line.substring(i + 1);
      const others = remains.split('').reduce((acc, char, idx) => {
        if (char === '#') {
          acc.push(idx + i + 1);
        }
        return acc;
      }, []);

      for (const y of others) {
        const deltaW = y - i;
        const matchedLine = lines[j + deltaW];

        if (matchedLine && matchedLine[i] === '#' && matchedLine[y] === '#') {
          result += 1;
        }
      }
    }

    i++;
  }

  j++;
}

console.log('Result :', result);
