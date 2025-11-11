let userName = "Elzero";
console.log(userName[0].toLowerCase()); // e
console.log(userName[3]); // e
console.log(userName.slice(3,4)); // e
// console.log(); // e
// console.log(); // e
console.log(userName[3].repeat(3)); // eee


let word = "Elzero";

for (i=0; i<word.length; i++){
    if (word[i] === "z") {
        console.log("True");
    }
};