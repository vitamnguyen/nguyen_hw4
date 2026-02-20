let userNum = prompt("Select a number between 1-100:");
let num = Number.parseInt(userNum);
let msg = "";


if (
    userNum !== null &&
    userNum.trim() !== "" &&
    !isNaN(num) &&
    Number.isInteger(num) &&
    num >= 1 &&
    num <= 100
) {
    msg = `Thank you! You entered ${num}, a valid number.`;
} else {
    msg = `Sorry, ${userNum} is not a valid entry.`;
}

console.log(msg);

document.body.innerHTML += `<p>${msg}</p>`;
