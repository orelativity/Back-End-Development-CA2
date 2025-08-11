document.addEventListener("DOMContentLoaded", function () {
    // Select important DOM elements
    const equippedRodsList = document.getElementById("equippedRodsList"); // Section displaying the equipped rod
    const fishButton = document.getElementById("fishButton"); // Button to start fishing
    const fishImage = document.getElementById("fishImage"); // Image placeholder for caught fish
    const fishDescription = document.getElementById("fishDescription"); // Description of caught fish
    const fishAgainButton = document.getElementById("fishAgainButton"); // Button to fish again
    const fishList = document.getElementById("userFishes"); // Section displaying user's caught fish
    const fishingModal = new bootstrap.Modal(document.getElementById("fishingModal")); // Bootstrap modal for fish results

    let equippedRod = null; // Stores the equipped rod
    const token = localStorage.getItem("token"); // Retrieve token for authentication

    // Redirect user to login if not authenticated
    if (!token) {
        alert("You must be logged in to access this page.");
        window.location.href = "login.html";
        return;
    }

    // Base URL for retrieving images from GitHub
    const githubBaseURL = "https://raw.githubusercontent.com/orelativity/orelativity-images-for-ca2/refs/heads/main/";

    // Mapping rod names to their respective images
    const rodImages = {
        "Basic Rod": `${githubBaseURL}basic_rod.png`,
        "Silver Rod": `${githubBaseURL}silver_rod.png`,
        "Golden Rod": `${githubBaseURL}golden_rod.png`,
        "Platinum Rod": `${githubBaseURL}platinum_rod.png`,
        "Diamond Rod": `${githubBaseURL}diamond_rod.png`,
        "Mythical Rod": `${githubBaseURL}mythical_rod.png`,
    };

    // Mapping fish rarity to their respective images
    const fishImages = {
        COMMON: `${githubBaseURL}common.png`,
        RARE: `${githubBaseURL}rare.png`,
        LEGENDARY: `${githubBaseURL}legendary.png`
    };

    // Fetch the user's equipped rod
    const fetchEquippedRod = () => {
        let apiUrl = `${currentUrl}/api/fish/equippedRods`;
        fetchMethod(apiUrl, (status, data) => {
            if (status === 200 && data.length > 0) {
                equippedRod = data[0]; // User can only have one equipped rod
                renderEquippedRod(equippedRod);
            } else {
                equippedRodsList.innerHTML = `<p class="text-danger text-center">No rod equipped.</p>`;
                equippedRod = null;
            }
        }, "GET", null);
    };

    // Render the equipped rod in the UI
    const renderEquippedRod = (rod) => {
        equippedRodsList.innerHTML = `
            <div class="col-md-4 mx-auto">
                <div class="card shadow">
                    <img src="${rodImages[rod.rod_name]}" class="card-img-top" alt="${rod.rod_name}">
                    <div class="card-body text-center">
                        <h5 class="card-title">${rod.rod_name}</h5>
                        <p class="card-text">Luck: ${rod.luck}</p>
                    </div>
                </div>
            </div>
        `;
    };

    // Fetch the user's caught fish
    const fetchUserFishes = () => {
        const apiUrl = `${currentUrl}/api/fish/userFishes`;
        fetchMethod(apiUrl, renderFishes, "GET", null, token);
    };

    // Render the list of caught fish
    const renderFishes = (status, data) => {
        if (status !== 200) {
            console.error("Error fetching fishes:", data.message);
            fishList.innerHTML = `<p class="text-center">You haven't caught any fish yet.</p>`;
            return;
        }

        fishList.innerHTML = ""; // Clear previous list
        data.forEach(createFishCard);
    };

    // Create a card for each type of fish the user has caught
    const createFishCard = (fish) => {
        const fishCard = document.createElement("div");
        fishCard.classList.add("col-md-4", "mb-4");
        fishCard.setAttribute("data-rarity", fish.rarity); // Identify rarity

        fishCard.innerHTML = `
            <div class="card shadow">
                <img src="${fishImages[fish.rarity]}" class="card-img-top" alt="${fish.rarity} Fish">
                <div class="card-body text-center">
                    <h5 class="card-title">${fish.rarity} Fish</h5>
                    <p class="card-text">Caught: <strong class="fish-count">${fish.total_fish}</strong></p>
                </div>
            </div>
        `;

        fishList.appendChild(fishCard);
    };

    // Update the fish count dynamically after catching a fish
    const updateUserFishes = (caughtRarity) => {
        const existingFishCard = document.querySelector(`[data-rarity="${caughtRarity}"]`);

        if (existingFishCard) {
            // Update count in existing card
            const countElement = existingFishCard.querySelector(".fish-count");
            countElement.textContent = parseInt(countElement.textContent) + 1;
        } else {
            // If fish type doesn't exist yet, re-fetch fish list
            fetchUserFishes();
        }
    };

    // Handle fishing logic
    const goFishing = () => {
        if (!equippedRod) {
            alert("You have no rod equipped!");
            return;
        }
        let apiUrl = `${currentUrl}/api/fish/goFishing`;
    
        fetchMethod(apiUrl, (status, response) => {
    
            if (status === 200 && response.fish) {
                const fish = response.fish;
                console.log("Fish Data:", fish); 
    
                const fishType = fish.fishType 
                const fishRarity = fish.rarity
    
                // Ensure image is mapped correctly
                const fishImageUrl = fishImages[fishRarity]
    
                // Apply image and description
                fishImage.src = fishImageUrl;
                fishImage.alt = fishType;
                fishDescription.innerHTML = `You caught a <strong>${fishType}</strong> (${fishRarity})!`;
    
                updateUserFishes(fishRarity);
                fishingModal.show();
            } else {
                alert("Failed to go fishing!");
            }
        }, "POST", null);
    };

    // Event listener for "Go Fishing" button
    fishButton.addEventListener("click", goFishing);

    // Event listener for "Fish Again" button inside the modal
    fishAgainButton.addEventListener("click", () => {
        fishingModal.hide(); // Close modal
        setTimeout(goFishing, 500); // Small delay to prevent modal issues
    });

    // Initial data fetching
    fetchEquippedRod();
    fetchUserFishes();
});
