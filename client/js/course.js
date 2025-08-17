// For Course.html:
// Sample course data matching your category values
const coursesData = [
  {
    title: "Full-Stack Web Development",
    instructor: "Rikesh Maharjan",
    description: "Master front & backend development",
    difficulty: "advanced",
    priceType: "paid",
    rating: 5,
    reviews: 1200,
    price: "$39.99",
    category: "dev",
    img: "images/course1.jpg",
  },
  {
    title: "Cyber Security",
    instructor: "Ashish THokra",
    description: "Master Cyber World",
    difficulty: "advanced",
    priceType: "paid",
    rating: 5,
    reviews: 1200,
    price: "$39.99",
    category: "cybersec",
    img: "images/course4.jpg",
  },
  {
    title: "Digital Marketing Mastery",
    instructor: "Kusum Tamang",
    description: "Grow brands online",
    difficulty: "intermediate",
    priceType: "free",
    rating: 4,
    reviews: 850,
    price: "Free",
    category: "bus",
    img: "images/course2.jpg",
  },
  {
    title: "Graphic Design for Beginners",
    instructor: "Yunerz Mangrati",
    description: "Learn design basics with real projects",
    difficulty: "beginner",
    priceType: "paid",
    rating: 5,
    reviews: 940,
    price: "$24.99",
    category: "design",
    img: "images/course3.jpg",
  },
];

//For rendering courses dynamically
function renderCourses(courseList) {
  const courseGrid = document.querySelector(".course-grid");
  courseGrid.innerHTML = "";
  if (courseList.length === 0) {
    courseGrid.innerHTML = `<p style="text-align:center; font-size:1.2rem;">No courses found matching your filters.</p>`;
    return;
  }
  courseList.forEach((course) => {
    const card = document.createElement("article");
    card.className = "course-card";
    card.innerHTML = `
    <a href="./course-detail.html">
      <img src="${course.img}" alt="${course.title} thumbnail" />
      <div class="course-info">
        <h3>${course.title}</h3>
        <p>${course.instructor}</p>
        <p class="desc">${course.description}</p>
        <p>${"⭐".repeat(course.rating)} (${course.reviews})</p>
        <p class="price">${course.price}</p>
      </div>
      </a>`;
    courseGrid.appendChild(card);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  //For rendering all courses initially
  renderCourses(coursesData);

  //For filter form submission
  document.getElementById("filter-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    const selectedCategory = formData.get("category");
    const selectedDifficulty = formData.get("difficulty");
    const selectedPrice = formData.get("price");
    const selectedRating = formData.get("rating");

    const filteredCourses = coursesData.filter((course) => {
      return (
        (!selectedCategory || course.category === selectedCategory) &&
        (!selectedDifficulty || course.difficulty === selectedDifficulty) &&
        (!selectedPrice ||
          (selectedPrice === "free" && course.priceType === "free") ||
          (selectedPrice === "paid" && course.priceType === "paid")) &&
        (!selectedRating || course.rating >= Number(selectedRating))
      );
    });

    renderCourses(filteredCourses);
  });
});
