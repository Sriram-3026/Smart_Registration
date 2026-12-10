// 1. Selecting Form & Input Elements
const regForm = document.getElementById("regForm");
const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const city = document.getElementById("city");
const dob = document.getElementById("dob");
const course = document.getElementById("course");
const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const termsCheckbox = document.getElementById("termsCheckbox");

// 2. Selecting OTP Elements
const sendOtpBtn = document.getElementById("sendOtpBtn");
const otpBox = document.getElementById("otpBox");
const otpInput = document.getElementById("otpInput");
const verifyOtpBtn = document.getElementById("verifyOtpBtn");
const otpError = document.getElementById("otpError");
const phoneVerifiedText = document.getElementById("phoneVerifiedText");

// Simulated SMS Toast Elements
const otpToast = document.getElementById("otpToast");
const generatedOtpText = document.getElementById("generatedOtpText");
const closeToast = document.getElementById("closeToast");

// 3. Selecting Error Text Elements
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");
const genderError = document.getElementById("genderError");
const cityError = document.getElementById("cityError");
const dobError = document.getElementById("dobError");
const courseError = document.getElementById("courseError");
const passwordError = document.getElementById("passwordError");
const termsError = document.getElementById("termsError");

// 4. Selecting Popup Elements
const popupOverlay = document.getElementById("popupOverlay");
const closePopup = document.getElementById("closePopup");
const popupName = document.getElementById("popupName");
const popupEmail = document.getElementById("popupEmail");
const popupPhone = document.getElementById("popupPhone");
const popupGender = document.getElementById("popupGender");
const popupCity = document.getElementById("popupCity");
const popupDob = document.getElementById("popupDob");
const popupCourse = document.getElementById("popupCourse");

// Allowed characters for Name: letters, numbers, _, -, @, $
const namePattern = /^[a-zA-Z0-9_\-@$. ]+$/;
const phonePattern = /^[6-9]\d{9}$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// DOB: block future dates (local date, not UTC)
const today = new Date();
dob.max = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;


// OTP State Variables
let currentOtp = "";
let isPhoneVerified = false;

// Helper functions for Error Styling
function showError(inputEl, errorEl) {
  errorEl.classList.remove("hidden");
  if (inputEl) {
    inputEl.classList.remove("border-slate-300");
    inputEl.classList.add("border-red-500", "bg-red-50");
  }
}

function clearError(inputEl, errorEl) {
  errorEl.classList.add("hidden");
  if (inputEl) {
    inputEl.classList.remove("border-red-500", "bg-red-50");
    inputEl.classList.add("border-slate-300");
  }
}

// Name Validation Function
function validateName() {
  const nameVal = fullName.value.trim();

  if (nameVal === "") {
    nameError.textContent = "Invalid: Please enter your name.";
    showError(fullName, nameError);
    return false;
  } else if (!namePattern.test(nameVal)) {
    nameError.textContent = "Invalid: Only letters, numbers, _, -, @, and $ are allowed.";
    showError(fullName, nameError);
    return false;
  } else {
    clearError(fullName, nameError);
    return true;
  }
}

// 5. Show / Hide Password
togglePassword.addEventListener("click", function () {
  if (password.type === "password") {
    password.type = "text";
    togglePassword.textContent = "Hide";
  } else {
    password.type = "password";
    togglePassword.textContent = "Show";
  }
});

// 6. Send Local OTP Logic
sendOtpBtn.addEventListener("click", function () {
  const phoneVal = phone.value.trim();

  if (!phonePattern.test(phoneVal)) {
    phoneError.textContent = "Invalid: Enter a valid 10-digit mobile number.";
    showError(phone, phoneError);
    return;
  }

  clearError(phone, phoneError);

  currentOtp = String(Math.floor(1000 + Math.random() * 9000));

  generatedOtpText.textContent = currentOtp;
  otpToast.classList.remove("hidden");
  otpToast.classList.add("flex");

  otpBox.classList.remove("hidden");
  otpInput.value = "";
  otpError.classList.add("hidden");
  sendOtpBtn.textContent = "Resend";
});

// Close Toast Button
closeToast.addEventListener("click", function () {
  otpToast.classList.add("hidden");
  otpToast.classList.remove("flex");
});

// 7. Verify OTP Logic
verifyOtpBtn.addEventListener("click", function () {
  if (otpInput.value.trim() === currentOtp && currentOtp !== "") {
    isPhoneVerified = true;

    otpBox.classList.add("hidden");
    otpToast.classList.add("hidden");
    otpToast.classList.remove("flex");
    phoneError.classList.add("hidden");
    phoneVerifiedText.classList.remove("hidden");

    phone.readOnly = true;
    phone.classList.add("bg-slate-200", "text-slate-600");
    sendOtpBtn.classList.add("hidden");
  } else {
    otpError.classList.remove("hidden");
  }
});

otpInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    e.preventDefault();
    verifyOtpBtn.click();
  }
});

// Same for phone field: Enter should send OTP, not submit the form
phone.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    e.preventDefault();
    sendOtpBtn.click();
  }
});

// Live input listeners to clear errors
fullName.addEventListener("input", validateName);
email.addEventListener("input", () => clearError(email, emailError));
phone.addEventListener("input", () => {
  clearError(phone, phoneError);
  currentOtp = "";
  otpBox.classList.add("hidden");
  otpToast.classList.add("hidden");
  otpToast.classList.remove("flex");
  sendOtpBtn.textContent = "Send OTP";
});
city.addEventListener("change", () => clearError(city, cityError));
dob.addEventListener("change", () => clearError(dob, dobError));
course.addEventListener("change", () => clearError(course, courseError));
password.addEventListener("input", () => clearError(password, passwordError));
termsCheckbox.addEventListener("change", () => clearError(null, termsError));

// Clear gender error when any radio button is clicked
const genderRadios = document.querySelectorAll('input[name="gender"]');
genderRadios.forEach(function (radio) {
  radio.addEventListener("change", function () {
    clearError(null, genderError);
  });
});

// 8. Form Submit Validation
regForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let isValid = true;

  // Name Check
  if (!validateName()) {
    isValid = false;
  }

  // Email Check
  if (!emailPattern.test(email.value.trim())) {
    showError(email, emailError);
    isValid = false;
  } else {
    clearError(email, emailError);
  }

  // Phone + OTP Verification Check
  const phoneVal = phone.value.trim();
  if (!phonePattern.test(phoneVal)) {
    phoneError.textContent = "Invalid: Enter a valid 10-digit mobile number.";
    showError(phone, phoneError);
    isValid = false;
  } else if (!isPhoneVerified) {
    phoneError.textContent = "Invalid: Please verify your mobile number with OTP.";
    showError(phone, phoneError);
    isValid = false;
  } else {
    clearError(phone, phoneError);
  }

  // Gender Check
  const selectedGender = document.querySelector('input[name="gender"]:checked');
  if (!selectedGender) {
    showError(null, genderError);
    isValid = false;
  } else {
    clearError(null, genderError);
  }

  // City Check
  if (city.value === "") {
    showError(city, cityError);
    isValid = false;

  } else {
    clearError(city, cityError);
  }

  // DOB Check
  if (dob.value === "" || dob.value > dob.max) {
    showError(dob, dobError);
    isValid = false;
  } else {
    clearError(dob, dobError);
  }

  // Course Check
  if (course.value === "") {
    showError(course, courseError);
    isValid = false;
  } else {
    clearError(course, courseError);
  }

  // Password Check
  if (password.value.length < 6) {
    showError(password, passwordError);
    isValid = false;
  } else {
    clearError(password, passwordError);
  }

  // Terms Checkbox Check
  if (!termsCheckbox.checked) {
    showError(null, termsError);
    isValid = false;
  } else {
    clearError(null, termsError);
  }

  // Show Final Popup if all valid
  if (isValid) {
    popupName.textContent = fullName.value.trim();
    popupEmail.textContent = email.value.trim();
    popupPhone.textContent = phoneVal + " (Verified)";
    popupGender.textContent = selectedGender.value;
    popupCity.textContent = city.value;
    popupDob.textContent = dob.value;
    popupCourse.textContent = course.value;

    popupOverlay.classList.remove("hidden");
    popupOverlay.classList.add("flex");
  }
});

// 9. Close Popup & Reset Everything
closePopup.addEventListener("click", function () {
  popupOverlay.classList.add("hidden");
  popupOverlay.classList.remove("flex");

  regForm.reset();
  password.type = "password";
  togglePassword.textContent = "Show";

  currentOtp = "";
  isPhoneVerified = false;
  phone.readOnly = false;
  phone.classList.remove("bg-slate-200", "text-slate-600");
  sendOtpBtn.classList.remove("hidden");
  sendOtpBtn.textContent = "Send OTP";
  phoneVerifiedText.classList.add("hidden");
  otpBox.classList.add("hidden");
});