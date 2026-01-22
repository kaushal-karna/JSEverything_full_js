// if else else if
// switch case
// early return pattern

// if(loggedIn){

// }
// else {

// }

// if(loggedIn && admin){

// }
// else if(loggedIn){

// }
// else {

// }

// if(12>13){

// }
// else if(13>15){
    
// }
// else if(15>19){

// }
// else{

// }

// switch case 
// switch(3){
//     case 1:
//         break;
//     case 2:
//         break;
//     case 3:
//         // console.log("I love you K.karna❤️❤️")
//         break;
//     case 4:
//         break;
//     case 5:
//         break;
//     default:
// }

// early return pattern -> return in one line no need of if and else if block {}
// function getVal(val){
//     if(val < 25) return "D";
//     else if(val < 50) return 'C';
//     else if(val < 75) return 'B';
//     else return 'A';
// }

// console.log(getVal(76));

// Write a function getGrade(score) that:
// Takes a student's marks (0 to 100)
// Return the grade based on this logic:
// 90 - 100 A+
// 80 - 89 A
// 70 - 79 B
// 60 - 69 C
// 33 - 59 D
// 0 - 32 Fail
// Anything else Invalid marks ❌


// function getGrade(score){
//     if(score >= 90 && score <= 100) return "A+";
//     if(score >= 80 && score <= 89)  return "A";
//     if(score >= 70 && score <= 79)  return "B";
//     if(score >= 60 && score <= 69)  return "C";
//     if(score >= 33 && score <= 59)  return "D";
//     if(score >= 0 && score  <= 32)  return "Fail";
//     return "Invalid marks ❌";
// }

// console.log(getGrade(-10));

// Rock-paper-scissors logic 

function rps(user, computer){
    if(user === computer) return "Draw";
    if(user === "rock" && computer === "scissor") return "user wins!!";
    if(user === "scissor" && computer === "paper") return "user wins!!";
    if(user === "paper" && computer === "rock") return "user wins!!";
    return "computer wins!!"
}

console.log(rps("scissor", "rock"))