// ASSIGNMENT_01 ES6 

/* Q1: Write a program in which you have to create your own biodata details are: your name, email, city,
education, occupation, phone number, institute name etc. Using template literals and variable using let
and const and final output is shown in document.write() same as in below:
Output:
Name: John Doe
Age: 30
Occupation: Software Developer
Email: john.doe@example.com
Phone Number: 123-456-7890
Institute Name: Jawan Pakistan
Education: ABC */



// Global Variable (var)

var msg = "Welcome to my BioData!";



// Block Scope Variables (let , const)

if (true) {
    let city = "Karachi";
    const institute = "Jawan Pakistan";
    console.log(city);
    console.log(institute);
};
// console.log(city); // Error: let is block scoped
// console.log(institute); // Error: const is block scoped
// not accessiable after block 



/* Speread operater 
 Spread operator ... array ya object ke saare elements/properties ko expand karke nayi array/object me  convert kr deta hai. Original array/object unchanged rehta hai . yeh Short aur easy way hai merge, copy, ya combine karne ka.*/

const myInfo = {
    name : "Fizza Jawed",
    age :24 
};

const moreInfo = {
    email : "fizzajawed012@gmail.com",
    occupation : "Developer",
    education : "ICOM"
};

const myBioData = {...myInfo , ...moreInfo};



/* Hoisting!
Hoisting JavaScript ka wo behavior hai jisme variables aur function ki declarations code execute hone se pehle automatically top par chali jati hain, or Sirf declarations hoist hoti hain, values/assignments nahi or hoistin mein Functions ko declare karne se pehle bhi call kiya ja sakta hai */

console.log(hoistMsg());
function hoistMsg() {
    return "...Loading BioData!"
};




/* Rest Parameter / Rest Operator (...)
Yeh ... ek ES6 feature hai jo function ke multiple arguments ko ek array me collect karta hai, jisse unhe ek saath handle karna easy ho jata hai. Ye sirf function arguments me use hota hai aur original structure change nahi krta.*/

function mySkills(...skills) {
    return skills.join(", ")
}

let mainSkills = mySkills("HTML", "CSS", "JavaScript", "TypeScript", "Next.js");



/* Ternary Operator 
Ternary Operator ek shortcut conditional operator hai jo if-else ko ek line me shortly likhne ka tareeqa hai. Iska syntax " condition ? valueIfTrue : valueIfFalse " hai, jo single line me if-else logic implement karta hai aur ES6 me shorter code ke liye commonly use hota hai.*/

let myStatus = myBioData.age >= 18 ? "Yes" : "No";



/* Short Circuit
Short Circuit Operator JavaScript me logical operators (&& aur ||) ka shortcut hai jo condition check karke pehli value se hi result decide kar deta hai.
AND (&&) → pehli falsy value return karta hai, agar sab true ho to last value return hoti hai.
OR (||) → pehli truthy value return karta hai, agar sab false ho to last value return hoti hai.*/

let hobby = "" || "Web Development";
let favSkill = "TypeScript" && "JavaScript";


// Display BioData!

document.write(`
    <br>
    <h1>${msg}</h1><hr> <br>
    <strong>Name: </strong> ${myBioData.name} <br>
    <strong>Age: </strong> ${myBioData.age} <br>
    <strong>Adult: </strong> ${myStatus} <br>
    <strong>Education: </strong> ${myBioData.education} <br>
    <strong>Email: </strong> ${myBioData.email} <br>
    <strong>Occupation: </strong> ${myBioData.occupation} <br>
    <strong>Hobby: </strong> ${hobby} <br>
    <strong>Favourite Skill: </strong> ${favSkill} <br>
    <strong>All Skills: </strong> ${mainSkills}
`);


/* Q2: Students using this below image you have to create each variable keyword apply at least one
example for tasks executing. I share the output everyone must same as in the image. */


//     Var Examples


// 1. Global Scope

var fullName = "Fizza Jawed";
console.log(fullName); 


// 2. Function Scope

function myvariable() {
    var num = 7;
    console.log(num);
}

myvariable();

funVar();

function funVar() {
    var games = "funny";
    console.log(games); // Accessible inside function
}

//console.log(games); // Error: games is not defined



// 3. Block Scope (var is not block scope it accessible after block)

{

var food = "I love Biryani";

}

console.log(food); // Accessible outside block


// 4. Re-declare

var music = "xyz";
console.log(music);


// 5. Re-assign

music = "vocals"
console.log(music);


// 6. Hoisting

console.log(hoistedVar); // undefined
var hoistedVar = 60;


fun(); // Works

function fun() {
    console.log("Function is hoisted");
}


// Let Examples 


// 1. Global Scope

let city = "Karachi";
console.log(city); 


// 2. Function Scope

function myVariable() {
    let myAge = 21;
    console.log(myAge); //Accessible inside function
}
myVariable();

// console.log(myAge); // Error: myAge not defined


// 3. Block Scope

{
    let favHobby = "Coding";
    console.log(favHobby); // Accessible inside block
}

// console.log(favHobby); // Error 


// 4. Re-declare

let language = "JavaScript";
console.log(language);

// let language = "Python"; // Error: Cannot re-declare


// 5. Re-assign

language = "TypeScript"; // Allowed
console.log(language);


// 6. Hoisting

// console.log(hoistedLet); // ReferenceError (TDZ)
let hoistedLet = "xyz";

funTwo(); // Function still hoisted

function funTwo() {
    console.log("Function works with let too");
}


// Const Examples


// 1. Global Scope

const country = "Pakistan";
console.log(country);


// 2. Function Scope

function myConst() {
    const myNum = 123;
    console.log(myNum);
}
myConst();

// console.log(myNum); // Error: not defined


// 3. Block Scope

{
    const color = "Blue";
    console.log(color); // Accessible inside block
}

// console.log(color); // Error


// 4. Re-declare

const app = "Instagram";
console.log(app);

// const app = "Facebook"; // Error: Cannot re-declare


// 5. Re-assign

// app = "Twitter"; // Error: Re-assign not allowed


// 6. Hoisting

// console.log(hoistedConst); // ReferenceError (TDZ)
const hoistedConst = "xyz";

funThree(); // Function still hoisted

function funThree() {
    console.log("Function works with const too");
}
