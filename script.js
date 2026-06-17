const interestButtons = document.querySelectorAll("[data-interest]");
const interestOutput = document.querySelector("#interest-output");

function selectInterest(button) {
  interestButtons.forEach((item) => item.classList.remove("active"));
  button.classList.add("active");
  interestOutput.textContent = button.dataset.interest;
}

interestButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectInterest(button);
  });
});

if (interestButtons.length > 0) {
  selectInterest(interestButtons[0]);
}
