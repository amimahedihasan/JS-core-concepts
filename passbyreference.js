function fristSum (arr1,arr2){
    arr1[0] =100
    arr2[0]=200
    const frist = arr1[0]
    const second = arr2[0]
    return frist + second

    
}
const num1 = [1,2,3]
const num2 = [4,5,6]
console.log('before the function call' ,num1,num2)
const result = fristSum(num1,num2)
console.log('after the function call' ,num1,num2)

/*এখানে arrays পাঠানো হয়েছে, আর JS এ arrays = objects → Pass by Reference

তাই function ভিতরে arr1[0] = 100 করলে num1 এর প্রথম element পরিবর্তিত হয়

arr2[0] = 200 করলে num2 এর প্রথম element পরিবর্তিত হয়

frist = arr1[0] = 100

second = arr2[0] = 200

return frist + second = 100 + 200 = 300 */