const products = [
  { id: 1, name: "Rolex Submariner", price: 25000, img: "images/rolex.jpg" },
  { id: 2, name: "Casio G-Shock", price: 4500, img: "images/luxury.jpg" },
  { id: 3, name: "Omega Seamaster", price: 18000, img: "https://i.imgur.com/5K1JxQJ.jpg" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productsDiv = document.getElementById("products");
const cartCount = document.getElementById("cart-count");

function updateCartCount() {
  cartCount.textContent = cart.length;
}

function addToCart(product) {
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function renderProducts(list) {
  productsDiv.innerHTML = "";
  list.forEach(p => {
    productsDiv.innerHTML += `
      <div class="product">
        <img src="${p.img}">
        <h3>${p.name}</h3>
        <p>${p.price} جنيه</p>
        <button onclick='addToCart(${JSON.stringify(p)})'>أضف للسلة</button>
      </div>
    `;
  });
}

document.getElementById("sort").addEventListener("change", e => {
  let sorted = [...products];
  if (e.target.value === "price-asc") sorted.sort((a,b)=>a.price-b.price);
  if (e.target.value === "price-desc") sorted.sort((a,b)=>b.price-a.price);
  renderProducts(sorted);
});

updateCartCount();
renderProducts(products);