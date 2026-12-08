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
}

// EVENT LISTENER:
// Run shootBall when the Shoot Basketball button is clicked
shootButton.addEventListener("click", shootBall);