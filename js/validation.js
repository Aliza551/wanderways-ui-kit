
const bookingForm = document.getElementById("booking-form");

const nameInput = document.getElementById("full-name");
const emailInput = document.getElementById("email");
const destinationInput = document.getElementById("booking-destination");
const dateInput = document.getElementById("travel-date");
const guestsInput = document.getElementById("guests");

const successMessage = document.getElementById("success-message");

// Show an error below the field
function showError(input, message) {
  const errorElement = document.getElementById(
    input.id.replace("full-name", "name").replace("booking-destination", "destination")
      .replace("travel-date", "date") + "-error"
  );

  errorElement.textContent = message;
  input.classList.add("invalid");
}

// Clear an error
function clearError(input) {
  const errorIds = {
    "full-name": "name-error",
    "email": "email-error",
    "booking-destination": "destination-error",
    "travel-date": "date-error",
    "guests": "guests-error"
  };

  document.getElementById(errorIds[input.id]).textContent = "";
  input.classList.remove("invalid");
}

// Validate full name
function validateName() {
  const name = nameInput.value.trim();

  if (name.length < 2) {
    showError(nameInput, "Please enter your full name.");
    return false;
  }

  clearError(nameInput);
  return true;
}

// Validate email
function validateEmail() {
  const email = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    showError(emailInput, "Please enter a valid email address.");
    return false;
  }

  clearError(emailInput);
  return true;
}

// Validate destination
function validateDestination() {
  if (destinationInput.value === "") {
    showError(destinationInput, "Please choose a destination.");
    return false;
  }

  clearError(destinationInput);
  return true;
}

// Validate travel date
function validateDate() {
  const selectedDate = dateInput.value;

  const today = new Date();
  const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
  ).toISOString().split("T")[0];

  if (selectedDate === "") {
    showError(dateInput, "Please select a travel date.");
    return false;
  }

  if (selectedDate < localToday) {
    showError(dateInput, "Travel date cannot be in the past.");
    return false;
  }

  clearError(dateInput);
  return true;
}

// Validate number of guests
function validateGuests() {
  const guests = Number(guestsInput.value);

  if (
    guestsInput.value.trim() === "" ||
    !Number.isInteger(guests) ||
    guests < 1 ||
    guests > 10
  ) {
    showError(guestsInput, "Choose between 1 and 10 guests.");
    return false;
  }

  clearError(guestsInput);
  return true;
}

// Live validation
nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
destinationInput.addEventListener("change", validateDestination);
dateInput.addEventListener("change", validateDate);
guestsInput.addEventListener("input", validateGuests);

// Form submission
bookingForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isDestinationValid = validateDestination();
  const isDateValid = validateDate();
  const areGuestsValid = validateGuests();

  if (
    isNameValid &&
    isEmailValid &&
    isDestinationValid &&
    isDateValid &&
    areGuestsValid
  ) {
    successMessage.textContent =
      "Your booking request has been submitted successfully!";

    bookingForm.reset();

    [nameInput, emailInput, destinationInput, dateInput, guestsInput]
      .forEach(clearError);
  } else {
    successMessage.textContent = "";
  }
});
