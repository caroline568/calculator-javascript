
let calculationHistory = [];

function add(a, b) {
    let result = a + b;
    addToHistory(a, b, "+", result);
    return result;
}

function subtract(a, b) {
    let result = a - b;
    addToHistory(a, b, "-", result);
    return result;
}

function multiply(a, b) {
    let result = a * b;
    addToHistory(a, b, "*", result);
    return result;
}

function divide(a, b) {
    if (b === 0) {
        console.log("Error: Division by zero is not allowed.");
        return null;
    }
    let result = a / b;
    addToHistory(a, b, "/", result);
    return result;
}


function addToHistory(operand1, operand2, operator, result) {
    calculationHistory.push({
        operand1: operand1,
        operand2: operand2,
        operator: operator,
        result: result
    });
}


function showHistory() {
    console.log("Calculation History:");
    if (calculationHistory.length === 0) {
        console.log("No calculations yet.");
        return;
    }
    calculationHistory.forEach((calc, index) => {
        console.log(`${index + 1}: ${calc.operand1} ${calc.operator} ${calc.operand2} = ${calc.result}`);
    });
}


console.log("Addition: ", add(5, 3));
console.log("Subtraction: ", subtract(10, 4));
console.log("Multiplication: ", multiply(6, 7));
console.log("Division: ", divide(20, 4));
console.log("Division by zero: ", divide(5, 0));


showHistory();