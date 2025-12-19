function getComputerChoice() {
  const choice = ['rock', 'paper', 'scissors'];

  const randomNumber = Math.floor(Math.random() * 3);
  return choice[randomNumber];
}

function getHumanChoice() {
  let humanChoice = prompt('Rock, Paper or Scissors??');
  return humanChoice;
}

function playRound(humanChoice, computerChoice) {
  if (humanChoice === computerChoice) {
    console.log("It's a tie! 🤝");
    return;
  }

  if (
    (humanChoice === 'rock' && computerChoice === 'scissors') ||
    (humanChoice === 'paper' && computerChoice === 'rock') ||
    (humanChoice === 'scissors' && computerChoice === 'paper')
  ) {
    console.log(`You win! 🎉, computer picked ${computerChoice}`);
    return 'human';
  } else {
    console.log(`You lose! 😢, computer picked ${computerChoice}`);
    return 'computer';
  }
}

function playGame() {
  let computerScore = 0;
  let humanScore = 0;
  for (let round = 1; round <= 5; round++) {
    console.log(`--- Round ${round} ---`);
    const humanChoice = getHumanChoice();
    const computerChoice = getComputerChoice();

    const result = playRound(humanChoice, computerChoice);
    if (result === 'human') humanScore++;
    if (result === 'computer') computerScore++;
  }

  console.log(`Final Score`);
  console.log(`Human score: ${humanScore}`);
  console.log(`Computer Score score: ${computerScore}`);
}

playGame();
