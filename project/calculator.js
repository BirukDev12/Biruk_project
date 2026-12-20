const display = document.getElementById("display");
const previousDisplay = document.getElementById("previousDisplay");
const buttons = document.querySelectorAll(".calculator-btn");

let currentInput = "0";
let previousInput = "";
let operator = "";
let shouldResetDisplay = false;

function updateDisplay() {
  display.textContent = currentInput;
}

function clearCalculator() {
  currentInput = "0";
  previousInput = "";
  operator = "";
  shouldResetDisplay = false;
  previousDisplay.textContent = "";
  updateDisplay();
}

function deleteNumber() {
  if (currentInput === "Error") {
    clearCalculator();
    return;
  }

  if (currentInput.length > 1) {
    currentInput = currentInput.slice(0, -1);
  } else {
    currentInput = "0";
  }

  updateDisplay();
}

function addNumber(number) {
  if (currentInput === "Error") {
    currentInput = "0";
  }

  if (shouldResetDisplay) {
    currentInput = number === "." ? "0." : number;
    shouldResetDisplay = false;
    updateDisplay();
    return;
  }

  if (number === "." && currentInput.includes(".")) {
    return;
  }

  if (currentInput === "0" && number !== ".") {
    currentInput = number;
  } else {
    currentInput += number;
  }

  updateDisplay();
}

function chooseOperator(selectedOperator) {
  if (currentInput === "Error") return;

  if (operator && !shouldResetDisplay) {
    calculateResult();
  }

  previousInput = currentInput;
  operator = selectedOperator;
  shouldResetDisplay = true;

  previousDisplay.textContent = previousInput + " " + operator;
}

function calculateResult() {
  if (!operator || previousInput === "") return;

  const firstNumber = Number(previousInput);
  const secondNumber = Number(currentInput);
  let result;

  switch (operator) {
    case "+":
      result = firstNumber + secondNumber;
      break;

    case "-":
      result = firstNumber - secondNumber;
      break;

    case "*":
      result = firstNumber * secondNumber;
      break;

    case "/":
      if (secondNumber === 0) {
        currentInput = "Error";
        previousDisplay.textContent = "Cannot divide by zero";
        operator = "";
        previousInput = "";
        shouldResetDisplay = true;
        updateDisplay();
        return;
      }
      result = firstNumber / secondNumber;
      break;

    case "%":
      result = firstNumber % secondNumber;
      break;

    default:
      return;
  }

  previousDisplay.textContent =
    previousInput + " " + operator + " " + currentInput + " =";

  currentInput = String(Number(result.toFixed(10)));
  operator = "";
  previousInput = "";
  shouldResetDisplay = true;

  updateDisplay();
}

function percentage() {
  if (currentInput === "Error") return;

  currentInput = String(Number(currentInput) / 100);
  updateDisplay();
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.dataset.value;
    const action = button.dataset.action;

    if (action === "clear") {
      clearCalculator();
    } else if (action === "delete") {
      deleteNumber();
    } else if (action === "calculate") {
      calculateResult();
    } else if (value === "%") {
      percentage();
    } else if (["+", "-", "*", "/"].includes(value)) {
      chooseOperator(value);
    } else if (value !== undefined) {
      addNumber(value);
    }
  });
});

document.addEventListener("keydown", (event) => {
  const key = event.key;

  if (/^[0-9.]$/.test(key)) {
    addNumber(key);
  } else if (["+", "-", "*", "/"].includes(key)) {
    chooseOperator(key);
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    calculateResult();
  } else if (key === "Backspace") {
    deleteNumber();
  } else if (key === "Escape") {
    clearCalculator();
  } else if (key === "%") {
    percentage();
  }
});

updateDisplay();
