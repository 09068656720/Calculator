let expression = '';

const display = document.getElementById('display');

function updateDisplay() {
    display.innerText = expression || '0';
}

document.querySelector('.buttons').addEventListener('click', (e) => {
    if (!e.target.matches('button')) return;

    let value = e.target.innerText;

    // Convert x to *
    if (value === 'x') value = '*';

    // CLEAR
    if (value === 'AC') {
        expression = '';
    }

    // EQUALS
    else if (value === '=') {
        try {
            expression = eval(expression).toString();
        } catch {
            expression = 'Error';
        }
    }

    // OPERATORS
    else if (['+', '-', '*', '/'].includes(value)) {
        // Prevent double operators
        if (expression === '' || /[+\-*/]$/.test(expression)) return;
        expression += value;
    }

    // NUMBERS & DOT
    else {
        expression += value;
    }

    updateDisplay();
});

updateDisplay();