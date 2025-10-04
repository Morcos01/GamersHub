// =============== USER AUTH ===============
let userInfo = document.querySelector("#user_info");
let userData = document.querySelector("#user");
let links = document.querySelector("#links");
let username = localStorage.getItem("username") || sessionStorage.getItem("username");

if (username) {
  links.style.display = "none";
  userInfo.style.display = "block";
  userData.innerHTML = "Hello, " + username;
} else {
  window.location = "login.html";
}

// =============== CART ITEMS ===============
let cartItemsContainer = document.querySelector(".cart-items-container");
let totalPriceElement = document.getElementById("total-price");
let ProductsInCart = JSON.parse(localStorage.getItem("ProductsInCart")) || [];

function calculateTotal() {
  return ProductsInCart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0).toFixed(2);
}
function renderCartItems() {
  if (ProductsInCart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="col-12 text-center">
        <p class="lead">No products in cart</p>
        <a href="index.html" class="btn btn-outline-primary">Continue Shopping</a>
      </div>
    `;
    totalPriceElement.textContent = "$0.00";
    return;
  }

  let cartHTML = ProductsInCart.map(item => {
    const quantity = item.quantity || 1;
    const totalItemPrice = (item.price * quantity).toFixed(2);

    return `
      <div class="col-md-6">
        <div class="cart-item-card p-3 border rounded shadow-sm d-flex align-items-start cart-item-cardd">
          <img src="${item.imageUrl}" alt="${item.title}" class="cart-item-img me-3">
          <div class="flex-grow-1 textt">
            <h5 class="mb-1">${item.title}</h5>
            <p class=" mb-1 ">Category: ${item.category}</p>
            <p class="mb-2">Price: $${item.price}</p>
          </div>
          <div class="d-flex ms-2 btnss">
            <button class="qty-btn minus btn btn-sm btn-outline-secondary me-2" data-id="${item.id}">-</button>
            <span class="qty-value p-2  ">${quantity}</span>
            <button class="qty-btn plus btn btn-sm btn-outline-secondary ms-2" data-id="${item.id}">+</button>
          </div>
          <button class=" remove-btn " data-id="${item.id}">Remove from Cart</button>
        </div>
      </div>
    `;
  }).join("");

  cartItemsContainer.innerHTML = cartHTML;
  totalPriceElement.textContent = `$${calculateTotal()}`;
  attachCartEventListeners();
}

function attachCartEventListeners() {
  document.querySelectorAll(".qty-btn.plus").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      changeQuantity(btn.dataset.id, 1);
    });
  });

  document.querySelectorAll(".qty-btn.minus").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      changeQuantity(btn.dataset.id, -1);
    });
  });

  document.querySelectorAll(".remove-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      let id = e.target.getAttribute("data-id");
      ProductsInCart = ProductsInCart.filter(item => item.id != id);
      localStorage.setItem("ProductsInCart", JSON.stringify(ProductsInCart));
      renderCartItems();
    });
  });
}

function changeQuantity(id, change) {
  ProductsInCart = ProductsInCart.map(item => {
    if (item.id == id) {
      item.quantity = (item.quantity || 1) + change;
      if (item.quantity < 1) item.quantity = 1;
    }
    return item;
  });
  localStorage.setItem("ProductsInCart", JSON.stringify(ProductsInCart));
  renderCartItems();
}

// =============== FAVORITE ITEMS ===============
let favoriteItemsContainer = document.querySelector(".favorite-items-container");

function renderFavoriteItems() {
  let favoriteProducts = JSON.parse(localStorage.getItem("favoriteProducts")) || [];

  if (favoriteProducts.length === 0) {
    favoriteItemsContainer.innerHTML = `
      <div class="col-12 text-center">
        <p class="lead">No favorite items yet.</p>
      </div>
    `;
    return;
  }

  let favoritesHTML = favoriteProducts.map(item => {
    return `
      <div class="col-md-3 ">
        <div class="favorite-item-card border rounded shadow-sm text-center  ">
          <img src="${item.imageUrl}" alt="${item.title}" class="img-fluid mb-3 rounded" style="max-height: 180px; min-height: 180px; object-fit: cover; width: 100%; ">
          <h5 class="mb-1">${item.title}</h5>
          <p class=" mb-2">Category: ${item.category}</p>
          <i class="fas fa-heart heart-icon-fav red-heart" data-id="${item.id}"></i>
        </div>
      </div>
    `;
  }).join("");

  favoriteItemsContainer.innerHTML = favoritesHTML;
}

// =============== INIT ===============
document.addEventListener("DOMContentLoaded", () => {
  renderCartItems();
  renderFavoriteItems();
});

document.addEventListener("click", function(e) {
  const heartIcon = e.target.closest(".heart-icon-fav");
  
  if (heartIcon) {
    e.preventDefault();
    const productId = parseInt(heartIcon.dataset.id, 10);
    
    if (productId) {
      let favs = JSON.parse(localStorage.getItem("favoriteProducts")) || [];
      favs = favs.filter(item => item.id !== productId);
      localStorage.setItem("favoriteProducts", JSON.stringify(favs));
      renderFavoriteItems(); 
    }
  }
});