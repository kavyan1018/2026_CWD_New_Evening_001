// // user 

// let num = parseInt(prompt("Enter the Numebr : "));

// let a = 0;
// let b = 1;


// for (let i = 0; i <= num; i++) {

//     console.log(a);

//     let c = a + b;

//     a = b;
//     b = c;

// }



let start = parseInt(prompt("Enter the Starting Number : "));
let end = parseInt(prompt("Enter the Ending Number : "));


for (let n = start; n <= end; n++) {

    let count = 0;

    for (let i = 1; i <= n; i++) {
        if (n % i === 0) {
            count++;
        }
    }

    if(count === 2){
        console.log(n);
    }
}