const display = document.getElementById("display");
const historyList = document.getElementById("historyList");
const clearHistoryBtn = document.getElementById("clearHistory");
const degRadToggle = document.getElementById("degRadToggle");

let isDegrees = false;
let memory = 0;
let history = [];

function appendValue(value) {
  if (display.value === "0") display.value = "";
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function sanitizeExpression(expr) {
  // allow digits, operators, letters, parentheses, dot, percent, spaces
  if (!/^[0-9+\-*/%^()., %a-zA-Z\s]*$/.test(expr))
    throw new Error("Invalid characters");
  return expr.replace(/\s+/g, "");
}

function evaluateExpression(expr) {
  expr = sanitizeExpression(expr);
  // percent -> /100
  expr = expr.replace(/%/g, "/100");
  // ^ -> ** (exponent)
  expr = expr.replace(/\^/g, "**");

  const prelude = [];
  prelude.push("const pi = Math.PI;");
  prelude.push("const e = Math.E;");
  prelude.push("const abs = Math.abs;");
  prelude.push("const sqrt = Math.sqrt;");
  prelude.push("const exp = Math.exp;");
  prelude.push("const pow = Math.pow;");
  prelude.push("const ln = (x)=>Math.log(x);");
  prelude.push(
    "const log = (x)=> (Math.log10 ? Math.log10(x) : Math.log(x)/Math.LN10);",
  );

  if (isDegrees) {
    prelude.push("const sin = (x)=>Math.sin(x*Math.PI/180);");
    prelude.push("const cos = (x)=>Math.cos(x*Math.PI/180);");
    prelude.push("const tan = (x)=>Math.tan(x*Math.PI/180);");
  } else {
    prelude.push("const sin = Math.sin;");
    prelude.push("const cos = Math.cos;");
    prelude.push("const tan = Math.tan;");
  }

  const fnBody = prelude.join("\n") + "\nreturn (" + expr + ");";
  try {
    // Use Function to evaluate in a limited scope
    const result = Function(fnBody)();
    if (typeof result === "number" && !isFinite(result))
      throw new Error("Math error");
    return result;
  } catch (err) {
    throw err;
  }
}

function calculate() {
  const expr = display.value || "";
  try {
    const result = evaluateExpression(expr);
    display.value = String(result);
    addHistory(expr + " = " + result);
  } catch (e) {
    display.value = "Error";
  }
}

function addHistory(item) {
  history.unshift(item);
  if (history.length > 50) history.pop();
  renderHistory();
}

function renderHistory() {
  historyList.innerHTML = "";
  history.forEach((h) => {
    const li = document.createElement("li");
    li.textContent = h;
    li.addEventListener("click", () => {
      // on click, put expression back (before the =)
      const expr = h.split(" = ")[0];
      display.value = expr;
    });
    historyList.appendChild(li);
  });
}

clearHistoryBtn.addEventListener("click", () => {
  history = [];
  renderHistory();
});

// Memory buttons
document.getElementById("mc").addEventListener("click", () => {
  memory = 0;
});
document.getElementById("mr").addEventListener("click", () => {
  display.value += String(memory);
});
document.getElementById("mplus").addEventListener("click", () => {
  try {
    memory += Number(evaluateExpression(display.value || "0"));
  } catch {}
});
document.getElementById("mminus").addEventListener("click", () => {
  try {
    memory -= Number(evaluateExpression(display.value || "0"));
  } catch {}
});

degRadToggle.addEventListener("click", () => {
  isDegrees = !isDegrees;
  degRadToggle.textContent = isDegrees ? "DEG" : "RAD";
});

// Keyboard support
document.addEventListener("keydown", (e) => {
  const allowed = "0123456789+-*/().,%^";
  if (allowed.includes(e.key)) {
    appendValue(e.key);
    e.preventDefault();
  } else if (e.key === "Enter") {
    calculate();
    e.preventDefault();
  } else if (e.key === "Backspace") {
    deleteLast();
    e.preventDefault();
  } else if (e.key === "Escape") {
    clearDisplay();
    e.preventDefault();
  }
});
