function withdraw() {
    var amount = Number(document.getElementById("amount").value);
    var balance = 5000;

    if (amount > balance) {
        document.getElementById("result").innerHTML =
        "Insufficient balance. Please enter a smaller amount.";
        return;
    }
    var money_100 = Math.floor((amount) / 100);
    var money_50 = Math.floor((amount - (money_100 * 100)) / 50);
    var money_20 = Math.floor((amount - (money_100 * 100) - (money_50 * 50)) / 20);
    var money_10 = Math.floor((amount - (money_100 * 100) - (money_50 * 50) - (money_20 * 20)) / 10);
    var money_5 = Math.floor((amount - (money_100 * 100) - (money_50 * 50) - (money_20 * 20) - (money_10 * 10)) / 5);
    var money_1 = Math.floor((amount - (money_100 * 100) - (money_50 * 50) - (money_20 * 20) - (money_10 * 10) - (money_5 * 5)) / 1);

    console.log("The number of 100 dollar bills is: " + money_100);
    console.log("The number of 50 dollar bills is: " + money_50);
    console.log("The number of 20 dollar bills is: " + money_20);
    console.log("The number of 10 dollar bills is: " + money_10);
    console.log("The number of 5 dollar bills is: " + money_5);
    console.log("The number of 1 dollar bills is: " + money_1);

    document.getElementById("result").innerHTML =
        "The number of 100 dollar bills is: " + money_100 + "<br>" +
        "The number of 50 dollar bills is: " + money_50 + "<br>" +
        "The number of 20 dollar bills is: " + money_20 + "<br>" +
        "The number of 10 dollar bills is: " + money_10 + "<br>" +
        "The number of 5 dollar bills is: " + money_5 + "<br>" +
        "The number of 1 dollar bills is: " + money_1;
}