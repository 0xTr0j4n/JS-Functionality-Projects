let products = ["KeyBoard", "Mouse", "Monitor", "Pad", "HeadPhones"];
let colors = ["Red", "Green", "Blue"];
let models = [2021, 2022];
let i, j, k;

for (i = 0; i < products.length; i++) {
  console.log("==========");
  console.log(products[i]);
  console.log("==========");
  console.log("Color:");
  

  for (j = 0; j < colors.length; j++){
    console.log(`- ${colors[j]}`);
  }
    console.log("Models :")
  for (k = 0; k < models.length; k++){
    console.log(`- ${models[k]}`);
  }
}