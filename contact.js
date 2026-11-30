// Summit Ridge Resort - contact form helpers
// The HTML5 attributes on the form (required, pattern, type, min, max)
// do the validation. This script capitalizes names and the city,
// and shows a thank you message once the form passes validation.

var form = document.getElementById("contact-form");
var statusMessage = document.getElementById("form-status");
var capitalizeFields = ["first-name", "last-name", "city"];

function capitalizeWords(text) {
  return text.replace(/\b[a-z]/g, function (letter) {
    return letter.toUpperCase();
  });
}

capitalizeFields.forEach(function (id) {
  var field = document.getElementById(id);
  field.addEventListener("blur", function () {
    field.value = capitalizeWords(field.value.trim());
  });
});

form.addEventListener("submit", function (event) {
  // The browser only fires this event after every field is valid.
  event.preventDefault();
  var firstName = document.getElementById("first-name").value;
  form.reset();
  statusMessage.textContent = "Thanks, " + firstName + "! Your message has been sent. We'll be in touch within one business day.";
});

form.addEventListener("reset", function () {
  statusMessage.textContent = "";
});
