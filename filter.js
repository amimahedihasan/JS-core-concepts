/*

JavaScript filter() Method


Definition:
-------------
filter() is an array method that **creates a new array with all elements that pass the test implemented by the provided function**.
- If no elements pass the test, it returns an empty array.

Syntax:
-------------
array.filter((element, index, array) => {
    // return true or false
});

- element → current array element
- index → optional, index of current element
- array → optional, original array
*/

const numbers = [2, 4, 7, 89, 99, 75, 5, 42]

// Filter even numbers
const evenNumbers = numbers.filter(num => num % 2 === 0)
console.log(evenNumbers) 
// Output: [2, 4, 42]

const friends = ['zabed', 'naved', 'khalid', 'sajed', 'nahiid', 'nafiz']

// Filter friends whose name starts with 'n'
const nFriends = friends.filter(frd => frd[0] === 'n')
console.log(nFriends)
// Output: ['naved', 'nahiid', 'nafiz']

const products = [
    { name: 'Laptop', price: 45205 },
    { name: 'Tablet', price: 45265 },
    { name: 'LCd', price: 4205 }
]

// Filter products with price > 40000
const higstPrices = products.filter(prd => prd.price > 40000)
console.log(higstPrices)
// Output: [
//   { name: 'Laptop', price: 45205 },
//   { name: 'Tablet', price: 45265 }
// ]