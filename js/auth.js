function toggleRegPassword() {
  let passwordField = document.getElementById("regPassword");
  let icon = document.getElementById("regToggleIcon");
  if (passwordField.type === "password") {
    passwordField.type = "text";
    icon.classList.remove("fa-eye");
    icon.classList.add("fa-eye-slash");
  } else {
    passwordField.type = "password";
    icon.classList.remove("fa-eye-slash");
    icon.classList.add("fa-eye");
  }
}

// Password strength checker
document.getElementById("regPassword")?.addEventListener("input", function() {
  let strengthText = "";
  let val = this.value;
  if (val.length < 6) strengthText = "Weak";
  else if (/[A-Z]/.test(val) && /[0-9]/.test(val) && /[^A-Za-z0-9]/.test(val)) strengthText = "Strong";
  else strengthText = "Medium";
  document.getElementById("passwordStrength").innerText = "Strength: " + strengthText;
});

// Keep the phone field numeric and limited to 10 digits.
document.getElementById("regPhone")?.addEventListener("input", function() {
  this.value = this.value.replace(/\D/g, "").slice(0, 10);
});

document.getElementById("registerForm")?.addEventListener("submit", function(e) {
  e.preventDefault();
  let name = document.getElementById("regName").value;
  let phone = document.getElementById("regPhone").value;
  let email = document.getElementById("regEmail").value;
  let password = document.getElementById("regPassword").value;

  if(!/^[a-zA-Z ]+$/.test(name)) {
    Swal.fire("Invalid Name", "Name should contain only alphabets.", "error");
    return;
  }
  if(!/^[0-9]{10}$/.test(phone)) {
    Swal.fire("Invalid Phone", "Phone should be 10 digits.", "error");
    return;
  }
  if(!/^[^@]+@[^@]+\.[^@]+$/.test(email)) {
    Swal.fire("Invalid Email", "Please enter a valid email address.", "error");
    return;
  }
  if(password.length < 6) {
    Swal.fire("Weak Password", "Password must be at least 6 characters.", "error");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];
  users.push({name, phone, email, password});
  localStorage.setItem("users", JSON.stringify(users));

  Swal.fire("Registration Successful!", "You can now login to ShopSphere.", "success")
    .then(() => {
      window.location.href = "login.html";
    });
});

function togglePassword() {
  let passwordField = document.getElementById("loginPassword");
  let icon = document.getElementById("toggleIcon");
  if (passwordField.type === "password") {
    passwordField.type = "text";
    icon.classList.remove("fa-eye");
    icon.classList.add("fa-eye-slash");
  } else {
    passwordField.type = "password";
    icon.classList.remove("fa-eye-slash");
    icon.classList.add("fa-eye");
  }
}

document.getElementById("loginForm")?.addEventListener("submit", function(e) {
  e.preventDefault();
  let email = document.getElementById("loginEmail").value;
  let password = document.getElementById("loginPassword").value;

  if (!/^[^@]+@[^@]+\.[^@]+$/.test(email)) {
    Swal.fire("Invalid Email", "Please enter a valid email address.", "error");
    return;
  }

  if (password.length < 6) {
    Swal.fire("Weak Password", "Password must be at least 6 characters.", "error");
    return;
  }

  // Simulated login check
  let users = JSON.parse(localStorage.getItem("users")) || [];
  let user = users.find(u => u.email === email && u.password === password);

  if (user) {
    Swal.fire("Login Successful!", "Welcome back to ShopSphere.", "success")
      .then(() => {
        localStorage.setItem("loggedInUser", JSON.stringify(user));
        window.location.href = "profile.html";
      });
  } else {
    Swal.fire("Login Failed", "Incorrect email or password.", "error");
  }
});
function loadProfile() {
  let user = JSON.parse(localStorage.getItem("loggedInUser"));
  if (!user) {
    Swal.fire("Not Logged In", "Please login to access your profile.", "warning")
      .then(() => window.location.href = "login.html");
    return;
  }

  document.getElementById("userName").innerText = user.name;
  document.getElementById("userEmail").innerText = user.email;
  document.getElementById("userPhone").innerText = user.phone;
  document.getElementById("userEmailHeader").innerText = user.email;

  let first = user.name.split(' ')[0] || 'User';
  document.getElementById("profileTitle").innerText = `Hello, ${first}!`;

  // Example: Load order history
  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  let orderHistory = document.getElementById("orderHistory");
  orders.forEach(order => {
    orderHistory.innerHTML += `<li class="list-group-item d-flex justify-content-between align-items-center">
      <span><i class="fa fa-box me-2 text-muted"></i>${order.date}</span>
      <span class="badge bg-primary rounded-pill">₹${order.total}</span>
    </li>`;
  });

  // Example: Load wishlist
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  let profileWishlist = document.getElementById("profileWishlist");
  wishlist.forEach(item => {
    profileWishlist.innerHTML += `<li class="list-group-item d-flex justify-content-between align-items-center">
      <span><i class="fa fa-heart me-2 text-danger"></i>${item.name}</span>
      <span class="badge bg-success rounded-pill">₹${item.price}</span>
    </li>`;
  });

  // Example: Load saved addresses
  let addresses = JSON.parse(localStorage.getItem("addresses")) || [];
  let savedAddresses = document.getElementById("savedAddresses");
  addresses.forEach(addr => {
    savedAddresses.innerHTML += `<li class="list-group-item"><i class="fa fa-map-marker-alt me-2 text-primary"></i>${addr}</li>`;
  });
}

function logout() {
  localStorage.removeItem("loggedInUser");
  Swal.fire("Logged Out", "You have been logged out successfully.", "success")
    .then(() => window.location.href = "index.html");
}

if (document.getElementById("userName")) loadProfile();
