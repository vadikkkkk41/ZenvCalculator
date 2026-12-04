
const display = document.getElementById("display");
const historyDisplay = document.getElementById("history");
const buttons = document.querySelector(".buttons");

let current = "0";
let previous = null;
let operator = null;
let resetNext = false;

function updateDisplay() {
  display.textContent = current;
}

function calculate() {
  const a = Number(previous);
  const b = Number(current);
  let result;

  if (operator === "+") result = a + b;
  if (operator === "-") result = a - b;
  if (operator === "*") result = a * b;

  if (operator === "/") {
    if (b === 0) {
      current = "Помилка";
      operator = null;
      previous = null;
      updateDisplay();
      return;
    }
    result = a / b;
  }

  historyDisplay.textContent = `${previous} ${operator} ${current} =`;

  current = String(Number(result.toPrecision(12)));
  previous = null;
  operator = null;
  resetNext = true;
  updateDisplay();
}

function inputValue(value) {
  if (current === "Помилка") current = "0";

  if (resetNext) {
    current = "0";
    resetNext = false;
  }

  if (value === "." && current.includes(".")) return;

  if (current === "0" && value !== ".") {
    current = value;
  } else {
    current += value;
  }

  updateDisplay();
}

function chooseOperator(value) {
  if (operator !== null && !resetNext) {
    calculate();
  }

  previous = current;
  operator = value;
  resetNext = true;
  historyDisplay.textContent = `${current} ${value}`;
}

function clearCalculator() {
  current = "0";
  previous = null;
  operator = null;
  resetNext = false;
  historyDisplay.textContent = "ZENVORT CALCULATOR";
  updateDisplay();
}

function deleteLast() {
  if (current.length > 1) {
    current = current.slice(0, -1);
  } else {
    current = "0";
  }
  updateDisplay();
}

function handleKey(key) {
  if (/^[0-9]$/.test(key)) {
    inputValue(key);
  } else if (key === ".") {
    inputValue(".");
  } else if (["+", "-", "*", "/"].includes(key)) {
    chooseOperator(key);
  } else if (key === "Enter" || key === "=") {
    if (operator !== null && previous !== null) calculate();
  } else if (key === "Backspace") {
    deleteLast();
  } else if (key === "Escape") {
    clearCalculator();
  } else if (key === "%") {
    current = String(Number(current) / 100);
    updateDisplay();
  }
}

buttons.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const value = button.dataset.value;
  const action = button.dataset.action;

  if (action === "clear") clearCalculator();
  else if (action === "delete") deleteLast();
  else if (action === "percent") handleKey("%");
  else if (action === "sign") {
    if (current !== "0") current = String(-Number(current));
    updateDisplay();
  }
  else if (action === "equal") handleKey("Enter");
  else if (["+", "-", "*", "/"].includes(value)) chooseOperator(value);
  else if (value !== undefined) inputValue(value);
});

document.addEventListener("keydown", (event) => {
  if (["Enter", "Backspace", "Escape"].includes(event.key)) {
    event.preventDefault();
  }
  handleKey(event.key);
});

updateDisplay();
