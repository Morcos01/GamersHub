
function updateUserInfo() {
  let userInfo = document.querySelector("#user_info");
  let links = document.querySelector("#links");
  let userData = document.querySelector("#user");
  let username = localStorage.getItem("username") || sessionStorage.getItem("username");

  if (username) {
    links.style.display = "none";
    userInfo.style.display = "block";
    userData.innerHTML = "Hello, " + username;
  } else {
    links.style.display = "block";
    userInfo.style.display = "none";
  }
}


function updateCartBadge() {
  let badge = document.querySelector(".badge");
  let addeditem = JSON.parse(localStorage.getItem("ProductsInCart")) || [];
  badge.innerHTML = addeditem.length;
  badge.style.display = addeditem.length > 0 ? "block" : "none";
}


document.addEventListener("DOMContentLoaded", () => {
  updateUserInfo();
  updateCartBadge();
});


document.addEventListener("click", (e) => {
  if (e.target && e.target.id === "logout-btn") {
    e.preventDefault();
    localStorage.removeItem("username");
    sessionStorage.removeItem("username");
    window.location.reload(); 
  }
});