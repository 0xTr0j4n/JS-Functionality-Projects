/*
  Switch Statment
  ---------------

  switch (Expression) {
    case 1:
      // Block of Code
      break;

    case 2:
      // Block of Code
      break;

    Default :
      // Blocl of Code
  }

  - Default Ordering
  - Multiple Match
  - ===
*/

let day = 1;

switch (day) {
  case 0:
    console.log("Saturady");
    break;
  
  case 1:
    console.log("Sunday");
    break;
  
  case 2:
  case 3:
    console.log("Monday");
    break;

  default:
    console.log("UnKnown Day");
}