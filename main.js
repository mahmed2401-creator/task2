
var name = prompt("Enter employee name:");
var age = Number(prompt("Enter employee age:"));
var experience = Number(prompt("Enter years of experience:"));
var rating = Number(prompt("Enter your self-rating (1-10):"));
var baseSalary = Number(prompt("Enter your base salary:"));

var category;

if (experience < 2) {
    category = "Junior";
} else if (experience <= 5) {
    category = "Mid-Level";
} else if (experience <= 10) {
    category = "Senior";
} else {
    category = "Expert";
}


var performance;

switch (true) {
    case (rating >= 9):
        performance = "Excellent";
        break;

    case (rating >= 7):
        performance = "Good";
        break;

    case (rating >= 5):
        performance = "Average";
        break;

    default:
        performance = "Needs Improvement";
}

var bonusPercentage;

if (experience <= 2) {
    bonusPercentage = 0.10;
} else if (experience <= 5) {
    bonusPercentage = 0.15;
} else {
    bonusPercentage = 0.20;
}

var bonus = baseSalary * bonusPercentage;
var finalSalary = baseSalary + bonus;


var currentHour = new Date().getHours();
var shift;

if (currentHour >= 9 && currentHour < 18) {
    shift = "Day Shift";
} else {
    shift = "Night Shift";
}


var report = `
Employee Name: ${name}<br>
Age: ${age}<br>
Experience: ${experience} years<br>
Job Category: ${category}<br>
Performance: ${performance}<br>
Current Shift: ${shift}<br>
Base Salary: ${baseSalary}<br>
Bonus: ${bonus}<br>
Final Salary: ${finalSalary}
`;



console.log("Name:", name);
console.log("Age:", age);
console.log("Experience:", experience);
console.log("Category:", category);
console.log("Performance:", performance);
console.log("Shift:", shift);
console.log("Base Salary:", baseSalary);
console.log("Bonus:", bonus);
console.log("Final Salary:", finalSalary);


alert(
`Employee Report
Name: ${name}
Category: ${category}
Performance: ${performance}
Final Salary: ${finalSalary}`
)
document.getElementById("report").innerHTML = report;