/*

JavaScript reduce() Method

Definition:
-------------
reduce() is an array method that **reduces an array to a single value** by applying a function on each element.
It is commonly used for sum, product, max, min, or creating objects/arrays from arrays.

Syntax:
-------------
array.reduce((accumulator, currentValue, index, array) => {
    // logic
}, initialValue);

- accumulator → stores the accumulated value from previous iterations
- currentValue → current element being processed
- index → optional, index of current element
- array → optional, original array
- initialValue → starting value for accumulator (optional but recommended)
*/

const numbers = [43, 6, 7, 8, 84]

// Traditional for loop method (commented out)
// let sum = 0
// for (const num of numbers){
//     sum = sum + num
// }
// console.log(sum)

// Using reduce() to calculate total
const total = numbers.reduce((accumulator, number) => accumulator + number, 0)

console.log(total) // 148