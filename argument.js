/*Arguments কী?

Arguments হলো values যেগুলো আমরা function call করার সময় function এর ভিতরে পাঠাই।

এগুলো function এর parameters এর value হিসেবে আসে।
*/
function add(num1,num2){
    console.log('This Is arguments',arguments,arguments[2])
    const args = [...arguments]
    console.log('args:', args)
     return num1+num2
}
add(2,4,6,7)