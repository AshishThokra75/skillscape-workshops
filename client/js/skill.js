// For index.html:
// For toggle mobile menu
document.addEventListener("DOMContentLoaded", () => {
  const courses = [
    { title: "Full-Stack Web Development", url: "./course-detail.html" },
    { title: "Digital Marketing Mastery", url: "./course-detail.html" },
    { title: "Cyber Security for Beginners", url: "./course-detail.html" },
    { title: "Graphic Design for Beginners", url: "./course-detail.html" },
  ];

  const input = document.getElementById("search-input");
  const suggestions = document.getElementById("search-suggestions");
  const form = document.getElementById("search-form");

  form.addEventListener("submit", (e) => e.preventDefault());

  input.addEventListener("input", () => {
    const value = input.value.toLowerCase().trim();
    suggestions.innerHTML = "";
    if (!value) {
      suggestions.style.display = "none";
      return;
    }
    const filtered = courses.filter((c) =>
      c.title.toLowerCase().includes(value)
    );
    filtered.forEach((course) => {
      const li = document.createElement("li");
      li.textContent = course.title;
      li.tabIndex = 0;
      li.addEventListener("click", () => {
        window.location.href = course.url;
      });
      suggestions.appendChild(li);
    });
    suggestions.style.display = filtered.length ? "block" : "none";
  });

  document.addEventListener("click", (e) => {
    if (!form.contains(e.target)) {
      suggestions.style.display = "none";
    }
  });

  const burger = document.querySelector(".burger");
  const navLinks = document.querySelector(".nav-links");

  burger.addEventListener("click", () => {
    navLinks.style.display =
      navLinks.style.display === "flex" ? "none" : "flex";
  });

  //For carousel buttons
  const carousel = document.querySelector(".carousel");
  const prevBtn = document.querySelector(".prev");
  const nextBtn = document.querySelector(".next");

  prevBtn.addEventListener("click", () => {
    carousel.scrollBy({ left: -200, behavior: "smooth" });
  });
  nextBtn.addEventListener("click", () => {
    carousel.scrollBy({ left: 200, behavior: "smooth" });
  });
});
