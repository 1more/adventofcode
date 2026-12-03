const input = document.querySelector('pre')?.textContent ?? document.body.innerText;
const lines = input.split(/\r\n|\n|\r/);

if (lines.at(-1) === '') {
  lines.pop();
}

let result = 0;

const height = lines.length;
let j = 0;

for (const line of lines) {
  const width = line.length;
  let i = 0;

  while (i < width) {
    if (line[i] === '#') {
      let k = i + 1;

      while (k < width) {
        let l = j;

        while (l < height) {
          if (lines[l][k] === '#') {
            const deltaX = k - i;
            const deltaY = l - j;

            if (
              lines?.[l + deltaX]?.[k - deltaY] === '#' &&
              lines?.[j + deltaX]?.[i - deltaY] === '#'
            ) {
              result++;
            }
          }
          l++;
        }
        k++;
      }
    }

    i++;
  }

  j++;
}

console.log('Result: ', result);
