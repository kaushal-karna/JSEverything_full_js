// // scope (global, block, functional)
// // global scope 
// // function scope 
// // block scope 

// var a = 12; // global scope

// function wedding(){
//     var b = 13; // functional scope
//     if(true){
//         var c = 14; // functional scope
//         console.log(a);
//         console.log(b);
//         console.log(c);
//     }
//     console.log(a);
//     console.log(b);
//     console.log(c);
// }
// wedding();


// {
//     let a = 12;
// }

// function abcd(){
//     if (true){
//         var c = 13;
//     }
// }


// // Reassignment, redeclaration 
// var a = 12;
// a = 32;
// // var = 333;
// let b = 12;
// b = 32;
// // let b = 33;


// var a = 12;
// a = 13;

// var a = 123;

// Temporal Dead zone - utna area jitne mein js ko pata to hai ki variable exist karta hai par wo aapko value nahi de sakta


// console.log(a);

// let a = 12;



// console.log(b);


// var b = 12;  

// var a = undefined;
// Hoisting impact per type 
// hoisting -> ek variable ko jab js mein bannate hai to wo variable do hisso me toot jata hai and uska declare part upar chala jata hai and uska initialization part neeche reh jata hai 
// var -> declare part upar chala jata hai and initialization part neeche reh jata hai (undefined)
// let -> declare part upar chala jata hai and initialization part neeche reh jata hai (TDZ)
// const -> declare part upar chala jata hai and initialization part neeche reh jata hai (TDZ)
// console.log(a);
// a = 12;

// var x = 1; //gloabal

// {
//     var x = 2;  // global
// }

// console.log(x);

// let a = 10; //block scope //global
// {
//     let a = 20;
//     console.log("Inside:", a);
// }
// console.log("Outside:", a);