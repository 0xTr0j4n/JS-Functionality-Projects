let frined = ["Omar", "Loai", "Muhammad", "Ali", "AbuZekri"];
let i = 0;

console.log(frined);

for (i = 0; i <= 4; i++) {
  console.log(frined[i]);
}


let k = ["AbuZekri",2, "Hello",9,'Ali',23,674,8, 'Lolo', 'Loai', 'Omar'];
let onlyNames = [];
let j;

for (j = 0; j < frined.length; j++) {
  if (typeof k[j] === "string"){
  onlyNames.push(k[j]);
    j++;
  } 
  }
console.log(onlyNames);