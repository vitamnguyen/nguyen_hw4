// Generate random num btwn 1-100
let randomNumber = Math.floor(Math.random() * 100) + 1;
    //Math.random() gives num btwn 0-1, then mult range * 100
//Math.floor rounds num to nearest integer down, add 1 for range 1-100


let guess; // create undef var
let attempts = 0;

do {
    guess = Number(prompt("Guess a number between 1 and 100, inclusive: "))
    attempts++;
    if (guess < randomNumber) {
        console.log("Too low, guess again");
        document.body.innerHTML += `<p>Too low, guess again</p>`;
    } else if (guess > randomNumber) {
        console.log("Too high, guess again");
        document.body.innerHTML += `<p>Too high, guess again</p>`;
    }
} while (guess !== randomNumber);

let finalMsg = `Correct! It took you ${attempts} attempts to guess the correct number.`;

console.log(finalMsg);
document.body.innerHTML += `<p>${finalMsg}</p>`;