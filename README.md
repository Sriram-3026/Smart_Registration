# Smart Registration

A responsive student registration form with real-time validation and a simulated mobile OTP verification flow. Built as a front-end project to practice DOM manipulation, form handling and responsive design.

**Live Demo:** https://sriram-3026.github.io/Smart_Registration/

## Tech Stack

- **HTML5**: semantic structure (`main`, `form`, `label`), radio buttons, dropdowns, date picker
- **Tailwind CSS (CDN)**: utility-first, mobile-first styling with `sm:` breakpoints, gradients, rings and transitions
- **JavaScript (ES6, Vanilla)**: all logic, no frameworks or libraries

## Features

- Live validation for name, email, phone, gender, city, DOB, course, password and terms
- Simulated SMS OTP (4-digit) with Send, Resend and Verify flow
- Phone number gets locked after successful verification
- Show / Hide password toggle
- Success popup showing the submitted details
- Form fully resets after closing the popup
- Fully responsive for mobile, tablet and desktop

## How the Code Works

**Validation**
- `validateName()` checks the name against a regex pattern (`namePattern`) and runs live on every keystroke.
- `phonePattern` (`/^[6-9]\d{9}$/`) validates 10-digit Indian mobile numbers, and `emailPattern` validates the email format.
- `showError()` and `clearError()` are reusable helpers that show or hide the error text and toggle the red border styling with `classList`.
- The `submit` event listener runs all checks together and uses `event.preventDefault()` to stop the page reload.
- `dob.max` is set to today's date, so future dates cannot be selected.

**OTP Flow**
- The Send OTP button handler generates a random 4-digit OTP using `Math.random()` and `Math.floor()`, and shows it in a simulated SMS toast.
- The Verify button handler compares the entered OTP with the stored value, and on success sets `isPhoneVerified = true` and makes the phone field `readOnly`.
- If the phone number is edited after sending the OTP, the old OTP is cleared, so one OTP cannot verify a different number.
- Enter key handlers (`keydown`) trigger Send or Verify instead of submitting the form accidentally.

**UI Interactions**
- `togglePassword` click handler switches the input type between `password` and `text`.
- `closeToast` hides the SMS notification.
- The success modal is displayed after valid submission, and its data is filled with `textContent` (safe against XSS).
- The `closePopup` handler hides the modal and calls `regForm.reset()`, then resets the OTP and verification state.

## Note

The OTP is simulated on the client side for learning and demo purposes. A real project would generate and verify OTPs on a backend using an SMS gateway.

## Run Locally

1. Clone the repo
2. Open `index.html` in a browser (no build step needed)

## Author

**Sriram**
[GitHub](https://github.com/Sriram-3026) | [LinkedIn](https://linkedin.com/in/sriram-s3030) | [Portfolio](https://sriram-3026.github.io/Portfolio/)
