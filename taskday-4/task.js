for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// task-2
for (let i = 2; i <= 20; i += 2) {
  console.log(i);
}

// task-3
let i = 10;
while (i >= 1) {
  console.log(i);
  i--;
}
// task-4
let count = 0;
do {
  console.log("Hello World!");
  count++;
} while (count < 5);
// task-5
const fruits = ["apple", "banana", "cherry", "dates"];

for (const fruit of fruits) {
  console.log(fruit);
}
// task-6
const person = {
  name: "Alice",
  age: 30,
  occupation: "Engineer"
};

for (const key in person) {
  console.log(`${key}: ${person[key]}`);
}
// task-7
let sum = 5;
for (let i = 1; i <= 10; i++) {
  sum += i;
}
console.log("Sum:", sum);
// task-8
const numbers = [12, 45, 33, 51, 67, 29];
let found;

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] > 50) {
    found = numbers[i];
  }
}

console.log("First number greater than 50:", found);

// task-9
for (let i = 10; i < 20; i++) {
  if (i % 3 === 0) {
    continue; 
  }
  console.log(i);
}
// task-10
const number = 5;

for (let i = 1; i <= 10; i++) {
  console.log(`${number} x ${i} = ${number * i}`);
}
// task-11
const original = "Hello World!";
let reversed = "";

for (let i = original.length - 1; i >= 0; i--) {
  reversed += original[i];
}

console.log("Reversed string:", reversed);
// task-12
const str = "Hello World!";
let vowelCount = 0;
const vowels = "aeiouAEIOU";

for (let i = 0; i < str.length; i++) {
  if (vowels.includes(str[i])) {
    vowelCount++;
  }
}

console.log("Number of vowels:", vowelCount);
// task-13
const numbe = [12, 45, 33, 67, 29, 88, 23];
let largest = numbers[0];

for (let i = 1; i < numbers.length; i++) {
  if (numbers[i] > largest) {
    largest = numbers[i];
  }
}

console.log("Largest number:", largest);
