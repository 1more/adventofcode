const seed = 'scqtfwkp';
const salt = 100000000000000;
const startAt = 1324 + salt;
const length = 16;

const cAt = [];
for (let i = 0; i < length; i++) {
  cAt[i] = startAt + i;
}

function calc(v) {
  const t = v - seed.length;
  let n = Math.ceil(Math.sqrt(2 * t));

  while ((n - 1) * n >= 2 * t) {
    n--;
  }

  const l = seed.length + (n * (n + 1)) / 2;
  return n + (l - v);
}

const result = [];
console.log(cAt);
cAt.forEach((c, idx) => {
  let nextVal = c;
  while (nextVal > seed.length) {
    nextVal = calc(nextVal);
  }
  result[idx] = seed[nextVal - 1];
});

console.log(result.join(''));
