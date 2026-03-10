/*
JavaScript find() Method
Definition:
-------------
find() is an array method that **returns the first element in the array that satisfies a provided testing function**.
- If no element satisfies the condition, it returns undefined.

Syntax:
-------------
array.find((element, index, array) => {
    // return true or false
});

- element → current array element
- index → optional, index of current element
- array → optional, original array
*/

const products = [
    { name: 'Laptop', price: 45205 },
    { name: 'Tablet', price: 45265 },
    { name: 'LCD', price: 4205 }
]

// Using find() to get the product with name 'Laptop'
const higstPrices = products.find(prd => prd.name === 'Laptop')

console.log(higstPrices)
// Output: { name: 'Laptop', price: 45205 }