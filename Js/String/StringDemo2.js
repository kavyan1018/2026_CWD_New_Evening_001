// indexof & lastindexof 

// let str = "Hello World !"
// console.log(str)
// console.log(str.indexOf("l"))
// console.log(str.lastIndexOf("l"))


// slice(strat, end) -> string -> part of string 

// let str = "JavaScript"
// console.log(str)
// // console.log(str.slice(start - 0, end - 1))
// console.log(str.slice(0, 4))
// console.log(str.slice(4, 10))
// console.log(str.slice(0 , 10))
// console.log(str.slice(-10))    // rev
// console.log(str.slice(-6, -2))


// subString

// let str = "Hello World !"
// console.log(str)
// console.log(str.substring(0, 4))
// console.log(str.substring(4, 10))
// console.log(str.substring(-4, 4))
// console.log(str.substring(4, 0))


// trim -> remove the white space efrom the both side 

// let str = "     Java Script      "

// console.log(str)
// console.log(str.length)

// // trim
// console.log(str.trim())
// console.log(str.trim().length)

// // start
// console.log(str.trimStart())
// console.log(str.trimStart().length)

// // end
// console.log(str.trimEnd())
// console.log(str.trimEnd().length)



// Replace() -> letter , word -> string change 

// let str = "Java is Easy, Java is Popular"

// console.log(str)
// // console.log(str.replace("exit word", "new word"))
// console.log(str.replace("Java", "JavaScript"))
// console.log(str.replaceAll("Java", "JavaScript"))


// includes -> string that word is present or not -> t or f

// let str = "Welcome to JavaScript"

// console.log(str)
// console.log(str.includes("Python"))
// console.log(str.includes("Java"))
// console.log(str.includes("JavaScript"))
// console.log(str.includes("t"))



// split -> separator 

// let str = "C, C++, JAVA, JAVASCRIPT, PYTHON"
// let str = "C C++ JAVA JAVASCRIPT PYTHON"

// console.log(str)
// console.log(str.split(","))
// console.log(str.split(" "))


// repeat()

// let str = "Hello "

// console.log(str)
// console.log(str.repeat(3))
// console.log(str.repeat(13))


// strat with & end with

// let str = "Java Script"

// console.log(str)
// console.log(str.startsWith("j"))
// console.log(str.startsWith("J"))
// console.log(str.startsWith("Java"))


// console.log(str.endsWith("t"))
// console.log(str.endsWith("sri"))
// console.log(str.endsWith("t"))


// pad -> srart , end 

let str = "1234"

console.log(str)
// console.log(str.padStart(targetlenght, "padstring"))
console.log(str.padStart(12, "X"))
console.log(str.padStart(5, "*"))


// end

console.log(str.padEnd(10, "*"))