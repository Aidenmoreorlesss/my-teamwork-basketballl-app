// VARIABLES:
// Track the scores and which teammates have received the ball.
let basketPoints = 0;
let belongingPoints = 0;
let includedTeammates = [];

// Select the HTML elements we need to update or listen to
const belongingDisplay = document.getElementById("belonging-score");
const messageDisplay = document.getElementById("game-message");
const teammateButtons = document.querySelectorAll(".teammate");

// FUNCTION:
// Runs when a player clicks a teammate button to pass the ball.
function passBall(event) {
  // Get the teammate's name from the clicked button
  const teammateName = event.target.getAttribute("data-name");

  // Add 1 Belonging Point for sharing the ball
  belongingPoints = belongingPoints + 1;

  // Check if this is the first time passing to this teammate
  if (!includedTeammates.includes(teammateName)) {
    includedTeammates.push(teammateName);
    // Highlight the teammate's button so the player sees they are included
    event.target.classList.add("included");
    belongingPoints = belongingPoints + 2; // Bonus points for including someone new!
    messageDisplay.textContent = "Awesome! You included " + teammateName + " (+3 Belonging Points)!";
  } else {
    messageDisplay.textContent = "Nice pass to " + teammateName + " (+1 Belonging Point)!";
  }

  // Update the Belonging Points number on the screen
  belongingDisplay.textContent = belongingPoints;
}

// EVENT LISTENERS:
// Make each teammate button run passBall when clicked
teammateButtons.forEach(function(button) {
  button.addEventListener("click", passBall);
});

// Select the basket score display and shoot button from HTML
const basketDisplay = document.getElementById("basket-score");
const shootButton = document.getElementById("shoot-btn");

// FUNCTION:
// Runs when the player clicks the Shoot Basketball button.
function shootBall() {
  // Check if all 3 teammates have been included before shooting
  if (includedTeammates.length === 3) {
    // Teamwork Shot Bonus: 3 Basket Points + 2 Belonging Points!
    basketPoints = basketPoints + 3;
    belongingPoints = belongingPoints + 2;
    messageDisplay.textContent = "SWISH! Everyone got the ball! Teamwork 3-Pointer (+3 Basket, +2 Belonging)!";
  } else {
    // Regular Shot: 2 Basket Points
    basketPoints = basketPoints + 2;
    messageDisplay.textContent = "Nice shot! (+2 Basket Points). Tip: Pass to all 3 teammates first for a Teamwork Bonus!";
  }

  // Update both scores on the screen
  basketDisplay.textContent = basketPoints;
  belongingDisplay.textContent = belongingPoints;

  // Reset the list of included teammates for the next possession
  includedTeammates = [];

  // Remove the green highlight from all teammate buttons for the next play
  teammateButtons.forEach(function(button) {
    button.classList.remove("included");
  });
}

// EVENT LISTENER:
// Run shootBall when the Shoot Basketball button is clicked
shootButton.addEventListener("click", shootBall);

// Select the challenge box elements from HTML
const challengeBox = document.getElementById("challenge-box");
const challengeQuestion = document.getElementById("challenge-question");
const choiceKindBtn = document.getElementById("choice-kind");
const choiceSelfishBtn = document.getElementById("choice-selfish");

// ARRAY OF OBJECTS:
// Stores sportsmanship scenarios for middle school players
const challenges = [
  {
    question: "Sam is sitting alone on the bench looking nervous. What do you do?",
    kindText: "Invite Sam into the game (+5 Belonging)",
    selfishText: "Ignore Sam and keep playing"
  },
  {
    question: "A player on the other team trips and drops the ball. What do you do?",
    kindText: "Help them up and check if they are okay (+5 Belonging)",
    selfishText: "Laugh and grab the ball"
  },
  {
    question: "Maya missed an easy shot and looks embarrassed. What do you say?",
    kindText: "Say 'Nice try Maya, you'll get the next one!' (+5 Belonging)",
    selfishText: "Roll your eyes and stop passing to her"
  }
];

let currentChallengeIndex = 0;

// FUNCTION:
// Shows a sportsmanship challenge on the screen
function showChallenge() {
  const current = challenges[currentChallengeIndex];
  challengeQuestion.textContent = current.question;
  choiceKindBtn.textContent = current.kindText;
  choiceSelfishBtn.textContent = current.selfishText;

  // Make the challenge box visible
  challengeBox.classList.remove("hidden");
}

// Show a challenge every time the player shoots!
shootButton.addEventListener("click", showChallenge);

// EVENT LISTENER:
// Runs when the player picks the kind, inclusive option
choiceKindBtn.addEventListener("click", function() {
  belongingPoints = belongingPoints + 5;
  belongingDisplay.textContent = belongingPoints;
  messageDisplay.textContent = "Amazing sportsmanship! Everyone feels welcome (+5 Belonging Points)!";
  challengeBox.classList.add("hidden");

  // Move to the next challenge for next time
  currentChallengeIndex = (currentChallengeIndex + 1) % challenges.length;
});

// EVENT LISTENER:
// Runs when the player picks the unhelpful option
choiceSelfishBtn.addEventListener("click", function() {
  messageDisplay.textContent = "Oops! Leaving people out hurts team spirit. Try encouraging your teammates next time!";
  challengeBox.classList.add("hidden");

  // Move to the next challenge for next time
  currentChallengeIndex = (currentChallengeIndex + 1) % challenges.length;
});

// Select the winning screen and Play Again button from HTML
const winScreen = document.getElementById("win-screen");
const playAgainBtn = document.getElementById("play-again-btn");
const courtArea = document.getElementById("court");

// FUNCTION:
// Checks if the player has reached 10 Basket Points and 15 Belonging Points
function checkWin() {
  if (basketPoints >= 10 && belongingPoints >= 15) {
    courtArea.classList.add("hidden");
    challengeBox.classList.add("hidden");
    winScreen.classList.remove("hidden");
    messageDisplay.textContent = "Congratulations! You built a winning, inclusive team!";
  }
}

// Check for a win after shooting or answering a sportsmanship challenge
shootButton.addEventListener("click", checkWin);
choiceKindBtn.addEventListener("click", checkWin);
choiceSelfishBtn.addEventListener("click", checkWin);

// FUNCTION:
// Resets the game so the player can play another round
function resetGame() {
  basketPoints = 0;
  belongingPoints = 0;
  includedTeammates = [];

  basketDisplay.textContent = 0;
  belongingDisplay.textContent = 0;
  messageDisplay.textContent = "You have the ball! Click a teammate to pass or shoot.";

  // Remove green highlights from teammate buttons
  teammateButtons.forEach(function(button) {
    button.classList.remove("included");
  });

  // Hide the win screen and show the court again
  winScreen.classList.add("hidden");
  courtArea.classList.remove("hidden");
}

// Run resetGame when Play Again is clicked
playAgainBtn.addEventListener("click", resetGame);