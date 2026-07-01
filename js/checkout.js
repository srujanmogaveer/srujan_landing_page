let cart = JSON.parse(localStorage.getItem("cart")) || [];
let buyNowItem = JSON.parse(localStorage.getItem("buyNowItem")) || null;
let isDirectBuy = new URLSearchParams(location.search).get("direct") === "buy";

// Redirect if no items
if (!isDirectBuy && cart.length === 0 && !buyNowItem) {
  if (window.Swal) {
    Swal.fire({
      icon: "warning",
      title: "Empty Cart",
      text: "Please add items to your cart before proceeding to checkout.",
      confirmButtonText: "Shop Now"
    }).then(() => {
      window.location.href = "products.html";
    });
  } else {
    window.location.href = "products.html";
  }
}

// Keep the checkout phone field numeric and limited to 10 digits.
document.getElementById("customerPhone")?.addEventListener("input", function() {
  this.value = this.value.replace(/\D/g, "").slice(0, 10);
});

function renderOrderSummary() {
  let summary = document.getElementById("orderSummary");
  summary.innerHTML = "";
  let itemsToRender = isDirectBuy && buyNowItem ? [buyNowItem] : cart;
  let subtotal = 0;

  if (itemsToRender.length === 0) {
    summary.innerHTML = '<li class="list-group-item text-center text-muted">No items in cart</li>';
  } else {
    itemsToRender.forEach(item => {
      let total = item.price * item.quantity;
      subtotal += total;
      summary.innerHTML += `
        <li class="list-group-item d-flex justify-content-between align-items-start">
          <div class="d-flex align-items-center">
            <img src="${item.image}" alt="${item.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 8px; margin-right: 10px;">
            <div>
              <strong>${item.name}</strong>
              <div class="text-muted small">Qty: ${item.quantity}</div>
            </div>
          </div>
          <span>₹${total.toLocaleString("en-IN")}</span>
        </li>
      `;
    });
  }

  let gst = subtotal * 0.18;
  let delivery = subtotal > 0 ? 50 : 0;
  let grandTotal = subtotal + gst + delivery;
  let discount = subtotal > 0 ? subtotal * 0.2 : 0;

  document.getElementById("subtotal").innerText = subtotal.toLocaleString("en-IN");
  document.getElementById("gst").innerText = gst.toLocaleString("en-IN");
  document.getElementById("delivery").innerText = delivery.toLocaleString("en-IN");
  document.getElementById("grandTotal").innerText = grandTotal.toLocaleString("en-IN");

  // Update discount display
  const discountEl = document.getElementById("discountRow");
  if (discountEl) {
    discountEl.innerHTML = `<span>Discount (20%):</span> <span class="text-success">-₹${discount.toLocaleString("en-IN")}</span>`;
  }
}

document.getElementById("checkoutForm")?.addEventListener("submit", function(e) {
  e.preventDefault();
  let name = document.getElementById("customerName").value;
  let phone = document.getElementById("customerPhone").value;
  let email = document.getElementById("customerEmail").value;
  let address = document.getElementById("customerAddress").value;

  if(!/^[a-zA-Z ]+$/.test(name)) {
    if (window.Swal) {
      Swal.fire("Invalid Name", "Name should contain only alphabets", "error");
    }
    return;
  }
  if(!/^[0-9]{10}$/.test(phone)) {
    if (window.Swal) {
      Swal.fire("Invalid Phone", "Phone should be 10 digits", "error");
    }
    return;
  }
  if(!/^[^@]+@[^@]+\.[^@]+$/.test(email)) {
    if (window.Swal) {
      Swal.fire("Invalid Email", "Please enter a valid email", "error");
    }
    return;
  }

  // Clear cart and buyNowItem
  localStorage.removeItem("cart");
  localStorage.removeItem("buyNowItem");

  if (window.Swal) {
    Swal.fire({
      icon: "success",
      title: "Order Placed Successfully!",
      html: `
        <div class="text-start">
          <p><strong>Order ID:</strong> #ORD${Date.now().toString().slice(-6)}</p>
          <p><strong>Estimated Delivery:</strong> 3-5 business days</p>
        </div>
      `,
      showCancelButton: false,
      confirmButtonText: "Continue Shopping"
    }).then(() => {
      window.location.href = "order-success.html";
    });
  } else {
    window.location.href = "order-success.html";
  }
});

renderOrderSummary();