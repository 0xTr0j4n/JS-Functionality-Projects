/*
  Comparison Operator
  - == Equal
  - != Not Equal


  - === Identical
  - !== Not Identical


  - > Larger Than
  - >= Larger Than Or Equal


  - < Smaller Than
  - <= Smaller Than Or Equal
 */

  console.log(10 == "10");  // True [Compare Value Only]
  console.log(10 != "10");  // False [Compare Value Only]

  console.log(100 === 100);   // True  [Compare Value + Type]
  console.log(100 === "100"); // False [Compare Value + Type]
  console.log(100 !== "100"); // True  [Compare Value + Type]
  console.log(100 !== 100);   // False [Compare Value + Type]

  console.log(10 > 10); // False
  console.log(10 > 20); // False
  console.log(10 >= 10);// True


  console.log(10 < 10); // False
  console.log(10 < 20); // True
  console.log(10 <= 10);// True