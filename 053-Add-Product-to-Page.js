let product = ["KeyBoard", "Mouse", "Monitor", "Pad", "HeadPhones"];
let color = ["Red", "Green", "Blue"];
let showCount = 5;


document.write(`<h1>Show ${showCount} Count </h1>`);
for (let i = 0; i < showCount; i++){
  document.write(`<h3>[${i+1}] ${product[i]}</h3>`);
  for (let j = 0; j < color.length; j++){
    document.write(`<div>`);
    document.write(`<p>- ${color[j]}</p>`);
    document.write(`</div>`);
  }
}