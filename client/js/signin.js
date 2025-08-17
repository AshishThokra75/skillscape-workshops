document.addEventListener("DOMContentLoaded", () => {
  const tabButtons = document.querySelectorAll(".tab-button");
  const formSections = document.querySelectorAll(".form-section");

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const target = button.getAttribute("data-target");
      tabButtons.forEach((btn) =>
        btn.classList.toggle("active", btn === button)
      );
      formSections.forEach((section) => {
        section.classList.toggle("active", section.id === target);
      });
    });
  });

  //For Sign In form validation
  const signInForm = document.getElementById("form-signin");
  signInForm.addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors(signInForm);
    let valid = true;

    if (!signInForm.email.value.trim()) {
      showError(signInForm.email, "Email is required.");
      valid = false;
    }
    if (!signInForm.password.value.trim()) {
      showError(signInForm.password, "Password is required.");
      valid = false;
    }
    if (valid) {
      window.location.href = "index.html";
    }
  });

  //For Sign Up form validation
  const signUpForm = document.getElementById("form-signup");
  signUpForm.addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors(signUpForm);
    let valid = true;

    if (!signUpForm.fullName.value.trim()) {
      showError(signUpForm.fullName, "Full name is required.");
      valid = false;
    }
    if (!validateEmail(signUpForm.email.value)) {
      showError(signUpForm.email, "Valid email is required.");
      valid = false;
    }
    if (signUpForm.password.value.length < 6) {
      showError(signUpForm.password, "Password must be at least 6 characters.");
      valid = false;
    }
    if (signUpForm.password.value !== signUpForm.confirmPassword.value) {
      showError(signUpForm.confirmPassword, "Passwords do not match.");
      valid = false;
    }

    if (valid) alert("Signed up successfully!");
  });

  function showError(input, message) {
    input.classList.add("error");
    let error = document.createElement("div");
    error.className = "error-message";
    error.textContent = message;
    input.parentNode.insertBefore(error, input.nextSibling);
  }

  function clearErrors(form) {
    form.querySelectorAll(".error-message").forEach((el) => el.remove());
    form
      .querySelectorAll(".error")
      .forEach((el) => el.classList.remove("error"));
  }

  function validateEmail(email) {
    const re = /^\S+@\S+\.\S+$/;
    return re.test(email);
  }
});
