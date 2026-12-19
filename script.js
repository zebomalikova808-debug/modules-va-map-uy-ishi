// let numbers = [10, 20, 30, 40, 50]; // [100, 200, 300, 400, 500]

// let newNumbers = [];

// numbers.forEach((item) => {
//     newNumbers.push(item * 10);
// });

// console.log(newNumbers);

// let newNumbersMap = numbers.map((item) => {
//     return item *10
// });

// console.log(newNumbersMap)

// import salom, { a, addNumbers } from "./main.js";
// import { hello } from "./second.js";

// console.log(a);
// salom();
// addNumbers(10, 100);
// addNumbers(20, 10);
// addNumbers(105, 10);

// hello();

let a = Number(prompt("Birinchi sonni kiriting"));
let b = Number(prompt("Ikkinchi sonni kiriting"));


import { plusFunc } from './1.js';
import { minusFunc } from './2.js';
import { kopaytirishFunc } from './3.js';
import { bolishFunc } from './4.js';
import { darajaFunc } from './5.js';


let plus = document.getElementById("plus");
let minus = document.getElementById("minus");
let kopaytirish = document.getElementById("kopaytirish");
let bolish = document.getElementById("bolish");
let daraja = document.getElementById("daraja");

plus.onclick = () => {
    alert(plusFunc(a, b));
};

minus.onclick = () => {
    alert(minusFunc(a, b));
};

kopaytirish.onclick = () => {
    alert(kopaytirishFunc(a, b));
};

bolish.onclick = () => {
    alert(bolishFunc(a, b));
};

daraja.onclick = () => {
    alert(darajaFunc(a, b));
};
