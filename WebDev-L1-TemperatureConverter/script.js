const temperatureInput = document.getElementById("temperature");
const unitSelect = document.getElementById("unit");
const convertBtn = document.getElementById("convertBtn");

const celsiusResult = document.getElementById("celsius");
const fahrenheitResult = document.getElementById("fahrenheit");
const kelvinResult = document.getElementById("kelvin");
const errorMessage = document.getElementById("error");

convertBtn.addEventListener("click", function () {
    const inputValue = temperatureInput.value.trim();
    const temperature = Number(inputValue);
    const unit = unitSelect.value;

    errorMessage.textContent = "";

    if (inputValue === "" || !Number.isFinite(temperature)) {
        showError("Please enter a valid temperature.");
        return;
    }

    let celsius;
    let fahrenheit;
    let kelvin;

    // Convert input into Celsius first
    if (unit === "C") {
        celsius = temperature;
    } else if (unit === "F") {
        celsius = (temperature - 32) * 5 / 9;
    } else {
        celsius = temperature - 273.15;
    }

    // Check absolute zero
    if (celsius < -273.15) {
        showError("Temperature cannot be below absolute zero.");
        return;
    }

    // Convert Celsius into all units
    fahrenheit = (celsius * 9 / 5) + 32;
    kelvin = celsius + 273.15;

    // Display results
    celsiusResult.textContent =
        "Celsius: " + celsius.toFixed(2) + " °C";

    fahrenheitResult.textContent =
        "Fahrenheit: " + fahrenheit.toFixed(2) + " °F";

    kelvinResult.textContent =
        "Kelvin: " + kelvin.toFixed(2) + " K";
});

function showError(message) {
    errorMessage.textContent = message;

    celsiusResult.textContent = "Celsius: --";
    fahrenheitResult.textContent = "Fahrenheit: --";
    kelvinResult.textContent = "Kelvin: --";
}