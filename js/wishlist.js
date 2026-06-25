let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

function renderWishlist() {
  let wishlistItems = document.getElementById("wishlistItems");
  wishlistItems.innerHTML = "";

  if (wishlist.length === 0) {
    wishlistItems.innerHTML = '<p class="text-center text-muted my-5">Your wishlist is empty</p>';
    document.getElementById("wishlistCount").innerText = 0;
    return;
  }

  wishlist.forEach((item, index) => {
    wishlistItems.innerHTML += `
      <div class="col-md-4 col-sm-6 mb-4">
        <div class="card product-card h-100 p-3">
          <img src="${item.image}" class="img-fluid mb-3" alt="${item.name}">
          <h5>${item.name}</h5>
          <p class="fw-semibold">₹${item.price.toLocaleString("en-IN")}</p>
          <div class="d-flex justify-content-between">
            <button class="btn btn-primary btn-sm" onclick="moveToCart(${index})">
              <i class="fa fa-shopping-cart"></i> Move to Cart
            </button>
            <button class="btn btn-danger btn-sm" onclick="removeWishlist(${index})">
              <i class="fa fa-trash"></i> Remove
            </button>
          </div>
        </div>
      </div>
    `;
  });

  localStorage.setItem("wishlist", JSON.stringify(wishlist));
  document.getElementById("wishlistCount").innerText = wishlist.length;
}

function removeWishlist(index) {
  const itemName = wishlist[index].name;
  wishlist.splice(index, 1);
  renderWishlist();
  if (window.Swal) {
    Swal.fire({
      icon: "info",
      title: "Removed from Wishlist",
      text: itemName + " was removed.",
      timer: 1500,
      showConfirmButton: false
    });
  }
}

function moveToCart(index) {
  let item = wishlist[index];
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({...item, quantity: 1});
  localStorage.setItem("cart", JSON.stringify(cart));
  wishlist.splice(index, 1);
  renderWishlist();
  const cartCount = document.getElementById("cartCount");
  if (cartCount) cartCount.innerText = cart.length;
  if (window.Swal) {
    Swal.fire({
      icon: "success",
      title: "Moved to Cart!",
      text: item.name + " added to your cart.",
      timer: 1500,
      showConfirmButton: false
    });
  }
}

renderWishlist();
