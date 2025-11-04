const cart = {};
const cartList = document.getElementById("cart-list");
const totalEl = document.getElementById("total");

document.querySelectorAll(".add").forEach(btn => {
  btn.addEventListener("click", () => {
    const product = btn.parentElement;
    const name = product.dataset.name;
    const price = parseInt(product.dataset.price);

    if (cart[name]) {
      cart[name].qty += 1;
    } else {
      cart[name] = { price, qty: 1 };
    }

    updateCart();
  });
});

document.getElementById("clear").addEventListener("click", () => {
  for (let item in cart) delete cart[item];
  updateCart();
});

document.getElementById("order-form").addEventListener("submit", e => {
  e.preventDefault();
  alert("Замовлення оформлено!");
  e.target.reset();
  for (let item in cart) delete cart[item];
  updateCart();
});

function updateCart() {
  cartList.innerHTML = "";
  let total = 0;

  for (let name in cart) {
    const item = cart[name];
    total += item.price * item.qty;

    const li = document.createElement("li");
    li.textContent = `${name} — ${item.qty} шт.`;
    cartList.appendChild(li);
  }

  totalEl.textContent = total;
}
