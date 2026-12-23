const firstInput = document.getElementById("num1");
const secondInput = document.getElementById("num2");
const result = document.getElementById("result");

function getNumbers() {
  const a = Number(firstInput.value);
  const b = Number(secondInput.value);

  if (firstInput.value === "" || secondInput.value === "") {
    result.textContent = "Please enter both numbers.";
    return null;
  }
  return [a, b];
}

function showAnswer(answer) {
  result.textContent = "Result: " + answer;
}

function add() {
  const values = getNumbers();
  if (values) showAnswer(values[0] + values[1]);
}
function subtract() {
  const values = getNumbers();
  if (values) showAnswer(values[0] - values[1]);
}
function multiply() {
  const values = getNumbers();
  if (values) showAnswer(values[0] * values[1]);
}
function divide() {
  const values = getNumbers();
  if (!values) return;
  if (values[1] === 0) {
    result.textContent = "Cannot divide by zero.";
  } else {
    showAnswer(values[0] / values[1]);
  }
}

document.getElementById("add").addEventListener("click", add);
document.getElementById("subtract").addEventListener("click", subtract);
document.getElementById("multiply").addEventListener("click", multiply);
document.getElementById("divide").addEventListener("click", divide);
