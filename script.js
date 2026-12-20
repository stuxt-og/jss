// 1.1:
for (let i = 1; i <= 100; i++) {
  console.log(i);
}

// 1.2:
let N1 = Number(prompt("Введіть N:"));
let sum1 = 0;
for (let i = 1; i <= N1; i++) {
  sum1 += i;
}
console.log(sum1);

// 1.3:
let num1 = Number(prompt("Введіть число:"));
for (let i = 1; i <= 10; i++) {
  console.log(num1 + " * " + i + " = " + num1 * i);
}

// 1.4:
let A = Number(prompt("Введіть A:"));
let B = Number(prompt("Введіть B:"));
for (let i = A; i <= B; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}

// 1.5:
let n1 = Number(prompt("Введіть N:"));
let fact = 1;
for (let i = 1; i <= n1; i++) {
  fact *= i;
}
console.log(fact);

// 2.1:
let N2 = Number(prompt("Введіть N:"));
let i2 = N2;
while (i2 >= 1) {
  console.log(i2);
  i2--;
}

// 2.2:
let num2 = Number(prompt("Введіть число:"));
let sum2 = 0;
while (num2 > 0) {
  sum2 += num2 % 10;
  num2 = Math.floor(num2 / 10);
}
console.log(sum2);

// 2.3:
let num3 = Number(prompt("Введіть число:"));
let count = 0;
while (num3 > 0) {
  count++;
  num3 = Math.floor(num3 / 10);
}
console.log(count);

// 2.4:
let N3 = Number(prompt("Введіть N:"));
let val = 1;
while (val <= N3) {
  console.log(val);
  val *= 2;
}

// 2.5:
let secret1 = 42;
let guess1 = Number(prompt("Вгадайте число:"));
while (guess1 !== secret1) {
  if (guess1 < secret1) {
    guess1 = Number(prompt("Більше:"));
  } else {
    guess1 = Number(prompt("Менше:"));
  }
}
console.log("Вгадали!");

// 3.1:
let num4;
do {
  num4 = Number(prompt("Введіть додатне число:"));
} while (num4 <= 0);
console.log(num4);

// 3.2:
let cont;
do {
  let a = Number(prompt("Введіть перше число:"));
  let b = Number(prompt("Введіть друге число:"));
  let op = prompt("Операція (+ - * /):");
  let res;
  if (op === "+") res = a + b;
  else if (op === "-") res = a - b;
  else if (op === "*") res = a * b;
  else if (op === "/") res = a / b;
  console.log(res);
  cont = prompt("Продовжити? (y/n)");
} while (cont === "y");

// 3.3:
let choice;
do {
  choice = prompt("1 — привітання\n2 — інформація\n3 — вихід");
  if (choice === "1") console.log("Привіт!");
  else if (choice === "2") console.log("Програма меню v1.0");
} while (choice !== "3");

// 3.4:
let pass;
do {
  pass = prompt("Введіть пароль:");
} while (pass !== "1234");
console.log("Доступ дозволено");

// 3.5:
let secret2 = 57;
let guess2;
let attempts = 0;
do {
  guess2 = Number(prompt("Вгадайте число від 1 до 100:"));
  attempts++;
  if (guess2 < secret2) console.log("Більше");
  else if (guess2 > secret2) console.log("Менше");
} while (guess2 !== secret2);
console.log("Вгадали! Спроби: " + attempts);

// 4:
let N4 = Number(prompt("Введіть N:"));
let sum3 = 0;
for (let i = 1; i <= N4; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log(i);
    sum3 += i;
  }
}
console.log("Сума: " + sum3);
