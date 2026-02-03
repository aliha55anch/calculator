let displayValue = "";
let lastActionWasEqual = false;

const display = document.getElementById("result");

const buttons = document.querySelectorAll(".buttons button");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.innerText;
    
    
    if (value === "AC") {
      displayValue = "";
      display.value = "";
      lastActionWasEqual = false;
      return;
    }

    if (value === "=") {
      if (displayValue === "") return;

      const lastChar = displayValue.slice(-1);
      if (isOperator(lastChar)) {
        display.value = "Error";
        displayValue = "";
        return;
    }

      try {
        const result = eval(displayValue);
        display.value = result;
        displayValue = result.toString();
        lastActionWasEqual = true;
    } catch {
        display.value = "Error";
        displayValue = "";
      }
      return;
    }
    
    if (isOperator(value)) {
      if (displayValue === "") return;
      
      const lastChar = displayValue.slice(-1);
      if (isOperator(lastChar)) return;
      
      displayValue += value;
      display.value = displayValue;
      lastActionWasEqual = false;
      return;
    }

    if (lastActionWasEqual) {
      displayValue = value;
      lastActionWasEqual = false;
    } else {
        displayValue += value;
    }
    display.value = displayValue;
});
});

function isOperator(char) {
  return char === "+" || char === "-" || char === "*" || char === "/";
}