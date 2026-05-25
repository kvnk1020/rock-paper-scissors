let humanScore = 0;
let computerScore = 0;

function getcomputerChoice() {
  let randomNumber = Math.floor(Math.random() * 3) + 1;

  if (randomNumber === 1) {
    return "rock";
  }

  if (randomNumber === 2) {
    return "paper";
  }

  if (randomNumber === 3) {
    return "scissors";
  }
}

function gethumanChoice() {
  let humanChoice = prompt("Type rock, paper, or scissors");

  return humanChoice;
}

function playRound(humanChoice, computerChoice) {

  humanChoice = humanChoice.toLowerCase();

  if (humanChoice === computerChoice) {
    console.log("Tie!");
    return;
  }

  if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    humanScore++;
    console.log(`You win! ${humanChoice} beats ${computerChoice}`);
  }

  else {
    computerScore++;
    console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
  }
}

const humanSelection = gethumanChoice();
const computerSelection = getcomputerChoice();

playRound(humanSelection, computerSelection);