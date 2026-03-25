const { createInterface } = require("node:readline/promises");
const { stdin: input, stdout: output } = require("node:process");
const { appendFile } = require("node:fs/promises");

function toCelsius(fahrenheit) {
  return (fahrenheit - 32) * (5 / 9);
}

function toFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}

function formatResult(value) {
  return value.toFixed(2);
}

async function main() {
  const rl = createInterface({ input, output });

  try {
    const rawValue = await rl.question("Enter a temperature value: ");
    const rawScale = await rl.question("Convert from C or F? ");

    const value = Number(rawValue.trim());
    const scale = rawScale.trim().toUpperCase();

    if (!Number.isFinite(value)) {
      throw new Error("Temperature must be a valid number.");
    }

    if (scale !== "C" && scale !== "F") {
      throw new Error("Scale must be C or F.");
    }

    const converted = scale === "C" ? toFahrenheit(value) : toCelsius(value);
    const targetScale = scale === "C" ? "F" : "C";
    const message =
      `${formatResult(value)} ${scale} = ${formatResult(converted)} ${targetScale}`;

    console.log(message);

    const logLine = `${new Date().toISOString()} ${message}\n`;
    await appendFile("conversion-log.txt", logLine, "utf8");
    console.log("Saved result to conversion-log.txt");
  } finally {
    rl.close();
  }
}

main().catch((error) => {
  console.error(`Error: ${error.message}`);
  process.exitCode = 1;
});
