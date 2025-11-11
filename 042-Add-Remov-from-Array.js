/*
  Array Method [ Adding & Removing ]
  ----------------------------------
  - UnShift("", "") Add Elemnt to the First
  - Push("", "") Add Elemnt to The End
  - Shift() Remove First Elemnt From Array
  - pop() Remove Last Elemnt From Array
*/

// index start from 0 [0, 1, 2, 3, 4]
let myFriend = ["Omar", "Loai", "Muhammad", "Ali"];



console.log(myFriend);  //  ["Omar", "Loai", "Muhammad", "Ali"]

//  UnShift("", "") Add Elemnt to the First
myFriend.unshift("Nasr", "Soso");
console.log(myFriend);  //['Nasr', 'Soso', 'Omar', 'Loai', 'Muhammad', 'Ali']


// Push("", "") Add Elemnt to The End
myFriend.push('Nun', 'Lol');
console.log(myFriend);  // ['Nasr', 'Soso', 'Omar', 'Loai', 'Muhammad', 'Ali', 'Nun', 'Lol']


// Shift() Remove First Elemnt From Array
let remove = myFriend.shift(); 

console.log(myFriend);  // ['Soso', 'Omar', 'Loai', 'Muhammad', 'Ali', 'Nun', 'Lol']
console.log(`Remove is ${remove}`); // Shift Retern it


// pop() Remove Last Elemnt From Array
myFriend.pop();
console.log(myFriend);  // ['Soso', 'Omar', 'Loai', 'Muhammad', 'Ali', 'Nun']
