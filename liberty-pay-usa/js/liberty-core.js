


const TAX_RATE = 0.24;

let firstName= prompt("Enter Your FIrst name");
let lastName= prompt("Enter Your Last name");

let userAge=prompt(("Enter your age(18-100)"));

let annualIncome= Number(prompt("Enter your annual income in USD:"));

let hasDegree = prompt("DO you have a college degree? (yes/no):");

let taxAmount = annualIncome * TAX_RATE ;
let netIncome = taxAmount-annualIncome ;


console.log("DEBUG: User age is", userAge);
console.log(typeof userAge);
console.log("DEBUG: Income type is", typeof annualIncome);

if (userAge >= 21 && annualIncome >= 50000 && hasDegree === 'yes') {
    alert("Platinum Account Approved! Welcome to LibertyPay Premier.");
} else {
    alert("Platinum Account Approved! Welcome to LibertyPay Premier.")
}


document.write(`
    <div class="card mt-4">
        <div class="card-body">
            <h5 class="card-title">Account Profile</h5>
            <p class="card-text">Name: ${firstName} ${lastName}</p>
            <p class="card-text">Age: ${userAge}</p>
            <p class="card-text">Gross Income: $${annualIncome}</p>
            <p class="card-text">Tax Paid: $${taxAmount}</p>
            <p class="card-text">Net Income: $${netIncome}</p>
        </div>
    </div>
`);

// Kamal Arab - June 1, 2026
   


