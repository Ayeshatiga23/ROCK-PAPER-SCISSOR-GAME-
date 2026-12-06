let rockBtn = document.querySelector("#rock");
let paperBtn = document.querySelector("#paper");
let scissorBtn = document.querySelector("#scissor");
let resetBtn = document.querySelector("#reset-btn");

let botChoiceDisplay = document.querySelector("#bot-choice");
let roundResult = document.querySelector("#round-result");
let userScoreDisplay = document.querySelector("#user-score");
let botScoreDisplay = document.querySelector("#bot-score");

let userScore = 0;
let botScore = 0;

const choices = ["rock", "paper", "scissor"];

rockBtn.addEventListener("click", function() {
    playGame("rock");
});

paperBtn.addEventListener("click", function() {
    playGame("paper");
});

scissorBtn.addEventListener("click", function() {
    playGame("scissor");
});

resetBtn.addEventListener("click", function() {
    userScore = 0;
    botScore = 0;
    userScoreDisplay.textContent = userScore;
    botScoreDisplay.textContent = botScore;
    botChoiceDisplay.textContent = "None";
    roundResult.textContent = "Let's play!";
});

function playGame(userChoice) {
    let randomNumber = Math.floor(Math.random() * 3);
    let botChoice = choices[randomNumber];

    botChoiceDisplay.textContent = botChoice;

    let resultMessage = "";

    if (userChoice === botChoice) {
        resultMessage = "It's a Tie!";
    } else if (
        (userChoice === "rock" && botChoice === "scissor") ||
        (userChoice === "paper" && botChoice === "rock") ||
        (userChoice === "scissor" && botChoice === "paper")
    ) {
        resultMessage = "You Win!";
        userScore++; 
        userScoreDisplay.textContent = userScore;
    } else {
        resultMessage = "Bot Wins!";
        botScore++;
        botScoreDisplay.textContent = botScore;
    }

    roundResult.textContent = resultMessage;
}