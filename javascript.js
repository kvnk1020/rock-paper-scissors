console.log("Hello World");
function getComputerChoice() {
    let randomNumber = Math.floor(Math.random() *3) + 1;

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
console.log(getComputerChoice());

function getHumanChoice() {
  let humanChoice = prompt("Type rock, paper, or scissors");

  return humanChoice;
}
console.log(getHumanChoice());

let humanScore = 0;
let computerScore = 0;