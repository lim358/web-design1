console.log("Hello, javascript! from external file");

function withdraw() {
    var amountInput = document.getElementById("amount");
    var result = document.getElementById("result");
    var amount = Number(amountInput.value);
    var balance = 5000;

    if (!amountInput.value || !Number.isInteger(amount) || amount <= 0) {
        result.textContent = "Please enter a valid whole-dollar amount.";
        return;
    }

    if (amount > balance) {
        result.textContent =
            "Insufficient balance. Please enter a smaller amount.";
        return;
    }

    var denominations = [100, 50, 20, 10, 5, 1];
    var remaining = amount;
    var output = ["Withdrawal: $" + amount];

    denominations.forEach(function (denomination) {
        var count = Math.floor(remaining / denomination);
        remaining -= count * denomination;

        if (count > 0) {
            output.push("$" + denomination + ": " + count);
        }
    });

    result.textContent = output.join("\n");
}

var withdrawForm = document.getElementById("withdrawForm");

if (withdrawForm) {
    withdrawForm.addEventListener("submit", function (event) {
        event.preventEvent();
        withdraw();
    });
}
