document.addEventListener("DOMContentLoaded", function () {
    // Section references in the HTML
    const allRodsList = document.getElementById("allRodsList");       // Rods available for purchase
    const userRodsList = document.getElementById("userRodsList");     // Rods owned by the user for equipping
    const equippedRodsList = document.getElementById("equippedRodsList"); // Rods currently equipped by the user

    // Bootstrap modals for interactions
    const equipRodModal = new bootstrap.Modal(document.getElementById("equipRodModal"));
    const unequipRodModal = new bootstrap.Modal(document.getElementById("unequipRodModal"));
    const buyRodModal = new bootstrap.Modal(document.getElementById("buyRodModal"));

    let selectedRodId = null;
    let selectedRodName = "";

    // Object storing the rod image URLs from GitHub
    const githubBaseURL = "https://raw.githubusercontent.com/orelativity/orelativity-images-for-ca2/refs/heads/main/";
    const rodImages = {
        "Basic Rod": `${githubBaseURL}basic_rod.png`,
        "Silver Rod": `${githubBaseURL}silver_rod.png`,
        "Golden Rod": `${githubBaseURL}golden_rod.png`,
        "Platinum Rod": `${githubBaseURL}platinum_rod.png`,
        "Diamond Rod": `${githubBaseURL}diamond_rod.png`,
        "Mythical Rod": `${githubBaseURL}mythical_rod.png`,
    };

    // Ensure the user is logged in before allowing interactions
    const token = localStorage.getItem("token");
    if (!token) {
        alert("You must be logged in to access this page.");
        window.location.href = "login.html";
        return;
    }

    // API calls to fetch rods
    const fetchAllRods = () => {
        const apiUrl = `${currentUrl}/api/fish/rods`; // Fetch all available rods for purchase
        fetchMethod(apiUrl, renderAllRods, "GET", null, token);
    };

    const fetchUserRods = () => {
        const apiUrl = `${currentUrl}/api/fish/userRods`; // Fetch rods owned by the user
        fetchMethod(apiUrl, renderUserRods, "GET", null, token);
    };

    const fetchEquippedRods = () => {
        const apiUrl = `${currentUrl}/api/fish/equippedRods`; // Fetch rods currently equipped by the user
        fetchMethod(apiUrl, renderEquippedRods, "GET", null, token);
    };

    // Render available rods for purchase
    const renderAllRods = (status, data) => {
        if (status !== 200) {
            allRodsList.innerHTML = `<p class="text-center text-danger">Unable to load rods.</p>`;
            return;
        }
        allRodsList.innerHTML = ""; // Clear previous data
        data.forEach(createRodCard);
    };

    // Render user's owned rods for equipping
    const renderUserRods = (status, data) => {
        if (status !== 200) {
            userRodsList.innerHTML = `<p class="text-center text-danger">Unable to load your rods.</p>`;
            return;
        }
        userRodsList.innerHTML = "";
        data.forEach(createEquipRodCard);
    };

    // Render currently equipped rods
    const renderEquippedRods = (status, data) => {
        if (status !== 200) {
            equippedRodsList.innerHTML = `<p class="text-center text-danger">No rods equipped.</p>`;
            return;
        }
        equippedRodsList.innerHTML = "";
        data.forEach(createEquippedRodCard);
    };

    // Create a card for available rods (Buy Section)
    const createRodCard = (rod) => {
        const rodCard = document.createElement("div");
        rodCard.classList.add("col-md-4", "mb-4");

        rodCard.innerHTML = `
            <div class="card shadow">
                <img src="${rodImages[rod.rod_name]}" class="card-img-top" alt="${rod.rod_name}">
                <div class="card-body">
                    <h5 class="card-title">${rod.rod_name}</h5>
                    <p class="card-text">Luck: ${rod.luck}</p>
                    <p class="card-text">Price: ${rod.price} Skill Points</p>
                    <button class="btn btn-success w-100 buy-rod-btn" data-id="${rod.rod_id}" data-name="${rod.rod_name}" data-price="${rod.price}">
                        Buy Rod
                    </button>
                </div>
            </div>
        `;

        allRodsList.appendChild(rodCard);
    };

    // Create a card for user's rods that can be equipped (Equip Section)
    const createEquipRodCard = (rod) => {
        const rodCard = document.createElement("div");
        rodCard.classList.add("col-md-4", "mb-4");

        rodCard.innerHTML = `
            <div class="card shadow">
                <img src="${rodImages[rod.rod_name]}" class="card-img-top" alt="${rod.rod_name}">
                <div class="card-body">
                    <h5 class="card-title">${rod.rod_name}</h5>
                    <p class="card-text">Luck: ${rod.luck}</p>
                    <button class="btn btn-primary w-100 equip-btn" data-id="${rod.rod_id}">
                        Equip
                    </button>
                </div>
            </div>
        `;

        userRodsList.appendChild(rodCard);
    };

    // Create a card for equipped rods (Equipped Section)
    const createEquippedRodCard = (rod) => {
        const rodCard = document.createElement("div");
        rodCard.classList.add("col-md-4", "mb-4");

        rodCard.innerHTML = `
            <div class="card shadow">
                <img src="${rodImages[rod.rod_name]}" class="card-img-top" alt="${rod.rod_name}">
                <div class="card-body">
                    <h5 class="card-title">${rod.rod_name}</h5>
                    <p class="card-text">Luck: ${rod.luck}</p>
                    <button class="btn btn-danger w-100 unequip-btn" data-id="${rod.rod_id}">
                        Unequip
                    </button>
                </div>
            </div>
        `;

        equippedRodsList.appendChild(rodCard);
    };

    // Handle rod purchase event
    allRodsList.addEventListener("click", function (event) {
        if (event.target.classList.contains("buy-rod-btn")) {
            selectedRodId = event.target.getAttribute("data-id");
            const apiUrl = `${currentUrl}/api/fish/buyRod`;

            fetchMethod(apiUrl, (status) => {
                if (status === 201) {
                    alert("Rod purchased successfully!");
                    fetchUserRods(); // Refresh user's owned rods
                } else {
                    alert("Failed to purchase rod.");
                }
            }, "POST", { rod_id: selectedRodId }, token);
        }
    });

    // Handle rod equipping event
    userRodsList.addEventListener("click", function (event) {
        if (event.target.classList.contains("equip-btn")) {
            selectedRodId = event.target.getAttribute("data-id");
            const apiUrl = `${currentUrl}/api/fish/equipRod`;

            fetchMethod(apiUrl, (status) => {
                if (status === 201) {
                    alert("Rod equipped successfully!");
                    fetchEquippedRods(); // Refresh equipped rods
                    fetchUserRods(); // Refresh user's available rods
                } else {
                    alert("Failed to equip rod.");
                }
            }, "POST", { rod_id: selectedRodId }, token);
        }
    });

    // Handle rod unequipping event
    equippedRodsList.addEventListener("click", function (event) {
        if (event.target.classList.contains("unequip-btn")) {
            selectedRodId = event.target.getAttribute("data-id");
            const apiUrl = `${currentUrl}/api/fish/unequipRod/${selectedRodId}`;

            fetchMethod(apiUrl, (status) => {
                if (status === 200) {
                    alert("Rod unequipped successfully!");
                    fetchEquippedRods(); // Refresh equipped rods
                    fetchUserRods(); // Refresh user's available rods
                } else {
                    alert("Failed to unequip rod.");
                }
            }, "DELETE", null, token);
        }
    });

    // Initial fetch calls to load data
    fetchAllRods();
    fetchUserRods();
    fetchEquippedRods();
});
