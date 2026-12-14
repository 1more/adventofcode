const input = document.querySelector('pre')?.textContent ?? document.body.innerText;
const lines = input.split(/\r\n|\n|\r/);

if (lines.at(-1) === '') {
  lines.pop();
}

let acc = 2026;

function calc(acc, inst) {
  const [left, operator, right] = inst.replace('acc = ', '').split(' ');
  const operand = parseInt(left === 'acc' ? right : left);

  if (operator === '+') {
    return acc + operand;
  }

  if (operator === '-') {
    return left === 'acc' ? acc - operand : operand - acc;
  }

  throw new Error('Wrong instruction');
}

for (const line of lines) {
  const [instruction, condition] = line.split(' if acc ');

  if (condition) {
    const [comparison, rawOperand] = condition.split(' ');
    const operand = parseInt(rawOperand);

    if (comparison !== '>' && comparison !== '<') {
      throw new Error('Wrong operand');
    }

    const matches = comparison === '>' ? acc > operand : acc < operand;
    if (!matches) {
      continue;
    }
  }

  acc = calc(acc, instruction);
}

console.log('Result :', acc);
