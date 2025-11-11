/*
  Number Method
  - two Dots to call A Method
  - toString()
  - toFixed()
  - parseInt()
  - parseFloat()
  - isInteger()
  - isNaN()
*/

console.log((100).toString());    // 100
console.log(100..toString());   //// 100
console.log((100.5555).toFixed(2));   // 100.56
console.log(parseInt("100 Osama"));   // 100
console.log(parseFloat("100.555 Osama")); // 100.555
console.log(Number.isInteger(100)); //true
console.log(Number.isInteger("100")); // false
console.log(Number.isInteger(100.556)); //false

