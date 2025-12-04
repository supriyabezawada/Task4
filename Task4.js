function reverseDigits(n) {
    let isNegative = n < 0;
    n = Math.abs(n);

    let reversed = 0;
    while (n > 0) {
        reversed = reversed * 10 + (n % 10);
        n = Math.floor(n / 10);
    }
    return isNegative ? -reversed : reversed;
}

function reverseAndDisplay() {
    const inputField = document.getElementById("numInput");
    const output = document.getElementById("output");
    const error = document.getElementById("error");

    output.textContent = "";
    error.textContent = "";

    let value = inputField.value.trim();

    if (value === "") {
        error.textContent = "ERROR";
        document.querySelector(".error").insertAdjacentHTML("beforeend",
            "<div style='font-size:14px; color:red;'>Please enter a valid number.</div>");
        return;
    }

    if (isNaN(value)) {
        error.textContent = "ERROR";
        return;
    }

    let number = parseInt(value);
    let result = reverseDigits(number);

    output.textContent = result;
}
