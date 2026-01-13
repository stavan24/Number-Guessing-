

document.getElementById("number-form").addEventListener("submit", function(event) {
    event.preventDefault();

    const secret = Math.floor(Math.random() * 10) + 1;

    let number = Number(document.getElementById("number-input").value);
    let display = document.getElementById("numberDisplay");

    if (!number) {
        display.textContent = "❗ Enter a valid number!";
        return;
    }

    if (number === secret) {
        display.textContent = "🎉 Correct! You guessed the number!";
    } 
    else if (number > secret) {
        display.textContent = "📉 Too high!";
    } 
    else if (number < secret) {
        display.textContent = "📈 Too low!";
        display.textContent = `The number was ${secret}`;

    }
});
