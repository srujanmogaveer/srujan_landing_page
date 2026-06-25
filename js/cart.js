let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderCart() {
  let cartItems = document.getElementById("cartItems");
  cartItems.innerHTML = "";
  let subtotal = 0;

  if (cart.length === 0) {
    cartItems.innerHTML = '<tr><td colspan="5" class="text-center text-muted py-4">Your cart is empty</td></tr>';
    document.getElementById("subtotal").innerText = "0";
    document.getElementById("gst").innerText = "0";
    document.getElementById("delivery").innerText = "0";
    document.getElementById("grandTotal").innerText = "0";
    document.getElementById("cartCount").innerText = 0;
    return;
  }

  cart.forEach((item, index) => {
    let total = item.price * item.quantity;
    subtotal += total;

    cartItems.innerHTML += `
      <tr>
        <td>
          <div class="d-flex align-items-center">
            <img src="${item.image}" alt="${item.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 8px; margin-right: 10px;">
            <span>${item.name}</span>
          </div>
        </td>
        <td>₹${item.price.toLocaleString("en-IN")}</td>
        <td>
          <div class="d-flex align-items-center">
            <button class="btn btn-sm btn-outline-secondary" onclick="updateQuantity(${index}, -1)"><i class="fa fa-minus"></i></button>
            <span class="mx-2">${item.quantity}</span>
            <button class="btn btn-sm btn-outline-secondary" onclick="updateQuantity(${index}, 1)"><i class="fa fa-plus"></i></button>
          </div>
        </td>
        <td>₹${total.toLocaleString("en-IN")}</td>
        <td><button class="btn btn-danger btn-sm" onclick="removeItem(${index})"><i class="fa fa-trash"></i></button></td>
      </tr>
    `;
  });

  let gst = subtotal * 0.18;
  let delivery = cart.length > 0 ? 50 : 0;
  let grandTotal = subtotal + gst + delivery;

  document.getElementById("subtotal").innerText = subtotal.toFixed(2);
  document.getElementById("gst").innerText = gst.toFixed(2);
  document.getElementById("delivery").innerText = delivery.toFixed(2);
  document.getElementById("grandTotal").innerText = grandTotal.toFixed(2);

  localStorage.setItem("cart", JSON.stringify(cart));
  document.getElementById("cartCount").innerText = cart.length;
}

function updateQuantity(index, change) {
  cart[index].quantity += change;
  if (cart[index].quantity <= 0) {
    removeItem(index);
    return;
  }
  renderCart();
}

function removeItem(index) {
  const itemName = cart[index].name;
  cart.splice(index, 1);
  renderCart();
  if (window.Swal) {
    Swal.fire({
      icon: "info",
      title: "Item Removed",
      text: itemName + " was removed from your cart.",
      timer: 1500,
      showConfirmButton: false
    });
  }
}

renderCart();