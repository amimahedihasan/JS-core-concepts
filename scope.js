
/*

1. Scope

- Scope = area where a variable is accessible
- Types:
  1. Global Scope → accessible everywhere
  2. Function Scope → accessible inside a function
  3. Block Scope → accessible inside { }
*/

// Global Scope
const globalVar = "I am global";

function showVar() {
    const functionVar = "I am function scope";
    console.log(globalVar); // Accessible
    console.log(functionVar); // Accessible
}

showVar();
// console.log(functionVar); //  Error: not accessible outside function

// Block Scope
if (true) {
    const blockVar = "I am block scope";
    console.log(blockVar); // Accessible inside block
}
// console.log(blockVar); //  Error: not accessible outside block


/*
2. TDZ (Temporal Dead Zone)

- Applies to let and const
- Variable exists but cannot be accessed before declaration
- Example:
*/

const multiply = (a, b) => {
    // console.log(result); //  ReferenceError: result is in TDZ
    const result = a * b;
    return result;
};

console.log(multiply(3, 5)); // 15


/*
3. Hoisting

- JavaScript moves declarations to top of scope
- var is hoisted (undefined if accessed before declaration)
- let and const are hoisted but in TDZ (cannot access before declaration)
*/

// var hoisting
console.log(x); // undefined
var x = 10;

// let/const hoisting
// console.log(y); //  ReferenceError
let y = 20;
const z = 30;


/*
4. var vs let vs const

- var → function scoped, can re-declare, hoisted
- let → block scoped, cannot re-declare, in TDZ
- const → block scoped, cannot reassign, in TDZ
*/

var a = 1;
var a = 2; // allowed

let b = 1;
// let b = 2; // Error

const c = 10;
// c = 20; // Error

const age = 21
