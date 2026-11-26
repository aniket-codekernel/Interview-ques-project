//Number Game Hub


//Input
let mainu = Number(prompt("Tell we what did you want to check (1.Even / Odd 2.Leap year 3.Prime checker 4.FizzBuzz 1 to N 5.Pattern printer (triangle or pyramid) 6.Guess the number (random 1 to 20, max 5 tries) ) You can enter a number of method If you want to excit it eneter number 0"))
let numtype = typeof mainu
let corectinpu = false

//Input validation
if (numtype == "number" && mainu <= 6) {
    corectinpu = true
}

//Check Input
if (corectinpu) {

} else {
    alert("Please give me correct input Resert page and try again")
}

//Metod check
if (mainu == 0) {
    console.log("Thanks for input please Welcome Back")
}
else if (mainu == 1) {
    //1.Even / Odd
    let num = Number(prompt("Enter a Number to check its Even or Odd"))

    if (num % 2 != NaN) {
        console.log(`Please enter a correct number to check Even and Odd: ${num}`)
    }
    else if (num % 2 == 0) {
        console.log(`Your given number is Even: ${num}`)
    }
    else if (num % 2 != 0) {
        console.log(`Your given number is odd: ${num}`)
    }
}
else if (mainu == 2) {
    //Leap Year
    let numyar = Number(prompt("Enter a Year to check a its a Leap Year or Not"))

    if (Number.isFinite(numyar) == false) {
        console.log(`Please enter a corect a year number to check its leap year or not: ${numyar}`)
    }
    else if (numyar % 400 == 0 || numyar % 4 == 0) {
        console.log(`Your given Year is a Leap Year: ${numyar}`)
    }
    else if (numyar % 100 != 0) {
        console.log(`Your given Year is a Not a Leap Year: ${numyar}`)
    } else {
        console.log(`Sorry, Something is Wrong please try again`)
    }
}
else if (mainu == 3) {
    //Prime Checker
    let primenum = Number(prompt("Enter a number to check a its a prime number or not"))
    let prime = true

    if (Number.isFinite(primenum) == false) {
        alert(`Please Enter a correct number to check a prime number: ${primenum}`)
    }
    else if (primenum <= 1) {
        prime = false
    }
    else if (Number.isFinite(primenum) == true) {
        for (let i = 2; i < primenum; i++) {
            if (primenum % i === 0) {
                prime = false
                break
            }
        }
    }

    if (prime) {
        console.log(`Your give number is a Prime number: ${primenum}`)
    }
    else {
        console.log(`Your given number is a Not prime number: ${primenum}`)
    }
}
else if (mainu == 4) {
    // 4.FizzBuzz 1 to N
    let fir_FizzBuzz_num = Number(prompt("Enter a first Starting number to find a FizzBuzz"))
    let las_FizzBuzz_num = Number(prompt("Enter a first Starting number to find a FizzBuzz"))

    if (Number.isFinite(fir_FizzBuzz_num) == false || Number.isFinite(las_FizzBuzz_num) == false) {
        alert(`Sorry please enter a correct a number to find a FizzBuzz`)
    }

    for (let i = fir_FizzBuzz_num; i <= las_FizzBuzz_num; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            console.log(`Your given number is a FizzBuzz: ${i}`)
        }
        else if (i % 5 === 0) {
            console.log(`Your give number is a Buzz: ${i}`)
        }
        else if (i % 3 === 0) {
            console.log(`Your given number is a FizzBuzz: ${i}`)
        }
        else {
            console.log(i)
        }
    }
}
else if (mainu == 5) {
    //5.Pattern printer (triangle or pyramid)
    let patt_name = prompt("Tell me in which pattern Printer should you want to do: 1.Triangle 2.Pyramid")
    patt_name = patt_name.toUpperCase()
    console.log(patt_name)


    if (patt_name == "TRIANGLE") {
        let a = 5
        let star = "";
        for (let i = 0; i < a; i++) {
            star = star + "*"
            console.log(star)
        }
    }
    else if (patt_name != "TRIANGLE") {
        alert(`Please enter a correct name of Pattern Printer`)
    }
    if (patt_name == "PYRAMID") {
        let a = 5
        for (let i = 1; i <= a; i++) {
            let star = ""
            let space = ""
            for (let x = 1; x <= a - i; x++) {
                space = space + " "
            }

            for (let z = 1; z <= i; z++) {
                star = star + "* "
            }
            console.log(space + star)
        }
    }
    else if(patt_name != "PYRAMID"){
        alert(`Please enter a correct name of Pattern Printer`)
    }
}
else if(mainu == 6){
    //Guess the number (random 1 to 20, max 5 tries)
    let fixnum = Math.floor(Math.random() * 20) + 1
    
   
    for (let i = 0; i < 5; i++) {
        let chagenum = Number(prompt("Enter a Number bet'n 1 to 20 guess a number:"))
        let numrigh = false

        if(Number.isFinite(chagenum) == false){
            alert(`Please enter a correct number: ${chagenum}`)
        }
        else if(chagenum >= 1 && chagenum <=20){
            numrigh = true
        }

        if (fixnum == chagenum && numrigh) {
            console.log(`Your given number is correct ${fixnum} === ${chagenum}`)
            break
        }
        else if(fixnum != chagenum){
            console.log(`Your give number is a not correct ${fixnum} !== ${chagenum}`)
        }else{
            console.log(`Something is wrong Please try again`)
        }

    }
}






