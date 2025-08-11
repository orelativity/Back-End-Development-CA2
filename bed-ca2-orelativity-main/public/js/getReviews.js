document.addEventListener("DOMContentLoaded", function () {
    // Get the container for displaying reviews
    const reviewsList = document.getElementById("reviewsListForAll");

    // Retrieve the authentication token from local storage
    const token = localStorage.getItem("token");

    // If the user is not logged in, redirect them to the login page
    if (!token) {
        alert("You must be logged in to access this page.");
        window.location.href = "login.html";
        return;
    }

    // Fetch all reviews from the server
    const fetchReviews = () => {
        const apiUrl = `${currentUrl}/api/review`;
        fetchMethod(apiUrl, renderReviews, "GET", null, token);
    };

    // Render reviews dynamically into the UI
    const renderReviews = (status, data) => {
        if (status !== 200) {
            // Handle error if reviews cannot be fetched
            console.error("Error fetching reviews:", data.message);
            reviewsList.innerHTML = `<p class="text-center">Unable to load reviews.</p>`;
            return;
        }

        // Clear the review list before rendering new ones
        reviewsList.innerHTML = "";
        data.forEach(createReviewCard); // Create a card for each review
    };

    // Create a single review card dynamically
    const createReviewCard = (review) => {
        const reviewCard = document.createElement("div");
        reviewCard.classList.add("col-md-4", "mb-4");

        // Construct the review card HTML structure
        reviewCard.innerHTML = `
            <div class="card">
                <div class="card-body">
                    <h5 class="card-title">Username: ${review.username}</h5>
                    <p class="card-text">Rating: ${review.review_amt}</p>
                    <p class="card-text">Challenge: ${review.challenge}</p>
                    <p class="text-muted">Posted on: ${new Date(review.created_at).toLocaleString()}</p>
                    
                    ${
                        review.user_id === parseInt(localStorage.getItem("userId"))
                            ? `
                                <button class="btn btn-warning btn-sm edit-btn" data-id="${review.id}">Edit</button>
                                <button class="btn btn-danger btn-sm delete-btn" data-id="${review.id}">Delete</button>
                              `
                            : ""
                    }
                </div>
            </div>
        `;

        // Append the review card to the list container
        reviewsList.appendChild(reviewCard);
    };

    // Fetch and display reviews when the page loads
    fetchReviews();
});
