// the three choices the player and computer can pick from
var choices = ["Bear", "Ninja", "Hunter"];

// keep track of wins across multiple games
var playerWins = 0;
var computerWins = 0;

// grab all the buttons and display elements we need
var bearBtn = document.getElementById("btn-bear");
var ninjaBtn = document.getElementById("btn-ninja");
var hunterBtn = document.getElementById("btn-hunter");
var playAgainBtn = document.getElementById("btn-play-again");

var resultsBox = document.getElementById("results-box");
var playerChoiceDisplay = document.getElementById("player-choice-display");
var computerChoiceDisplay = document.getElementById("computer-choice-display");
var winnerDisplay = document.getElementById("winner-display");

var winCounter = document.getElementById("win-counter");
var playerWinsDisplay = document.getElementById("player-wins");
var computerWinsDisplay = document.getElementById("computer-wins");

var playAgainContainer = document.getElementById("play-again-container");

// picks a random choice for the computer using a random index
function getComputerChoice()
{
    var randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

// figures out who won based on the game rules
function determineWinner(playerChoice, computerChoice)
{
    if (playerChoice === computerChoice)
    {
        return "Tie";
    }

    if (playerChoice === "Bear" && computerChoice === "Hunter")
    {
        return "Player";
    }
    if (playerChoice === "Hunter" && computerChoice === "Ninja")
    {
        return "Player";
    }
    if (playerChoice === "Ninja" && computerChoice === "Bear")
    {
        return "Player";
    }

    return "Computer";
}

// runs when the player clicks a choice button
function playGame(playerChoice)
{
    var computerChoice = getComputerChoice();
    var winner = determineWinner(playerChoice, computerChoice);

    var winMessage = "";
    if (winner === "Player")
    {
        playerWins++;
        winMessage = "You win!";
    }
    else if (winner === "Computer")
    {
        computerWins++;
        winMessage = "The computer wins!";
    }
    else
    {
        winMessage = "It's a tie!";
    }

    // show what each side picked and who won
    playerChoiceDisplay.textContent = "You chose " + playerChoice + ".";
    computerChoiceDisplay.textContent = "The computer chose " + computerChoice;
    winnerDisplay.textContent = winMessage;

    resultsBox.classList.remove("hidden");

    // update the win totals and show them
    playerWinsDisplay.textContent = playerWins;
    computerWinsDisplay.textContent = computerWins;
    winCounter.classList.remove("hidden");

    playAgainContainer.classList.remove("hidden");
}

// hides the results so the player can go again, wins stay saved
function resetGame()
{
    resultsBox.classList.add("hidden");
    playAgainContainer.classList.add("hidden");
}

// each button calls playGame with the matching choice
bearBtn.addEventListener("click", function()
{
    playGame("Bear");
});

ninjaBtn.addEventListener("click", function()
{
    playGame("Ninja");
});

hunterBtn.addEventListener("click", function()
{
    playGame("Hunter");
});

playAgainBtn.addEventListener("click", function()
{
    resetGame();
});
