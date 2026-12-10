const temperatureInput = document.getElementById("temperature");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");
const convertBtn = document.getElementById("convertBtn");
const resetBtn = document.getElementById("resetBtn");
const result = document.getElementById("result");

function convertToCelsius(value, unit) {
    if (unit === "C") return value;
    if (unit === "F") return ((value - 32) * 5) / 9;
    if (unit === "K") return value - 273.15;
    return value;
}

function convertFromCelsius(value, unit) {
    if (unit === "C") return value;
    if (unit === "F") return (value * 9) / 5 + 32;
    if (unit === "K") return value + 273.15;
    return value;
}

convertBtn.addEventListener("click", () => {
    const rawValue = temperatureInput.value.trim();
    const value = Number(rawValue);
    const from = fromUnit.value;
    const to = toUnit.value;

    if (rawValue === "" || !Number.isFinite(value)) {
        result.textContent = "Please enter a valid temperature!";
        return;
    }

    if (from === "K" && value < 0) {
        result.textContent = "Kelvin cannot be below 0!";
        return;
    }

    const celsius = convertToCelsius(value, from);

    if (celsius < -273.15) {
        result.textContent = "Temperature is below absolute zero!";
        return;
    }

    const converted = convertFromCelsius(celsius, to);
    result.textContent = `${value}°${from} = ${converted.toFixed(2)}°${to}`;
});

resetBtn.addEventListener("click", () => {
    temperatureInput.value = "";
    fromUnit.value = "C";
    toUnit.value = "F";
    result.textContent = "Your result will appear here";
});