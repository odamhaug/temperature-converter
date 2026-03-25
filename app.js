function toCelsius(fahrenheit) {
  return (fahrenheit - 32) * (5 / 9);
}

function toFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}

function formatResult(value) {
  return value.toFixed(2);
}

const form = document.querySelector("#converter-form");
const valueInput = document.querySelector("#temperature-value");
const scaleSelect = document.querySelector("#temperature-scale");
const result = document.querySelector("#result");
const detail = document.querySelector("#detail");
const historyList = document.querySelector("#history");
const clearButton = document.querySelector("#clear-history");

function addHistoryEntry(message) {
  const item = document.createElement("li");
  item.textContent = `${new Date().toLocaleTimeString()}: ${message}`;
  historyList.prepend(item);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const value = Number(valueInput.value.trim());
  const scale = scaleSelect.value;

  if (!Number.isFinite(value)) {
    result.textContent = "Please enter a valid number.";
    detail.textContent = "";
    return;
  }

  const converted = scale === "C" ? toFahrenheit(value) : toCelsius(value);
  const targetScale = scale === "C" ? "F" : "C";
  const message =
    `${formatResult(value)} ${scale} = ${formatResult(converted)} ${targetScale}`;

  result.textContent = message;
  detail.textContent = "The result is kept in session history below.";
  addHistoryEntry(message);
});

clearButton.addEventListener("click", () => {
  historyList.innerHTML = "";
  detail.textContent = "Session history cleared.";
});
