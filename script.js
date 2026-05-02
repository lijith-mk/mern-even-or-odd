function checkNumber() {

    let inputValue = document.getElementById("numberInput").value; // variable 1
    let number = Number(inputValue); // variable 2
    let resultText = ""; // variable 3
    let output = document.getElementById("result"); // variable 4

    if (number % 2 === 0) {
        resultText = "The number " + number + " is even.";
        console.log(resultText);
    } else {
        resultText = "The number " + number + " is odd.";
        console.log(resultText);
    }

    output.innerText = resultText;
}