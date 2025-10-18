// ========== WISHLIST SYSTEM (Fixed & Enhanced) ==========

// Get wishlist from localStorage
function getWishlist() {
  return JSON.parse(localStorage.getItem("wishlist")) || [];
}

// Save wishlist to localStorage
function saveWishlist(wishlist) {
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
}

// Toggle wishlist (add/remove)
function toggleWishlist(name, image, price, meta) {
  let wishlist = getWishlist();
  const exists = wishlist.find(item => item.name === name);

  if (exists) {
    wishlist = wishlist.filter(item => item.name !== name);
    alert("❌ Removed from Wishlist");
  } else {
    wishlist.push({ name, image, price, meta });
    alert("❤️ Added to Wishlist");
  }

  saveWishlist(wishlist);
  updateWishlistButtons();
  if (window.location.pathname.includes("wishlist.html")) {
    loadWishlist(); // Make sure list refreshes after toggles on the wishlist page
  }
}

// Update button states on all pages
function updateWishlistButtons() {
  const wishlist = getWishlist();

  document.querySelectorAll("[data-wishlist]").forEach(btn => {
    const name = btn.getAttribute("data-name");
    const isInWishlist = wishlist.some(item => item.name === name);

    if (isInWishlist) {
      btn.classList.add("active");
      btn.innerHTML = "💔 Remove from Wishlist";
    } else {
      btn.classList.remove("active");
      btn.innerHTML = "❤️ Add to Wishlist";
    }
  });
}

// Load wishlist items on wishlist.html
function loadWishlist() {
  const wishlistContainer = document.getElementById("wishlist");
  const emptyMessage = document.getElementById("empty-message");
  const wishlist = getWishlist();

  if (!wishlistContainer) return; // Exit if not on wishlist page

  if (wishlist.length === 0) {
    emptyMessage.style.display = "block";
    wishlistContainer.innerHTML = "";
    return;
  }

  emptyMessage.style.display = "none";
  wishlistContainer.innerHTML = "";

  wishlist.forEach(item => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="card-body">
        <h4>${item.name}</h4>
        <p class="meta">${item.meta}</p>
        <p class="price">${item.price}</p>
        <button class="btn-remove" data-remove="${item.name}">Remove</button>
      </div>
    `;
    wishlistContainer.appendChild(card);
  });

  // Delegate removal to the container for reliability
  wishlistContainer.addEventListener("click", function(e) {
    if (e.target && e.target.classList.contains("btn-remove")) {
      const name = e.target.getAttribute("data-remove");
      removeFromWishlist(name);
    }
  });
}

// Remove item and refresh
function removeFromWishlist(name) {
  let wishlist = getWishlist().filter(item => item.name !== name);
  saveWishlist(wishlist);
  loadWishlist();
  updateWishlistButtons();
}

// Auto initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  updateWishlistButtons();

  // Auto-load wishlist page
  if (window.location.pathname.includes("wishlist.html")) {
    loadWishlist();
  }

  // Attach listeners for wishlist buttons
  document.querySelectorAll("[data-wishlist]").forEach(btn => {
    btn.addEventListener("click", e => {
      const name = btn.getAttribute("data-name");
      const image = btn.getAttribute("data-image");
      const price = btn.getAttribute("data-price");
      const meta = btn.getAttribute("data-meta");
      toggleWishlist(name, image, price, meta);
    });
  });
});
