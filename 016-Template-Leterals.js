/*
  Template Literals (Template String)
*/
let a = "We Love";
let b = "Javascript";
let c = "And";
let d = "Programming";

console.log(a + " " + b + " " + c + " " + d); //We Love Javascript And Programming

console.log(`${a} ${b} ${c} ${d}`); //We Love Javascript And Programming
console.log(`${a} ${b}${c} ${d}`); //We Love JavascriptAnd Programming

console.log(`${a} ${b}
${c} ${d}`);
/* 
We Love Javascript
And Programming
*/

// Why We Make New Line with ${} ???

let markUp = `
  <div class="card">
    <div class= "chield">
      <h2>Title</h2>
      <p>Paragraph</p>
    </div>
  </div>
`;

document.write(markUp);

