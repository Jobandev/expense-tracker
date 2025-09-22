let expenses = [];

function addExpense(name, amount, category) {
  expenses.push({ name, amount: Number(amount), category });
  UpdateDisplay();
}

function totalAmount() {
  return expenses.reduce((acc, curr) => acc + curr.amount, 0);
}

function deleteExpense(index) {
  expenses.splice(index, 1);
  UpdateDisplay();
}

function UpdateDisplay() {
  const expenseTable = document.getElementById("expense-table");
  const totalSpan = document.getElementById("total-amount");

  expenseTable.innerHTML = "";

  expenses.forEach((expense, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${expense.name}</td>
      <td>$${expense.amount}</td>
      <td>${expense.category}</td>
      <td><button onclick="deleteExpense(${index})">Delete</button></td>
    `;

    expenseTable.appendChild(row);
  });

  totalSpan.textContent = totalAmount();
}

document.getElementById("add-btn").addEventListener("click", () => {
  const name = document.getElementById("name").value.trim();
  const amount = document.getElementById("amount").value.trim();
  const category = document.getElementById("category").value;

  if (!name || !amount) {
    alert("Please fill in all fields!");
    return;
  }

  addExpense(name, amount, category);

  document.getElementById("name").value = "";
  document.getElementById("amount").value = "";
});
