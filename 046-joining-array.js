/*
  Array Method [joining]
  - concat(array, array ) => Return a New Array
  - Join (Separator)
*/

let friends = ["Ziad", "Tefa", "Temo", "Saad"];
let family = ["Alaa", "Khaled", "Mama"];
let work = ["Nasr", "Hegazy"];

let all = friends.concat(family, work, "A7a", [1, 2]);
console.log(all);
//(12) ['Ziad', 'Tefa', 'Temo', 'Saad', 'Alaa', 'Khaled', 'Mama', 'Nasr', 'Hegazy', 'A7a', 1, 2]


// join
console.log(all.join("|"));  //Ziad|Tefa|Temo|Saad|Alaa|Khaled|Mama|Nasr|Hegazy|A7a|1|2
console.log(all.join(" "));  //Ziad Tefa Temo Saad Alaa Khaled Mama Nasr Hegazy A7a 1 2
console.log(all.join("-"));  //Ziad-Tefa-Temo-Saad-Alaa-Khaled-Mama-Nasr-Hegazy-A7a-1-2
console.log(all.join("#"));  //Ziad#Tefa#Temo#Saad#Alaa#Khaled#Mama#Nasr#Hegazy#A7a#1#2
console.log(all.join("\n"));  
// Ziad
// Tefa
// Temo
// Saad
// Alaa
// Khaled
// Mama
// Nasr
// Hegazy
// A7a
// 1
// 2