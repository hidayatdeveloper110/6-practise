//Print numbers from 1 to 20
for (let i = 1; i <= 20; i++) {     
  console.log(i);
}
//Print even numbers from 2 to 20
for (let i = 2; i <= 20; i += 2) {
  console.log(i);
}
//Print numbers from 10 down to 1
for (let i = 10; i >= 1; i--) {
  console.log(i);
}
//Print multiplication table of 7
for (let i = 1; i <= 10; i++) {
  console.log("7 x " + i + " = " + (7 * i));
}
 //Calculate the sum of numbers from 1 to 50
let sum = 0;

for (let i = 1; i <= 50; i++) {
  sum += i;
}

console.log("Sum =", sum);

// WHILE LOOP — Practice(2) Tasks 

let o = 1;

while (o <= 10) {
  console.log(o);
  o++;
}
//Print odd numbers from 1 to 15
let i = 1;

while (i <= 15) {
  console.log(i);
  i += 2;
}

//Print multiples of 5 from 5 to 50
let t = 5;
while (t <= 50) {
  console.log(t);
  t += 5;
}
 // password verification
let correctPassword = "12345";
let userInput = prompt("Enter password:");

while (userInput !== correctPassword) {
  console.log("Wrong password! Try again.");
  userInput = prompt("Enter password:");
}

alert("Access granted!");
  



