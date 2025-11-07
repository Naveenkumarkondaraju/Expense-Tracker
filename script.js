const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const listEl = document.getElementById("list");
const form = document.getElementById("transaction-form");
const descInput = document.getElementById("desc");
const amountInput = document.getElementById("amount");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function updateValues() {
  const amounts = transactions.map(t => t.amount);
  const income = amounts.filter(a => a > 0).reduce((a, b) => a + b, 0);
  const expense = amounts.filter(a => a < 0).reduce((a, b) => a + b, 0);
  const balance = income + expense;

  incomeEl.textContent = `₹${income}`;
  expenseEl.textContent = `₹${Math.abs(expense)}`;
  balanceEl.textContent = `₹${balance}`;
}

function addTransactionDOM(transaction) {
  const li = document.createElement("li");
  li.classList.add(transaction.amount > 0 ? "income" : "expense");
  li.innerHTML = `
    ${transaction.desc} <span>${transaction.amount > 0 ? "+" : ""}${transaction.amount}</span>
  `;
  listEl.appendChild(li);
}

function updateUI() {
  listEl.innerHTML = "";
  transactions.forEach(addTransactionDOM);
  updateValues();
}

form.addEventListener("submit", e => {
  e.preventDefault();
  const desc = descInput.value.trim();
  const amount = +amountInput.value.trim();

  if (desc === "" || isNaN(amount) || amount === 0) {
    alert("Please enter a valid description and amount.");
    return;
  }

  const transaction = { id: Date.now(), desc, amount };
  transactions.push(transaction);
  localStorage.setItem("transactions", JSON.stringify(transactions));

  descInput.value = "";
  amountInput.value = "";
  updateUI();
});
  clearBtn.addEventListener("click", () => {
  if (confirm("Are you sure you want to clear all history?")) {
    transactions = [];
    localStorage.removeItem("transactions");
    updateUI();
  }
});

updateUI();
