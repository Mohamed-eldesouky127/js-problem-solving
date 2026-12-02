
// let name = prompt("Enter your name:");
// let age = prompt("Enter your age:");

// let birthYear = 2026 - age;

// console.log("Hello " + name + "! You are " + age +" years old and you were born around " + birthYear);
    




// let egp = prompt("Enter Amount in EGP:");
// let usd =egp / 47.22;
// let eur =egp / 54.35;
// let gbp =egp / 61.95;
// console.log(egp + "EGP =" + "$"+ usd.toFixed(2)+ "USD ,"+"€"+  eur.toFixed(2) +"EUR ," +"£"+ gbp.toFixed(2) + "GBP" )





// let num = prompt("Enter a number:");

// if (num % 2 === 0) {
//     console.log(num + " is an even number");
// } else {
//     console.log(num + " is an odd number");
// }






// let hour = 23;

// if (hour >= 0 && hour <= 11) {
//     console.log("Good morning!");
// } 
// else if (hour >= 12 && hour <= 17) {
//     console.log("Good afternoon!");
// } 
// else {
//     console.log("Good evening!");
// }






// let score1 = Number(prompt("Enter first subject score:"));
// let score2 = Number(prompt("Enter second subject score:"));
// let score3 = Number(prompt("Enter third subject score:"));
// let average = (score1 + score2 + score3) / 3;
// if (average >= 50) {
//     console.log("Average: " + average.toFixed(2) + ", Status: Pass");
// } 
// else {
//     console.log("Average: " + average.toFixed(2) + ", Status: Fail");
// }






// let num1 = Number(prompt("Enter first number:"));
// let num2 = Number(prompt("Enter second number:"));

// let operator = prompt("Enter operator (+, -, *, /):");

// let result;

// switch (operator) {
//     case "+":
//         result = num1 + num2;
//         break;

//     case "-":
//         result = num1 - num2;
//         break;

//     case "*":
//         result = num1 * num2;
//         break;

//     case "/":
//         if (num2 !== 0) {
//             result = num1 / num2;
//         } else {
//             result = "Cannot divide by zero";
//         }
//         break;

//     default:
//         result = "Invalid operator";
// }

// console.log(num1 + " " + operator + " " + num2 + " = " + result);







// let num = Number(prompt("Enter a number:"));

// for (let i = 1; i <= 10; i++) {
//     console.log(num + " x " + i + " = " + (num * i));
// }








// for (let i = 2; i <= 10; i += 2) {
//     console.log(i);
// }








// let factorial = 1;

// for (let i = 1; i <= 5; i++) {
//     factorial = factorial * i;
// }

// console.log(factorial);









// let n = 1;

// while (n * n <= 50) {
//     n++;
// }

// console.log(n);









// let num1 = Number(prompt("Enter first number:"));
// let num2 = Number(prompt("Enter second number:"));

// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;

// console.log("After Swapping: num1=" + num1 + ", num2=" + num2);










// let age = Number(prompt("Enter your age:"));

// let hasTicket = Boolean(prompt("Do you have a ticket? (yes/no)") === "yes");

// let access = age >= 18 || hasTicket;

// console.log("Access granted: " + access);








// let a = Number(prompt("Enter first number:"));
// let b = Number(prompt("Enter second number:"));
// let c = Number(prompt("Enter third number:"));

// let largest;

// if (a >= b) {
//     if (a >= c) {
//         largest = a;
//     } else {
//         largest = c;
//     }
// } else {
//     if (b >= c) {
//         largest = b;
//     } else {
//         largest = c;
//     }
// }

// console.log("Largest number is: " + largest);








// let hours = Number(prompt("Enter hours worked:"));
// let rate = Number(prompt("Enter hourly rate:"));

// let regularSalary;
// let overtimeSalary = 0;

// if (hours > 40) {
//     regularSalary = 40 * rate;

//     let overtimeHours = hours - 40;
//     overtimeSalary = overtimeHours * rate * 1.5;
// } else {
//     regularSalary = hours * rate;
// }

// let totalSalary = regularSalary + overtimeSalary;

// console.log("Regular: $" + regularSalary);
// console.log("Overtime: $" + overtimeSalary);
// console.log("Total: $" + totalSalary);








// let weight = Number(prompt("Enter your weight in kg:"));
// let height = Number(prompt("Enter your height in meters:"));

// let bmi = weight / (height * height);

// let category;

// if (bmi < 18.5) {
//     category = "Underweight";
// } else if (bmi < 25) {
//     category = "Normal weight";
// } else if (bmi < 30) {
//     category = "Overweight";
// } else {
//     category = "Obese";
// }

// console.log("BMI: " + bmi.toFixed(2) + " - " + category);









// let amount = Number(prompt("Enter purchase amount:"));

// let tax = amount * 0.10;
// let discount = 0;

// if (amount > 100) {
//     discount = amount * 0.05;
// }

// let finalPrice = amount + tax - discount;

// console.log("Subtotal: $" + amount);
// console.log("Tax: $" + tax);
// console.log("Discount: $" + discount);
// console.log("Final: $" + finalPrice);








// let currentBalance = Number(prompt("Enter current balance:"));

// let operation = Number(prompt(
//     "Choose operation:\n1: Balance\n2: Withdraw\n3: Deposit"
// ));

// let amount;

// switch (operation) {
//     case 1:
//         console.log("Your balance is: $" + currentBalance);
//         break;

//     case 2:
//         amount = Number(prompt("Enter withdrawal amount:"));

//         if (amount <= currentBalance && amount > 0) {
//             currentBalance = currentBalance - amount;
//             console.log("Withdrew $" + amount +
//                 ". New balance: $" + currentBalance);
//         } else {
//             console.log("Insufficient balance or invalid amount.");
//         }
//         break;

//     case 3:
//         amount = Number(prompt("Enter deposit amount:"));

//         if (amount > 0) {
//             currentBalance = currentBalance + amount;
//             console.log("Deposited $" + amount +
//                 ". New balance: $" + currentBalance);
//         } else {
//             console.log("Invalid deposit amount.");
//         }
//         break;

//     default:
//         console.log("Invalid operation!");
// }









// for (let i = 1; i <= 100; i++) {

//     if (i % 3 === 0 && i % 5 === 0) {
//         console.log("FizzBuzz");
//     } else if (i % 3 === 0) {
//         console.log("Fizz");
//     } else if (i % 5 === 0) {
//         console.log("Buzz");
//     } else {
//         console.log(i);
//     }

// }







// let rows = Number(prompt("Enter number of rows:"));

// for (let i = 1; i <= rows; i++) {

//     let pattern = "";

//     for (let j = 1; j <= i; j++) {
//         pattern = pattern + "*";
//     }

//     console.log(pattern);
// }









// let num = prompt("Enter a number:");

// let sum = 0;

// for (let i = 0; i < num.length; i++) {

//     let digit = Number(num[i]);

//     sum = sum + digit;
// }

// console.log("Sum of digits: " + sum);
