/* Closure (Definition)

Closure হলো এমন একটি feature যেখানে একটি inner function তার outer function-এর variables access করতে পারে, এমনকি outer function শেষ হয়ে গেলেও।

সহজ ভাষায়:

Closure = Function + তার outer scope এর variables মনে রাখা
*/

Example-1
function outerFunctin (){
    function innerFunction(){
        console.log('This is the inner function')
    }
    return innerFunction;
}
const result = outerFunctin()
result();
// console.log('In the outside', output)

Example-2

function counter (){
    let count = 0;
    function increment (){
        count++;
        console.log('Value of count', count);
        
    }
    return increment
}
const count1 = counter()
count1()
count1()
count1()
count1()
count1()

Example-3
function counter (owner){
    let count = 0;
    function increment (){
        count++;
        console.log('Value of count',owner, count);
        
    }
    return increment
}
const rahimCounter = counter('Rahim')
const karimCounter = counter('karim')
rahimCounter()
rahimCounter()
rahimCounter()
rahimCounter()
karimCounter()
karimCounter()
rahimCounter()
rahimCounter()
