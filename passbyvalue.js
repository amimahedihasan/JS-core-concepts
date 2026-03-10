/*
Pass by Value মানে কি?

Pass by Value মানে হলো variable এর value এর copy function এ পাঠানো হয়, মূল value নয়।

তাই function ভিতরে change করলে original variable পরিবর্তিত হয় না।

সাধারণত primitive types এ হয়।

Primitive types (যেগুলো Pass by Value হয়)

Number

String

Boolean

undefined

null

Symbol

BigInt
*/


function multiply (a,b){
    a = a -2
    b = b-10
    console.log(a,b)
    return a *b

}
let x = 10
let y = 20;
console.log('before calling',x,y)
const result = multiply(x,y,)
console.log(result)
console.log('after calling',x,y)