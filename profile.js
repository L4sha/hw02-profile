//profile.js - my profile card
const firstName = "Lasha"
const lastName = "Gelashvili"
const livePlace = "Telavi"
const birthYear = 1995

let currentYear = new Date().getFullYear()
let age = currentYear - birthYear;

const college = "10x"
let sessionsDone = 0
let isStudent = true

console.log(`hi, I am ${firstName} ${lastName}, ${age} years old and I live in ${livePlace}.`);
console.log(`I am learning front-end development at the ${college} and I had ${sessionsDone += 2} lectures.\n`);

// typeof
console.log(typeof firstName)
console.log(typeof birthYear)
console.log(typeof isStudent)