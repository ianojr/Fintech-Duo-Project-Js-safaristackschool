const bonus_rate = 0.15;
let full_name = prompt("Enter your full name:");
let user_age = Number(prompt("Enter your age (18-60):"));
let monthly_salary = Number(prompt("Enter your monthly salary in CNY:"));
let is_married = prompt("Are you married? (true/false):");
let years_worked = Number(prompt("How many years have you worked here"));
let annual_salary = monthly_salary * 12;
let bonus_amount = annual_salary * bonus_rate;
console.log("DEBUG: Employee age is", user_age);
console.log(typeof user_age);
console.log("DEBUG: Salary type is", typeof monthly_salary);
if (user_age >= 25 && years_worked >= 3 && is_married === "true") {
  alert("Housing Fund + Family Bonus Approved! Welcome to DragonBank Premier.");
} else {
  alert("Internship Package - Full benefits after 18.");
}

document.write(`
   <div class ="alert alert-sucesss mt-3">
   <h4 class ="alert-heading">Employee Profile</h4>
    <p>Employee: ${full_name}</p>
    <hr>

    <p>Age: ${user_age} years</p>
        <p>Monthly Salary: ¥${monthly_salary}</p>
        <p>Annual Salary: ¥${annual_salary}</p>
        <p>Yearly Bonus: ¥${bonus_amount}</p>
        <p>Marital Status: ${is_married}</p>

   </div>
`);
// Completed by: Rafka Rashka - 2026-06-01
