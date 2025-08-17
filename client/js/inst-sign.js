document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("signup-form");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors();

    let valid = validateForm();

    if (valid) {
      alert("Signup successful! Redirecting...");
      form.reset();
      // Here you can add AJAX request or redirection logic
    }
  });

  function clearErrors() {
    form.querySelectorAll(".error-message").forEach((el) => el.remove());
    form
      .querySelectorAll(".error")
      .forEach((el) => el.classList.remove("error"));
  }

  function showError(input, message) {
    input.classList.add("error");
    let error = document.createElement("div");
    error.className = "error-message";
    error.textContent = message;
    input.parentNode.insertBefore(error, input.nextSibling);
  }

  function validateForm() {
    let valid = true;

    const fullName = form.fullName;
    if (fullName.value.trim() === "") {
      showError(fullName, "Full name is required.");
      valid = false;
    }

    const email = form.email;
    if (!validateEmail(email.value)) {
      showError(email, "Valid email is required.");
      valid = false;
    }

    const phone = form.phone;
    if (phone.value.trim() === "") {
      showError(phone, "Phone number is required.");
      valid = false;
    }

    const expertise = form.expertise;
    if (expertise.value.trim() === "") {
      showError(expertise, "Please specify your area of expertise.");
      valid = false;
    }

    const bio = form.bio;
    if (bio.value.trim() === "") {
      showError(bio, "Please enter a short bio.");
      valid = false;
    }

    const password = form.password;
    if (password.value.length < 6) {
      showError(password, "Password must be at least 6 characters.");
      valid = false;
    }

    const confirmPassword = form.confirmPassword;
    if (confirmPassword.value !== password.value) {
      showError(confirmPassword, "Passwords do not match.");
      valid = false;
    }

    return valid;
  }

  function validateEmail(email) {
    const re = /^\S+@\S+\.\S+$/;
    return re.test(email);
  }
});
