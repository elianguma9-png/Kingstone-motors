const buttons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".card");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const type = button.getAttribute("data-type");

    cards.forEach(card => {
      if (type === "All" || card.getAttribute("data-type") === type) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});
