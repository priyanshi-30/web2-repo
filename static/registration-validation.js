document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registrationForm");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    // Reset all messages
    document.querySelectorAll(".error-message").forEach(msg => msg.style.display = "none");
    document.querySelectorAll("input").forEach(input => input.classList.remove("invalid"));

    // Username
    const username = form.username;
    if (username.value.trim() === "") {
      showError(username, "Username is required");
      valid = false;
    }

    // Password
    const password = form.password;
    if (password.value.trim().length < 6) {
      showError(password, "Password must be at least 6 characters");
      valid = false;
    }

    // First Name
    const firstName = form.firstName;
    if (firstName.value.trim() === "") {
      showError(firstName, "First name is required");
      valid = false;
    }

    // Last Name
    const lastName = form.lastName;
    if (lastName.value.trim() === "") {
      showError(lastName, "Last name is required");
      valid = false;
    }

    // Email
    const email = form.email;
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!emailPattern.test(email.value.trim())) {
      showError(email, "Enter a valid email address");
      valid = false;
    }

    // Address
    const address = form.address;
    if (address.value.trim() === "") {
      showError(address, "Address is required");
      valid = false;
    }

    // Pincode
    const pincode = form.pincode;
    if (!/^\d{6}$/.test(pincode.value.trim())) {
      showError(pincode, "Enter a valid 6-digit PIN code");
      valid = false;
    }

    // Phone
    const phone = form.phone;
    if (!/^\d{10}$/.test(phone.value.trim())) {
      showError(phone, "Enter a valid 10-digit phone number");
      valid = false;
    }

    if (valid) {
      alert("Registration successful! 🎉");
      form.reset();
    }
  });

  function showError(input, message) {
    const msg = input.parentElement.querySelector(".error-message");
    msg.textContent = message;
    msg.style.display = "block";
    input.classList.add("invalid");
  }
});
