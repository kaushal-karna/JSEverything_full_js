// data types
// data ka type

// 12 kaushal true [] {} null undefined NaN Symbol bigInt 

// primitives -> aise saari values jinko copy karne par tumhe ek real copy mil jaaye
// string, number, boolean, null, undefined, symbol, bigint

// reference -> inko copy karne par real copy nahi milegi but aapko reference milega parent ka
// arrays, objects, functions
// [] {} ()

// let a = [1, 2, 3];
// let b = a;

// b.pop(3)
// a = a + 2;

// string, number, boolean, null, undefined, symbol, bigint
// arrays, objects, function

// Strings
// '' - single quotes 
// "" - double quotes 
// `` - backticks 

// Numbers
// 12 - number
// 12.3 - number 

// Boolean
// true and false 

// let a = true;
// let b = false;

// Null ka matlab hai aapne jaan boojh kar koi value nahi di
// let selectedStudents = null;
// undefined ka matlab ki aapne ek variable banaya aaur usey value nahi di to jo value by default mili wo hai undefined
// let a;  undefined

// symbol -> unique immutable value
// let u1 = Symbol("uid");
// let u2 = Symbol("uid");
// future mein hum koi libraries use karenge ab is case mein un libraries mein kai baar kuchh fields hoti hai jinse similar hum bhi bana dete hai aaur galti se humaari banaai hui fields us library ki original fields ko change kar deta hai

// let kaushaljs = {
//     uid: 12,
//     model: "kaushal" 
// }

// kaushaljs.uid = 1;

// let obj = {
//     uid: 1,
//     name: "kaushal",
//     age: 12, 
//     email: "test@test.com"
// };

// let u1 = Symbol("uid");
// obj [u1] = "001";


// bigint
//  let a = 9007199254740991n;

// refrence value 
// whenever you see any bracket then it is refrence vlaue
// array 
//  let a = [1, 2, 3];
//  let b = a;
//  b.pop();

// objects
// let a = {
//     name: "kaushal"
// };
// let b = a;

// b.name = "kritika"

// Dynamic typing  -> js mein static typing nahi hai and yaha par par hai dynamic typing jiska matlab hai aap data ko change kar sakte ho kyuki yaha par dynamic data types hai

// let a = 12;
// a = true;
// a = "kaushal";
// a = [];
// a = null;
// a = undefined;

// typeof quirks (e.g., typeof null === 'object')


// Type coercion (== vs ===)
// Truthy vs falsy values

// type coercion -> concept jismen aapka ek type automatically convert hojaayega 
// "5" + 1

// 0 false "" null undefined NaN document.all
// rest all -> true
// !!0
// false
// !!""
// false
// !!NaN
// false
// !!null
// false
// !!document.all
// false
// !!undefined
// false


// Predict the result: true + false, null + 1, 5 + "5", !!undefined

let x;
console.log(x);     // undefined
let y = null;
console.log(y);     // null