document.addEventListener("DOMContentLoaded", function () {
    // Get the reviews list container
    const reviewsList = document.getElementById("reviewsListForUser");

    // Variable to store the selected review ID for edit/delete operations
    let selectedReviewId = null;

    // Retrieve authentication token from local storage
    const token = localStorage.getItem("token");

    // If no token is found, redirect the user to the login page
    if (!token) {
        alert("You must be logged in. Redirecting to login page...");
        window.location.href = "login.html";
        return;
    }

    // Fetch all reviews submitted by the logged-in user
    const fetchReviewsByUser = () => {
        const apiUrl = `${currentUrl}/api/review/user`;
        fetchMethod(apiUrl, renderReviewsByUser, "GET", null, token);
    };

    // Render reviews in the UI
    const renderReviewsByUser = (status, data) => {
        if (status === 404) {
            // If no reviews are found, display a message
            reviewsList.innerHTML = `<p class="text-center">No reviews found.</p>`;
            return;
        }

        if (status !== 200) {
            // Handle errors and display an error message
            console.error("Error fetching reviews:", data.message);
            reviewsList.innerHTML = `<p class="text-center">Unable to load reviews.</p>`;
            return;
        }

        // Clear the reviews list before rendering new ones
        reviewsList.innerHTML = "";
        data.forEach(createReviewCardByUser); // Create review cards dynamically
        addEventListenersToButtons(); // Attach event listeners for edit/delete actions
    };

    // Create a review card dynamically for each review
    const createReviewCardByUser = (review) => {
        const reviewCard = document.createElement("div");
        reviewCard.classList.add("col-md-4", "mb-4");

        // Populate the review card with data
        reviewCard.innerHTML = `
            <div class="card">
                <div class="card-body">
                    <h5 class="card-title">Username: ${review.username}</h5>
                    <p class="card-text">Rating: ${review.review_amt}</p>
                    <p class="card-text">Challenge: ${review.challenge}</p>
                    <p class="text-muted">Posted on: ${new Date(review.created_at).toLocaleString()}</p>
                    <button class="btn btn-warning btn-sm edit-review" data-id="${review.id}">Edit</button>
                    <button class="btn btn-danger btn-sm delete-review" data-id="${review.id}">Delete</button>
                </div>
            </div>
        `;
        reviewsList.appendChild(reviewCard);
    };

    // Attach event listeners for Edit and Delete buttons
    const addEventListenersToButtons = () => {
        // Add event listener to all edit buttons
        document.querySelectorAll(".edit-review").forEach((button) => {
            button.addEventListener("click", function () {
                selectedReviewId = this.getAttribute("data-id");
                openEditReviewModal(selectedReviewId);
            });
        });

        // Add event listener to all delete buttons
        document.querySelectorAll(".delete-review").forEach((button) => {
            button.addEventListener("click", function () {
                selectedReviewId = this.getAttribute("data-id");
                openDeleteReviewModal(selectedReviewId);
            });
        });
    };

    // Open the Edit Review modal
    const openEditReviewModal = (reviewId) => {
        document.getElementById("editReviewStars").value = ""; // Clear input field
        const editModal = new bootstrap.Modal(document.getElementById("editReviewModal"));
        editModal.show();
    };

    // Open the Delete Review confirmation modal
    const openDeleteReviewModal = (reviewId) => {
        const deleteModal = new bootstrap.Modal(document.getElementById("deleteReviewModal"));
        deleteModal.show();
    };

    // Handle the review edit submission
    document.getElementById("saveEditReview").addEventListener("click", function () {
        const newRating = document.getElementById("editReviewStars").value;

        // Validate input: ensure the rating is between 1 and 5
        if (!newRating || newRating < 1 || newRating > 5) {
            alert("Please enter a valid rating between 1 and 5.");
            return;
        }

        // API request to update the review
        const apiUrl = `${currentUrl}/api/review/${selectedReviewId}`;
        const reviewData = { review_amt: newRating };

        fetchMethod(
            apiUrl,
            (status) => {
                if (status === 204) {
                    // Success: show alert, refresh reviews, and close the modal
                    alert("Review updated successfully!");
                    fetchReviewsByUser();
                    const editModal = bootstrap.Modal.getInstance(document.getElementById("editReviewModal"));
                    editModal.hide();
                } else {
                    alert("Failed to update review.");
                }
            },
            "PUT",
            reviewData,
            token
        );
    });

    // Handle the review delete confirmation
    document.getElementById("confirmDeleteReview").addEventListener("click", function () {
        const apiUrl = `${currentUrl}/api/review/${selectedReviewId}`;

        fetchMethod(
            apiUrl,
            (status) => {
                if (status === 204) {
                    // Success: show alert, refresh reviews, and close the modal
                    alert("Review deleted successfully!");
                    fetchReviewsByUser();
                    const deleteModal = bootstrap.Modal.getInstance(document.getElementById("deleteReviewModal"));
                    deleteModal.hide();
                } else {
                    alert("Failed to delete review.");
                }
            },
            "DELETE",
            null,
            token
        );
    });

    // Fetch the user's reviews when the page loads
    fetchReviewsByUser();
});
