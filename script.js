
const transactions = [
    {
        id: 1,
        description: "Uang bulanan",
        amount: 2000000,
        type: "income"
    },
    {
        id: 2,
        description: "Makan siang",
        amount: 25000,
        type: "expense"
    },
    {
        id: 3,
        description: "Transportasi",
        amount: 15000,
        type: "expense"
    }
];

//income
const totalIncome = transactions
    .filter(transaction => transaction.type === "income")
    .reduce((total, transaction) => total + transaction.amount, 0);

//expense
const totalExpense = transactions
    .filter(transaction => transaction.type === "expense")
    .reduce((total, transaction) => total + transaction.amount, 0);

//balance
const balance = totalIncome - totalExpense;


console.log("Total Income:", totalIncome);
console.log("Total Expense:", totalExpense);
console.log("Balance:", balance);


const balanceElement = document.getElementById("total-balance");
const incomeElement = document.getElementById("total-income");
const expenseElement = document.getElementById("total-expense");

//formatting rupiah
function formatRupiah(amount) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(amount);
}

//dashboard
balanceElement.textContent = formatRupiah(balance);
incomeElement.textContent = formatRupiah(totalIncome);
expenseElement.textContent = formatRupiah(totalExpense);