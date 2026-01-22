// repeat karne ko loop kahte hai
// for while do-while forin forof foreach
// for
// 1 1 1 1 1 1 1 1 1 1
// 1 2 3 4 5 6 7 8 9 10

// kaha se jaana hai -> kaha tak jaana hai -> kaise jaana hai
// for

// 1 - 50 


// kaha se jaana hai -> kab rukna hai -> kaise jaana hai
// while 

// 1 - while meeting any condition 

// 1 - 40 for 
// 20 -30 for 
// tab tk chalna jab tk hello na aajaye - while
// laal color ka ped  - while
// bhalu miley jab jiske upar hiran baitha hai - while
// tab ruk jana jab tumhe girlfriend mil jaaye - while


// for 
// 1 - 100
// for(let i = 1; i < 101; i++){
//     console.log("Indexing: ", i)
// }

// let num = 1; start;
// while(num <= 20 end;){
//     // code 
//     string = "I love you ❤️" ;
//     console.log(string)
//     num++  change;
// }

// let i = 1;
// while(i<33){
//     //code 
//     console.log(i);
//     i++;
// }


// let i = 12;
// do{
//     console.log(i);
//     i++;
// }
// while(i<2)

// for(let i = 1; i < 201; i++){
//     if(i === 32){
//         continue;
//     }
//     console.log(i)
// }

// Q1. Print numbers from 1 to 10 using a for loop. 
// Q2. Print numbers from 10 to 1 using a while loop.
// Q3. Print even numbers from 1 to 20 using a for loop. 
// Q4. Print odd numbers from 1 to 15 using a while loop.
// Q5. Print the multiplication table of 5 (i.e., 5 x 1 = 5 ... 5 x 10 = 50)
// Q6. Find the sum of numbers from 1 to 100 using a loop.
// Q7. Print all numbers between 1 to 50 that are divisible by 3.
// Q8. Ask the user for a number and print whether each number from  1 to that number is even or odd.
// (e.g., "1 is odd", "2 is even", ...)
// Q9. Count how many numbers between 1 to 100 are divisible by both 3 and 5.

// Q1 
// for(let i = 1; i < 11; i++){
//     console.log(i);
// }

// Q2 
// let number = 10;
// while(number >= 1){
//     console.log(number);
//     number--;
// }

// Q3 
// for(let i = 1; i <=20; i++){
//     if(i%2===0){
//         console.log(i)
//     }
// }

// Q4
// let num = 1;
// while(num <=15){
//     console.log(num);
//     num=num+2;
// }

// Q5
// for (let i = 1; i <= 10; i++){
//     console.log(`5 X ${i} = ${5*i}`)
// }

// Q6 
// count = 0
// for(let i = 1; i <= 100; i++){
//     count = count + i;
//     // console.log(i)
// }
// console.log("Th e sum of number from 1 to 100 is ",count)

// Q7 
// for(let i = 1; i < 51; i++){
//     if (i % 3 === 0){
//         console.log(i)
//     }
// }

// // Q8 
// let val = prompt("Give a number");
// for(let i = 1; i <= val; i++){
//    if(i%2 === 0){
//       console.log(`${i} is even`)
//    }
//    else {
//       console.log(`${i} is odd`)
//    }
// }

// Q9
// for(let i = 1; i <= 100; i++){
//    if (i%3 === 0 && i%5=== 0){
//       console.log(i);
//    }
// }

// related to break and continue
// Q1: Stop at First Multiple of 7
// Write a loop from 1 to 100 that
// - Prints each number
// - Stops completely when it finds the first number divisible by 7

// for(let i =1; i<=100; i++){
//    console.log(i) // goes upto 7
//    if(i%7 === 0){
//       break;
//    }
//    console.log(i) // goes upto 6
// }

//  Q2: Skip Multiples of 3
// Write a loop from 1 to 20 that:
// Skips numbers divisible by 3
// Prints all others

// Use Continue

// Expected output:
// 1 2 4 5 7 8 10 11 ... (no 3, 6, 9, etc.)

// for (let i = 1; i < 21; i++){
//    if(i%3 === 0){
//       continue;
//    }
//    console.log(i);
// }

// Q3: Print First 5 Odd Numbers Only 

// Write a loop from 1 to 100 that:
// Prints only 5 odd numbers
// Then stops the loop

// Use both if, continue, and a counter + break

// Expected output:
// 1 3 5 7 9
//  let count = 0;
// for(let i = 1; i < 101; i++){
//    if(i % 2 ===1){
//       count++;
//       console.log(i);
//    }
//    if(count === 5) break;
// }

// pattern 

// let num = 123456789;
// let count = 0;
// while(num > 0){
//    count++;
//    num = Math.floor(num/10);
//    console.log(num)
// }