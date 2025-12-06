let display = document.getElementById("display");

// Add numbers / operators
function appendValue(val) {
    display.value += val;
}

// Clear display
function clearDisplay() {
    display.value = "";
}

// Delete last character
function delChar() {
    display.value = display.value.slice(0, -1);
}

// Calculate the expression
function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}
