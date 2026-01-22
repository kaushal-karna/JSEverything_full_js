// Arithmetic, comparison, logical, assignment, unary, ternary

// + - * / % **
//  = == ===
// < > <= >= ! != !== !! 
// && ||
// ?:

// Arithmetic 
// + - / * % **

// 1 + 2  = 3
// "ka" + "ushal" = "kaushal"

// 12 - 2 = 10

// 12/6 = 2
// 12 * 2 = 24
// 12 %2 = 0
// 12%5 = 2
// 2 ** 3 = 8

// comparison 
// ==  not strict comparison
// === strict
// != not strict
// !== strict
// >=
// <=
// <
// >

// = value dalna hi equal matlab haein 
// let a = 12; // assignment operator

//  12 == 13 // false
//  12 == "12" // true
//  12 === "12" // false

//  12 != 13 // true
//  "kaushal" != "kritika"
//  12 !== "12" // true

// 32>=32

// assignment operatior 

// let a = 12;
//  a+=3;
//  a-=11;
//  a*=2;
//  a/=2;
//  a%=3;

//logical operator 
// && || !
// And operator 
// true && true
// false && true
// true && false
// false && false
// 12>13 && 13>10
// Or operator 
// false || true -> true 
// not operator 
//  alter true to false and false to true 

// unary operator 

// + - ! typeof ++ -- 

// ternary 
// ?: 

// condition ? true hui ka code : false hui ka code 
// 12 > 13 ? console.log("true") : console.log("false");

// practice question 
// let x = 10;
// let y = 20;

// if(x > 5 && y < 25) {
//     console.log("A");
// } else {
//     console.log("B");
// }

// let isAdmin = true;
// let isLoggedIn = false;

// if ( isAdmin || isLoggedIn) {
//     console.log("Access granted");
// } else {
//     console.log("Acess denied")
// }

// let temp = 35;

// if(!(temp < 30)) {
//     console.log("Hot");
// } else {
//     console.log("Pleasant");
// }

// let a = 0;

// if (a) {
//     console.log("Truthy");
// } else {
//     console.log("Falsy");
// }


// let score = 78;
// let grade = score >= 90? "A" : score >= 75 ? "B" : score >= 60 ? "C" : "Fail";
// console.log(grade)

// let points = 60;

// let status = points > 100 ? "Gold" : points > 50 ? "Silver" : "Bronze";
// console.log(status);

// let loggedIn = true;
// let hasToken = false;
// let access = loggedIn && hasToken ? "Allow" : "Deny";
// console.log(access)

// let a = 5;
// a++;
// console.log(a);

// let b = 7;
// ++b;
// console.log(b);

// let x = 3;
// let y = x++;
// console.log(x, y);

// let p = 4;
// let q = ++p;
// console.log(p, q);

// let m = 10;
// console.log(m--); // Line 1
// console.log(m); // Line 2

// let n = 5;
// let result = n++ + ++n;
// console.log(result);

// let likes = 100;

// function likePost () {
//     return ++likes;
// }

// console.log(likePost());
// console.log(likes)

// let count = 5;

// if( count-- === 5){
//     console.log("Matched");
// } else {
//     console.log("Not matched");
// }
