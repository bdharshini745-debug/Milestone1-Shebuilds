
// Get HTML Elements
const form = document.getElementById("transaction-form");

const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");

const totalIncomeElement = document.getElementById("total-income");
const totalExpensesElement = document.getElementById("total-expenses");
const balanceElement = document.getElementById("balance");

const transactionsContainer = document.getElementById("transactions");
const errorMessage = document.getElementById("error-message");

// Store Transactions
let transactions = [];

// Add Transaction
form.addEventListener("submit", function(event) {

    // Prevent Page Refresh
    event.preventDefault();

    // Get User Input
    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;
    const category = categoryInput.value;
    const date = dateInput.value;

    // Form Validation
    if (
        description === "" ||
        amountInput.value.trim() === "" ||
        !Number.isFinite(amount) ||
        amount <= 0 ||
        type === "" ||
        category === "" ||
        date === ""
    ) {
        errorMessage.textContent = "Please enter all fields correctly. Amount must be greater than zero.";
        return;
    }

    // Create Transaction Object
    const transaction = {
        id: Date.now(),
        description,
        amount,
        type,
        category,
        date
    };

    // Add Transaction to Array
    transactions.push(transaction);

    // Clear Error Message
    errorMessage.textContent = "";

    // Clear Form
    form.reset();

    // Update Website
    displayTransactions();
    updateSummary();

});

// Display Transactions
function displayTransactions() {

    // Clear Previous Transactions
    transactionsContainer.innerHTML = "";

    // Check Empty State
    if (transactions.length === 0) {

        transactionsContainer.innerHTML =
            '<p id="empty-message">No transactions yet. Add your first transaction!</p>';

        return;
    }

    // Display Each Transaction
    transactions.forEach((transaction) => {

        const transactionElement = document.createElement("div");

        transactionElement.classList.add("transaction-item");

        transactionElement.classList.add(
            transaction.type === "income" ? "income" : "expense"
        );

        transactionElement.innerHTML = `
            <div class="transaction-details">
                <h3>${transaction.description}</h3>
                <p>${transaction.category} | ${transaction.date}</p>
            </div>

            <div class="transaction-actions">
                <strong>
                    ${transaction.type === "income" ? "+" : "-"}
                    ₹${transaction.amount.toFixed(2)}
                </strong>

                <button type="button" class="delete-btn">
                    Delete
                </button>
            </div>
        `;

        // Delete Transaction
        const deleteButton =
            transactionElement.querySelector(".delete-btn");

        deleteButton.addEventListener("click", function() {

            transactions = transactions.filter(
                (item) => item.id !== transaction.id
            );

            displayTransactions();
            updateSummary();

        });

        transactionsContainer.appendChild(transactionElement);

    });

}

// Update Summary Cards
function updateSummary() {

    // Calculate Total Income
    const totalIncome = transactions
        .filter((item) => item.type === "income")
        .reduce((total, item) => total + item.amount, 0);

    // Calculate Total Expenses
    const totalExpenses = transactions
        .filter((item) => item.type === "expense")
        .reduce((total, item) => total + item.amount, 0);

    // Calculate Balance
    const balance = totalIncome - totalExpenses;

    // Display Results
    totalIncomeElement.textContent =
        `₹${totalIncome.toFixed(2)}`;

    totalExpensesElement.textContent =
        `₹${totalExpenses.toFixed(2)}`;

    balanceElement.textContent =
        `₹${balance.toFixed(2)}`;

}

// Initial Display
displayTransactions();
updateSummary();
