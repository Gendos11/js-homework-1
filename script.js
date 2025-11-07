console.log('JS #1. Домашнє завдання. Основи JavaScript: Працюємо зі змінними, типами даних');

// #1 — створюємо змінні
let myNum = 10;
let myStr = 'some string';
let myBool = true;
let myArr = [1, 2, 3, 4, 5];
let myObj = { first: 'First Name', last: 'Last Name' };

console.log('myNum:', myNum);
console.log('myStr:', myStr);
console.log('myBool:', myBool);
console.log('myArr:', myArr);
console.log('myObj:', myObj);

// #2 — форматування числа з двома десятковими
let decimal2 = myNum.toFixed(2);
console.log('decimal2:', decimal2); // "10.00"

// #3 — створення BigInt і додавання 1
let myBigInt = 123n;
myBigInt = myBigInt + 1n;
console.log('myBigInt:', myBigInt); // 124n
