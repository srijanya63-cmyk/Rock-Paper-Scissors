let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

// Generate computer choice
function genCompChoice() {
  const options = ["rock", "paper", "scissors"];
  const randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
}

// Draw game
function drawGame() {
  msg.innerText = "Draw! Play again.";
  msg.style.backgroundColor = "#081b31";
}

// Show winner
function showWinner(userWin, userChoice, compChoice) {
  if (userWin) {
    userScore++;
    userScorePara.innerText = userScore;
    msg.innerText = "You Win! " + userChoice + " beats " + compChoice;
    msg.style.backgroundColor = "green";
  } else {
    compScore++;
    compScorePara.innerText = compScore;
    msg.innerText = "You Lose! " + compChoice + " beats " + userChoice;
    msg.style.backgroundColor = "red";
  }
}

// Main game logic
function playGame(userChoice) {
  const compChoice = genCompChoice();

  if (userChoice === compChoice) {
    drawGame();
  } else {
    let userWin;

    if (userChoice === "rock") {
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      userWin = compChoice === "scissors" ? false : true;
    } else {
      userWin = compChoice === "rock" ? false : true;
    }

    showWinner(userWin, userChoice, compChoice);
  }
}

// Click events
choices.forEach(function (choice) {
  choice.addEventListener("click", function () {
    const userChoice = choice.id;
    playGame(userChoice);
  });
});
