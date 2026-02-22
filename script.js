//   const phoneNumber = "923001234567"; // Replace with your number

//   document.querySelectorAll(".order-btn").forEach(button => {
//     button.addEventListener("click", function (e) {
//       e.preventDefault();

//       const card = this.closest(".card");

//       // Get item name
//       const itemName = card.querySelector(".card-title").innerText;

//       // Get price (remove $ sign)
//       const priceText = card.querySelector(".fw-bold").innerText;
//       const price = priceText.replace('$', '');

//       // Get quantity
//       const quantityInput = card.querySelector(".quantity-input");
//       const quantity = quantityInput ? quantityInput.value : 1;

//       // Calculate total
//       const total = price * quantity;

//       // WhatsApp message
// const message = `Hello! I want to order:\n\n• Item: ${itemName}\n• Please confirm availability.`;


//       // WhatsApp URL
//       const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

//       // Open WhatsApp in a new tab
//       window.open(whatsappURL, "_blank");
//     });
//   });



const phoneNumber = "923007042217";

document.querySelectorAll(".order-btn").forEach(button => {
  button.addEventListener("click", function (e) {
    e.preventDefault();

    const card = this.closest(".card");
    const itemName = card.querySelector(".card-title").innerText;

    const message = `Hello! I want to order:\n\n• Item: ${itemName}\n• Please confirm availability.`;

    const whatsappURL =
      `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`;

    window.location.href = whatsappURL;
  });
});
