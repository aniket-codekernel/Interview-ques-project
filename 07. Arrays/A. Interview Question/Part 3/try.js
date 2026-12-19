let b = [1,0,2,0,3,0,4,0,5,0,]
console.log(b)

let blen = b.length
//console.log(blen)

for (let i = 0; i < blen; i++) {
    let num = b[i]
    if (num === 0) {
        for (let x = i + 1; x < blen; x++) {
            let num2 = b[x]
            b[i]=b[x] 
            b[x]=num
            console.log(b)
            break
        }
    }else{
        continue
    }

    if (i === 9) {
        i=0
    }else{
        continue
    }

    if(b[5] === 0 & b[6]===0 & b[7]===0 & b[8]===0 & b[9] === 0){
        break
    }else{
        continue
    }


}
console.log(b)



// for (let i = 0; i < arrlen; i++) {
//     let num = arr[i]
//     let ivalue = i


//     if (i === move) {
//         for (let a = i; a >= 0; a--) {
//             let newnum = arr[i-1]
//             arr[i] =newnum
//             arr[i-1]=num
//             console.log(arr)
//         }
//     } 
//     if (i>=0) {
//         i--
//     }else{
//         i = ivalue
//     }



// }