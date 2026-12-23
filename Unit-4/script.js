function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
  if (b === 0) {
    return "Cannot divide by zero";
  }
  return a / b;
}

function calculate(operation) {
  const first = document.getElementById("num1").value;
  const second = document.getElementById("num2").value;
  const result = document.getElementById("result");

  if (first === "" || second === "") {
    result.textContent = "Please enter both numbers";
    return;
  }
  result.textContent = "Result: " + operation(Number(first), Number(second));
}

document.getElementById("add").addEventListener("click", () => calculate(add));
document.getElementById("subtract").addEventListener("click", () => calculate(subtract));
document.getElementById("multiply").addEventListener("click", () => calculate(multiply));
document.getElementById("divide").addEventListener("click", () => calculate(divide));
