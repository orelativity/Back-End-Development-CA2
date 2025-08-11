document.addEventListener("DOMContentLoaded", function () {
  // Get references to the challenge list and completed task list
  const challengeList = document.getElementById("challengeList");
  const completedTaskList = document.getElementById("completedTaskList");
  
  // Retrieve authentication token from localStorage
  const token = localStorage.getItem("token");

  // Redirect to login page if the user is not authenticated
  if (!token) {
    alert("You must be logged in to access this page.");
    window.location.href = "login.html";
    return;
  }

  /**
   * Fetch all available fitness challenges from the backend.
   * The retrieved challenges will be displayed dynamically in the UI.
   */
  const fetchChallenges = () => {
    const apiUrl = `${currentUrl}/api/challenges`;
    fetchMethod(apiUrl, renderChallenges, "GET", null, token);
  };

  /**
   * Fetch all completed challenges for the logged-in user.
   * Completed tasks will be shown separately in the UI.
   */
  const fetchCompletedTasks = () => {
    const apiUrl = `${currentUrl}/api/challenges/completed`;
    fetchMethod(apiUrl, renderCompletedTasks, "GET", null, token);
  };

  /**
   * Render the list of challenges on the page.
   * @param {number} status - HTTP status code from API response
   * @param {Array} data - Array of challenge objects
   */
  const renderChallenges = (status, data) => {
    if (status !== 200) {
      console.error("Error fetching challenges:", data.message);
      challengeList.innerHTML = `<p class="text-center">Unable to load challenges.</p>`;
      return;
    }

    // Iterate over the challenges and create cards for each one
    data.forEach((challenge) => {
      const challengeCard = document.createElement("div");
      challengeCard.classList.add("col-md-3", "mb-4");

      challengeCard.innerHTML = `
        <div class="card h-100">
          <div class="card-body">
            <h5 class="card-title">${challenge.challenge}</h5>
            <p class="card-text">Points: ${challenge.skillpoints} points</p>
            <button class="btn btn-info w-100 complete-btn" data-id="${challenge.challenge_id}">
              Click to Complete
            </button>
          </div>
        </div>
      `;

      challengeList.appendChild(challengeCard);
    });

    // Attach event listeners to the dynamically created buttons
    addEventListenersToButtons();
  };

   //Render the list of completed challenges for the user.
  const renderCompletedTasks = (status, data) => {
    if (status !== 200) {
      console.error("Error fetching completed tasks:", data.message);
      completedTaskList.innerHTML = `<p class="text-center">Unable to load completed tasks.</p>`;
      return;
    }

    completedTaskList.innerHTML = ""; // Clear previous list before updating

    data.forEach((task) => {
      const taskCard = document.createElement("div");
      taskCard.classList.add("col-md-3", "mb-4");

      taskCard.innerHTML = `
        <div class="card h-100">
          <div class="card-body">
            <h5 class="card-title">${task.challenge}</h5>
            <p class="card-text">Completed on: ${new Date(task.creation_date).toLocaleString()}</p>
            <p class="card-text">Notes: ${task.notes}</p>
          </div>
        </div>
      `;

      completedTaskList.appendChild(taskCard);
    });
  };

  /**
   * Add event listeners to all "Complete" buttons dynamically.
   * This function ensures that challenges can be marked as completed.
   */
  const addEventListenersToButtons = () => {
    document.querySelectorAll(".complete-btn").forEach((button) => {
      button.addEventListener("click", function () {
        const challengeId = this.getAttribute("data-id");

        // Data payload to mark the challenge as completed
        const completionData = {
          completed: true,
          creation_date: new Date().toISOString(),
          notes: "No additional notes.",
        };

        const apiUrl = `${currentUrl}/api/challenges/${challengeId}`;
        
        // Send the request to complete the challenge
        fetchMethod(
          apiUrl,
          (status) => {
            if (status === 201) {
              alert("Challenge marked as completed!");
              fetchCompletedTasks(); // Refresh the completed task list
              showReviewModal(challengeId); // Open review modal (if applicable)
            } else {
              alert("Failed to mark challenge as completed.");
            }
          },
          "POST",
          completionData,
          token
        );
      });
    });
  };

  // Fetch challenges and completed tasks when the page loads
  fetchChallenges();
  fetchCompletedTasks();
});
