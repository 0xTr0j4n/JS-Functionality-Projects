/*
  Searching Array
  - IndexOf(Search Elemnt, From Index[OPT])
  - LastIndexOf(Search Elemnt, From Index[OPT])
  - Includes(ValueToFind, fromIndex[OPT])
*/

let myFriend = ["Ahmed", "Mona", "Omar", "Alaa", "Sameh", "Mona"];

console.log(myFriend);  //(5) ['Ahmed', 'Mona', 'Omar', 'Alaa', 'Sameh']

// IndexOf
console.log(myFriend.indexOf("Ahmed")); //0
console.log(myFriend.indexOf("Ahmed", 2)); // -1 [Not Found]


// Last IndexOf
console.log(myFriend.lastIndexOf("Mona"));  //5
console.log(myFriend.lastIndexOf("Mona", -2));  //1

// Includes
console.log(myFriend.includes("Omar")); // true
