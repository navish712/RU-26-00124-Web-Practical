const button = document.getElementById("toggle");
const subject = document.getElementById("subject");

button.addEventListener("click", function () {
  subject.hidden = !subject.hidden;
  button.textContent = subject.hidden ? "Show Subject" : "Hide Subject";
});
