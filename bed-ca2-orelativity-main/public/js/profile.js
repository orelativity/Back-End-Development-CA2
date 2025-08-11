document.addEventListener("DOMContentLoaded", function () {
  // Retrieve authentication token from localStorage
  const token = localStorage.getItem("token");

  // Redirect to login page if user is not logged in
  if (!token) {
      alert("You are not logged in. Redirecting to login page...");
      window.location.href = "login.html";
      return;
  }

  // Function to fetch user profile data from the backend
  const fetchUserData = () => {
      const apiUrl = `${currentUrl}/api/users/profile`; // Ensure this route matches the backend
      fetchMethod(apiUrl, handleUserDataResponse, "GET", null, token);
  };

  // Function to handle the response from the backend
  const handleUserDataResponse = (status, data) => {
      if (status !== 200) {
          console.error("Error fetching user data:", data?.message || "Unknown error");
          return;
      }

      // Display user information in the profile section
      document.getElementById("username").textContent = data.username;
      document.getElementById("email").textContent = data.email;
      document.getElementById("points").textContent = data.skillpoints;

      // Call function to render the skill points history chart
      renderPointsChart(data.pointsHistory);
  };

  // Function to render the skill points history chart
  const renderPointsChart = (pointsHistory) => {
      const ctx = document.getElementById("pointsChart").getContext("2d");

      new Chart(ctx, {
          type: "line", // Line chart for showing progression
          data: {
              labels: pointsHistory.map((entry) => new Date(entry.date).toLocaleDateString()), // Format date labels
              datasets: [
                  {
                      label: "Skill Points",
                      data: pointsHistory.map((entry) => entry.points), // Map skill points data
                      borderColor: "#9534eb", // Line color
                      fill: false, // No area fill
                      tension: 0.1, // Smooth line curve
                  },
              ],
          },
          options: {
              responsive: true, // Ensure chart is responsive
              plugins: {
                  legend: {
                      position: "top", // Position legend at the top
                  },
                  title: {
                      display: true,
                      text: "Skill Points History", // Chart title
                  },
              },
              scales: {
                  x: {
                      title: {
                          display: true,
                          text: "Date", // X-axis label
                      },
                  },
                  y: {
                      title: {
                          display: true,
                          text: "Skill Points", // Y-axis label
                      },
                      beginAtZero: true, // Ensure y-axis starts from zero
                  },
              },
          },
      });
  };

  // Fetch user data when the page loads
  fetchUserData();
});
