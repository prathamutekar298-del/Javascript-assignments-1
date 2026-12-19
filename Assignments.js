
const prompt = require("prompt-sync")();

// =====================================
// #1 Positive, Negative or Zero
// =====================================

let num1 = 5;

if (num1 > 0) {
    console.log("The Number is Positive");
} else if (num1 < 0) {
    console.log("The Number is Negative");
} else {
    console.log("The Number is Zero");
}


// =====================================
// #2 Multiplication Table
// =====================================

let num2 = 6;

for (let i = 1; i <= 10; i++) {
    console.log(num2 + " x " + i + " = " + (num2 * i));
}


// =====================================
// #3 Sum of Digits using Do-While
// =====================================

let n3 = 12345;
let sum3 = 0;

do {
    let digit = n3 % 10;
    console.log(digit);

    sum3 += digit;
    n3 = Math.floor(n3 / 10);

} while (n3 > 0);

console.log("Sum of digits: " + sum3);


// =====================================
// #4 Print Even Numbers from 0 to 20
// =====================================

for (let i = 0; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}


// =====================================
// #5 Sum of Digits using While Loop
// =====================================

let n5 = 12347;
let sum5 = 0;

while (n5 > 0) {
    let digit = n5 % 10;
    sum5 += digit;

    n5 = Math.floor(n5 / 10);
}

console.log("Sum of digits: " + sum5);


// =====================================
// #6 FizzBuzz
// =====================================

for (let i = 1; i <= 50; i++) {

    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");

    } else if (i % 5 === 0) {
        console.log("Buzz");

    } else if (i % 3 === 0) {
        console.log("Fizz");

    } else {
        console.log(i);
    }
}


// =====================================
// #7 Prime Number
// =====================================

let num7 = Number(prompt("Enter a number: "));
let isPrime = true;

if (num7 <= 1 || !Number.isInteger(num7)) {
    isPrime = false;
} else {
    for (let i = 2; i <= Math.sqrt(num7); i++) {

        if (num7 % i === 0) {
            isPrime = false;
            break;
        }
    }
}

if (isPrime) {
    console.log(num7 + " is a Prime Number");
} else {
    console.log(num7 + " is not a Prime Number");
}


// =====================================
// #8 Right Triangle Star Pattern
// =====================================

for (let i = 1; i <= 5; i++) {

    let row = "";

    for (let j = 1; j <= i; j++) {
        row += "*";
    }

    console.log(row);
}


// =====================================
// #9 Largest of Three Numbers
// =====================================

let a9 = Number(prompt("Enter first number: "));
let b9 = Number(prompt("Enter second number: "));
let c9 = Number(prompt("Enter third number: "));

if (a9 >= b9 && a9 >= c9) {
    console.log("Largest number is: " + a9);

} else if (b9 >= a9 && b9 >= c9) {
    console.log("Largest number is: " + b9);

} else {
    console.log("Largest number is: " + c9);
}


// =====================================
// #10 Palindrome String
// =====================================

let str10 = prompt("Enter a string: ");

let clean10 = str10.toLowerCase().replace(/[^a-z0-9]/g, "");
let reversed10 = "";

for (let i = clean10.length - 1; i >= 0; i--) {
    reversed10 += clean10[i];
}

if (clean10 === reversed10) {
    console.log(str10 + " is a Palindrome");
} else {
    console.log(str10 + " is not a Palindrome");
}


// =====================================
// #11 Count Vowels and Consonants
// =====================================

let str11 = prompt("Enter a string: ");
let text11 = str11.toLowerCase();

let vowels11 = 0;
let consonants11 = 0;

for (let i = 0; i < text11.length; i++) {

    let ch = text11[i];

    if (ch >= "a" && ch <= "z") {

        if ("aeiou".includes(ch)) {
            vowels11++;
        } else {
            consonants11++;
        }
    }
}

console.log("Vowels: " + vowels11);
console.log("Consonants: " + consonants11);


// =====================================
// #12 Reverse a Number
// =====================================

let num12 = Number(prompt("Enter a number: "));
let reversed12 = 0;

while (num12 > 0) {

    let digit = num12 % 10;

    reversed12 = reversed12 * 10 + digit;

    num12 = Math.floor(num12 / 10);
}

console.log("Reversed number: " + reversed12);


// =====================================
// #13 Sum of Even and Odd Numbers
// =====================================

let oddSum13 = 0;
let evenSum13 = 0;

for (let i = 1; i <= 100; i++) {

    if (i % 2 === 0) {
        evenSum13 += i;
    } else {
        oddSum13 += i;
    }
}

console.log("Sum of even numbers: " + evenSum13);
console.log("Sum of odd numbers: " + oddSum13);


// =====================================
// #14 Factorial and Classification
// =====================================

let n14 = 5;
let factorial14 = 1;

for (let i = n14; i > 0; i--) {
    factorial14 *= i;
}

console.log("Factorial of " + n14 + " is " + factorial14);

if (factorial14 < 10) {
    console.log("The factorial is small.");

} else if (factorial14 <= 100) {
    console.log("The factorial is moderate.");

} else {
    console.log("The factorial is large.");
}


// =====================================
// #15 Sum and Average of N Numbers
// =====================================

let count15 = Number(prompt("How many numbers? "));
let sum15 = 0;

if (Number.isInteger(count15) && count15 > 0) {

    for (let i = 1; i <= count15; i++) {

        let num = Number(prompt("Enter number " + i + ": "));

        sum15 += num;
    }

    let average15 = sum15 / count15;

    console.log("Sum: " + sum15);
    console.log("Average: " + average15);

} else {
    console.log("Please enter a valid positive number.");
}


// =====================================
// #16 Leap Year
// =====================================

let year16 = Number(prompt("Enter a year: "));

if (
    (year16 % 4 === 0 && year16 % 100 !== 0) ||
    year16 % 400 === 0
) {
    console.log(year16 + " is a Leap Year");
} else {
    console.log(year16 + " is not a Leap Year");
}


// =====================================
// #17 Find Divisors of a Number
// =====================================

let num17 = Number(prompt("Enter a number: "));

console.log("Divisors of " + num17 + ":");

for (let i = 1; i <= Math.abs(num17); i++) {

    if (num17 % i === 0) {
        console.log(i);
    }
}


// =====================================
// #18 Fibonacci Series
// =====================================

let n18 = Number(prompt("How many terms? "));

let fibA18 = 0;
let fibB18 = 1;
let result18 = "";

for (let i = 1; i <= n18; i++) {

    result18 += fibA18 + " ";

    let next = fibA18 + fibB18;

    fibA18 = fibB18;
    fibB18 = next;
}

console.log("Fibonacci sequence: " + result18);


// =====================================
// #19 Armstrong Number
// =====================================

let num19 = Number(prompt("Enter a number: "));

let temp19 = num19;
let digits19 = String(num19).length;
let sum19 = 0;

if (Number.isInteger(num19) && num19 >= 0) {

    while (temp19 > 0) {

        let digit = temp19 % 10;

        sum19 += Math.pow(digit, digits19);

        temp19 = Math.floor(temp19 / 10);
    }

    if (sum19 === num19) {
        console.log(num19 + " is an Armstrong Number");
    } else {
        console.log(num19 + " is not an Armstrong Number");
    }

} else {
    console.log("Please enter a valid positive integer.");
}


// =====================================
// #20 Triangle Star Pattern
// =====================================

let rows20 = Number(prompt("Enter number of rows: "));

for (let i = 1; i <= rows20; i++) {

    let row = "";

    for (let j = 1; j <= i; j++) {
        row += " * ";
    }

    console.log(row);
}
