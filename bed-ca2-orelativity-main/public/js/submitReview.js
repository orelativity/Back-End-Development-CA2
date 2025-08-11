document.addEventListener("DOMContentLoaded", function () {
  // Retrieve authentication token from localStorage
  const token = localStorage.getItem("token");

  // Store the selected challenge ID for submitting a review
  let selectedChallengeId = null;

  // Redirect user to login page if not authenticated
  if (!token) {
    alert("You must be logged in to access this page.");
    window.location.href = "login.html";
    return;
  }

  /**
   * Opens the review modal and sets the challenge ID for review submission
   */
  const showReviewModal = (challengeId) => {
    selectedChallengeId = challengeId;
    const reviewModal = new bootstrap.Modal(document.getElementById("reviewModal"));
    reviewModal.show();
  };

  /**
   * Handles review submission by validating input and sending a POST request
   */
  const submitReview = () => {
    const reviewStars = document.getElementById("reviewStars").value;

    // Ensure the review rating is within valid range (1-5)
    if (!reviewStars || reviewStars < 1 || reviewStars > 5) {
      alert("Please enter a valid rating between 1 and 5.");
      return;
    }

    const apiUrl = `${currentUrl}/api/review`;
    const reviewData = {
      review_amt: reviewStars,
      challenge_id: selectedChallengeId,
    };

    // Send the review data to the server
    fetchMethod(
      apiUrl,
      (status) => {
        if (status === 201) {
          alert("Review submitted successfully!");
          const reviewModal = bootstrap.Modal.getInstance(document.getElementById("reviewModal"));
          reviewModal.hide(); // Close modal upon successful submission
        } else {
          alert("Failed to submit review.");
        }
      },
      "POST",
      reviewData,
      token
    );
  };

  // Attach event listener to review submission button
  document.getElementById("submitReview").addEventListener("click", submitReview);

  // Make the showReviewModal function accessible from other scripts
  window.showReviewModal = showReviewModal;
});
