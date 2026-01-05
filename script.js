let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
updateUI();

function addExpense() {
    let title = document.getElementById("title").value;
    let amount = document.getElementById("amount").value;

    if (title === "" || amount === "") return;

    expenses.push({ title, amount: Number(amount) });
    localStorage.setItem("expenses", JSON.stringify(expenses));

    document.getElementById("title").value = "";
    document.getElementById("amount").value = "";

    updateUI();
}

function updateUI() {
    let list = document.getElementById("list");
    let total = 0;
    list.innerHTML = "";

    expenses.forEach((exp, index) => {
        total += exp.amount;

        let li = document.createElement("li");
        li.innerHTML = `${exp.title} ₹${exp.amount} 
        <button onclick="deleteExpense(${index})">X</button>`;
        list.appendChild(li);
    });

    document.getElementById("total").innerText = total;
}

function deleteExpense(index) {
    expenses.splice(index, 1);
    localStorage.setItem("expenses", JSON.stringify(expenses));
    updateUI();
}