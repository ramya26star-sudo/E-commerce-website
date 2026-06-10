let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* ADD TO CART */
function addToCart(name, price) {
  cart.push({ name, price });
  saveCart();
  renderCart();
}

/* SAVE CART IN BROWSER */
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

/* UPDATE CART COUNT */
function updateCartCount() {
  document.getElementById("cart-count").innerText = cart.length;
}

/* RENDER CART ITEMS */
function renderCart() {
  let container = document.getElementById("cart-items");
  let total = 0;

  container.innerHTML = "";

  cart.forEach((item, index) => {
    total += item.price;

    container.innerHTML += `
      <div class="item">
        <span>${item.name} - ₹${item.price}</span>
        <button onclick="removeItem(${index})">Remove</button>
      </div>
    `;
  });

  document.getElementById("total").innerText = total;
}

/* REMOVE ITEM */
function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
  renderCart();
}

/* INIT */
updateCartCount();
renderCart();