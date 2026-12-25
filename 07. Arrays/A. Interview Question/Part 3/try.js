
// let a = [1,2,3,4,5]
// console.log(a)

// let alin = a.length - 1 
// //console.log(alin) //4
// //console.log(a.length)//5

// i = 0
// while (i <= alin) {
//     console.log(a[i])


//     if (i == alin && a.length > 1 ) {
//         i = -1
//         a.shift()
//         alin = a.length - 1
//         console.log(a)
//         console.log("This is a aline:",alin)
//     }
//     i++
// }
    

    if (i == arrlen && arr.length > 1 ) {
        i = -1
        arr.shift()
        arrlen = arr.length - 1
        console.log(arr)
        console.log("This is a aline:",arrlen)
        start = start + 1
        console.log("This is a start",start)
    }
