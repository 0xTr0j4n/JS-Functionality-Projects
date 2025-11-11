let name = "Mona";
let gender = "F";
let age = 50;

if (gender === "Male") {
  console.log("Mr");
}else {
  console.log("Mrs");
}

gender === "Male" ? console.log("Mr") : console.log("Mrs");
var res = gender === "Male" ? "Mr" : "Mrs";


document.write(`Hello ${res} ${name}`);

age < 20
  ? console.log(20)
  : age > 20 && age < 60
  ? console.log("20 to 60")
  : age > 60
  ? console.log("Larger Than 60")
  : console.log("Unknown");