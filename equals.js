/*
=== (Strict Equality)

When you use ===, JavaScript checks two things:

First, it checks if the values are the same.
Second, it checks if the data types are the same.

Both must be true. If one is different, the result is false.
*/

console.log(2 === 2);      // true
console.log(2 === 3);      // false
console.log(2 === 4);      // false
console.log(2 === '2');    // false (number !== string)


/*
== (Loose Equality)
If the types are different, JavaScript will automatically convert (type coercion) one value to match the other.

1st- It checks value
2nd- It ignores type
*/

console.log(2 == 2);            // true
console.log(2 == '2');          // true (string converted to number)

console.log(0 == false);        // true (false -> 0)
console.log('0' == false);      // true ('0' -> 0)

console.log('1' == true);       // true ('1' -> 1)
console.log(1 == true);         // true (true -> 1)

console.log(null == undefined); // true (special rule)

console.log(NaN == NaN);        // false (NaN is never equal to anything, even itself)

console.log([5] == '5');        // true ([5] -> '5')

console.log({} == {});          // false (different memory reference)