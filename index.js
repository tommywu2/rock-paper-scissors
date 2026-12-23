// Variables
let humanScore = 0;
let computerScore = 0;

// Main
const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);

// Functions
function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase(); // Makes the player's input case-insensitive because the same word can be typed differently.
    if (humanChoice === "rock") {
        if (computerChoice === "rock") {
            console.log("You draw!");
        }
        else if (computerChoice === "paper") {
            console.log("You lose! Paper beats Rock");
            computerScore++;
        }
        else if (computerChoice === "scissors") {
            console.log("You win! Rock beats Scissors");
            humanScore++;
        }
    }
    else if (humanChoice === "paper") {
        if (computerChoice === "rock") {
            console.log("You win! Paper beats Rock");
            humanScore++;
        }
        else if (computerChoice === "paper") {
            console.log("You draw!");
        }
        else if (computerChoice === "scissors") {
            console.log("You lose! Scissors beats Paper");
            computerScore++;
        }
    }
    else if (humanChoice === "scissors") {
        if (computerChoice === "rock") {
            console.log("You lose! Rock beats Scissors");
            computerScore++;
        }
        else if (computerChoice === "paper") {
            console.log("You win! Scissors beats Paper");
            humanScore++;
        }
        else if (computerChoice === "scissors") {
            console.log("You draw!");
        }
    }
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

function getHumanChoice() {
    return prompt("Enter move:");
}