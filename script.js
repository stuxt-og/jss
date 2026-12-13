let n1 = Math.floor(Math.random() * 90) + 10;
console.log("а) число: " + n1 + ", десятки: " + Math.floor(n1 / 10));

let n2 = Math.floor(Math.random() * 90) + 10;
console.log("б) число: " + n2 + ", одиниці: " + (n2 % 10));

let n3 = Math.floor(Math.random() * 90) + 10;
console.log("в) число: " + n3 + ", сума цифр: " + (Math.floor(n3 / 10) + (n3 % 10)));

let n4 = Math.floor(Math.random() * 90) + 10;
console.log("г) число: " + n4 + ", добуток цифр: " + (Math.floor(n4 / 10) * (n4 % 10)));


let A1 = Math.floor(Math.random() * 250) - 50;
let B1 = Math.floor(Math.random() * 250) - 50;
console.log("а) A=" + A1 + ", B=" + B1 + " -> " + (A1 > 100 && B1 > 100));

let A2 = Math.floor(Math.random() * 250) - 50;
let B2 = Math.floor(Math.random() * 250) - 50;
console.log("б) A=" + A2 + ", B=" + B2 + " -> " + ((A2 % 2 === 0) !== (B2 % 2 === 0)));

let A3 = Math.floor(Math.random() * 250) - 50;
let B3 = Math.floor(Math.random() * 250) - 50;
console.log("в) A=" + A3 + ", B=" + B3 + " -> " + (A3 > 0 || B3 > 0));

let A4 = Math.floor(Math.random() * 250) - 50;
let B4 = Math.floor(Math.random() * 250) - 50;
let C4 = Math.floor(Math.random() * 250) - 50;
console.log("г) A=" + A4 + ", B=" + B4 + ", C=" + C4 + " -> " + (A4 % 3 === 0 && B4 % 3 === 0 && C4 % 3 === 0));

let A5 = Math.floor(Math.random() * 250) - 50;
let B5 = Math.floor(Math.random() * 250) - 50;
let C5 = Math.floor(Math.random() * 250) - 50;
let count5 = 0;
if (A5 < 50) count5++;
if (B5 < 50) count5++;
if (C5 < 50) count5++;
console.log("д) A=" + A5 + ", B=" + B5 + ", C=" + C5 + " -> " + (count5 === 1));

let A6 = Math.floor(Math.random() * 250) - 50;
let B6 = Math.floor(Math.random() * 250) - 50;
let C6 = Math.floor(Math.random() * 250) - 50;
console.log("е) A=" + A6 + ", B=" + B6 + ", C=" + C6 + " -> " + (A6 < 0 || B6 < 0 || C6 < 0));
