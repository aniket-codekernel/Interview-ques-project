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

// //================================================================================================================================================================================

// //6. Find the intersection and union of two arrays.
// let arr1 = [1, 2, 3, 4, 5];
// let arr23 = [3, 4, 5, 6, 7];
// let commonelement = []




// let arr1len = arr1.length
// let arr23len = arr23.length

// for (let i = 0; i < arr1len; i++) {
//     let num = arr1[i]

//     for (let x = 0; x < arr23len; x++) {
//         let newnum = arr23[x]

//         if (num === newnum) {
//             commonelement.push(num)
//         }
//         else{
//             continue
//         }
//     }
// }
// console.log("This is about a common element:",commonelement)



// let union = arr1.concat(arr23)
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

// //==================================================================================================================================================

// //7. Find the missing number in an array containing 1 to n.
// let arr9 = [2, -4, 3, -1, 5, -6, 2, 4];
// let arr2 =[...arr9]
// let arrlen1 = arr9.length - 1
// console.log(arr)

// let start = 0
// let end = 0
// let max = 0
// let add = 0
// let newst = 0

// //[2, -4, 3, -1, 5, -6, 2, 4]

// let i = 0
// while (i <= arrlen1) {
//     let num = arr9[i]
//     add = add + num

//     if (max < add) {
//         max = add
//         end = i
//         newst = start
        
//     }

//     if (i == arrlen1 && arr9.length > 1 ) {
//         i = -1
//         arr9.shift()
//         arrlen1 = arr9.length - 1
//         start = start + 1
//         add = 0
//     }


//     i++
// }
// console.log("This is a maxuam value:",max)
// console.log("This is a start index value:",end)
// console.log("This is a last index value:",end)


//9. Sort an array of objects by a property (e.g. age, name).
//Acending Order => smallest to largest [1,2,3,4,5]
//Desnding Order => Largest to smallest [5,4,3,2,1]


// let students = [
//     { name: "Rahul", age: 25 },
//     { name: "Amit", age: 18 },
//     { name: "Sahil", age: 22 },
//     { name: "John", age: 20 }
// ];
// //console.log(students)

// let sortstudents = []
// sortstudents.length = sortstudents.length + students.length

// let studentslen = students.length - 1

// /*
// let students = [
//     { name: "Rahul", age: 25 },
//     { name: "Amit", age: 18 },
//     { name: "Sahil", age: 22 },
//     { name: "John", age: 20 }
// ];
// */
// let add = 0
// let indexvalue = 0
// let check = +Infinity
// let i = 0
// while (i <= studentslen) {
//     let num = students[i]
//     let objvalue = num.age

//     if (objvalue < check) {
//         check = objvalue
//         indexvalue = i
//     }

//     if (studentslen == i && students.length > 0) {
//         sortstudents[add] = students[indexvalue]
//         students.splice(indexvalue,1)
//         studentslen = students.length - 1
//         check = +Infinity
//         add++
//         i = - 1

//     }
//     i++
// }

// console.log("This is a sortstudent:",sortstudents)

//====================================================================================================================================

//10.Find all pairs in an array whose sum equals a given number.
let arr = [2, 4, 3, 5, 7, 8, 1]
console.log(arr)
let target = 9




for (let i = 0; i < arr.length; i++) {
    let num = arr[i]

    for (let x = i+1; x < arr.length; x++) {
        let xnum=arr[x]

        let add = num + xnum

        if (add === target) {
            let vakue = [num,xnum]
            console.log("This is a pair that give sume equal to target:",vakue)
        }
    }
}
























