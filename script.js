const firstInput = document.getElementById("num1");
const secondInput = document.getElementById("num2");
const resultText = document.getElementById("result");

function calculate(operation) {
  const firstValue = firstInput.value.trim();
  const secondValue = secondInput.value.trim();

  if (firstValue === "" || secondValue === "") {
    resultText.textContent = "Please enter both numbers.";
    return;
  }

  const a = Number(firstValue);
  const b = Number(secondValue);
  let result;

  switch (operation) {
    case "add":
      result = a + b;
      break;
    case "subtract":
      result = a - b;
      break;
    case "multiply":
      result = a * b;
      break;
    case "divide":
      if (b === 0) {
        resultText.textContent = "Cannot divide by zero.";
        return;
      }
      result = a / b;
      break;
    default:
      resultText.textContent = "Unknown operation.";
      return;
  }

  resultText.textContent = `Result: ${result}`;
}

document.querySelectorAll("[data-operation]").forEach((button) => {
  button.addEventListener("click", () => {
    calculate(button.dataset.operation);
  });
});

document.getElementById("clear").addEventListener("click", () => {
  firstInput.value = "";
  secondInput.value = "";
  resultText.textContent = "Result: 0";
});
