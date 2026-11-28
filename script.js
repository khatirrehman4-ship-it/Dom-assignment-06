const form = document.getElementById("registrationForm");
const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const passwordInput = document.getElementById("passwordInput");
const resetBtn = document.getElementById("resetBtn");
const formMessage = document.getElementById("formMessage");

function setMessage(text, type) {
  formMessage.textContent = text;
  formMessage.className = "message";
  if (type) {
    formMessage.classList.add(type);
  }
}

function validateForm() {
  const nameValue = nameInput.value.trim();
  const emailValue = emailInput.value.trim();
  const passwordValue = passwordInput.value;

  if (nameValue.length === 0) {
    setMessage("Name is required", "error");
    return false;
  }

  if (!emailValue.includes("@")) {
    setMessage("Invalid Email", "error");
    return false;
  }

  if (passwordValue.length < 6) {
    setMessage("Password must be at least 6 characters", "error");
    return false;
  }

  setMessage("Form Submitted Successfully", "success");
  return true;
}

// Clear error messages dynamically as the user fixes inputs
function clearErrorOnValidInput() {
  const nameValue = nameInput.value.trim();
  const emailValue = emailInput.value.trim();
  const passwordValue = passwordInput.value;

  const isNameValid = nameValue.length > 0;
  const isEmailValid = emailValue.includes("@");
  const isPasswordValid = passwordValue.length >= 6;

  if (
    formMessage.classList.contains("error") &&
    isNameValid &&
    isEmailValid &&
    isPasswordValid
  ) {
    setMessage("", "");
  }
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  validateForm();
});

nameInput.addEventListener("input", clearErrorOnValidInput);
emailInput.addEventListener("input", clearErrorOnValidInput);
passwordInput.addEventListener("input", clearErrorOnValidInput);

resetBtn.addEventListener("click", function () {
  nameInput.value = "";
  emailInput.value = "";
  passwordInput.value = "";
  setMessage("", "");
});