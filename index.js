// Variables
let humanScore = 0;
let computerScore = 0;

let humanSelection;
let computerSelection;

const results = document.querySelector("#results");

const rockBtn = document.querySelector("#rock");
const paperBtn = document.querySelector("#paper");
const scissorsBtn = document.querySelector("#scissors");

// Main


// Functions
function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase(); // Makes the player's input case-insensitive because the same word can be typed differently.
    if (humanChoice === "rock") {
        if (computerChoice === "rock") {
            showText("You draw!");
        }
        else if (computerChoice === "paper") {
            showText("You lose! Paper beats Rock");
            computerScore++;
        }
        else if (computerChoice === "scissors") {
            showText("You win! Rock beats Scissors");
            humanScore++;
        }
    }
    else if (humanChoice === "paper") {
        if (computerChoice === "rock") {
            showText("You win! Paper beats Rock");
            humanScore++;
        }
        else if (computerChoice === "paper") {
            showText("You draw!");
        }
        else if (computerChoice === "scissors") {
            showText("You lose! Scissors beats Paper");
            computerScore++;
        }
    }
    else if (humanChoice === "scissors") {
        if (computerChoice === "rock") {
            showText("You lose! Rock beats Scissors");
            computerScore++;
        }
        else if (computerChoice === "paper") {
            showText("You win! Scissors beats Paper");
            humanScore++;
        }
        else if (computerChoice === "scissors") {
            showText("You draw!");
        }
    }

    showScores();

    if (humanScore >= 5) {
        showText("You win the game!");
        clearResults();
        restartGame();
    }
    else if (computerScore >= 5) {
        showText("You lose the game!");
        clearResults();
        restartGame();
    }
}

function restartGame() {
    humanScore = 0;
    computerScore = 0;
}

function clearResults() {
    results.replaceChildren();
}

function showText(text) {
    const p = document.createElement("p");
    p.textContent = text;
    results.appendChild(p);
}

function showScores() {
    showText(`Human: ${humanScore} - Computer: ${computerScore}`);
}

// Getters
function getComputerChoice() {
    let random = Math.floor(Math.random() * 3);
    switch(random) {
        case 0:
            return "rock";
        case 1:
            return "paper";
        case 2:
            return "scissors";
    }
}

// Events
rockBtn.addEventListener("click", () => {
    playRound("rock", getComputerChoice());
});

paperBtn.addEventListener("click", () => {
    playRound("paper", getComputerChoice());
});

scissorsBtn.addEventListener("click", () => {
    playRound("scissors", getComputerChoice());
});