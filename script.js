const expenses = [
  { name: "Rent", amount: 1200, category: "Housing" },
  { name: "Groceries", amount: 240.5, category: "Food" },
  { name: "Fuel", amount: 85.75, category: "Transport" },
  { name: "Internet", amount: 65.99, category: "Utilities" },
  { name: "Movie Night", amount: 32.5, category: "Entertainment" },
  { name: "Electricity", amount: 90.2, category: "Utilities" },
];

function calculateTotalExpenses() {
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  return Number(Math.round(total * 100) / 100).toFixed(2);
}

function renderExpenses() {
  const tableBody = document.getElementById("expense-table-body");
  const totalExpensesDisplay = document.getElementById("total-expenses");

  tableBody.innerHTML = "";

  expenses.forEach((expense) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${expense.name}</td>
      <td>$${Number(expense.amount).toFixed(2)}</td>
      <td>${expense.category}</td>
    `;

    tableBody.appendChild(row);
  });

  totalExpensesDisplay.textContent = `$${calculateTotalExpenses()}`;
}

const expenseForm = document.getElementById("expense-form");

expenseForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const nameInput = document.getElementById("expense-name");
  const amountInput = document.getElementById("expense-amount");
  const categoryInput = document.getElementById("expense-category");

  const expenseName = nameInput.value.trim();
  const expenseAmount = Number(amountInput.value);
  const expenseCategory = categoryInput.value;

  if (!expenseName || Number.isNaN(expenseAmount) || expenseAmount <= 0) {
    alert("Please enter a valid expense name and amount.");
    return;
  }

  expenses.push({
    name: expenseName,
    amount: expenseAmount,
    category: expenseCategory,
  });

  expenseForm.reset();
  renderExpenses();
  nameInput.focus();
});

renderExpenses();
