document.querySelector("button").addEventListener("click", () => {
    const value = parseFloat(document.getElementById("value").value);
    const conversion = document.getElementById("conversion").value;
    let result;

    if (isNaN(value)) {
        document.getElementById("result").innerHTML = "Please enter a valid number.";
        return;
    }

    switch (conversion) {
        case "c_to_f":
            result = (value * 9/5) + 32;
            document.getElementById("result").innerHTML = `${value} °C is ${result.toFixed(2)} °F`;
            break;
        case "f_to_c":
            result = (value - 32) * 5/9;
            document.getElementById("result").innerHTML = `${value} °F is ${result.toFixed(2)} °C`;
            break;
        case "m_to_ft":
            result = value * 3.28084;
            document.getElementById("result").innerHTML = `${value} meters is ${result.toFixed(2)} feet`;
            break;
        case "ft_to_m":
            result = value / 3.28084;
            document.getElementById("result").innerHTML = `${value} feet is ${result.toFixed(2)} meters`;
            break;
        default:
            document.getElementById("result").innerHTML = "Invalid conversion type.";
    }
});
