const input = document.querySelector('pre')?.textContent ?? document.body.innerText;
const fullBarcode = input.split(/\r\n|\n|\r/).join('');
const width = fullBarcode.length;
let result = 0;
let i = 1;

while (i <= width) {
  const chunks = [];

  for (let k = 0; k < width; k += i) {
    chunks.push(fullBarcode.slice(k, k + i));
  }

  let l = 0;
  while (l < i) {
    let m = 0;
    let val = '?';

    while (m < chunks.length) {
      const char = chunks[m][l];

      if (char && char !== '?') {
        if (val !== '?' && val !== char) {
          break;
        }
        val = char;
      }

      m++;
    }

    if (m < chunks.length) {
      break;
    }

    l++;
  }

  if (l === i) {
    result = i;
    break;
  }

  i++;
}

console.log('Result: ', result);
