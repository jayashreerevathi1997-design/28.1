// ============================================================
// 28.js – All 10 UI Tasks JavaScript
// ============================================================

// ===== SECTION NAVIGATION =====
document.querySelectorAll("#taskNav .nav-link").forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    // hide all sections
    document.querySelectorAll("section").forEach((s) => s.classList.remove("active"));
    // remove active from nav links
    document.querySelectorAll("#taskNav .nav-link").forEach((l) => l.classList.remove("active"));
    // show target section
    const target = this.getAttribute("data-target");
    document.getElementById(target).classList.add("active");
    this.classList.add("active");
  });
});

// ============================================================
// TASK 1 – Registration Form with Client-Side Validation
// ============================================================
document.getElementById("registerForm").addEventListener("submit", function (e) {
  e.preventDefault();
  let valid = true;
  const name = document.getElementById("regName");
  const email = document.getElementById("regEmail");
  const phone = document.getElementById("regPhone");
  const pass = document.getElementById("regPass");
  const confirm = document.getElementById("regConfirm");

  // Reset
  [name, email, phone, pass, confirm].forEach((el) => {
    el.classList.remove("is-invalid", "is-valid");
  });

  // Name
  if (name.value.trim().length < 3) {
    name.classList.add("is-invalid");
    valid = false;
  } else {
    name.classList.add("is-valid");
  }

  // Email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.value.trim())) {
    email.classList.add("is-invalid");
    valid = false;
  } else {
    email.classList.add("is-valid");
  }

  // Phone
  const phoneRegex = /^\d{10}$/;
  if (!phoneRegex.test(phone.value.trim())) {
    phone.classList.add("is-invalid");
    valid = false;
  } else {
    phone.classList.add("is-valid");
  }

  // Password
  if (pass.value.length < 6) {
    pass.classList.add("is-invalid");
    valid = false;
  } else {
    pass.classList.add("is-valid");
  }

  // Confirm Password
  if (confirm.value !== pass.value || confirm.value === "") {
    confirm.classList.add("is-invalid");
    valid = false;
  } else {
    confirm.classList.add("is-valid");
  }

  if (valid) {
    showNotification("success", "Registration successful!");
    this.reset();
    [name, email, phone, pass, confirm].forEach((el) => el.classList.remove("is-valid"));
  }
});

// ============================================================
// TASK 2 – Login Page with Show/Hide Password & Validation
// ============================================================
document.getElementById("togglePass").addEventListener("click", function () {
  const passInput = document.getElementById("loginPass");
  const icon = this.querySelector("i");
  if (passInput.type === "password") {
    passInput.type = "text";
    icon.classList.replace("bi-eye", "bi-eye-slash");
  } else {
    passInput.type = "password";
    icon.classList.replace("bi-eye-slash", "bi-eye");
  }
});

document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();
  let valid = true;
  const email = document.getElementById("loginEmail");
  const pass = document.getElementById("loginPass");
  const passError = document.getElementById("loginPassError");

  email.classList.remove("is-invalid", "is-valid");
  pass.classList.remove("is-invalid", "is-valid");
  passError.style.display = "none";

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.value.trim())) {
    email.classList.add("is-invalid");
    valid = false;
  } else {
    email.classList.add("is-valid");
  }

  if (pass.value.length < 6) {
    pass.classList.add("is-invalid");
    passError.textContent = "Password must be at least 6 characters.";
    passError.style.display = "block";
    valid = false;
  } else {
    pass.classList.add("is-valid");
  }

  if (valid) {
    showNotification("success", "Login successful!");
    this.reset();
    [email, pass].forEach((el) => el.classList.remove("is-valid"));
  }
});

// ============================================================
// TASK 3 – Responsive Product Listing Page (Bootstrap Cards)
// ============================================================
const products = [
  { id: 1, name: "Wireless Headphones", price: 59.99, category: "Electronics", img: "https://via.placeholder.com/300x200?text=Headphones" },
  { id: 2, name: "Running Shoes", price: 89.99, category: "Footwear", img: "https://via.placeholder.com/300x200?text=Shoes" },
  { id: 3, name: "Backpack", price: 39.99, category: "Accessories", img: "https://via.placeholder.com/300x200?text=Backpack" },
  { id: 4, name: "Smart Watch", price: 199.99, category: "Electronics", img: "https://via.placeholder.com/300x200?text=Watch" },
  { id: 5, name: "Sunglasses", price: 29.99, category: "Accessories", img: "https://via.placeholder.com/300x200?text=Sunglasses" },
  { id: 6, name: "Laptop Stand", price: 45.99, category: "Electronics", img: "https://via.placeholder.com/300x200?text=Stand" },
  { id: 7, name: "Water Bottle", price: 14.99, category: "Accessories", img: "https://via.placeholder.com/300x200?text=Bottle" },
  { id: 8, name: "Sneakers", price: 74.99, category: "Footwear", img: "https://via.placeholder.com/300x200?text=Sneakers" },
];

function renderProducts(containerId, list) {
  const container = document.getElementById(containerId);
  container.innerHTML = list
    .map(
      (p) => `
    <div class="col-sm-6 col-md-4 col-lg-3">
      <div class="card h-100 shadow-sm">
        <img src="${p.img}" class="card-img-top" alt="${p.name}" />
        <div class="card-body">
          <h5 class="card-title">${p.name}</h5>
          <span class="badge bg-secondary mb-2">${p.category}</span>
          <p class="card-text fw-bold text-primary">$${p.price.toFixed(2)}</p>
          <button class="btn btn-outline-primary btn-sm w-100">Add to Cart</button>
        </div>
      </div>
    </div>`
    )
    .join("");
}
renderProducts("productList", products);

// ============================================================
// TASK 4 – Dynamic Navbar that Changes Style on Scroll
// ============================================================
window.addEventListener("scroll", function () {
  const nav = document.getElementById("mainNav");
  if (window.scrollY > 50) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});

// ============================================================
// TASK 5 – Modal-Based Contact Form with Validation
// ============================================================
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  let valid = true;
  const name = document.getElementById("contactName");
  const email = document.getElementById("contactEmail");
  const msg = document.getElementById("contactMsg");

  [name, email, msg].forEach((el) => el.classList.remove("is-invalid", "is-valid"));

  if (name.value.trim().length < 2) {
    name.classList.add("is-invalid");
    valid = false;
  } else {
    name.classList.add("is-valid");
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.value.trim())) {
    email.classList.add("is-invalid");
    valid = false;
  } else {
    email.classList.add("is-valid");
  }

  if (msg.value.trim().length < 5) {
    msg.classList.add("is-invalid");
    valid = false;
  } else {
    msg.classList.add("is-valid");
  }

  if (valid) {
    showNotification("success", "Message sent successfully!");
    const modal = bootstrap.Modal.getInstance(document.getElementById("contactModal"));
    modal.hide();
    this.reset();
    [name, email, msg].forEach((el) => el.classList.remove("is-valid"));
  }
});

// ============================================================
// TASK 6 – Multi-Step Form with Progress Bar
// ============================================================
let currentStep = 1;
const totalSteps = 3;

function showStep(step) {
  document.querySelectorAll(".step").forEach((s) => s.classList.remove("active-step"));
  document.querySelector(`.step[data-step="${step}"]`).classList.add("active-step");
  const percent = Math.round((step / totalSteps) * 100);
  const bar = document.getElementById("progressBar");
  bar.style.width = percent + "%";
  bar.textContent = `Step ${step} of ${totalSteps}`;
  currentStep = step;
}

function nextStep(current) {
  // Validate current step inputs
  const stepEl = document.querySelector(`.step[data-step="${current}"]`);
  const inputs = stepEl.querySelectorAll("input[required]");
  let valid = true;
  inputs.forEach((inp) => {
    inp.classList.remove("is-invalid");
    if (inp.value.trim() === "") {
      inp.classList.add("is-invalid");
      valid = false;
    }
  });
  if (!valid) return;

  if (current === 2) {
    // Show summary in step 3
    document.getElementById("msSummary").innerHTML = `
      <strong>Name:</strong> ${document.getElementById("msName").value}<br/>
      <strong>Email:</strong> ${document.getElementById("msEmail").value}<br/>
      <strong>Address:</strong> ${document.getElementById("msAddress").value}<br/>
      <strong>City:</strong> ${document.getElementById("msCity").value}
    `;
  }
  showStep(current + 1);
}

function prevStep(current) {
  showStep(current - 1);
}

document.getElementById("multiStepForm").addEventListener("submit", function (e) {
  e.preventDefault();
  showNotification("success", "Multi-step form submitted!");
  this.reset();
  showStep(1);
});

// ============================================================
// TASK 7 – Dashboard Layout (handled entirely in HTML/CSS)
// ============================================================
// The dashboard layout is built with Bootstrap Grid in the HTML.

// ============================================================
// TASK 8 – Responsive Table with Sorting
// ============================================================
document.querySelectorAll(".sortable").forEach((header) => {
  let ascending = true;
  header.addEventListener("click", function () {
    const colIndex = parseInt(this.getAttribute("data-col"));
    const table = document.getElementById("sortableTable");
    const tbody = table.querySelector("tbody");
    const rows = Array.from(tbody.querySelectorAll("tr"));

    rows.sort((a, b) => {
      let valA = a.cells[colIndex].textContent.trim();
      let valB = b.cells[colIndex].textContent.trim();

      // Check if numeric
      if (!isNaN(valA) && !isNaN(valB)) {
        valA = parseFloat(valA);
        valB = parseFloat(valB);
      }

      if (valA < valB) return ascending ? -1 : 1;
      if (valA > valB) return ascending ? 1 : -1;
      return 0;
    });

    rows.forEach((row) => tbody.appendChild(row));
    ascending = !ascending;
  });
});

// ============================================================
// TASK 9 – Search Filter for Product Cards (Real-Time)
// ============================================================
renderProducts("filterProducts", products);

document.getElementById("searchInput").addEventListener("input", function () {
  const query = this.value.toLowerCase();
  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query)
  );
  renderProducts("filterProducts", filtered);
});

// ============================================================
// TASK 10 – Custom Alert / Notification System
// ============================================================
function showNotification(type, message) {
  const container = document.getElementById("notification-container");
  const alert = document.createElement("div");
  alert.className = `custom-alert ${type}`;
  alert.innerHTML = `
    <span>${message}</span>
    <button class="close-btn" onclick="this.parentElement.remove()">&times;</button>
  `;
  container.appendChild(alert);

  // Auto-remove after 3 seconds
  setTimeout(() => {
    if (alert.parentElement) {
      alert.style.opacity = "0";
      alert.style.transform = "translateX(100%)";
      alert.style.transition = "all 0.3s ease";
      setTimeout(() => alert.remove(), 300);
    }
  }, 3000);
}
