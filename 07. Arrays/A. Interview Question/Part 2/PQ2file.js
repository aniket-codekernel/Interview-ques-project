//1. Find the largest and smallest element in an array.
let a = [1,4,5,7,3,-1,8,4,10,9,6]
let b = Array.from(new Set(a))
//console.log(b)

let len = b.length
//console.log(len)

let lar = -Infinity
let sma = +Infinity

for (let i = 0; i < len; i++) {
let num= b.shift()

if (typeof num === "number") {

if (num > lar) {  
  lar = num  
}  
if(num < sma){  
  sma = num  
}

}
else{
alert("please enter a correct a number in array")
}
}
console.log(lar)
console.log(sma)

//=================================================================================°°°°°°

//2. Reverse an array without using reverse().

let c = [1,2,3,4,5,6,7,8,9,10]
//console.log(c)
let Rlen = c.length
//console.log(Rlen)

let rarray=[]
for (let i = 0; i < Rlen; i++) {
let num = c.pop()
rarray.push(num)
}
console.log(rarray)

//==================================================================================================================

//3. Find the sum and average of all elements.

let d = [1,2,3,4,5,6,7,8,9]
//console.log(d)
let e = d

let sumlen = d.length

let sum = 0

for (let i = 0; i < sumlen; i++) {
let num = d.shift()

if (typeof num === "number") {
sum = sum + num
}else{
alert("please enter a correct number  in values of array")
}
}
console.log(sum)
console.log(sum/sumlen)

//=====================================================================

//4. Count even and odd numbers.
let f =[1,2,3,4,5,6,7,8,9,10]
let g = f

let eolen = g.length
console.log(eolen)

for (let i = 0; i< eolen;i++) {
let num = g.shift()

if (typeof num === "number") {
if (num % 2 === 0) {
// console.log("even",num)
}else{
// console.log("odd",num)
}
}else{
alert("please enter a number only")
}
}

//============================

//5. Remove duplicates from an array.
let h = [1,2,3,4,5,6,4,7,3]
let i = Array.from(new Set(h))
//console.log(h)
///console.log(i)

//===========================

//6. Merge two arrays into one.
let j = [1,2,3,4,5,6]
let k = [7,8,9,10]
let l = j.concat(k)
console.log(l)

//==================================================||||||||||||

//7. Find the second largest element.
let m = [1,12,13,16,2,4,5,17,18,12,13,9]
let n = Array.from(new Set(m))
console.log(n)

let seclen = n.length

let lar1 = - Infinity
for (let i = 0; i < seclen; i++) {
let num = n.shift()
console.log(num)

if (typeof num === "number") {

if (num > lar1) {  
  lar1 = num  
}

}else{
alert("please enter a correct number ")

}
}
console.log("This is largest",lar1)

let o = Array.from(new Set(m))
console.log(o)

let seclen1 = o.length

let secleargest = -Infinity
for (let i = 0; i < seclen1; i++) {
let secnum = o.shift()

if (secnum < lar1 && secleargest < secnum) {
secleargest = secnum
}
}
console.log(secleargest)

//==================================================================

//8. Check whether an array is slorted (ascending).

let p  = [1,2,3,4,5,6,7,8,9]
let q = Array.from(new Set(p))

let asclean = q.length

let ascending = true
let check = -Infinity
for (let i = 0; i < asclean; i++) {
let num = q.shift()

if (num > check) {
ascending = true
check = num
}else{
ascending = false
break
}
}

if (ascending === true) {
console.log("your given array is a ascending order")
}else{
console.log("your given array is not is aceding order")
}

//=======================================================

//9. Find the index of a given element (without indexof).
let r = [1,2,3,4,5,6,7,8,9,]
let s = Array.from(new Set(r))

let target = 6
let findlen= s.length

let index = 0
for (let i = 0; i < findlen; i++) {
let num = s.shift()

if (typeof num === "number") {

if (num === target) {  
  console.log("This is your given number and index",index,target)  
  break  
}else{  
  index=index + 1  
  }

}else{

}

}

//==============================================================

//10. Count how many times each element appears (frequency map).

let t = [1,2,3,4,5,3,2,8,6,4,9,8,6,3,4,5,8,6,4,8]
console.log(t)

let freqlen = t.length

let frequency = {}

for (let i = 0; i < freqlen; i++) {
let num = t.shift()

if (num in frequency) {
frequency[num]++
}else{
frequency[num] = 1
}

}
console.log(frequency)

//==================================================================

//11. Remove all falsy values from an array.
let u =  [null,undefined,false,0,-0,"",NaN,1,5,6,"kdijrj",97,"iggjkj"]
console.log(u)
let v = [...u]

let falselen = v.length
let newfalseval = []

for (let i = 0; i < falselen; i++) {
let num = v[i]

if (num === null || num === undefined || num === false || num === 0 || num === -0 || num === "" || Number.isNaN(num)) {
newfalseval.push(num)
}else{

}
}
console.log(newfalseval)

//========================================================================================================
//12. Find the longest string in an array of strings.
let a1 = ["Aniket","ABCDEFGHIJKL","Sanjay","Dhok"]
console.log(a1)

let a1len = a1.length
console.log(a1len)

let largeind = 0
let char =0
for (let i = 0; i < a1len; i++) {
    let num = a1[i]
    let numlen = num.length

    if (char < numlen) {
        char = numlen
        largeind = i
    }
}
console.log("This is a largest string in a Array:",char ,a1[largeind])

//========================================================================================================================

//13.Check whether an array is a palindrome.
let b1 = [1,2,3,2,1]
console.log(b1)

let b1len = b1.length
console.log(b1len)

let reversearray = []
for (let i = 0; i < b1len; i++) {
    let num = b1[i]
    reversearray.unshift(num)
}

let samearray = true
if (b1.length === reversearray.length) {
    samearray = true

    for (let i = 0; i < b1.length; i++) {
        let firstnum = b1[i]
        let secnum = reversearray[i]

        if (firstnum === secnum) {
            samearray = true
        }else{
            samearray = false
            break
        }
    }
}else{
    samearray = false
}

if (samearray) {
    console.log(`Your given array is a palindrome ${b1} === ${reversearray}`)
}else{
    console.log(`Your given array is a not palindrome ${b1} !== ${reversearray}`)
}

//==============================================================================================================================================

//14. Print all elements at even indexes.
let c1 = [10, 20, 30, 40, 50, 60, 70];
console.log(c1)

let c1len = c1.length

for (let i = 0; i < c1len; i++) {


    if (i%2 === 0) {
        console.log(c1[i])
    }

}

//========================================================================

//15. Insert an element at a given index without overwriting.
let d1 = [1,2,3,4,5,6,7,8,9]
console.log(d1)
let d1len = d1.length = d1.length+1
console.log(d1)
console.log(d1len )
//Insert number at 4 index 99 value

for (let i = d1len - 1; i >= 0 ; i--) {
    let num = d1[i]

    if (i == 4) {
        d1[i] = 99
        break
    }else{
        d1[i] = d1[i-1]
    }

}

console.log(d1)

//==========================================================================================================
//16. Find the first non-repeating element.
let t1 = [1,2,3,4,5,3,2,8,6,4,9,8,6,3,4,5,8,6,4,8,1]
console.log(t1)
let t2 = [...t1]
t2 = Array.from(new Set(t2))

let freqlen1 = t1.length
let freqlen2 = t2.length

let frequency1 = {}

for (let i = 0; i < freqlen1; i++) {
let num = t1.shift()

if (num in frequency1) {
frequency1[num]++
}else{
frequency1[num] = 1
}

}
console.log(frequency1)



for (let i = 0; i < freqlen2; i++) {
  let num = t2[i]
  let str = String(num)
  let val = frequency1[str]

  if (val === 1 ) {
    console.log("This is your first non repating value",str)
    break
  }else{
    continue
  }
  
}

