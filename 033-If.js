/*
  Control Flow
  - If
  - ElseIf
  - Else

  if (Condition) {
    Block of Code.
  }
*/

let price = 100;
let discount = false;
let discountAmount = 30;
let country = "KSA";

if (discount === true) {
  price -= discountAmount;
}
else if (country === "Egypt") {
  price -= 40;
} 
else {
  price -= 10;
}
console.log(price);