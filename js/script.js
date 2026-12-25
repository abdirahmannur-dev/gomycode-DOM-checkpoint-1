// Get all the "+" buttons
const plusButtons = document.querySelectorAll(".fa-plus-circle");

// Add 1 to the quantity when "+" is clicked
plusButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const quantity = button.nextElementSibling;
    quantity.textContent = Number(quantity.textContent) + 1;
    updateTotal(); 
  });
});

// Get all the "−" buttons
const minusButtons = document.querySelectorAll(".fa-minus-circle");

// Subtract 1 when "−" is clicked, but never go below 0
minusButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const quantity = button.previousElementSibling;

    if (Number(quantity.textContent) > 0) {
      quantity.textContent = Number(quantity.textContent) - 1;
      updateTotal(); 
    }
  });
});

// Calculate the total price of all products
function updateTotal() {
  let total = 0;

  document.querySelectorAll(".card").forEach(function (card) {
    const price = parseInt(card.querySelector(".unit-price").textContent);
    const quantity = Number(card.querySelector(".quantity").textContent);
    total = total + price * quantity;
  });

  document.querySelector(".total").textContent = total + " $";
}

// Remove a product when its trash icon is clicked
document.querySelectorAll(".fa-trash-alt").forEach(function (button) {
  button.addEventListener("click", function () {
    const card = button.closest(".card");
    card.parentElement.remove();
    updateTotal();
  });
});

// Turn the heart red or back to black when clicked
document.querySelectorAll(".fa-heart").forEach(function (button) {
  button.addEventListener("click", function () {
    button.classList.toggle("liked");
  });
});