let firstNumber =Number( prompt("First number?"));
let secondNumber =Number(prompt("Second number?"));
let choice =prompt("Operation? +, -, * , /, %");

switch (choice) {
    case"+":
        console.log(firstNumber + secondNumber);
        break;
    case"-":
        console.log(firstNumber - secondNumber);
        break;
    case"*":
        console.log(firstNumber * secondNumber);
        break;
    case"/":
        if (secondNumber !== 0) {
            console.log(firstNumber / secondNumber);
        } else {
            console.log("error");
        }
        break;
    case"%":
        if (secondNumber % 2 === 0) {
            console.log("Even number");
        } else {
            console.log("Odd number");
        }
        break;
    default:
        console.log("error choice")
        break;
}
