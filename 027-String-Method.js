/*
  String Method
  - Access with Index
  - Access with charAt()
  - length
  - trim()
  - toUpperCase()
  - toLowerCase()
  - Chain Method
*/

var theName = "  Ahmed  ";
var theList = [1, 2, 3, 4, 5];

console.log(theName[1]); // h
console.log(theName[5]); // undefiend

console.log(theName.charAt(1)); // h
console.log(theName.charAt(5)); //  

console.log(theName.length);  //5

console.log(theName.trim());  //Ahmed

console.log(theName.toUpperCase());
console.log(theName.toLocaleLowerCase());

console.log(theName.trim().charAt(1).toUpperCase());  //H

