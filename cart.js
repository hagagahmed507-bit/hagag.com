const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
const cartDiv = document.getElementById("cart-items");

function renderCart() {
  cartDiv.innerHTML = "";
  cartItems.forEach(item => {
    cartDiv.innerHTML += `
      <div class="product">
        <img src="${item.img}">
        <h3>${item.name}</h3>
        <p>${item.price} جنيه</p>
      </div>
    `;
  });
}

function orderWhatsApp() {
  let message = "طلب ساعات:%0A";
  cartItems.forEach(i => {
    message += `- ${i.name} : ${i.price} جنيه%0A`;
  });
  window.open(`https://wa.me/01286462549?text=${message}`, "_blank");
}

renderCart();