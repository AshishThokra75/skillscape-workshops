document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("checkout-form");
  const paymentRadios = document.getElementsByName("paymentMethod");
  const creditCardInfo = document.getElementById("credit-card-info");

  function togglePaymentFields() {
    const selectedMethod = Array.from(paymentRadios).find(
      (r) => r.checked
    ).value;
    if (selectedMethod === "creditCard") {
      creditCardInfo.style.display = "block";
    } else {
      creditCardInfo.style.display = "none";
    }
  }

  paymentRadios.forEach((radio) => {
    radio.addEventListener("change", togglePaymentFields);
  });

  togglePaymentFields();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors();

    let valid = validateForm();

    if (valid) {
      alert("Order placed successfully!");
      form.reset();
      togglePaymentFields();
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
      showError(fullName, "Please enter your full name");
      valid = false;
    }

    const email = form.email;
    if (!validateEmail(email.value)) {
      showError(email, "Please enter a valid email address");
      valid = false;
    }

    const phone = form.phone;
    if (phone.value.trim() === "") {
      showError(phone, "Please enter your phone number");
      valid = false;
    }

    const address = form.address;
    if (address.value.trim() === "") {
      showError(address, "Please enter your street address");
      valid = false;
    }

    const city = form.city;
    if (city.value.trim() === "") {
      showError(city, "Please enter your city");
      valid = false;
    }

    const state = form.state;
    if (state.value.trim() === "") {
      showError(state, "Please enter your state or province");
      valid = false;
    }

    const zip = form.zip;
    if (zip.value.trim() === "") {
      showError(zip, "Please enter your zip or postal code");
      valid = false;
    }

    const country = form.country;
    if (country.value.trim() === "") {
      showError(country, "Please enter your country");
      valid = false;
    }

    const paymentMethod = Array.from(paymentRadios).find(
      (r) => r.checked
    ).value;

    if (paymentMethod === "creditCard") {
      const cardNumber = form.cardNumber;
      if (!validateCardNumber(cardNumber.value)) {
        showError(cardNumber, "Please enter a valid card number");
        valid = false;
      }

      const expiryDate = form.expiryDate;
      if (!validateExpiryDate(expiryDate.value)) {
        showError(expiryDate, "Please enter a valid expiry date");
        valid = false;
      }

      const cvv = form.cvv;
      if (!validateCVV(cvv.value)) {
        showError(cvv, "Please enter a valid CVV");
        valid = false;
      }
    }

    return valid;
  }

  function validateEmail(email) {
    const re = /^\S+@\S+\.\S+$/;
    return re.test(email);
  }

  function validateCardNumber(number) {
    const re = /^\d{13,19}$/; // Basic numeric length check
    return re.test(number.replace(/\s+/g, ""));
  }

  function validateExpiryDate(date) {
    if (!/^\d{2}\/\d{2}$/.test(date)) return false;
    const [m, y] = date.split("/").map(Number);
    if (m < 1 || m > 12) return false;
    const currentYear = new Date().getFullYear() % 100;
    const currentMonth = new Date().getMonth() + 1;
    if (y < currentYear || (y === currentYear && m < currentMonth))
      return false;
    return true;
  }

  function validateCVV(cvv) {
    return /^\d{3,4}$/.test(cvv);
  }
});
