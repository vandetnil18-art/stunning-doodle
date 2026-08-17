let saveEl = document.getElementById("save-el");
let countEl = document.getElementById("count-el");
let count = 0;

function increment() {
    count += 1;
    countEl.textContent = count;
}

function unIncrement() {
    count -= 1;
    countEl.textContent = count;
}

function save() {
    let countStr = count + " - ";
    saveEl.textContent += countStr;
    countEl.textContent = 0;
    count = 0;
}

//error product
let errorParagraph = document.getElementById("error");
console.log(errorParagraph);

function purchase() {
    // console.log("button clicked");
    errorParagraph.textContent = "Something went wrong, please try again.";
}

// calculator
let num1 = 8;
let num2 = 2;
document.getElementById("num1-el").textContent = num1;
document.getElementById("num2-el").textContent = num2;
let sumEl = document.getElementById("sum-el");
let addEl = document.getElementById("add-el");

function add() {
    let plus = num1 + num2;
    sumEl.textContent ="Sum: " + plus;
    addEl.textContent = "Sum = 8 + 2";
}

function subtract() {
    let sub = num1 - num2;
    sumEl.textContent = "Subtract: " + sub;
    addEl.textContent = "Subtract = 8 - 2";
}

function divide() {
    let divi = num1 / num2;
    sumEl.textContent ="Divide: " + divi;
    addEl.textContent = "Divide = 8 / 2";
}

function multiply() {
    let mul = num1 * num2;
    sumEl.textContent = "Multiply: " + mul;
    addEl.textContent = "Multiply = 8 * 2";
}