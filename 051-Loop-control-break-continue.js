/*
  Loop Method :
  - Break;
  - continue;
  - Label;
*/

let product = ["KeyBoard", "Mouse", "Monitor", "Pad", "HeadPhones"];
let color = ["Red", "Green", "Blue"];


// Break;
for (let i = 0; i < product.length; i++) {
  if (product[i] === "Pad") {
    break;
  }  
  console.log(`- ${product[i]}`);
}
console.log("###########");




// Continue;
for (let j = 0; j < product.length; j++) {
  if (product[j] === "Pad") {
    continue;
  }  
  console.log(`- ${product[j]}`);
}
console.log("###########");

// Label;
mainLoop: for (let k = 0; k < product.length; k++) {
  console.log(`- ${product[k]}`);
  nestedLoop: for (let l = 0; l < color.length; l++){
    console.log(`- ${color[l]}`);
    if (color[l] === "Green") {
      break nestedLoop;
    }
  }
}


