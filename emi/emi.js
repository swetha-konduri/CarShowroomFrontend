
const carSelect = document.getElementById("carSelect");
const customPrice = document.getElementById("customPrice");
const downPayment = document.getElementById("downPayment");
const interestRate = document.getElementById("interestRate");
const loanTenure = document.getElementById("loanTenure");

const formatRupees = amount =>
    "₹" + Math.round(amount).toLocaleString("en-IN");

function getCarPrice() {
    if (carSelect.value === "custom") {
        return Math.max(0, Number(customPrice.value) || 0);
    }
    return Number(carSelect.value);
}

function updateDownPaymentLimit() {
    const price = getCarPrice();
    downPayment.max = price;
    downPayment.value = Math.min(Number(downPayment.value), price);

    document.getElementById("maxDownPayment").textContent =
        formatRupees(price);

    updateCalculator();
}

function updateCalculator() {
    const price = getCarPrice();
    const down = Math.min(Number(downPayment.value), price);
    const principal = Math.max(0, price - down);
    const annualRate = Number(interestRate.value);
    const years = Number(loanTenure.value);
    const months = years * 12;
    const monthlyRate = annualRate / 12 / 100;

    let emi = 0;

    if (principal > 0) {
        if (monthlyRate === 0) {
            emi = principal / months;
        } else {
            const factor = Math.pow(1 + monthlyRate, months);
            emi = principal * monthlyRate * factor / (factor - 1);
        }
    }

    const totalRepayment = emi * months;
    const totalInterestAmount = totalRepayment - principal;

    document.getElementById("downPaymentValue").textContent =
        formatRupees(down);

    document.getElementById("interestValue").textContent =
        annualRate.toLocaleString("en-IN");

    document.getElementById("tenureValue").textContent = years;

    document.getElementById("monthlyEMI").textContent =
        formatRupees(emi);

    document.getElementById("carPriceResult").textContent =
        formatRupees(price);

    document.getElementById("downPaymentResult").textContent =
        formatRupees(down);

    document.getElementById("loanAmountResult").textContent =
        formatRupees(principal);

    document.getElementById("totalInterest").textContent =
        formatRupees(Math.max(0, totalInterestAmount));

    document.getElementById("totalPayment").textContent =
        formatRupees(totalRepayment);
}

carSelect.addEventListener("change", () => {
    customPrice.disabled = carSelect.value !== "custom";

    if (carSelect.value === "custom") {
        customPrice.focus();
    } else {
        customPrice.value = "";
    }

    updateDownPaymentLimit();
});

customPrice.addEventListener("input", updateDownPaymentLimit);
downPayment.addEventListener("input", updateCalculator);
interestRate.addEventListener("input", updateCalculator);
loanTenure.addEventListener("input", updateCalculator);

document.getElementById("calculateBtn").addEventListener("click", () => {
    if (getCarPrice() <= 0) {
        alert("Please enter a valid car price.");
        customPrice.focus();
        return;
    }

    updateCalculator();
});

customPrice.disabled = true;
updateDownPaymentLimit();
