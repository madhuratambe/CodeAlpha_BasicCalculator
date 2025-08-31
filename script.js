let display = document.getElementById("display");

// Append numbers
function appendNumber(num) {
  display.value += num;
  updateResult();
}

// Append operator
function appendOperator(op) {
  if (display.value === "") return;
  const lastChar = display.value.slice(-1);
  if ("+-*/".includes(lastChar)) return;
  display.value += op;
}

// Clear display
function clearDisplay() {
  display.value = "";
}

// Delete last character
function deleteChar() {
  display.value = display.value.slice(0, -1);
  updateResult();
}

// Calculate result
function calculateResult() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
}

// Update result in realtime
function updateResult() {
  try {
    if (display.value) {
      let result = eval(display.value);
      // show preview result in placeholder
      display.setAttribute("placeholder", "= " + result);
    } else {
      display.removeAttribute("placeholder");
    }
  } catch {
    display.setAttribute("placeholder", "Error");
  }
}

// Keyboard Support
document.addEventListener("keydown", (e) => {
  if (!isNaN(e.key) || e.key === ".") {
    appendNumber(e.key);
  } else if ("+-*/".includes(e.key)) {
    appendOperator(e.key);
  } else if (e.key === "Enter") {
    calculateResult();
  } else if (e.key === "Backspace") {
    deleteChar();
  } else if (e.key === "Delete") {
    clearDisplay();
  }
});
