let userScore = 0;
let compScore = 0;

function playGame(userChoice) {
  const choices = ['rock', 'paper', 'scissors'];
  const randomIndex = Math.floor(Math.random() * 3);
  const compChoice = choices[randomIndex];

  const resultText = document.getElementById('result');

  if (userChoice === compChoice) {
    resultText.innerText = `Draw! Dono ne ${userChoice} chuna.`;
  } else if (
    (userChoice === 'rock' && compChoice === 'scissors') ||
    (userChoice === 'paper' && compChoice === 'rock') ||
    (userChoice === 'scissors' && compChoice === 'paper')
  ) {
    userScore++;
    document.getElementById('user-score').innerText = userScore;
    resultText.innerText = `Aap Jeet Gaye! ${userChoice} beats ${compChoice}`;
  } else {
    compScore++;
    document.getElementById('comp-score').innerText = compScore;
    resultText.innerText = `Computer Jeet Gaya! ${compChoice} beats ${userChoice}`;
  }
}

function resetGame() {
  userScore = 0;
  compScore = 0;
  document.getElementById('user-score').innerText = 0;
  document.getElementById('comp-score').innerText = 0;
  document.getElementById('result').innerText = "Game Reset! Phir se khelein.";
}
