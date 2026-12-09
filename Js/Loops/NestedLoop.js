// for (let i = 0; i < 5; i++) {

//     let str = "";  // black ele 

//     for (let j = 0; j < 5; j++) {

//         str = str + "*"; // string concatenation

//     }

//     console.log(str);
// }


// let i = 1;

// do {
//     let str = ""

//     let j = 1;
//     do {
//         str = str + "*";
//         j++;
//     } while (j <= i);
//     console.log(str);
//     i++;
// } while (i <= 5);



// let i = 5;

// while(i >= 1){
//     let str = ""

//     let j = 1;
//     while(j <= i){
//         str += "*";
//         j++;
//     }

//     console.log(str);
//     i--;
// }



// *****
// *****
// *****
// *****


for (let i = 0; i < 5; i++) {    // row

    // row
    let row = "";

    for (let j = 0; j < i; j++) {   // cols

        row = row + "*";

    }
    console.log(row)
}