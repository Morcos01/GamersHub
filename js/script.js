
// localStorage.removeItem("ProductsInCart");

let userInfo = document.querySelector("#user_info")
let userData = document.querySelector("#user")
let links = document.querySelector("#links")
let username = localStorage.getItem("username") || sessionStorage.getItem("username")

if (localStorage.getItem("username")) {
    links.style.display = "none"
    userInfo.style.display = "block"
    userData.innerHTML = "Hello, " + username
}

//--------------products----------
let products1 = [
  { id:1, title:"Razer V2", price:50, category:"Mouse", imageUrl:"Images/mouse.jpg" },
  { id:2, title:"PS5 Joys", price:150, category:"Controllers", imageUrl:"Images/controllers.jpeg" },
  { id:3, title:"Hyperx Cloud", price:80, category:"Headset", imageUrl:"Images/headset011.jpg" },
  { id:4, title:"Razer Airbuds", price:100, category:"Airbuds", imageUrl:"Images/airbuds.jpg" },
  { id:5, title:"Razer Bad", price:10, category:"Mousebad", imageUrl:"Images/mousebad.webp" },
  { id:6, title:"RGB LED Strip", price:25, category:"LED", imageUrl:"Images/ledstrip.jpeg" },
  { id:7, title:"Logitech G PRO", price:120, category:"Keyboard", imageUrl:"Images/keyboard1.avif" },
  { id:8, title:"Smart Watch", price:60, category:"Watch", imageUrl:"Images/smart watch.jpg" },
  { id:9, title:"Marshall III", price:350, category:"Headset", imageUrl:"Images/headset3.jpg" },
]

function drawItems (){
  let y = products1.map((item) => {
    return `
    <div class="col-sm-6 col-md-4">
      <div class="product">
        <img src="${item.imageUrl}" class="img-product" alt="product">
        <div class="text-content">
          <h2>${item.title}</h2>
          <p class="price">Price: $${item.price}</p>
          <p class="category">Category: ${item.category}</p>
        </div>
        <div class="btns-product ">
          <span><i class="fa-solid fa-heart heart-icon"></i></span>
          <span><button class="addtocartbtn" data-id="${item.id}">Add to Cart</button></span>
        </div>
      </div>
    </div>
    `
  }).join("");
  document.querySelector(".products .row").innerHTML = y; 
}
updateHeartIcons();
drawItems (products1);


//--------------SEARCH----------
let searchBox = document.querySelector(".search-box");
let searchType = document.querySelector("#searchtype");
let products = document.querySelectorAll(".product");

function doSearch() {
  let searchValue = searchBox.value.toLowerCase().trim();
  let searchBy = searchType.value;

  products.forEach(product => {
    let name = product.querySelector("h2").textContent.toLowerCase();
    let category = product.querySelector(".category").textContent.toLowerCase();
    let col = product.closest(".col-sm-6.col-md-4");

    if (searchValue === "") {
      col.style.display = "block"; 
    } else if ((searchBy === "name" && name.includes(searchValue)) ||
               (searchBy === "category" && category.includes(searchValue))) {
      col.style.display = "block"; 
    } else {
      col.style.display = "none"; 
    }
  });
}
searchBox.addEventListener("input", doSearch);
searchType.addEventListener("change", doSearch);

//--------------CART----------
let cartproductDiv = document.querySelector(".cart-div");
let badge = document.querySelector(".badge");

let addeditem = localStorage.getItem("ProductsInCart")
  ? JSON.parse(localStorage.getItem("ProductsInCart"))
  : [];

if (addeditem) {
  renderCart();
}

if (localStorage.getItem("username")) {
  function toggleCart(id, btn) {
    let choosenItem = products1.find(item => item.id === id);

    // check if item already in cart
    let inCart = addeditem.find(item => item.id === id);

    if (!inCart) {
      // add to cart
      choosenItem.quantity = 1;
      addeditem = [...addeditem, choosenItem];
      localStorage.setItem("ProductsInCart", JSON.stringify(addeditem));

      // update button
    btn.textContent = "Remove from Cart";
    btn.classList.remove("out-cart");
    btn.classList.add("in-cart");
    } else {
      // remove from cart
      addeditem = addeditem.filter(item => item.id !== id);
      localStorage.setItem("ProductsInCart", JSON.stringify(addeditem));

      // update button
    btn.textContent = "Add to Cart";
    btn.classList.remove("in-cart");
    btn.classList.add("out-cart");
    }

    renderCart();
  }
} else {
  window.location = "login.html";
}

let shoppingcarticon = document.querySelector(".shoping_cart");
let cartproducts = document.querySelector(".cart_products");
shoppingcarticon.addEventListener("click", opencart);

function opencart() {
  if (cartproductDiv.innerHTML != "") {
    cartproducts.style.display =
      cartproducts.style.display == "block" ? "none" : "block";
  }
}

// attach toggle to all buttons
let addToCartBtns = document.querySelectorAll(".addtocartbtn");
addToCartBtns.forEach((btn, index) => {
  let product = products1[index];

  btn.classList.add("cart-btn");

  if (addeditem.find(item => item.id === product.id)) {
    btn.textContent = "Remove from Cart";
    btn.classList.add("in-cart");
    btn.classList.remove("out-cart");
  } else {
    btn.textContent = "Add to Cart";
    btn.classList.add("out-cart");
    btn.classList.remove("in-cart");
  }

  btn.addEventListener("click", () => toggleCart(product.id, btn));
});



function renderCart() {
  cartproductDiv.innerHTML = "";
  addeditem.forEach(item => {
    cartproductDiv.innerHTML += `
      <div class="cart-item">
        <div class="cart-row">
          <h4 class="cart-title">${item.title}</h4>
          <div class="cart-price">
            <span>Price</span>
            <p>$${(item.price * (item.quantity || 1)).toFixed(2)}</p>
          </div>
        </div>
        <div class="cart-quantity">
          <button class="qty-btn minus" data-id="${item.id}">-</button>
          <span class="qty-value">${item.quantity || 1}</span>
          <button class="qty-btn plus" data-id="${item.id}">+</button>
        </div>
      </div>
    `;
  });

  badge.innerHTML = addeditem.length;
  badge.style.display = addeditem.length > 0 ? "block" : "none";


  document.querySelectorAll(".plus").forEach(btn => {
    btn.onclick = (e) => {
      e.stopPropagation();
      changeQuantity(btn.dataset.id, 1);
    };
  });

  document.querySelectorAll(".minus").forEach(btn => {
    btn.onclick = (e) => {
      e.stopPropagation();
      changeQuantity(btn.dataset.id, -1);
    };
  });
}

function changeQuantity(id, change) {
 
  if (change === -1) {
    let item = addeditem.find(item => item.id == id);
    if (item && item.quantity === 1) {
      
      addeditem = addeditem.filter(item => item.id != id);
    } else {
     
      addeditem = addeditem.map(item => {
        if (item.id == id) {
          item.quantity = (item.quantity || 1) + change;
        }
        return item;
      });
    }
  } else {
    
    addeditem = addeditem.map(item => {
      if (item.id == id) {
        item.quantity = (item.quantity || 1) + change;
      }
      return item;
    });
  }

  localStorage.setItem("ProductsInCart", JSON.stringify(addeditem));
  renderCart();
}

// ========== FAVORITES MANAGEMENT ==========
let favoriteProducts = JSON.parse(localStorage.getItem("favoriteProducts")) || [];

function toggleFavorite(productId, heartIcon) {
  let product = products1.find(item => item.id === productId);
  if (!product) return;

  let isFavorite = favoriteProducts.some(item => item.id === productId);

  if (isFavorite) {
    favoriteProducts = favoriteProducts.filter(item => item.id !== productId);
    heartIcon.classList.remove("fa-solid", "red-heart");
    heartIcon.classList.add("fa-solid");
  } else {
    favoriteProducts.push(product);
    heartIcon.classList.remove("fa-solid");
    heartIcon.classList.add("fa-solid", "red-heart");
  }

  localStorage.setItem("favoriteProducts", JSON.stringify(favoriteProducts));
}

document.addEventListener("click", function(e) {
  
  const heartIcon = e.target.closest(".heart-icon");
  
  if (heartIcon) {
    e.preventDefault();
    
    const productCard = heartIcon.closest(".product");
    const addCartBtn = productCard?.querySelector(".addtocartbtn");
    const productId = addCartBtn ? parseInt(addCartBtn.dataset.id, 10) : null;

    if (productId) {
      toggleFavorite(productId, heartIcon);
    }
  }
});

function updateHeartIcons() {
  document.querySelectorAll(".heart-icon").forEach(heartIcon => {
    let productCard = heartIcon.closest(".product");
    let productId = parseInt(productCard.querySelector(".addtocartbtn").dataset.id);
    if (productId) {
      let isFavorite = favoriteProducts.some(item => item.id === productId);
      if (isFavorite) {
        heartIcon.classList.remove("fa-solid");
        heartIcon.classList.add("fa-solid", "red-heart");
      } else {
        heartIcon.classList.remove("fa-solid", "red-heart");
        heartIcon.classList.add("fa-solid");
      }
    }
  });
}

