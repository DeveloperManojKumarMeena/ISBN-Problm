// let input = Number( prompt('Enter 10 digit No for check ISBN Or NOt'));

// let sum = 0;


// if( input.toString().length === 10){

//     for(let i =10 ; i>=1;i--){

//         digit = (input%10)*i;
        
//         sum +=digit;
//         input = Math.floor(input/10)

// }
//  if(sum%11 === 0)console.log("Number is ISBN")
//             else console.log('Number not ISBN')

// }else{
//     console.log("Please Enter 10 Digit Number...")
// }

let input = prompt("Enter 10 digit ISBN:");

let sum = 0;

if (input.length === 10) {

    for (let i = 0; i < 10; i++) {

        let digit;

        if (i === 9 && input[i] === 'X') {
            digit = 10;
        } else {
            digit = Number(input[i]);
            if (isNaN(digit)) {
                console.log("Invalid character found");
                break;
            }
        }

        sum += (i + 1) * digit;
    }

    if (sum % 11 === 0)
        console.log("Number is ISBN");
    else
        console.log("Number not ISBN");

} else {
    console.log("Please Enter 10 Digit Number...");
}

