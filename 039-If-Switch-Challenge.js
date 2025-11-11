/*
  If - Switch Challenge
*/

/*
  Switch Challenge
*/

let job = "Developer";
let salary = 0;

// if (job === "Manager") {
//   salary = 8000;
// } else if (job === "IT" || job === "Support") {
//   salary = 6000;
// } else if (job === "Developer" || job === "Designer") {
//   salary = 7000;
// } else {
//   salary = 4000;
// }

switch (job) {
  case "Manager":
    salary = 8000;
    break;

  case "IT":
    salary = 6000;
    break;


  case "Developer":
  case "Designer":
    salary = 7000;
    break;

  default:
    salary = 4000;
    break;
}
console.log(salary);



/*
  If Challenge
*/

let holidays = 2;
let money = 0;

// switch (holidays) {
//   case 0:
//     money = 5000;
//     console.log(`My Money is ${money}`);
//     break;
//   case 1:
//   case 2:
//     money = 3000;
//     console.log(`My Money is ${money}`);
//     break;
//   case 3:
//     money = 2000;
//     console.log(`My Money is ${money}`);
//     break;
//   case 4:
//     money = 1000;
//     console.log(`My Money is ${money}`);
//     break;
//   case 5:
//     money = 0;
//     console.log(`My Money is ${money}`);
//     break;
//   default:
//     money = 0;
//     console.log(`My Money is ${money}`);
// }

if (holidays == 0) {
  salary = 5000;
}

else if (holidays == 1 || holidays == 2) {
  salary = 3000;
  } 
  
else if (holidays == 3) {
  salary = 2000;
  } 
  
else if (holidays == 4) {
  salary = 1000;
  } 
  
else if (holidays == 5) {
  salary = 0;
  } 
else {
  salary = 0;
}

console.log(salary);

let num = 9;

if (num < 10) {
  console.log(`00${num}`);
}