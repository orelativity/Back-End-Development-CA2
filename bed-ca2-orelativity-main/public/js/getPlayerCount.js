document.addEventListener("DOMContentLoaded", function () {
  // Callback function to handle the response when fetching the total player count.
  // Updates the UI with the number of registered players.
  const callbackForPlayerCount = (responseStatus, responseData) => {
    console.log("Response Status:", responseStatus);
    console.log("Response Data:", responseData);

    // Get reference to the player count display element
    const playerCountDisplay = document.getElementById("playerCount");

    if (responseStatus === 404) {
      // If no players are found, set count to 0
      playerCountDisplay.textContent = "0";
      return;
    }

    if (responseStatus === 200) {
      // Successfully fetched player count, update the display
      playerCountDisplay.textContent = `${responseData.totalPlayers}`;
    } else {
      // Handle other error scenarios
      playerCountDisplay.textContent = "Error fetching player count.";
    }
  };

  // Define the API endpoint to fetch total player count
  const apiUrl = "http://localhost:3000/api/users/playerCount";

  // Fetch the total player count on page load
  fetchMethod(apiUrl, callbackForPlayerCount);
});
