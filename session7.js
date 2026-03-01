// elements
let numEl1 = document.querySelector("#num1");
let numEl2 = document.querySelector("#num2");
let btnAdd = document.querySelector("#btn-add");
let btnSub = document.querySelector("#btn-sub");
let btnMul = document.querySelector("#btn-mul");
let btnDiv = document.querySelector("#btn-div");
let resultP = document.querySelector("#result");

// functions
function sum() {
  let number1 = Number(numEl1.value);
  let number2 = +numEl2.value;
  let result = number1 + number2;
  resultP.textContent = `Result: ${result}`;
}

function sub() {
  let number1 = Number(numEl1.value);
  let number2 = Number(numEl2.value);
  let result = number1 - number2;
  resultP.textContent = `Result: ${result}`;
}
function multiply() {
  let number1 = Number(numEl1.value);
  let number2 = Number(numEl2.value);
  let result = number1 * number2;
  resultP.textContent = `Result: ${result}`;
}
function divide() {
  let number1 = Number(numEl1.value);
  let number2 = Number(numEl2.value);
  let result = number1 / number2;
  resultP.textContent = `Result: ${result}`;
}

// events
btnAdd.addEventListener("click", sum);
btnSub.addEventListener("click",sub)
btnMul.addEventListener("click",multiply)
btnDiv.addEventListener("click",divide)