/*
  Logical Or ||
  - Null + Undefiend + Any Falsy Value

  Nullish Coalescing  Operator ??
  - Null + Undefiend

*/

console.log(Boolean(100));    // true
console.log(Boolean("100"));  // true
console.log(Boolean(-100));   // true
console.log(Boolean(0));      // false
console.log(Boolean(""));     // false
console.log(Boolean(null));   // false

let price = 0;

console.log(`The Price = ${price || 200}`); //The Price = 200
console.log(`The Price = ${price ?? 200}`); //The Price = 0