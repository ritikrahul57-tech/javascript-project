let name = "Ritik";
let tamil = 85;
let english = 90;
let maths = 95;
let science = 88;
let social = 80;

let total = tamil + english + maths + science + social;
let average = total / 5;

console.log("Student Name: " + name);
console.log("Total Marks: " + total);
console.log("Average: " + average);

if (average >= 90) {
    console.log("Grade: A");
} else if (average >= 80) {
    console.log("Grade: B");
} else if (average >= 70) {
    console.log("Grade: C");
} else if (average >= 50) {
    console.log("Grade: D");
} else {
    console.log("Grade: Fail");
}

let num = 10;

if (num % 2 === 0) {
    console.log("Even Number");
} else {
    console.log("Odd Number");
}