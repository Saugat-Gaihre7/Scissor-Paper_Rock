let userScore = 0;
let compScore = 0;

let user_Score = document.querySelector("#user-Score");
let comp_Score = document.querySelector("#comp-Score");

let choices = document.querySelectorAll(".choice");
let msgBox = document.querySelector("#msg");

// Check The Game IS Draw or Not
const drawGame = () => {
  console.log("The Game is Tied");
  msgBox.innerText = "The Game Has Tied";
  msgBox.style.backgroundColor = "aqua";
};

// Generate Computer Value
const genComChoice = () => {
  let arrChoice = ["rock", "paper", "scissor"];
  let compVal = Math.floor(Math.random() * 3);
  return arrChoice[compVal];
};

// Print The Choice Of User and Computer
const playGame = (userChoice) => {
  let compChoice = genComChoice();
  console.log(`User's Choice Is ${userChoice}`);
  console.log(`Computer's Choice Is ${compChoice}`);

  if (compChoice === userChoice) {
    drawGame();
  } else if (compChoice === "rock" && userChoice === "scissor") {
    compScore++;
    comp_Score.innerText = compScore;
    msgBox.innerText = `You Lost! ${compChoice} beats Your ${userChoice}`;
    msgBox.style.backgroundColor = "red";
  } else if (compChoice === "rock" && userChoice === "paper") {
    userScore++;
    user_Score.innerText = userScore;
    msgBox.innerText = `You Win!! Your ${userChoice} beats ${compChoice}`;
    msgBox.style.backgroundColor = "#51ed6d";
  } else if (compChoice === "scissor" && userChoice === "paper") {
    compScore++;
    comp_Score.innerText = compScore;
    msgBox.innerText = `You Lost! ${compChoice} beats Your ${userChoice}`;
    msgBox.style.backgroundColor = "red";
  } else if (compChoice === "scissor" && userChoice === "rock") {
    userScore++;
    user_Score.innerText = userScore;
    msgBox.innerText = `You Win!! Your ${userChoice} beats ${compChoice}`;
    msgBox.style.backgroundColor = "#51ed6d";
  } else if (compChoice === "paper" && userChoice === "scissor") {
    userScore++;
    user_Score.innerText = userScore;
    msgBox.innerText = `You Win!! Your ${userChoice} beats ${compChoice}`;
    msgBox.style.backgroundColor = "#51ed6d";
  } else if (compChoice === "paper" && userChoice === "rock") {
    compScore++;
    comp_Score.innerText = compScore;
    msgBox.innerText = `You Lost! ${compChoice} beats Your ${userChoice}`;
    msgBox.style.backgroundColor = "red";
  }
};

// Do the Action When Button Is clicked
choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    let userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});
