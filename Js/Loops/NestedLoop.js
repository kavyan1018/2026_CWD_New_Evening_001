// for (let i = 0; i < 5; i++) {

//     let str = "";  // black ele 

//     for (let j = 0; j < 5; j++) {

//         str = str + "*"; // string concatenation

//     }

//     console.log(str);
// }


let i = 1;

do {
    let str = ""

    let j = 1;
    do {
        str = str + "*";
        j++;
    } while (j <= i);
    console.log(str);
    i++;
} while (i <= 5);