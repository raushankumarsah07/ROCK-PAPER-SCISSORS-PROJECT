let boxChoice = document.querySelectorAll(".choice");
let msg = document.querySelector("#msg");
let userScore = document.querySelector("#user-score");
let compScore = document.querySelector("#comp-score");
let resetBtn = document.querySelector("#reset-btn");

let userCount = 0;
let compCount = 0;

let genChoice = () => {
  const arr = ["rock", "paper", "scissors"];
  let compNum = Math.floor(Math.random() * arr.length);
  return arr[compNum];
};

let drawGame = () => {
  msg.innerText = "Game was a draw.";
  msg.style.backgroundColor = "Blue";
};

let showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userCount++;
    userScore.innerText = userCount;
    msg.innerText = `🎈You Win!! your \'${userChoice}\' beats \'${compChoice}\'.`;
    msg.style.backgroundColor = "green";
  } else {
    compCount++;
    compScore.innerText = compCount;
    msg.innerText = `😔You lose!! \'${compChoice}\' beats your \'${userChoice}\'.`;
    msg.style.backgroundColor = "red";
  }
};

let playGame = (userChoice) => {
  const compChoice = genChoice();

  if (userChoice === compChoice) {
    drawGame();
  } else {
    let userWin = true;
    if (userChoice === "rock") {
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      userWin = compChoice === "scissors" ? false : true;
    } else {
      userWin = compChoice === "scissors" ? false : true;
    }
    showWinner(userWin, userChoice, compChoice);
  }
};

boxChoice.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});

let reset = () => {
    userCount = 0;
    compCount = 0;
    userScore.innerText = userCount;
    compScore.innerText = compCount;
    msg.innerText = "Play your move";
};

resetBtn.addEventListener("click", reset);
