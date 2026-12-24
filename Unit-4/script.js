// Selecting DOM elements
const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultDisplay = document.getElementById("resultDisplay");

// Helper function to validate and fetch numbers
function getInputs() {
    const n1 = parseFloat(num1Input.value);
    const n2 = parseFloat(num2Input.value);
    if (isNaN(n1) || isNaN(n2)) {
        resultDisplay.textContent = "Please enter both valid numbers!";
        resultDisplay.style.color = "red";
        return null;
    }
    resultDisplay.style.color = "#1b263b";
    return { n1, n2 };
}

// Separate functions for each arithmetic operation
function addNumbers() {
    const data = getInputs();
    if (data) {
        resultDisplay.textContent = data.n1 + data.n2;
    }
}

function subtractNumbers() {
    const data = getInputs();
    if (data) {
        resultDisplay.textContent = data.n1 - data.n2;
    }
}

function multiplyNumbers() {
    const data = getInputs();
    if (data) {
        resultDisplay.textContent = data.n1 * data.n2;
    }
}

function divideNumbers() {
    const data = getInputs();
    if (data) {
        // Conditional statement to prevent division by zero
        if (data.n2 === 0) {
            resultDisplay.textContent = "Error: Cannot divide by zero!";
            resultDisplay.style.color = "red";
        } else {
            resultDisplay.textContent = (data.n1 / data.n2).toFixed(2);
        }
    }
}

// Event Listeners using addEventListener()
document.getElementById("addBtn").addEventListener("click", addNumbers);
document.getElementById("subBtn").addEventListener("click", subtractNumbers);
document.getElementById("mulBtn").addEventListener("click", multiplyNumbers);
document.getElementById("divBtn").addEventListener("click", divideNumbers);