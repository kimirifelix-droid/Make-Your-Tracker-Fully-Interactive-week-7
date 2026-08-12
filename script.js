// Expense categories and values
const rent = 180;
const food = 65;
const transport = 40;
const internet = 110;
const entertainment = 75;
const utilities = 95;

// Store all values in an array
const expenses = [rent, food, transport, internet, entertainment, utilities];
const expenseLabels = ["Rent", "Food", "Transport", "Internet", "Entertainment", "Utilities"];

// Part 2: Flag high spending
for (let i = 0; i < expenses.length; i++) {
  if (expenses[i] > 100) {
    console.log(`${expenseLabels[i]}: High Spending`);
  } else {
    console.log(`${expenseLabels[i]}: Normal Spending`);
  }
}

// Part 3: Calculate total expenses using a loop
let totalExpenses = 0;
for (const expense of expenses) {
  totalExpenses += expense;
}

console.log(`Total Expenses: $${totalExpenses}`);

// Part 4: Budget check
const monthlyIncome = 800;
let budgetStatus;

if (monthlyIncome >= totalExpenses) {
  budgetStatus = "Within Budget";
} else {
  budgetStatus = "Over Budget";
}

console.log(`Monthly Income: $${monthlyIncome}`);
console.log(`Status: ${budgetStatus}`);
