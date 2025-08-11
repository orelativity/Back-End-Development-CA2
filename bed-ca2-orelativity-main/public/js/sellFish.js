document.addEventListener("DOMContentLoaded", function () {
    // Initialize Bootstrap modal for selling fish
    const sellFishModal = new bootstrap.Modal(document.getElementById("sellFishModal"));
    
    // Get modal elements
    const modalFishRarity = document.getElementById("modalFishRarity");
    const sellQuantityInput = document.getElementById("sellQuantity");
    const confirmSellFish = document.getElementById("confirmSellFish");
    
    // Store the selected fish rarity when a card is clicked
    let selectedRarity = "";

    // Retrieve authentication token from localStorage
    const token = localStorage.getItem("token");

    // Redirect user to login page if not authenticated
    if (!token) {
        alert("You must be logged in to access this page.");
        window.location.href = "login.html";
        return;
    }

    /**
     * Fetch user's caught fish data from the backend
     * Updates the UI with current fish counts
     */
    const fetchUserFishes = () => {
        const apiUrl = `${currentUrl}/api/fish/userFishes`;

        fetchMethod(apiUrl, (status, data) => {
            if (status === 200) {
                updateFishCounts(data); // Update UI with fish counts
            } else {
                console.error("Error fetching fishes:", data.message);
            }
        }, "GET", null, token);
    };

    /**
     * Update fish count display on the UI
     * @param {Array} fishes - Array of fish objects containing rarity and count
     */
    const updateFishCounts = (fishes) => {
        document.getElementById("commonCount").innerText = getFishCount(fishes, "COMMON");
        document.getElementById("rareCount").innerText = getFishCount(fishes, "RARE");
        document.getElementById("legendaryCount").innerText = getFishCount(fishes, "LEGENDARY");
    };

    //Get the number of fish of a specific rarity
    const getFishCount = (fishes, rarity) => {
        const fish = fishes.find(f => f.rarity === rarity);
        return fish ? fish.total_fish : 0;
    };

    /**
     * Open the Sell Fish Modal when a fish rarity card is clicked
     * Sets the selected rarity and initializes the input value
     */
    document.querySelectorAll(".rarity-card").forEach(card => {
        card.addEventListener("click", function () {
            selectedRarity = this.getAttribute("data-rarity");
            modalFishRarity.innerText = selectedRarity; // Update modal text
            sellQuantityInput.value = 1; // Default quantity
            sellFishModal.show(); // Show modal
        });
    });

    /**
     * Handles fish selling when the confirm button is clicked
     * Sends DELETE request to the backend
     */
    confirmSellFish.addEventListener("click", () => {
        const count = parseInt(sellQuantityInput.value);

        // Ensure at least 1 fish is selected for sale
        if (count < 1) {
            alert("You must sell at least 1 fish!");
            return;
        }

        const apiUrl = `${currentUrl}/api/fish/sellFish`;
        const requestData = { rarity: selectedRarity, count };

        fetchMethod(apiUrl, (status, response) => {
            if (status === 201) {
                alert(`${count} ${selectedRarity} fish sold successfully!`);
                sellFishModal.hide(); // Close modal
                fetchUserFishes(); // Refresh fish count UI
            } else {
                alert("Failed to sell fish.");
            }
        }, "DELETE", requestData, token);
    });

    // Fetch user's fish data on page load
    fetchUserFishes();
});
