/*
1. Undefined variable
A variable declared but not assigned a value is undefined
*/
let data;
console.log(data); // undefined

/*
2. Missing function arguments
If a function is called with fewer arguments, the missing ones are undefined
*/
const sum = (a, b) => {
    console.log(a, b);
};
sum(4); // 4 undefined

/*
3. Accessing deleted object properties
Deleting a property makes it undefined when accessed
*/
const student = {
    name: 'mahadi',
    age: 45
};
delete student.name;
console.log(student.marks); // undefined
console.log(student.name);  // undefined

/*
4. Deleting array elements
delete removes the element but does not shift array
The deleted position becomes undefined
*/
const arr = [2, 4, 6, 7];
delete arr[1];
console.log(arr[1]);           // undefined
console.log(arr);              // [2, empty, 6, 7]
console.log(typeof undefined); // "undefined"

/*
5. Function without return
A function with no return statement returns undefined
*/
function test() {
    console.log("Hello");
    return; // optional
}
const result = test();
console.log(result); // undefined

/*
all dummery undefined:
1. Variable declared but not assigned → undefined
2. Function parameter not passed → undefined
3. Deleted object property → undefined
4. Deleted array element → undefined
5. Function with no return → undefined
*/