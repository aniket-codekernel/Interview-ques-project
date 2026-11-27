//Print numbers from 1 to 50, but skip multiples of 5 using continue. Stop completely at 40 using break.

let a = 1
let b = 50

             //for
// for (let i = 0; i <= b; i++) {
//     if (i == 40) {
//         break
//     }
//     else if(i % 5 == 0){
//         continue
//     }
//     else{
//         console.log("This is a this number:", i)
//     }
// }


//===============================================================================

//Loop over an array with for...of, and over an object with for...in. Explain the difference.

//A. FOR Loop
//  .Kaha se jaana hai -> kaha tak jaana hai ->kaise jaana hai 
// ex:1 to 40 for, 20 to 30 for, 30 to 40 for

//B..While loop
////We use for when we did not know who much no. of iteratons it will take

//. for..in
//for...in is used to loop through the keys (property names) of an object — not arrays directly (though it can work on arrays, it's not recommended for them).

////I. For of
//for...of is used to loop through the values directly of iterable things — arrays, strings, Maps, Sets. It's the most common loop for working with array data because you get the actual value, not an index.

////J.Do while loop
//A do...while loop is almost identical to a while loop, with one key difference: it runs the body first, and then checks the condition. This means a do...while loop always executes at least once — even if the condition is false from the start.

