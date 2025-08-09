let currentInput = '';
let operator = '';
let previousInput = '';
let shouldResetDisplay = false;
const display = document.getElementById('display');
function updateDisplay(value) 
{
    display.textContent = value;
}

function inputNumber(num) {
    if (shouldResetDisplay) {
        currentInput = '';
        shouldResetDisplay = false;
    }
    if (currentInput === '0') {
        currentInput = num;
    } else {
        currentInput += num;
    }
    if (previousInput && operator) {
        updateDisplay(previousInput + ' ' + operator + ' ' + currentInput);
    } else {
        updateDisplay(currentInput);
    }
}

function inputDecimal() {
    if (shouldResetDisplay) {
        currentInput = '0';
        shouldResetDisplay = false;
    }
    if (currentInput === '') {
        currentInput = '0';
    }
    if (currentInput.indexOf('.') === -1) {
        currentInput += '.';
        if (previousInput && operator) {
            updateDisplay(previousInput + ' ' + operator + ' ' + currentInput);
        } else {
            updateDisplay(currentInput);
        }
    }
}

function inputOperator(op) {
    if (currentInput !== '' && previousInput !== '' && operator !== '') {
        calculate();
    }
    operator = op;
    previousInput = currentInput;
    shouldResetDisplay = true;
    updateDisplay(previousInput + ' ' + operator + ' ');
}

function calculate() {
    if (previousInput === '' || currentInput === '' || operator === '') {
        return;
    }
    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);

    try {
        switch (operator) {
            case '+':
                result = prev + current;
                break;
            case '-':
                result = prev - current;
                break;
            case '*':
                result = prev * current;
                break;
            case '/':
                if (current === 0) {
                    throw new Error('Cannot divide by zero');
                }
                result = prev / current;
                break;
            default:
                return;
        }

        result = Math.round(result * 100000000) / 100000000;
        currentInput = result.toString();
        operator = '';
        previousInput = '';
        shouldResetDisplay = true;
        updateDisplay(currentInput);

    } catch (error) {
        display.classList.add('error');
        updateDisplay('Error');
        currentInput = '';
        operator = '';
        previousInput = '';
        shouldResetDisplay = true;
        setTimeout(() => {
            display.classList.remove('error');
            updateDisplay('0');
        }, 2000);
    }
}

function clearDisplay() {
    currentInput = '';
    operator = '';
    previousInput = '';
    shouldResetDisplay = false;
    display.classList.remove('error');
    updateDisplay('0');
}

function deleteLast() {
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
        if (previousInput && operator) {
            updateDisplay(previousInput + ' ' + operator + ' ' + currentInput);
        } else {
            updateDisplay(currentInput);
        }
    } else {
        currentInput = '';
        if (previousInput && operator) {
            updateDisplay(previousInput + ' ' + operator + ' ');
        } else {
            updateDisplay('0');
        }
    }
}

document.addEventListener('keydown', function(event) {
    const key = event.key;
    if ('0123456789+-*/.='.includes(key) || key === 'Enter' || key === 'Escape' || key === 'Backspace') {
        event.preventDefault();
    }
    if (key >= '0' && key <= '9') {
        inputNumber(key);
    }
    else if (key === '+') {
        inputOperator('+');
    }
    else if (key === '-') {
        inputOperator('-');
    }
    else if (key === '*') {
        inputOperator('*');
    }
    else if (key === '/') {
        inputOperator('/');
    }
    else if (key === '.') {
        inputDecimal();
    }
    else if (key === '=' || key === 'Enter') {
        calculate();
    }
    else if (key === 'Escape') {
        clearDisplay();
    }
    else if (key === 'Backspace') {
        deleteLast();
    }
});
updateDisplay('0');