// Array of numbers
const numbers = [1, 2, 3, 4, 5]

// Example 1: Using map to double the numbers
// map() returns a new array
const doubled = numbers.map(num => num * 2)
console.log(doubled) // [2, 4, 6, 8, 10]

// Example 2: Using map to square the numbers
// map() returns a new array
const square = numbers.map(num => num * num)
console.log(square) // [1, 4, 9, 16, 25]

// Example 3: Extract first letter of each string
// map() is used to transform each element
const friends = ['zabed', 'naved', 'khalid', 'sajed']
const fristLetter = friends.map(frd => frd[0])
console.log(fristLetter) // ['z', 'n', 'k', 's']

// Example 4: Working with objects
const products = [
    { name: 'Laptop', price: 45205 },
    { name: 'Tablet', price: 45265 },
    { name: 'LCd', price: 4205 }
]

// map() to get product names in uppercase
// map() allows access to index and original array
const names = products.map((pd, index, productsArray) => {
    const upperCaseName = pd.name.toUpperCase()
    console.log(index, upperCaseName, productsArray) 
    return upperCaseName // map returns this value into new array
})
console.log(names) // ['LAPTOP', 'TABLET', 'LCD']

// forEach example
// forEach does NOT return a new array, only performs side effects
const result = products.forEach(pd => console.log(pd.name))
console.log(result) // undefined because forEach does not return anything

/*
💡 Difference between map and forEach:

1. map() 
   - Returns a new array 
   - Can transform data
   - Does not modify original array unless explicitly done

2. forEach() 
   - Returns undefined
   - Used for side effects (like console.log)
   - Cannot chain methods

*/