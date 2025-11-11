/*
  Array Method [Slicing]

  - slice( Start[opt] , End[opt])
  - slice() => All Array
  - If Start is Undefiend => 0
  - Negative Count From End
  - If End Is Undefiend || > Indexes => Slicing To The End Array.length
  - Return New Array
  - splice(Start[Mand] , DeleteCount[Opt] [ 0 No Remove] , The Items To Add[Opt])
  - If Negative => Start From The End
*/

let myFriend = ["Ameer", "Saad", "Ziad", "Nasr", "Ghazy", "Ali"];

console.log(myFriend.slice(0, 4, 0)); // ['Ameer', 'Saad', 'Ziad', 'Nasr']


// splice
myFriend.splice(0, 1);
console.log(myFriend);  // ['Saad', 'Ziad', 'Nasr', 'Ghazy', 'Ali']

myFriend.splice(0,2);
console.log(myFriend);  // ['Nasr', 'Ghazy', 'Ali']

myFriend.splice(1, 2,"Zozo");
console.log(myFriend);  //  ['Nasr', 'Zozo']