document.querySelector("#factorialBtn").addEventListener("click", () => {
    var n, factorial, i;
    n = parseInt(document.getElementById("n").value);
    if (isNaN(n) || n < 0) {
        document.getElementById("result").innerHTML = "Please enter a valid non-negative integer.";
        return;
    }
    factorial = 1;
    i = 1;
    while (i <= n) {
        factorial *= i;
        i++;
    }
    document.getElementById("result").innerHTML = "The factorial of " + n + " is " + factorial;
});

document.querySelector("#sumBtn").addEventListener("click", () => {
    var n, sum, i;
    n = parseInt(document.getElementById("n").value);
    if (isNaN(n) || n < 1) {
        document.getElementById("result").innerHTML = "Please enter a valid positive integer.";
        return;
    }
    sum = 0;
    i = 1;
    do {
        sum += i;
        i++;
    } while (i <= n);
    document.getElementById("result").innerHTML = "The sum of the first " + n + " natural numbers is " + sum;
});

document.querySelector("#averageBtn").addEventListener("click", () => {
    var n, sum, average, i;
    n = parseInt(document.getElementById("n").value);
    if (isNaN(n) || n < 1) {
        document.getElementById("result").innerHTML = "Please enter a valid positive integer.";
        return;
    }
    sum = 0;
    for (i = 1; i <= n; i++) {
        sum += i;
    }
    average = sum / n;
    document.getElementById("result").innerHTML = "The average of the first " + n + " natural numbers is " + average.toFixed(2);
});
