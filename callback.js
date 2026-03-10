
// addEventListener('click', function(event){})

/*
Callback Function কী?

Callback function হলো এমন একটি function যাকে অন্য function এর ভিতরে argument হিসেবে পাঠানো হয় এবং পরে call করা হয়।

সহজভাবে:

Callback = Function যাকে অন্য function এর ভিতরে call করা হয়।
*/
function settleLife(name,isBCs,marrage,patri){
    if(isBCs){
        marrage(patri)

    }

}
function boloKobul (patri){
    console.log('Kobul', patri)
}
settleLife('Tomal',true,boloKobul, 'nari')
// boloKobul('pori')