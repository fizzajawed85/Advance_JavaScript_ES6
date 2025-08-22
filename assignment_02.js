// ASSIGNMENT_02 ES6 

/* Q1: Write a program of a basic mark sheet using JavaScript involves let, const variables to
store marks for different subjects and then calculating the total marks, percentage, and grade
based on those marks. Using template literals and variable using let and const and final
output is shown in document.write(). */

// Student name input

let studentName = prompt("Enter Student Name:");

// Subject marks input   
// + used to convert string => number

let accounting = +prompt("Enter marks for Accounting:");
let statistics = +prompt("Enter marks for Statistics:");
let urdu = +prompt("Enter marks for Urdu:");
let pakistanStudies = +prompt("Enter marks for Pakistan Studies:");
let english = +prompt("Enter marks for English:");
let commercialGeography = +prompt("Enter marks for Commercial Geography:");
let banking = +prompt("Enter marks for Banking:");

// Total Marks

const totalMarks = 700;

// Calculate obtained marks

let obtainedMarks = accounting + statistics + urdu + pakistanStudies + english + commercialGeography + banking;

// Calculate percentage

let percentage = (obtainedMarks / totalMarks) * 100;

// Grade using Ternary Operators

let grade = (percentage >= 80) ? "A+" :
            (percentage >= 70) ? "A"  :
            (percentage >= 60) ? "B"  :
            (percentage >= 50) ? "C"  : "Fail";


// Display Marksheet!

document.write(`
    <h1>Student Marksheet</h1> <hr>
    <p><b>Name:</b> ${studentName}</p>
    <hr>
    <p>Accounting: ${accounting}</p>
    <p>Statistics: ${statistics}</p>
    <p>Urdu: ${urdu}</p>
    <p>Pakistan Studies: ${pakistanStudies}</p>
    <p>English: ${english}</p>
    <p>Commercial Geography: ${commercialGeography}</p>
    <p>Banking: ${banking}</p>
    <hr>
    <p><b>Total Marks:</b> ${totalMarks}</p>
    <p><b>Obtained Marks:</b> ${obtainedMarks}</p>
    <p><b>Percentage:</b> ${percentage.toFixed(2)}%</p>
    <p><b>Grade:</b> ${grade}</p>
`);
