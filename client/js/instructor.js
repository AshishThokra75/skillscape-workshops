document.addEventListener("DOMContentLoaded", () => {
  const courses = [
    {
      title: "Cyber Security Basics",
      students: 400,
      lessons: 35,
      rating: 4.8,
      status: "Draft",
    },
    {
      title: "Graphic Design for Beginners",
      students: 250,
      lessons: 20,
      rating: 4.7,
      status: "Published",
    },
    {
      title: "Advanced JavaScript",
      students: 200,
      lessons: 15,
      rating: 4.5,
      status: "Published",
    },
  ];

  const tbody = document.querySelector("#courses-table tbody");

  // Clear existing rows
  tbody.innerHTML = "";

  // Populate rows
  courses.forEach((course) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${course.title}</td>
      <td>${course.students}</td>
      <td>${course.lessons}</td>
      <td>${course.rating.toFixed(1)}</td>
      <td class="status ${course.status.toLowerCase()}">${course.status}</td>
    `;
    tbody.appendChild(tr);
  });
});
