
const expenseForm = document.getElementById("expense-form");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const expenseList = document.getElementById("expense-list");
const totalAmountEl = document.getElementById("total-amount");

const breakdownSelect = document.getElementById("breakdown-category");
const breakdownAmountEl = document.getElementById("breakdown-amount");

let expenses = [];

loadExpensesFromStorage();
renderExpenses();
renderTotal();
renderBreakdown();

expenseForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const description = descriptionInput.value.trim();
  const amount = parseFloat(amountInput.value);
  const category = categoryInput.value;

  if (!description || isNaN(amount) || !category) return;

  const newExpense = {
    id: Date.now(),
    description,
    amount,
    category,
  };

  expenses.push(newExpense);
  saveExpensesToStorage();

  renderExpenses();
  renderTotal();
  renderBreakdown();

  descriptionInput.value = "";
  amountInput.value = "";
  categoryInput.value = "";
});

function renderExpenses() {
  expenseList.innerHTML = "";

  expenses.forEach(function (expense) {
    const li = document.createElement("li");
    li.className = "expense-item";

    const leftDiv = document.createElement("div");
    leftDiv.className = "expense-left";

    const descDiv = document.createElement("div");
    descDiv.className = "expense-desc";
    descDiv.textContent = expense.description;

    const metaDiv = document.createElement("div");
    metaDiv.className = "expense-meta";
    metaDiv.textContent = expense.category;

    const delBtn = document.createElement("button");
    delBtn.className = "delete-btn";
    delBtn.textContent = "delete";
    delBtn.addEventListener("click", function () {
      deleteExpense(expense.id);
    });

    leftDiv.appendChild(descDiv);
    leftDiv.appendChild(metaDiv);
    leftDiv.appendChild(delBtn);

    const amountDiv = document.createElement("div");
    amountDiv.className = "expense-amount";
    amountDiv.textContent = "£" + expense.amount.toFixed(2);

    li.appendChild(leftDiv);
    li.appendChild(amountDiv);
    expenseList.appendChild(li);
  });
}

function renderTotal() {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  totalAmountEl.textContent = total.toFixed(2);
}

function deleteExpense(id) {
  expenses = expenses.filter((e) => e.id !== id);
  saveExpensesToStorage();
  renderExpenses();
  renderTotal();
  renderBreakdown();
}

function renderBreakdown() {
  if (!breakdownSelect) return; // safety if element doesn't exist
  const selectedCategory = breakdownSelect.value;
  const catTotal = expenses
    .filter((e) => e.category === selectedCategory)
    .reduce((sum, e) => sum + e.amount, 0);
  breakdownAmountEl.textContent = catTotal.toFixed(2);
}

function saveExpensesToStorage() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

function loadExpensesFromStorage() {
  const data = localStorage.getItem("expenses");
  if (data) expenses = JSON.parse(data);
}

if (breakdownSelect) {
  breakdownSelect.addEventListener("change", function () {
    renderBreakdown();
  });
}