// template literals
let op = "GOOD";
let a = `The operation is ${op}`;
console.log(a);

let b= `ABCD
EFGH
IJK`;
console.log(b);

let img = "https://picsum.photos/200/300";
let title = "Heading";
let desc = "Description";

let mycode= `
<img src='${img}'>
<h3>${title}</h3>
<p>${desc}</p>
`;

document.getElementById("div").innerHTML = mycode;