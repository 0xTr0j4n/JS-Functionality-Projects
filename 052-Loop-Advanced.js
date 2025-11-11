let product = ["KeyBoard", "Mouse", "Monitor", "Pad", "HeadPhones"];

// for (let i = 0; i < product.length; i++){
//   console.log(`- ${product[i]}`);
// }

let i = 0;
for (; ; ){
  console.log(`- ${product[i]}`);
  i++;
  if (i === product.length) break;
};