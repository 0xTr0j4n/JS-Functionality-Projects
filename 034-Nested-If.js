/*
  Nested If
*/

let price = 100;
let discount = true;
let discountAmount = 30;
let country = "Egypt";
let student = true;

if (discount === true) {
  price -= discountAmount;
  if (country === "Egypt") {
    if (student === true) {
      price -= discountAmount +20;
    }else {
      price -= discountAmount +25;
    }
  }else {
    price -= discountAmount+15;
  }
}