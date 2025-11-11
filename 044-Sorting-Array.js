/*
  Array Methods [sort]
  - sort(Function [opt])
  - reverse
*/

let myFriend = [10, "Sayed", "Muhammad", "90", 1000, 100, 20, "10", -20, -10];

console.log(myFriend);  //[10, 'Sayed', 'Muhammad', '90', 1000, 100, 20, '10', -20, -10]
console.log(myFriend.sort()); //[-10, -20, 10, '10', 100, 1000, 20, '90', 'Muhammad', 'Sayed']

console.log(myFriend.reverse());  //['Sayed', 'Muhammad', '90', 20, 1000, 100, '10', 10, -20, -10]