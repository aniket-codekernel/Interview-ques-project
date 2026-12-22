// //1. Two Sum: return the indexes of two numbers that add up to a target.
// let a1 = [1,2,3,4,5,6,7,8,9]
// //console.log(a)

// let target = 10
// let alin = a1.length
// let found = false

// for (let i = 0; i < alin; i++) {
//     let num = a1[i]
//     console.log(num)
    
//     for (let b = i + 1; b < alin; b++) {
//         let num2 = a1[b]
//         let sum = num + num2
//         if (sum === target) {
//             console.log(`this is index no: ${i} and ${b} and this is number ${num} and ${num2}`)
//             found = true
//             break;
//         }  
            
//     }

//     if (found) {
//         break
//     }else{
//         continue
//     }
// }

// //============================================================================================================

// //2. Move all zeros to the end while keeping the order of the others.
// let b = [1,0,2,0,3,0,4,0,5,0,]
// console.log(b)

// let blen = b.length
// //console.log(blen)

// for (let i = 0; i < blen; i++) {
//     let num = b[i]
//     if (num === 0) {
//         for (let x = i + 1; x < blen; x++) {
//             let num2 = b[x]
//             b[i]=b[x] 
//             b[x]=num
//             console.log(b)
//             break
//         }
//     }else{
//         continue
//     }

//     if (i === 9) {
//         i=0
//     }else{
//         continue
//     }

//     if(b[5] === 0 & b[6]===0 & b[7]===0 & b[8]===0 & b[9] === 0){
//         break
//     }else{
//         continue
//     }


// }
// console.log(b)

// //=============================================================================================================================================

// //3. Rotate an array by k positions (left and right). What does this mean
// let a = [1, 2, 3, 4, 5];

// let k = 2;
// let len = a.length;

// k = k % len;

// for (let i = 0; i < k; i++) {
//     let last = a.pop();
//     a.unshift(last);
// }

// console.log(a); // [4, 5, 1, 2, 3]

// //===========================================================================================================================================================

// //4. Flatten a nested array (one level, then any depth).
// let arr = [1, [2, 3], [4, [5, 6]], 7]
// let newarr =[]
// let arrlen = arr.length
// console.log(arr)

// for (let i = 0; i < arrlen; i++) {
//     let num = arr[i]
//     let typeofnum = typeof num
//     let arrayisarray=Array.isArray(num)

//     if (typeofnum == "number" && Array.isArray(num)=== false) {
//         newarr.push(num)
//     }else if(typeofnum == "object" && Array.isArray(num) === true){
//         let firstnum = arr[i]
//         let firstnumlen = firstnum.length
//         for (let a = 0; a < firstnumlen; a++) {
//             let secnum = arr[i][a]
//             let secnumtypeof = typeof secnum
//             let arrayisarrarsec = Array.isArray(secnum)
//             if (secnumtypeof == "number" && Array.isArray(secnum) === false) {
//                 newarr.push(secnum)
//             } else if(secnumtypeof == "object" && Array.isArray(secnum) === true){
//                 let thirdnum = arr[i][a]
//                 let thirdnumlen = thirdnum.length

//                 for (let x = 0; x < thirdnumlen; x++) {
//                     let forthnum = arr[i][a][x]
//                     let forthnumtypeof = typeof forthnum
//                     let forthnumarrayisarray = Array.isArray(forthnum)

//                     if (forthnumtypeof == "number" && Array.isArray(forthnum) === false) {
//                         newarr.push(forthnum)
//                     }else{
//                         continue
//                     }
//                 }
//             }           
//         }

        


//     }
// }
// console.log(newarr)

// //===================================================================================================================================================================================================================================

// //5. Split an array into chunks of size n.
// let arrsp = [1,2,3,4,5,6,7,8,9,10,11]

// console.log(arrsp)

// let newarrsp=[]


// while (0 < arrsp.length) {
//     let num = arrsp.splice(0,3)
//     newarrsp.push(num)
// }
// console.log(arrsp)
// console.log(newarrsp)

//================================================================================================================================================================================

//6. Find the intersection and union of two arrays.
// let arr1 = [1, 2, 3, 4, 5];
// let arr2 = [3, 4, 5, 6, 7];
// let commonelement = []




// let arr1len = arr1.length
// let arr2len = arr2.length

// for (let i = 0; i < arr1len; i++) {
//     let num = arr1[i]

//     for (let x = 0; x < arr2len; x++) {
//         let newnum = arr2[x]

//         if (num === newnum) {
//             commonelement.push(num)
//         }
//         else{
//             continue
//         }
//     }
// }
// console.log("This is about a common element:",commonelement)



// let union = arr1.concat(arr2)
// let unionlen = union.length
// let unionarr = [...arr1]


// for (let y = 0; y < unionlen; y++) {
//     let num = union[y]
    
//     if (unionarr.includes(num)) {
//         continue
//     }else{
//         unionarr.push(num)
//     }
// }
// console.log("This is a union arr:",unionarr)

//==================================================================================================================================================

//7. Find the missing number in an array containing 1 to n.

let misnum = [1,2,3,5,6,7]
console.log(misnum)
let findnum = 1
let misnumlen = misnum.length

for (let i = 0; i < misnumlen; i++) {
    let num = misnum[i]

    if (num === findnum) {
        findnum = findnum + 1
    }else{
        console.log("This is a number that is missing:",findnum)
        misnum.splice(i,0,findnum)
        console.log(misnum)
        break
    }
}



