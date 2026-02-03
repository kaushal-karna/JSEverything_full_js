// What why how
// what function
// agar code likh dia to wo turant chal jaata haei
// console.log("hey")

// function dance(){
//     console.log("dance");
//     console.log("dance");
//     console.log("dance");
//     console.log("dance");
//     console.log("dance");
//     console.log("dance");
// }

// dance();

// function lolo(){
//     console.log("Happy New Year!!")
// }

// lolo();

// function abcd(){ function statements

// }

// let fnc = function(){   function expression 
//     console.log("helooooooooooo......")
// }

// fnc();

// fat arrow function 
// let func = ()=>{
//     console.log("heyheheygehe")
// }
// func();

// function dance(v1){
//     console.log(`${v1} naach raha haein`)
// }

// dance("ghoda");
// dance("gadha");
// dance("heeran");
// dance("kachhua");
// dance("cheel");
// dance("lakadbaggha");


// function add(v1, v2){
//  let sum = v1 + v2;
//  console.log(`The sum of ${v1} and ${v2} is ${sum}`);
// }
// add(1,2);
// add(11,22);
// add(111,222);

// default parameters value 
// function add (v1 = 0, v2 = 0){
// console.log(v1 + v2);
// }
// add(1, 3);

// function abcd(a, b, c, ...val){
//     console.log(a,b,c, val);
// }

// abcd(1,2,3,4,5,6,7,8,9,10);

// jab arguments kai saare value ho to humein utne hi parameter banaane padenge, issey bachne ke liye, hum rest ka use karte haein ((...) -> rest/spread) agar ... function ke parameter space me lage to wo rest operator hai and agar wo arrays and objects mein lage to wo spread operator haein.

// return matlab jaha se aaye ho wahi daal denge
// function ab(){
//     return 12;
// }

// let val = ab();
// console.log(val)

// first class functions -> functions ko values ki tarah treat kar sakte hai


// let abcd = function(){

// };

// function abcd(val){

//     val();
// }

// abcd(function(){
//     console.log("Hello")
// });

// Higher-order functions -> wo function hota hai jo ki return kare function ya fir accept kare ek function apne parameter mein

// function abcd(val){ higher-order function taking argument as function

// }

// abcd(function(){

// });

// function ab(){  //   HOF -> returning function inside a function 
//     return function(){
//         console.log("Hero")
//     }
// }

// ab()();

// pure vs impure functions 

// let a = 12;
// // aisa function jo ki vahar ki value ko naa badle wo hai pure function
// function ka(){ // value of a remains same (i.e value nahi badle ga pure so it is pure function)
//     console.log("hello");
// }
// // aisa function jo baahar ki value ko badal de wo hai impure function

// function hui(){ // value of a changes (i.e. value change ho jaayega as a is incrementing  by 1 a++)
//     a++;
// }

// closures -> ek function jo return kare ek aur function aur return hone waala function humesa use karega parent function ka koi variable

// function abcd(){
//     let a = 12;
//     return function (){
//         console.log(a);
//     }
// }

// abcd()();

// // lexical scoping 

// function abcd(){
//     let a = 12;  // a can be accessed inside abcd function anywhere
//     function defg(){
//         let b = 13; // b can be accessed inside defg function anywhere
//         function ghij(){
//             let c = 14; // c can be accessed inside ghij function anywhere we can not use c outside ghij function and simlarly for all we can't use any variable outside its function and this is called lexical scoping
//         }
//     }
// }

// IIFE (Immediately Invoked Function Expression)
// (function(){
//     console.log("hi")
// })();


// Hoisting

// abcd();
// abc();


// function abcd(){ // in function statements hoisting is allowed 
// console.log("hello how are you")
// }

// let abc = function (){ here hoisitng won't work for function expression means we can not call function before initialization
//     console.log("Hello K.karna")
// }

// practice session 

// Q1: What's the differnce between function declaration and expression in terms of hoisting?

// abcd(); hoisting as this is function statments

// function abcd(){
//     console.log("hi");
// }

// abc(); this gives refrence error as it is function expression and hoisting is not allowed

// let abc = function (){
//     console.log("hello hari")
// }

// Q2:  show hoisting

// greet();

// function greet(){
//     console.log("Hello");
// }

// Q3: convert this function to an arrow function

// function multiply(a,b){
//     return a * b;
// }
//   // arrow function 
// let multiply =(a, b) =>{
//     return a * b;
// };

// Q4: Identify parameters and arguments
// function welcome(name){ // parameter
//     console.log(name);
// }

// welcome("kaushal") // argument

// Q5: how many parameters does this function have and how many arguments have passed
// function demo(a, b, c, ) {} // There are 3 parameters 
// demo(1, 2); // Two arguments were passed 

// Q6: Predict the output 

// function sayHi(name = "Guest"){
//     console.log("Hi", name);
// }

// sayHi(); // output: Hi Guest

// Q7:  what does the ...operator mean in parameters?

// function abcd(a, b, c, ...val){
// console.log(a, b, c, val);
// }

// abcd(1,2,3,4,5,6,7,8,9,10)

// Q8: Use rest parameter to accept any number of scores and return the total.
// function getScore(...scores){
//     // console.log(scores)
//     let total = 0;
//     scores.forEach(function (val){
//         total = total + val;
//     })
//     return total 
// }

// console.log(getScore(10,12,14,18));

// Q9: fix the function using early return

// function checkAge (age) {
//     if (age < 18) return "Too young";
//     return "Allowed";
// }

// console.log(checkAge(13));

// Q10: what's the return value of this function 
// function f() {
//     return;
// }

// console.log(f());

// What does it mean when we say "functions are first-class citizens"?
//  -> functions are treated like values as we can store function in a variable 

// Can you assign a function to a variable and then call it? Show how.

// let a = function(){

// }

// a();

// pass a function into another function and execute it inside.

// function abcd(val){
//     val();
// }

// abcd(function(){
//     console.log("hey");
// })

// What is a higher-order function?
// / function abcd(val){ // here function abcd is a higher order function  because this function accepts another function as parameter .
//     val();
// }

// abcd(function(){
//     console.log("hey");
// })

// [1, 2, 3].map(function (x){ // map is higher order function
//     return x * 2;
// });

// impure function 
// let total = 0;
// function addToTotal(num){
//     total += num;
// }

// Convert the above function into a pure function.
// let total = 0;// now this one is pure function because inside function didn't change value of outside variable 
// function addToTotal(num){
//     let newtotal = total;
//     newtotal += num;
// }

// What is a closure? When is it created?
// function abcd(){
//     let val = 0;
//     return function () {
//         console.log(val);
//     }
// }

// function outer() {
//     let count = 0;
//     return function () {
//         count++;
//         console.log(count);
//     };
// }

// const counter = outer();
// counter();
// counter();

// Convert this normal function into an IIFE

// (function init(){
//     console.log("Initialized");
// })();

// What is the use of IIFE? Name one real-world use case.
// let kau = (function (){
//     let score = 0;
//     return {
//         getScore: function (){
//             console.log(score);
//         },
//         setScore: function (val){
//             score = val;
//         },
//     }
// })();

// What will be the output here and why?

// greet();  // error: function.js:348 Uncaught TypeError: greet is not a function

// var greet = function () {
//     console.log("Hi!");
// };

// greet();

// function greet() {
//     console.log("Hi!");
// }