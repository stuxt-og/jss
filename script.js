// let tempArray = [];
//
// let min = -15;
// let max = 2;
//
// for (let i = 0; i < 31; i++) {
//     tempArray[i] = (min + Math.random() * (max - min)).toFixed(1);
// }
//
// let delIndex = Math.floor(Math.random() * 31);
// console.log("Index of remove: ", delIndex);
//
// delete tempArray[delIndex];
//
// console.log("Array after remove", tempArray);
// console.log("length: ", tempArray.length);
//
// for (let i = delIndex; i < tempArray.length - 1; i++) {
//     tempArray[i] = tempArray[i+1];
// }
//
// tempArray.length = tempArray.length-1;
//
// console.log("Array after cleanup", tempArray);
// console.log("length: ", tempArray.length);
//
// tempArray[tempArray.length] = -15;
// tempArray.push("Makaka");
// console.log(tempArray);
// tempArray.pop();
// console.log(tempArray);
// tempArray.unshift("Makaka");
// console.log(tempArray);
// tempArray.shift();
// console.log(tempArray);
//
// let searchValue = Math.floor(Math.random() * tempArray.length);
//
// console.log(tempArray.find((num) => num > -3));
// console.log(tempArray.findIndex((num) => num > -3));
//
// tempArray.forEach((elem, index) => {
//     console.log(index, " - ", elem);
// });
//
// // transforms array to another, does not change og array
// tempArray = tempArray.map((num) => {
//     if (Math.floor(num) % 2 === 1) {
//         return num;
//     } else {
//         return null * 2;
//     }
// });
//
// console.log(tempArray);
//
// let arr = tempArray.filter((num) => num > 0);
//
// console.log(arr);
//
// let spliced = tempArray.splice(tempArray.length / 2);
// console.log(spliced);
//
// let spliced2 = tempArray.splice(0, tempArray.length / 2);
// console.log(spliced2);

// 1. push() — додавання елементів у кінець масиву
// Створи масив fruits з трьома фруктами. Додай у кінець масиву ще два фрукти.
let fruits = ["яблуко", "банан", "апельсин"];
fruits.push("груша", "слива");
console.log(fruits);

// Є масив чисел [1, 2, 3, 4]. Додай до нього числа 5, 6, 7.
let numbers1 = [1, 2, 3, 4];
numbers1.push(5, 6, 7);
console.log(numbers1);

// Створи порожній масив students. За допомогою push() додай у нього імена п'яти студентів.
let students = [];
students.push("Олег", "Іван", "Марія", "Анна", "Максим");
console.log(students);

// 2. pop() — видалення останнього елемента
// Є масив [10, 20, 30, 40]. Видали останній елемент.
let numbers2 = [10, 20, 30, 40];
numbers2.pop();
console.log(numbers2);

// Створи масив із п'яти кольорів. Видали останні два кольори.
let colors = ["червоний", "синій", "зелений", "жовтий", "чорний"];
colors.pop();
colors.pop();
console.log(colors);

// Є масив покупок. Видали останню покупку та виведи її окремо в консоль.
let purchases = ["хліб", "молоко", "яйця"];
let lastPurchase = purchases.pop();
console.log(lastPurchase);

// 3. unshift() — додавання елементів на початок масиву
// Є масив [2, 3, 4]. Додай число 1 на початок.
let numbers3 = [2, 3, 4];
numbers3.unshift(1);
console.log(numbers3);

// Створи масив із трьох імен. Додай ще два імені на початок масиву.
let names3 = ["Олег", "Іван", "Марія"];
names3.unshift("Анна", "Максим");
console.log(names3);

// Є масив повідомлень. Додай нове повідомлення на початок списку.
let messages = ["Повідомлення 1", "Повідомлення 2"];
messages.unshift("Нове повідомлення");
console.log(messages);

// 4. shift() — видалення першого елемента
// Є масив [5, 10, 15, 20]. Видали перший елемент.
let numbers4 = [5, 10, 15, 20];
numbers4.shift();
console.log(numbers4);

// Створи масив із п'яти міст. Видали перші два міста.
let cities = ["Київ", "Львів", "Одеса", "Харків", "Дніпро"];
cities.shift();
cities.shift();
console.log(cities);

// Є черга клієнтів ["Олег", "Іра", "Максим", "Анна"]. Видали першого клієнта та виведи його ім'я.
let queue = ["Олег", "Іра", "Максим", "Анна"];
let firstClient = queue.shift();
console.log(firstClient);

// 5. forEach() — перебір елементів масиву
// Є масив [1, 2, 3, 4, 5]. Виведи кожне число в консоль.
let numbers5 = [1, 2, 3, 4, 5];
numbers5.forEach(num => console.log(num));

// Є масив імен. Виведи кожне ім'я з повідомленням Привіт, [ім'я]!.
let names5 = ["Олег", "Іван", "Марія"];
names5.forEach(name => console.log(`Привіт, ${name}!`));

// Є масив цін [100, 200, 300, 400]. Виведи кожну ціну зі словами Ціна товару: ... грн.
let prices5 = [100, 200, 300, 400];
prices5.forEach(price => console.log(`Ціна товару: ${price} грн.`));

// 6. map() — створення нового масиву на основі існуючого
// Є масив [1, 2, 3, 4, 5]. Створи новий масив, у якому кожне число помножене на 2.
let numbers6 = [1, 2, 3, 4, 5];
let doubled = numbers6.map(num => num * 2);
console.log(doubled);

// Є масив цін [100, 200, 300, 400]. Створи новий масив, у якому до кожної ціни додано 20%.
let prices6 = [100, 200, 300, 400];
let withMarkup = prices6.map(price => price * 1.2);
console.log(withMarkup);

// Є масив імен ["олег", "іван", "марія"]. Створи новий масив, у якому всі імена написані з великої літери.
let names6 = ["олег", "іван", "марія"];
let capitalized = names6.map(name => name.charAt(0).toUpperCase() + name.slice(1));
console.log(capitalized);

// 7. filter() — фільтрація елементів масиву
// Є масив [1, 5, 8, 12, 15, 20]. Створи новий масив лише з числами, більшими за 10.
let numbers7 = [1, 5, 8, 12, 15, 20];
let greaterThan10 = numbers7.filter(num => num > 10);
console.log(greaterThan10);

// Є масив [10, 15, 20, 25, 30, 35]. Залиш лише парні числа.
let numbers7b = [10, 15, 20, 25, 30, 35];
let evenNumbers = numbers7b.filter(num => num % 2 === 0);
console.log(evenNumbers);

// 8. find() — пошук першого елемента за умовою
// Є масив [3, 7, 12, 18, 25]. Знайди перше число, яке більше за 10.
let numbers8 = [3, 7, 12, 18, 25];
let firstGreaterThan10 = numbers8.find(num => num > 10);
console.log(firstGreaterThan10);

// Є масив імен ["Олег", "Іван", "Марія", "Анна"]. Знайди ім'я "Марія".
let names8 = ["Олег", "Іван", "Марія", "Анна"];
let maria = names8.find(name => name === "Марія");
console.log(maria);

// 9. findIndex() — пошук індексу елемента
// Є масив [10, 20, 30, 40]. Знайди індекс числа 30.
let numbers9 = [10, 20, 30, 40];
let index30 = numbers9.findIndex(num => num === 30);
console.log(index30);

// Є масив [5, 10, 15, 20, 25]. Знайди індекс першого числа, яке більше за 15.
let numbers9b = [5, 10, 15, 20, 25];
let firstGreaterThan15 = numbers9b.findIndex(num => num > 15);
console.log(firstGreaterThan15);

// Є масив імен ["Олег", "Марія", "Іван", "Анна"]. Знайди індекс імені "Іван".
let names9 = ["Олег", "Марія", "Іван", "Анна"];
let indexIvan = names9.findIndex(name => name === "Іван");
console.log(indexIvan);

// 10. includes() — перевірка наявності елемента
// Є масив [1, 2, 3, 4, 5]. Перевір, чи є в ньому число 3.
let numbers10 = [1, 2, 3, 4, 5];
console.log(numbers10.includes(3));

// Є масив кольорів ["red", "green", "blue"]. Перевір, чи є в ньому колір "yellow".
let colors10 = ["red", "green", "blue"];
console.log(colors10.includes("yellow"));

// Є масив дозволених ролей ["admin", "user", "moderator"]. Перевір, чи має масив роль "admin", та виведи результат.
let roles = ["admin", "user", "moderator"];
console.log(roles.includes("admin"));

// 11. indexOf() — пошук індексу елемента
// Є масив [10, 20, 30, 40]. Знайди індекс числа 20.
let numbers11 = [10, 20, 30, 40];
console.log(numbers11.indexOf(20));

// Є масив ["яблуко", "банан", "груша", "апельсин"]. Знайди індекс "груша".
let fruits11 = ["яблуко", "банан", "груша", "апельсин"];
console.log(fruits11.indexOf("груша"));

// Є масив [1, 2, 3, 2, 4, 2]. Знайди індекс першого входження числа 2.
let numbers11b = [1, 2, 3, 2, 4, 2];
console.log(numbers11b.indexOf(2));

// 12. slice() — копіювання частини масиву
// Є масив [1, 2, 3, 4, 5, 6]. Отримай новий масив із перших трьох елементів.
let numbers12 = [1, 2, 3, 4, 5, 6];
let firstThree = numbers12.slice(0, 3);
console.log(firstThree);

// Є масив ["a", "b", "c", "d", "e"]. Отримай елементи з другого по четвертий включно.
let letters12 = ["a", "b", "c", "d", "e"];
let fromSecondToFourth = letters12.slice(1, 4);
console.log(fromSecondToFourth);

// Є масив із семи імен. Створи новий масив, який містить лише останні три імені. Початковий масив не змінюй.
let names12 = ["Олег", "Іван", "Марія", "Анна", "Максим", "Олена", "Петро"];
let lastThree = names12.slice(-3);
console.log(lastThree);

// 13. splice() — додавання, видалення та заміна елементів
// Є масив [1, 2, 3, 4, 5]. Видали число 3 за допомогою splice().
let numbers13 = [1, 2, 3, 4, 5];
numbers13.splice(2, 1);
console.log(numbers13);

// Є масив ["Олег", "Іван", "Анна"]. Заміни "Іван" на "Марія".
let names13 = ["Олег", "Іван", "Анна"];
names13.splice(1, 1, "Марія");
console.log(names13);

// Є масив [10, 20, 40, 50]. Додай число 30 між 20 та 40, не створюючи нового масиву.
let numbers13b = [10, 20, 40, 50];
numbers13b.splice(2, 0, 30);
console.log(numbers13b);

// 14. sort() — сортування масиву
// Є масив [5, 2, 8, 1, 9, 3]. Відсортуй числа за зростанням.
let numbers14 = [5, 2, 8, 1, 9, 3];
numbers14.sort((a, b) => a - b);
console.log(numbers14);

// Є масив [15, 3, 100, 25, 8]. Відсортуй числа за спаданням.
let numbers14b = [15, 3, 100, 25, 8];
numbers14b.sort((a, b) => b - a);
console.log(numbers14b);

// Є масив імен ["Марія", "Олег", "Анна", "Іван"]. Відсортуй імена за алфавітом.
let names14 = ["Марія", "Олег", "Анна", "Іван"];
names14.sort((a, b) => a.localeCompare(b, 'uk'));
console.log(names14);

// 15. reverse() — перевертання масиву
// Є масив [1, 2, 3, 4, 5]. Переверни порядок елементів.
let numbers15 = [1, 2, 3, 4, 5];
numbers15.reverse();
console.log(numbers15);

// Є масив імен ["Олег", "Іван", "Марія"]. Виведи імена у зворотному порядку.
let names15 = ["Олег", "Іван", "Марія"];
names15.reverse();
console.log(names15);

// Є масив [10, 20, 30, 40, 50, 60]. Створи його копію та переверни копію, не змінюючи оригінал.
let numbers15b = [10, 20, 30, 40, 50, 60];
let copy15 = [...numbers15b].reverse();
console.log(copy15);
console.log(numbers15b);

// 16. join() — об'єднання елементів масиву в рядок
// Є масив ["Привіт", "світ"]. Об'єднай елементи через пробіл.
let words16 = ["Привіт", "світ"];
console.log(words16.join(" "));

// Є масив [2026, 12, 17]. Об'єднай числа через дефіс.
let numbers16 = [2026, 12, 17];
console.log(numbers16.join("-"));

// Є масив інгредієнтів ["борошно", "яйця", "молоко", "цукор"]. Створи рядок, у якому інгредієнти розділені комою та пробілом.
let ingredients = ["борошно", "яйця", "молоко", "цукор"];
console.log(ingredients.join(", "));

// 17. concat() — об'єднання масивів
// Є два масиви [1, 2, 3] та [4, 5, 6]. Об'єднай їх.
let arr17a = [1, 2, 3];
let arr17b = [4, 5, 6];
console.log(arr17a.concat(arr17b));

// Є два масиви імен ["Олег", "Іван"] та ["Марія", "Анна"]. Створи один спільний масив.
let names17a = ["Олег", "Іван"];
let names17b = ["Марія", "Анна"];
console.log(names17a.concat(names17b));

// Є три масиви товарів. Об'єднай їх в один масив, не змінюючи початкові масиви.
let goods17a = ["хліб", "молоко"];
let goods17b = ["яйця", "сир"];
let goods17c = ["м'ясо", "риба"];
console.log(goods17a.concat(goods17b, goods17c));

// 18. reduce() — зведення масиву до одного значення
// Є масив [1, 2, 3, 4, 5]. Знайди суму всіх чисел.
let numbers18 = [1, 2, 3, 4, 5];
let sum = numbers18.reduce((acc, num) => acc + num, 0);
console.log(sum);

// Є масив [10, 20, 30, 40, 50]. Знайди добуток усіх чисел.
let numbers18b = [10, 20, 30, 40, 50];
let product = numbers18b.reduce((acc, num) => acc * num, 1);
console.log(product);

// 19. some() — перевірка, чи хоча б один елемент відповідає умові
// Є масив [1, 3, 5, 8, 9]. Перевір, чи є хоча б одне парне число.
let numbers19 = [1, 3, 5, 8, 9];
console.log(numbers19.some(num => num % 2 === 0));

// Є масив [10, 20, 30, 40]. Перевір, чи є число більше за 35.
let numbers19b = [10, 20, 30, 40];
console.log(numbers19b.some(num => num > 35));

// 20. every() — перевірка, чи всі елементи відповідають умові
// Є масив [2, 4, 6, 8]. Перевір, чи всі числа парні.
let numbers20 = [2, 4, 6, 8];
console.log(numbers20.every(num => num % 2 === 0));

// Є масив [10, 20, 30, 40]. Перевір, чи всі числа більші за 5.
let numbers20b = [10, 20, 30, 40];
console.log(numbers20b.every(num => num > 5));

// 21. flat() — вирівнювання вкладених масивів
// Є масив [[1, 2], [3, 4], [5, 6]]. Зроби з нього один масив.
let nested21 = [[1, 2], [3, 4], [5, 6]];
console.log(nested21.flat());

// Є масив [[1, 2], [3, [4, 5]], [6]]. Вирівняй його на один рівень.
let nested21b = [[1, 2], [3, [4, 5]], [6]];
console.log(nested21b.flat());

// Є масив [[[1, 2]], [[3, 4]], [[5, 6]]]. Вирівняй його повністю.
let nested21c = [[[1, 2]], [[3, 4]], [[5, 6]]];
console.log(nested21c.flat(Infinity));

// 22. flatMap() — перетворення та вирівнювання масиву
// Є масив [1, 2, 3]. Створи новий масив, у якому кожне число повторюється двічі: [1, 1, 2, 2, 3, 3].
let numbers22 = [1, 2, 3];
console.log(numbers22.flatMap(num => [num, num]));

// Є масив імен ["Олег", "Марія"]. Створи масив, у якому кожному імені відповідає пара значень: саме ім'я та його довжина.
let names22 = ["Олег", "Марія"];
console.log(names22.flatMap(name => [name, name.length]));

// Є масив чисел [1, 2, 3, 4]. Створи масив, у якому кожне число представлено самим числом та його квадратом.
let numbers22b = [1, 2, 3, 4];
console.log(numbers22b.flatMap(num => [num, num * num]));
