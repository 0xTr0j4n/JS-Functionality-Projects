/*
  Array Method
  - Length Array
*/

// index start from 0 [0, 1, 2, 3, 4]
let myFriend = ["Omar", "Loai", "Muhammad", "Ali"];

console.log(myFriend.length); //4

// to Update Index
myFriend[3] = "Osama";  // Static
myFriend[myFriend.length - 1] = "Osamaa"; // Dynamic

console.log(myFriend);


// to add index
myFriend[4] = "Zero";   // Fixed
myFriend[myFriend.length] = "Zero"; // Dynamic

console.log(myFriend);
