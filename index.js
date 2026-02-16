// First Box Values
const balance_value = document.getElementById("balance_value");
const income_value = document.getElementById("income_value");
const expense_value = document.getElementById("expense_value");

// middle Box
const trans_list = document.getElementById("trans-list");

// Last Box Values
const us_description = document.getElementById("us_description");
const us_amount = document.getElementById("us_amount");
const us_submit = document.getElementById("us_submit");

// Storing user values
const transactions = [];

const saved = JSON.parse(localStorage.getItem("Transactions"));
if (saved) {
    transactions.push(...saved);
    updateUI();
}
us_submit.addEventListener("click", event => {
    event.preventDefault();

    const desc = us_description.value.trim();
    const amt = Number(us_amount.value);

    // ✅ Validation
    if (desc === "" || amt === 0 || isNaN(amt)) {
        us_description.classList.add("inputBox_red");
        us_amount.classList.add("inputBox_red");
        return;
    }

    // ✅ Remove error highlight
    us_description.classList.remove("inputBox_red");
    us_amount.classList.remove("inputBox_red");

    addtransaction(desc, amt);

    // ✅ Clear inputs
    us_description.value = "";
    us_amount.value = "";
    us_description.focus();
});


function addtransaction(description, value) {
    //Stroring user values as object in array
    const transaction = {
        id: Date.now(),
        desc: description,
        amount:value
    }
    transactions.push(transaction);

    // Save to local storage
    localStorage.setItem("Transactions", JSON.stringify(transactions));

    // Createing Ui for transaction list
    updateUI();
}
function updateUI() {
    trans_list.innerHTML = "";

        transactions.forEach(item => {
            const li = document.createElement("li");
            li.classList.add("transaction_data");
            li.dataset.id = item.id;

            li.innerHTML = `
            <span class="title_trans">${item.desc}</span>
            <div class="action_box">
                <span class="${item.amount < 0 ? "value_trans_red" : "value_trans_green"}">
                    ${item.amount < 0 ? "−" : "+"}₹${Math.abs(item.amount).toLocaleString()}

                </span>
                <button class="btn_trans"></button>
            </div>
        `;

            trans_list.appendChild(li);
        });

        calculateTotals();
    }
// Delete transaction from list
trans_list.addEventListener("click", event => {
    if (event.target.classList.contains("btn_trans")) {
        const id = Number(event.target.closest("li").dataset.id);

        const index = transactions.findIndex(item => item.id === id);
        transactions.splice(index, 1);

        localStorage.setItem("Transactions", JSON.stringify(transactions));

        updateUI();
    }
});


function calculateTotals() {
    const amounts = transactions.map(t => t.amount);

    const income = amounts
        .filter(v => v > 0)
        .reduce((a, b) => a + b, 0);

    const expense = amounts
        .filter(v => v < 0)
        .reduce((a, b) => a + b, 0);

    income_value.textContent = income;
    expense_value.textContent = Math.abs(expense);
    balance_value.textContent = income + expense;
}
document.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        us_submit.click();
    }
});
