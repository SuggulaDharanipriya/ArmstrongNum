function checkArmstrong() {
    let num = parseFloat(document.getElementById('num1').value);
    let resultElement = document.querySelector('h2');

    if (isNaN(num) || num < 0 || !Number.isInteger(num)) {
        alert("Please enter a valid positive integer");
        resultElement.textContent = "Result: Invalid input";
        return;
    }

    let sum = 0;
    let temp = num;
    let digits = num.toString().length;

    while (temp > 0) {
        let digit = temp % 10;
        sum += Math.pow(digit, digits);
        temp = Math.floor(temp / 10);
    }

    if (sum === num) {
        resultElement.textContent = `Result: ${num} is an Armstrong number`;
    } else {
        resultElement.textContent = `Result: ${num} is not an Armstrong number`;
    }
}
