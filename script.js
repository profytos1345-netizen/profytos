// ProfytOS Basic Logic (MVP version)

// Starting values (fake data for now)
let revenue = 0;
let expenses = 0;

// Grab elements from the page
const revenueEl = document.querySelector(".card:nth-child(1) p");
const expensesEl = document.querySelector(".card:nth-child(2) p");
const profitEl = document.querySelector(".card:nth-child(3) p");
const aiBox = document.querySelector(".ai-box p");

// Function to update dashboard
function updateDashboard() {
  const profit = revenue - expenses;

  revenueEl.textContent = "$" + revenue;
  expensesEl.textContent = "$" + expenses;
  profitEl.textContent = "$" + profit;

  // Simple AI insight (fake but feels smart)
  if (profit < 0) {
    aiBox.textContent = "Warning: Your business is currently losing money.";
  } else if (profit === 0) {
    aiBox.textContent = "You are breaking even. Try increasing revenue.";
  } else {
    aiBox.textContent = "Good job — your business is profitable this month.";
  }
}

// Temporary test data (so you SEE it working immediately)
function demoData() {
  revenue = 1200;
  expenses = 450;
  updateDashboard();
}

// Run demo on load
demoData();
function addRevenue() {
  const input = document.getElementById("revenueInput");
  const value = Number(input.value);

  if (!value) return;

  revenue += value;
  input.value = "";
  updateDashboard();
}

function addExpense() {
  const input = document.getElementById("expenseInput");
  const value = Number(input.value);

  if (!value) return;

  expenses += value;
  input.value = "";
  updateDashboard();
}