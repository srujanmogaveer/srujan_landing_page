// ===== Featured Products =====
const featuredProducts = [
  { id: 1, name: "Smartphone", price: 29999, category: "mobiles", brand: "Samsung", sizes: [], rating: 4.6, featured: true, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=500&h=500&q=80" },
  { id: 2, name: "Performance Laptop", price: 59999, category: "laptops", brand: "Dell", sizes: [], rating: 4.7, featured: true, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=500&h=500&q=80" },
  { id: 3, name: "Wireless Headphones", price: 1999, category: "electronics", brand: "Sony", sizes: [], rating: 4.4, featured: true, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&h=500&q=80" },
  { id: 4, name: "Smartwatch", price: 9999, category: "electronics", brand: "Apple", sizes: [], rating: 4.3, featured: true, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&h=500&q=80" },
  { id: 5, name: "Digital Camera", price: 38999, category: "electronics", brand: "Canon", sizes: [], rating: 4.5, featured: true, image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=500&h=500&q=80" },
  { id: 6, name: "Running Shoes", price: 3499, category: "fashion", brand: "Nike", sizes: [6,7,8,9,10], rating: 4.2, featured: true, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&h=500&q=80" },
  { id: 7, name: "Classic Sunglasses", price: 1499, category: "fashion", brand: "Ray-Ban", sizes: [], rating: 4.1, featured: true, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=500&h=500&q=80" },
  { id: 8, name: "Travel Backpack", price: 2299, category: "fashion", brand: "Wildcraft", sizes: [], rating: 4.5, featured: true, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=500&h=500&q=80" },
  { id: 9, name: "Coffee Maker", price: 4599, category: "home", brand: "Philips", sizes: [], rating: 4.3, image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=500&h=500&q=80" },
  { id: 10, name: "Table Lamp", price: 1899, category: "home", brand: "Ikea", sizes: [], rating: 4.0, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=500&h=500&q=80" },
  { id: 11, name: "Skincare Set", price: 2499, category: "beauty", brand: "The Body Shop", sizes: [], rating: 4.6, image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=500&h=500&q=80" },
  { id: 12, name: "Perfume", price: 3299, category: "beauty", brand: "Chanel", sizes: [], rating: 4.4, image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=500&h=500&q=80" },
  { id: 13, name: "Yoga Mat", price: 1299, category: "sports", brand: "Decathlon", sizes: [], rating: 4.3, image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=500&h=500&q=80" },
  { id: 14, name: "Football", price: 999, category: "sports", brand: "Adidas", sizes: [], rating: 4.2, image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=500&h=500&q=80" },
  { id: 15, name: "Fresh Grocery Basket", price: 799, category: "grocery", brand: "Local", sizes: [], rating: 4.7, image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=500&h=500&q=80" },
  { id: 16, name: "Organic Fruit Box", price: 1199, category: "grocery", brand: "Local", sizes: [], rating: 4.5, image: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=500&h=500&q=80" }
];

function loadFeaturedProducts() {
  let container = document.getElementById("featuredProducts");
  if (!container) return;
  container.innerHTML = "";
  featuredProducts.forEach(p => {
    container.innerHTML += `
      <div class="col">
        <div class="card product-card h-100 d-flex flex-column" onclick="window.location.href='product-details.html?id=${p.id}'" style="cursor: pointer; padding: 12px;">
          <div class="product-image-wrap mb-3">
            <img src="${p.image}" class="img-fluid product-image" alt="${p.name}" loading="lazy" width="500" height="500">
            <button class="wishlist-float" data-wishlist-id="${p.id}" aria-label="Toggle ${p.name} in wishlist" title="Add or remove from wishlist" onclick="event.stopPropagation(); addToWishlist(${p.id})"><i class="fa fa-heart"></i></button>
          </div>
          <small class="text-muted text-capitalize">${p.category}</small>
          <div class="product-name">${p.name}</div>
          <div class="product-meta-row">
            <div class="rating"><i class="fa fa-star"></i> ${p.rating}</div>
            <div class="price">₹${p.price.toLocaleString("en-IN")}</div>
          </div>
          <div class="product-actions mt-auto">
            <button class="btn btn-primary btn-sm" onclick="event.stopPropagation(); addToCart(${p.id})"><i class="fa fa-shopping-cart"></i> Add to Cart</button>
            <button class="btn btn-buy-now btn-sm" onclick="event.stopPropagation(); buyNow(${p.id})"><i class="fa fa-bolt"></i> Buy Now</button>
          </div>
        </div>
      </div>
    `;
  });
}

// ===== Cart & Wishlist Counts =====
function updateCounts() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  let cartCount = document.getElementById("cartCount");
  let wishlistCount = document.getElementById("wishlistCount");
  if (cartCount) cartCount.innerText = cart.length;
  if (wishlistCount) wishlistCount.innerText = wishlist.length;
}

// ===== Add to Cart - Show Sidebar =====
function addToCart(id, showSidebar = false) {
  let product = typeof id === "object" ? id : featuredProducts.find(p => p.id === id);
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let existing = cart.find(item => item.id === id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCounts();
  syncWishlistButtons();
  if (window.Swal) {
    Swal.fire({
      icon: "success",
      title: "Added to Cart!",
      text: product.name + " has been added to your cart.",
      timer: 1500,
      showConfirmButton: false
    });
  }
  if (showSidebar) renderCartSidebar();
}

// ===== Add to Wishlist =====
function addToWishlist(id) {
  let product = typeof id === "object" ? id : featuredProducts.find(p => p.id === id);
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  const productId = product.id;
  const existingIndex = wishlist.findIndex(item => item.id === productId);

  if (existingIndex === -1) {
    wishlist.push(product);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    updateCounts();
    syncWishlistButtons();
    if (window.Swal) Swal.fire("Added to Wishlist!", product.name + " saved.", "success");
  } else {
    wishlist.splice(existingIndex, 1);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    updateCounts();
    syncWishlistButtons();
    if (window.Swal) Swal.fire("Removed from Wishlist", product.name + " was removed.", "info");
  }
}

function syncWishlistButtons() {
  const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  const savedIds = new Set(wishlist.map(item => String(item.id)));
  document.querySelectorAll("[data-wishlist-id]").forEach(button => {
    const isSaved = savedIds.has(button.dataset.wishlistId);
    button.classList.toggle("is-saved", isSaved);
    button.setAttribute("aria-pressed", String(isSaved));
  });
}

// ===== Back to Top Button =====
window.addEventListener("scroll", () => {
  let btn = document.getElementById("backToTop");
  if (!btn) return;
  if (window.scrollY > 300) {
    btn.style.display = "block";
  } else {
    btn.style.display = "none";
  }
});

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ===== All Products, Search & Filters =====
function loadProductGrid() {
  const container = document.getElementById("productGrid");
  if (!container) return;

  const search = (document.getElementById("searchProducts")?.value || "").toLowerCase();
  const category = document.getElementById("filterCategory")?.value || "all";
  const priceOrder = document.getElementById("filterPrice")?.value || "all";

  // Rating selected radio
  const ratingSelected = document.querySelector('input[name="filterRating"]:checked')?.value || "all";

  // Selected size (from active size-option)
  const selectedSize = document.querySelector('.size-option.active')?.dataset.size;

  // Price range
  const minPrice = Number(document.getElementById("priceRangeMin")?.value || 0);
  const maxPrice = Number(document.getElementById("priceRangeMax")?.value || 1000000);

  let visibleProducts = featuredProducts.filter(product => {
    if (category !== "all" && product.category !== category) return false;
    if (ratingSelected !== "all" && product.rating < Number(ratingSelected)) return false;
    if (!product.name.toLowerCase().includes(search)) return false;
    if (product.price < minPrice || product.price > maxPrice) return false;
    if (selectedSize) {
      // product.sizes may be empty array meaning not applicable => include
      if (product.sizes && product.sizes.length > 0) {
        // sizes in products can be numeric or string, compare as strings
        const sizesStr = product.sizes.map(s => String(s));
        if (!sizesStr.includes(String(selectedSize))) return false;
      }
    }
    return true;
  });

  if (priceOrder === "low") visibleProducts.sort((a, b) => a.price - b.price);
  if (priceOrder === "high") visibleProducts.sort((a, b) => b.price - a.price);

  // Update heading and URL for selected category
  const headingEl = document.getElementById('productSectionHeading');
  const displayNames = { all: 'All Products', electronics: 'Electronics', fashion: 'Fashion', mobiles: 'Mobiles', laptops: 'Laptops', home: 'Home & Living', grocery: 'Grocery', beauty: 'Beauty', sports: 'Sports' };
  if (headingEl) headingEl.textContent = displayNames[category] || 'All Products';
  // update URL without reloading
  try {
    if (category && category !== 'all') {
      const newUrl = `${location.pathname}?category=${encodeURIComponent(category)}`;
      history.replaceState(null, '', newUrl);
    } else {
      history.replaceState(null, '', location.pathname);
    }
  } catch (e) { /* ignore history errors in older browsers */ }

  container.innerHTML = visibleProducts.map(product => `
    <div class="col">
      <div class="card product-card h-100 d-flex flex-column" onclick="window.location.href='product-details.html?id=${product.id}'" style="cursor: pointer;">
        <div class="product-image-wrap mb-3">
          <img src="${product.image}" class="img-fluid product-image" alt="${product.name}" loading="lazy">
          <button class="wishlist-float" data-wishlist-id="${product.id}" aria-label="Toggle ${product.name} in wishlist" title="Add or remove from wishlist" onclick="event.stopPropagation(); addToWishlist(${product.id})"><i class="fa fa-heart"></i></button>
        </div>
        <small class="text-muted text-capitalize">${product.category}</small>
        <div class="product-name">${product.name}</div>
        <div class="product-meta-row">
          <div class="rating"><i class="fa fa-star"></i> ${product.rating}</div>
          <div class="price">₹${product.price.toLocaleString("en-IN")}</div>
        </div>
        <div class="product-actions mt-auto">
          <button class="btn btn-primary btn-sm" onclick="event.stopPropagation(); addToCart(${product.id})"><i class="fa fa-shopping-cart"></i> Add to Cart</button>
          <button class="btn btn-buy-now btn-sm" onclick="event.stopPropagation(); buyNow(${product.id})"><i class="fa fa-bolt"></i> Buy Now</button>
        </div>
      </div>
    </div>
  `).join("") || '<p class="text-muted">No products match these filters.</p>';
  syncWishlistButtons();
}

// ===== Product Details =====
function loadProductDetails() {
  const nameElement = document.getElementById("productName");
  if (!nameElement) return;

  const requestedId = Number(new URLSearchParams(location.search).get("id"));
  const product = featuredProducts.find(item => item.id === requestedId) || featuredProducts[0];
  const categoryNames = { mobiles: "Mobiles", laptops: "Laptops", electronics: "Electronics", fashion: "Fashion", home: "Home & Living", beauty: "Beauty", sports: "Sports", grocery: "Grocery" };
  const descriptions = {
    mobiles: "A capable smartphone with a sharp display, reliable battery life, and smooth everyday performance.",
    laptops: "A powerful, portable laptop built for productive work, entertainment, and everyday multitasking.",
    electronics: "Reliable modern technology designed to make everyday listening, capturing, and connectivity easier.",
    fashion: "A comfortable, versatile style essential made with everyday use and lasting appeal in mind.",
    home: "A practical home essential combining useful performance with a clean, modern design.",
    beauty: "A carefully selected beauty essential created for an easy and enjoyable daily routine.",
    sports: "Durable sports gear designed to support comfortable practice, training, and active living.",
    grocery: "Fresh, carefully selected grocery essentials packed for quality and convenience."
  };

  document.title = `${product.name} - ShopSphere`;
  nameElement.textContent = product.name;
  document.getElementById("productCategory").textContent = `Category: ${categoryNames[product.category] || product.category}`;
  document.getElementById("productPrice").textContent = `₹${product.price.toLocaleString("en-IN")}`;

  // Calculate discount percentage
  const basePrice = Math.round(product.price * 1.2);
  const discountPercent = Math.round((1 - product.price / basePrice) * 100);
  document.getElementById("productDiscount").textContent = `${discountPercent}% off`;

  document.getElementById("productRating").innerHTML = `
    <span class="rating-stars">
      <i class="fa fa-star"></i><i class="fa fa-star"></i><i class="fa fa-star"></i><i class="fa fa-star"></i><i class="fa fa-star-half-alt"></i>
    </span>
    <span class="rating-count">(${product.rating} ratings & 100+ reviews)</span>
  `;
  document.getElementById("productDescription").textContent = descriptions[product.category];

  // Set main image
  const mainImage = document.getElementById("mainImage");
  mainImage.src = product.image.replace("w=500&h=500", "w=800&h=800");
  mainImage.alt = product.name;

  document.getElementById("productThumbnails").innerHTML = [1, 2, 3].map((item, index) =>
    `<img src="${product.image}" class="img-thumbnail product-thumb" alt="${product.name} view ${item}" data-product-thumb style="cursor: pointer;">`
  ).join("");

  document.querySelectorAll("[data-product-thumb]").forEach(thumb => {
    thumb.addEventListener("click", () => {
      document.querySelectorAll("[data-product-thumb]").forEach(t => t.classList.remove("active"));
      thumb.classList.add("active");
      mainImage.src = product.image.replace("w=500&h=500", "w=800&h=800");
    });
  });
  document.querySelector("[data-product-thumb]")?.classList.add("active");

  document.getElementById("detailAddToCart").onclick = () => addToCart(product.id, true);
  document.getElementById("detailBuyNow").onclick = () => buyNow(product.id);

  document.getElementById("productSpecifications").innerHTML = `
    <li>Category: ${categoryNames[product.category] || product.category}</li>
    <li>Customer rating: ${product.rating}/5</li>
    <li>Quality checked and securely packaged</li>
    <li>Easy returns and trusted payment options</li>
    <li>1 Year manufacturer warranty</li>`;

  const sameCategory = featuredProducts.filter(item => item.category === product.category && item.id !== product.id);
  const otherProducts = featuredProducts.filter(item => item.category !== product.category && item.id !== product.id);
  const related = [...sameCategory, ...otherProducts].slice(0, 4);
  document.getElementById("relatedProducts").innerHTML = `<h4 class="mb-3">Related Products</h4>` +
    (related.length ? related.map(item => `
      <div class="col-sm-6 col-md-3 mb-3">
        <div class="product-card h-100 p-3" onclick="window.location.href='product-details.html?id=${item.id}'" style="cursor: pointer;">
          <img src="${item.image}" class="img-fluid product-image" alt="${item.name}" loading="lazy">
          <h6 class="mt-3">${item.name}</h6>
          <p class="fw-semibold mb-0">₹${item.price.toLocaleString("en-IN")}</p>
        </div>
      </div>
    `).join("") : '<p class="text-muted">More products are coming soon.</p>');
}

// ===== Buy Now Function =====
function buyNow(productId) {
  const product = featuredProducts.find(p => p.id === productId) || productId;
  if (typeof productId !== "object") {
    const prod = featuredProducts.find(p => p.id === productId);
    localStorage.setItem("buyNowItem", JSON.stringify({ ...prod, quantity: 1 }));
  } else {
    localStorage.setItem("buyNowItem", JSON.stringify({ ...productId, quantity: 1 }));
  }
  window.location.href = "checkout.html?direct=buy";
}

// ===== Cart Sidebar =====
function renderCartSidebar() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartBody = document.getElementById("cartSidebarBody");
  const subtotalEl = document.getElementById("cartSidebarSubtotal");
  const sidebar = document.getElementById("cartSidebar");

  if (!cartBody) return;

  cartBody.innerHTML = "";
  let subtotal = 0;

  if (cart.length === 0) {
    cartBody.innerHTML = '<p class="text-center text-muted my-4">Your cart is empty</p>';
    if (subtotalEl) subtotalEl.textContent = "₹0";
    return;
  }

  cart.forEach((item, index) => {
    const total = item.price * item.quantity;
    subtotal += total;

    cartBody.innerHTML += `
      <div class="cart-item">
        <img src="${item.image}" class="cart-item-image" alt="${item.name}">
        <div class="cart-item-details">
          <h6 class="mb-1">${item.name}</h6>
          <p class="mb-1 fw-semibold">₹${item.price.toLocaleString("en-IN")}</p>
          <div class="cart-item-controls">
            <button class="btn btn-sm btn-outline-secondary" onclick="updateCartQuantity(${index}, -1)"><i class="fa fa-minus"></i></button>
            <span>${item.quantity}</span>
            <button class="btn btn-sm btn-outline-secondary" onclick="updateCartQuantity(${index}, 1)"><i class="fa fa-plus"></i></button>
            <button class="btn btn-sm btn-outline-danger" onclick="removeCartItem(${index})"><i class="fa fa-trash"></i></button>
          </div>
        </div>
      </div>
    `;
  });

  if (subtotalEl) subtotalEl.textContent = `₹${subtotal.toLocaleString("en-IN")}`;
}

function updateCartQuantity(index, change) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart[index].quantity += change;
  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCounts();
  renderCartSidebar();
}

function removeCartItem(index) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCounts();
  renderCartSidebar();
  if (window.Swal) {
    Swal.fire({
      icon: "info",
      title: "Item Removed",
      timer: 1200,
      showConfirmButton: false
    });
  }
}

function toggleCartSidebar() {
  const sidebar = document.getElementById("cartSidebar");
  const backdrop = document.getElementById("cartBackdrop");
  if (sidebar && backdrop) {
    sidebar.classList.toggle("show");
    backdrop.style.display = sidebar.classList.contains("show") ? "block" : "none";
  }
}

// ===== Init =====
document.addEventListener("DOMContentLoaded", () => {
  const categorySelect = document.getElementById("filterCategory");
  const requestedCategory = new URLSearchParams(location.search).get("category")?.toLowerCase();
  if (categorySelect && requestedCategory) {
    categorySelect.value = requestedCategory === "home living" ? "home" : requestedCategory;
  }

  loadFeaturedProducts();
  loadProductGrid();
  loadProductDetails();
  updateCounts();
  syncWishlistButtons();

  // Cart sidebar toggle
  document.getElementById("cartSidebarToggle")?.addEventListener("click", (e) => {
    e.preventDefault();
    renderCartSidebar();
    toggleCartSidebar();
  });
  document.getElementById("closeCartSidebar")?.addEventListener("click", toggleCartSidebar);
  document.getElementById("cartBackdrop")?.addEventListener("click", toggleCartSidebar);

  // Variant selector
  document.querySelectorAll(".variant-option").forEach(option => {
    option.addEventListener("click", function() {
      this.parentElement.querySelectorAll(".variant-option").forEach(opt => opt.classList.remove("active"));
      this.classList.add("active");
    });
  });

  // PIN code check
  document.getElementById("checkPin")?.addEventListener("click", function() {
    const pin = document.getElementById("pinCode").value;
    if (pin.length === 6 && !isNaN(pin)) {
      document.getElementById("deliveryDate").style.display = "block";
    } else {
      if (window.Swal) {
        Swal.fire("Invalid PIN", "Please enter a valid 6-digit PIN code", "warning");
      }
    }
  });

  // Review form
  document.getElementById("reviewForm")?.addEventListener("submit", function(e) {
    e.preventDefault();
    const reviewText = document.getElementById("reviewText").value;
    if (window.Swal) {
      Swal.fire({
        icon: "success",
        title: "Review Submitted!",
        text: "Thank you for your feedback",
        timer: 1500,
        showConfirmButton: false
      });
    }
    this.reset();
  });

  ["filterCategory", "filterPrice", "filterRating"].forEach(id => {
    document.getElementById(id)?.addEventListener("change", loadProductGrid);
  });
  document.getElementById("searchProducts")?.addEventListener("input", loadProductGrid);
  // Rating radios
  document.querySelectorAll('input[name="filterRating"]').forEach(r => r.addEventListener('change', loadProductGrid));

  // Size option clicks
  document.querySelectorAll('.size-option').forEach(option => {
    option.addEventListener('click', function() {
      document.querySelectorAll('.size-option').forEach(s => s.classList.remove('active'));
      this.classList.add('active');
      loadProductGrid();
    });
  });

  // Price range inputs
  const priceMinEl = document.getElementById('priceRangeMin');
  const priceMaxEl = document.getElementById('priceRangeMax');
  const minPriceValue = document.getElementById('minPriceValue');
  const maxPriceValue = document.getElementById('maxPriceValue');
  if (priceMinEl && priceMaxEl && minPriceValue && maxPriceValue) {
    const updatePriceDisplays = () => {
      if (Number(priceMinEl.value) > Number(priceMaxEl.value)) {
        // keep them consistent
        priceMaxEl.value = priceMinEl.value;
      }
      minPriceValue.textContent = Number(priceMinEl.value).toLocaleString('en-IN');
      maxPriceValue.textContent = Number(priceMaxEl.value).toLocaleString('en-IN');
    };
    priceMinEl.addEventListener('input', () => { updatePriceDisplays(); loadProductGrid(); });
    priceMaxEl.addEventListener('input', () => { updatePriceDisplays(); loadProductGrid(); });
    updatePriceDisplays();
  }

  // Clear filters
  document.getElementById('clearFilters')?.addEventListener('click', () => {
    const cat = document.getElementById('filterCategory');
    if (cat) cat.value = 'all';
    document.querySelectorAll('input[name="filterRating"]').forEach(r => r.checked = false);
    if (priceMinEl && priceMaxEl && minPriceValue && maxPriceValue) {
      priceMinEl.value = priceMinEl.min || 0;
      priceMaxEl.value = priceMaxEl.max || 100000;
      minPriceValue.textContent = Number(priceMinEl.value).toLocaleString('en-IN');
      maxPriceValue.textContent = Number(priceMaxEl.value).toLocaleString('en-IN');
    }
    document.querySelectorAll('.size-option').forEach(s => s.classList.remove('active'));
    loadProductGrid();
  });

  document.getElementById("searchBar")?.addEventListener("input", event => {
    const search = event.target.value.toLowerCase();
    document.querySelectorAll("#featuredProducts .product-card").forEach(card => {
      card.parentElement.style.display = card.innerText.toLowerCase().includes(search) ? "" : "none";
    });
  });
  document.querySelectorAll("form").forEach(form => {
    if (form.querySelector("#searchBar, #searchProducts")) form.addEventListener("submit", event => event.preventDefault());
  });
});
