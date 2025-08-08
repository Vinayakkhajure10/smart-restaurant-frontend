let cart = [];
let total = 0;

function addToCart(item, price) {
  cart.push({ item, price });
  total += price;

  document.getElementById("cart-items").textContent = cart.length;
  document.getElementById("cart-total").textContent = total;

  const itemList = cart.map(i => i.item).join(", ");
  document.getElementById("cart-hidden-items").value = itemList;
  document.getElementById("cart-hidden-total").value = total;
}