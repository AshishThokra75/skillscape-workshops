document.addEventListener("DOMContentLoaded", () => {
  const username = "John Doe"; // Ideally fetched dynamically
  const userStats = {
    coursesEnrolled: 8,
    lessonsCompleted: 24,
    courseProgress: 92,
    certificatesEarned: 5,
  };
  const recentActivity = [
    "Started 'Full-Stack Web Development'",
    "Completed Lesson 2 of 'Digital Marketing Mastery'",
    "Earned certificate for 'Intro to Python'",
    "Messaged instructor about course materials",
  ];

  // Set user name
  document.getElementById("username").textContent = username;
  document.getElementById("welcome-username").textContent =
    username.split(" ")[0] + "!";

  // Set user stats
  document.getElementById("courses-enrolled").textContent =
    userStats.coursesEnrolled;
  document.getElementById("lessons-completed").textContent =
    userStats.lessonsCompleted;
  document.getElementById("course-progress").textContent =
    userStats.courseProgress + "%";
  document.getElementById("certificates-earned").textContent =
    userStats.certificatesEarned;

  // Populate recent activity list
  const activityList = document.getElementById("activity-list");
  recentActivity.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    activityList.appendChild(li);
  });
});
