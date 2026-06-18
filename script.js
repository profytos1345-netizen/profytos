import { supabase } from "./supabase.js";

let revenue = 0;
let expenses = 0;

// UI
const revenueEl = document.querySelector(".card:nth-child(1) p");
const expensesEl = document.querySelector(".card:nth-child(2) p");
const profitEl = document.querySelector(".card:nth-child(3) p");
const aiBox = document.querySelector(".ai-box p");

// GET CURRENT USER
async function getUser() {
  const { data } = await supabase.auth.getUser();
  return data.user;
}

// LOAD DATA FROM SUPABASE
async function loadData() {
  const user = await getUser();
  if (!user) return;

  const { data } = await supabase
    .from("transactions")
    .select("*")
    .eq("user_id", user.id);

  revenue = 0;
  expenses = 0;

  data.forEach(item => {
    if (item.type === "income") revenue += item.amount;
    if (item.type === "expense") expenses += item.amount;
  });

  updateDashboard();
}

// UPDATE UI
function updateDashboard() {
  const profit = revenue - expenses;

  revenueEl.textContent = "$" + revenue;
  expensesEl.textContent = "$" + expenses;
  profitEl.textContent = "$" + profit;

  if (profit < 0) {
    aiBox.textContent = "Warning: Your business is losing money.";
  } else if (profit === 0) {
    aiBox.textContent = "You are breaking even.";
  } else {
    aiBox.textContent = "Your business is profitable — good work.";
  }
}

// ADD REVENUE
window.addRevenue = async function () {
  const input = document.getElementById("revenueInput");
  const value = Number(input.value);
  if (!value) return;

  const user = await getUser();

  await supabase.from("transactions").insert([
    {
      user_id: user.id,
      type: "income",
      amount: value
    }
  ]);

  input.value = "";
  loadData();
};

// ADD EXPENSE
window.addExpense = async function () {
  const input = document.getElementById("expenseInput");
  const value = Number(input.value);
  if (!value) return;

  const user = await getUser();

  await supabase.from("transactions").insert([
    {
      user_id: user.id,
      type: "expense",
      amount: value
    }
  ]);

  input.value = "";
  loadData();
};

// START APP
loadData();