document.addEventListener("DOMContentLoaded", function () {
    // Select DOM elements
    const rarityFilter = document.getElementById("rarityFilter"); // Dropdown for selecting fish rarity
    const leaderboardTable = document.getElementById("leaderboardTable"); // Table body for leaderboard

    // Fetch leaderboard data when the page loads with the default rarity filter value
    fetchLeaderboard(rarityFilter.value);

    // Event listener for filter change
    rarityFilter.addEventListener("change", function () {
        fetchLeaderboard(this.value); // Fetch leaderboard based on selected rarity
    });

    /**
     * Fetches leaderboard data from the backend based on the selected fish rarity.
     * @param {string} rarity - The selected rarity of fish.
     */
    function fetchLeaderboard(rarity) {
        const apiUrl = `${currentUrl}/api/fish/topFishers/${rarity}`;

        fetchMethod(apiUrl, (status, data) => {
            if (status === 200) {
                renderLeaderboard(data.results); // Render leaderboard if request is successful
            } else {
                console.error("Failed to load leaderboard:", data.message);
                // Show message when no fish are caught
                leaderboardTable.innerHTML = `<tr><td colspan="3" class="text-danger">No fish caught yet!</td></tr>`;
            }
        }, "GET", null);
    }


    //Renders the leaderboard table with users ranked by total fish caught.
    function renderLeaderboard(users) {
        leaderboardTable.innerHTML = ""; // Clear previous leaderboard data

        users.forEach((user, index) => {
            let rankClass = ""; // Class for top-ranked players
            if (index === 0) rankClass = "gold-rank";  // First place - Gold
            else if (index === 1) rankClass = "silver-rank";  // Second place - Silver
            else if (index === 2) rankClass = "bronze-rank"; // Third place - Bronze

            // Append leaderboard row dynamically
            leaderboardTable.innerHTML += `
                <tr class="${rankClass}">
                    <td>${index + 1}</td> <!-- Rank -->
                    <td>${user.username}</td> <!-- Username -->
                    <td>${user.total_fish}</td> <!-- Total fish caught -->
                </tr>
            `;
        });
    }
});
