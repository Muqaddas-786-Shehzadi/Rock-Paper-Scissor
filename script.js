let userScore = 0;
let computerScore = 0;
let userChoice = "";
const choices = ["rock", "paper", "scissors"];
const emojis = {
   "rock"  : "👊🏾",
   "paper" : "📃",
   "scissors" : "✂️"
};
function playGame() {
    const computerChoice = choices[Math.floor(Math.random() * 3)];
    let result = "";
    if (userChoice === computerChoice) {
        result = "It's a tie! 🤝 , Try again! ❤️";
    }
    else if ((userChoice === "rock" && computerChoice === "scissors") ||
             (userChoice === "paper" && computerChoice === "rock") ||
             (userChoice === "scissors" && computerChoice === "paper")) {
        userScore++;
        result = `You win! ${emojis[userChoice]} beats ${emojis[computerChoice]} 🎉`;
    } else {
        computerScore++;
        result = `You lose! ${emojis[computerChoice]} beats ${emojis[userChoice]} 😞`;
    }

    document.getElementById("result").textContent = result;
    document.getElementById("Score").textContent = `Score: you - ${userScore} , Computer - ${computerScore}`;
}
