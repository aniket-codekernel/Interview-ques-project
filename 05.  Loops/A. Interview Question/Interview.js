//Interview


//Find the largest and second-largest number in an array without sort() or Math.max().

let arr=[120,256,598,874,100]
console.log(arr)
let largest = 0
let secclargest = 0

//et arr=[41,45,25,78,145]
for (let i = 0; i < arr.length; i++) {
    let a = arr[i]
    if (a > largest) {
        largest = a
    }else if(a < largest && a>secclargest){
        secclargest = a
    }
}
console.log(largest)
console.log(secclargest)


