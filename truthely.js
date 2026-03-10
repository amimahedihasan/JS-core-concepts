/*
Falsy values in JavaScript:
0
''
null
undefined
false
NaN
*/

let price = 0;

/*
0 is a falsy value
*/
if (price) {
    console.log('True');
} else {
    console.log('False');
}

/* Output:
False
*/


/*
! (NOT operator)
It reverses the boolean value
*/

if (!price) {
    console.log('Falsely');
} else {
    console.log('Truthly');
}

/*
price = 0
0 is falsy
!0 becomes true
*/

/* Output:
Falsely
*/


/*
!! (Double NOT)
It converts any value to true boolean or false boolean
*/

let value = Number;

/*
Number is a function
Functions are truthy
!!Number → true
*/

if (!!value) {
    console.log(value);
}

/* Output:
[Function: Number]
*/