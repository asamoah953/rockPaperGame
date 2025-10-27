//possible game choices
let gameList = ["Rock", "Paper", "Scissors"];

//taking user input/choice
const user = prompt("Enter your choice\n");

//wining decisions using if statement with tenary operators
if(user === "Rock" || user === "Paper" || user === "Scissors"){
    const randomNumber = Math.floor(Math.random() * 3);
    let computerChoice = gameList[randomNumber];
    let outCome = user ==="Rock" && computerChoice === "Scissors" ? 'player wins':'computer lost' ||
    user ==="Scissors" && computerChoice === "Rock " ? 'player lost':'computer wins' ||
    user ==="Paper" && computerChoice === "Rock " ? "player wins":"computer lost" ||
    user ==="Rock" && computerChoice === "Paper " ? 'player lost':'computer wins' ||
    user ==="Scissors" && computerChoice === "Paper " ? 'player wins':'computer lost' ||
    user ==="Paper" && computerChoice === "Scissors" ? 'player lost':'computer wins';
    console.log(`Computer schoice: ${computerChoice}. User Choise ${user}`)
    console.log(outCome);
}


//Popular Way of doing this

// let gameList = ["Rock", "Paper", "Scissors"];
// const user = prompt("Enter your choice (Rock, Paper, or Scissors):");

// if (gameList.includes(user)) {
//   const randomNumber = Math.floor(Math.random() * 3);
//   const computerChoice = gameList[randomNumber];

//   console.log(`Computer chose: ${computerChoice}`);

//   if (user === computerChoice) {
//     console.log("It's a draw!");
//   } else if (
//     (user === "Rock" && computerChoice === "Scissors") ||
//     (user === "Paper" && computerChoice === "Rock") ||
//     (user === "Scissors" && computerChoice === "Paper")
//   ) {
//     console.log("Player wins!");
//   } else {
//     console.log("Computer wins!");
//   }

// } else {
//   console.log("Invalid choice! Please choose Rock, Paper, or Scissors.");
// }




