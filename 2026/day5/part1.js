const input = document.querySelector('pre')?.textContent ?? document.body.innerText;
const lines = input.split(/\r\n|\n|\r/);

if (lines.at(-1) === '') {
  lines.pop();
}

const resultMap = { 0: '' };
const buttons = lines[0].split(' ').map((item) => item.replaceAll('[', '').replaceAll(']', ''));

function operate(prevNum, operator) {
  const digit = Number(operator);

  if (!Number.isNaN(digit)) {
    return prevNum * 10 + digit;
  }

  if (operator === 'oct') {
    return parseInt(prevNum.toString(8), 10);
  }

  if (operator === 'bksp') {
    return Math.floor(prevNum / 10);
  }

  if (operator.startsWith('*') || operator.startsWith('/')) {
    const operand = parseInt(operator.slice(1), 10);
    return operator.startsWith('*') ? prevNum * operand : Math.floor(prevNum / operand);
  }

  if (operator.includes('->')) {
    const [from, to] = operator.split('->');
    return parseInt(prevNum.toString(10).replaceAll(from, to), 10);
  }

  throw new Error('Wrong operator! ');
}

const steps = 3;
for (let i = 0; i < steps; i++) {
  for (const prevValue of Object.keys(resultMap)) {
    const prevNum = Number(prevValue);

    for (const button of buttons) {
      const nextNum = operate(prevNum, button);

      if (prevNum !== nextNum && !resultMap[nextNum]) {
        resultMap[nextNum] = `${resultMap[prevNum]} [${button}]`;
      }
    }
  }
}

const result = Object.keys(resultMap).reduce((sum, value) => sum + Number(value), 0);
console.log('Result: ', result);
