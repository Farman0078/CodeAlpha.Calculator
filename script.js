const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let currentInput = "";

// Button Click Events
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (value === "C") {
      currentInput = "";
      display.value = "";
    } 
    else if (value === "=") {
      try {
        currentInput = eval(currentInput).toString();
        display.value = currentInput;
      } catch {
        display.value = "Error";
        currentInput = "";
      }
    } 
    else {
      currentInput += value;
      display.value = currentInput;
    }
  });
});

// Keyboard Support
document.addEventListener("keydown", (event) => {
  const key = event.key;

  // Allowed Keys
  if (
    (key >= "0" && key <= "9") ||
    ["+", "-", "*", "/", "."].includes(key)
  ) {
    currentInput += key;
    display.value = currentInput;
  }

  // Enter Key
  else if (key === "Enter") {
    try {
      currentInput = eval(currentInput).toString();
      display.value = currentInput;
    } catch {
      display.value = "Error";
      currentInput = "";
    }
  }

  // Backspace Key
  else if (key === "Backspace") {
    currentInput = currentInput.slice(0, -1);
    display.value = currentInput;
  }

  // Escape Key (Clear)
  else if (key === "Escape") {
    currentInput = "";
    display.value = "";
  }
});