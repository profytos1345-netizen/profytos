let revenue = 0;
let expenses = 0;

// Load saved data
function loadData() {
  const savedRevenue = localStorage.getItem("revenue");
  const savedExpenses = localStorage.getItem("expenses");

  revenue = savedRevenue ? Number(savedRevenue) : 0;
  expenses = savedExpenses ? Number(savedExpenses) : 0;
}

// Save data
function saveData() {
  localStorage.setItem("revenue", revenue);
  localStorage.setItem("expenses", expenses);
}

// UI elements
const revenueEl = document.querySelector(".card:nth-child(1) p");
const expensesEl = document.querySelector(".card:nth-child(2) p");
const profitEl = document.querySelector(".card:nth-child(3) p");
const aiBox = document.querySelector(".ai-box p");

// Update dashboard
function updateDashboard() {
  const profit = revenue - expenses;

  revenueEl.textContent = "$" + revenue;
  expensesEl.textContent = "$" + expenses;
  profitEl.textContent = "$" + profit;

  if (profit < 0) {
    aiBox.textContent = "Warning: You're currently losing money.";
  } else if (profit === 0) {
    aiBox.textContent = "You're breaking even. Try improving revenue.";
  } else {
    aiBox.textContent = "Good job — your business is profitable.";
  }

  saveData();
}

// Add revenue
function addRevenue() {
  const input = document.getElementById("revenueInput");
  const value = Number(input.value);

  if (!value) return;

  revenue += value;
  input.value = "";
  updateDashboard();
}

// Add expense
function addExpense() {
  const input = document.getElementById("expenseInput");
  const value = Number(input.value);

  if (!value) return;

  expenses += value;
  input.value = "";
  updateDashboard();
}

// Start app
loadData();
updateDashboard();