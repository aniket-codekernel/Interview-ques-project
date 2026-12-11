//Function Toolkit
//Make my own map
//map()
// Creates a new array by transforming every element.


let number = [1,2,3,4,5,6]
//console.log("This is a your first array:",number)
let length = number.length


let empty = []
for (let i = 1; i <= length; i++) {
    let newmum = number.shift() * 2
    //console.log(newmum)
    empty.push(newmum)
}
//console.log("This is a your own made array mymap:",empty)

//==================================================================================================


//Filter
//Creates a new array containing elements that satisfy a condition

//myfilter
let filnumber = [1,2,3,4,5,6]
console.log("This is a first new array:",filnumber)
let fillength = filnumber.length



let filempty=[]
for (let i = 0; i <= fillength; i++) {
    let num = filnumber.shift()
    if (num % 2 === 0) {
        filempty.push(num)
    }
}
console.log("This is a array i make myfilter:",filempty)

//========================================================================================================================

//Make a counter
//mycounter
function counter() {
    let count = 0
    return function(){
        count ++
        return count
    }
}
let counter1 = counter()
console.log(counter1())
console.log(counter1())





