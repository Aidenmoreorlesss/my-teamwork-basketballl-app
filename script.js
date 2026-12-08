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