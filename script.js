const display = document.getElementById("display");
const historyList = document.getElementById("historyList");

// Append value to display
function appendValue(value) {
  display.value += value;
}

// Clear display
function clearDisplay() {
  display.value = "";
}

// Remove last character
function backspace() {
  display.value = display.value.slice(0, -1);
}

// Calculate result
function calculate() {
  try {
    const expression = display.value.replace(/×/g, "*");
    const result = eval(expression);

    // Save to history
    const li = document.createElement("li");
    li.textContent = `${display.value} = ${result}`;
    historyList.prepend(li);

    display.value = result;
  } catch {
    display.value = "Error";
  }
}

// Keyboard fuctionality
document.addEventListener("keydown", (event) => {
  const key = event.key;

  if (!isNaN(key) || "+-*/.".includes(key)) {
    appendValue(key);
  } else if (key === "Enter") {
    calculate();
  } else if (key === "Backspace") {
    backspace();
  } else if (key === "Escape") {
    clearDisplay();
  }
});
