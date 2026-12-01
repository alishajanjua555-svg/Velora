const products = [
    {
        id: 1,
        name: "Classic Beige Blazer",
        category: "Clothing",
        price: 89,
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        name: "Elegant Leather Bag",
        category: "Bags",
        price: 120,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        name: "Golden Minimal Necklace",
        category: "Jewelry",
        price: 45,
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        name: "Modern White Dress",
        category: "Clothing",
        price: 95,
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        name: "Chic Shoulder Bag",
        category: "Bags",
        price: 79,
        image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        name: "Pearl Earrings",
        category: "Jewelry",
        price: 35,
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 7,
        name: "Soft Knit Sweater",
        category: "Clothing",
        price: 75,
        image: "https://images.unsplash.com/photo-1576566588028-4147f3848f27?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 8,
        name: "Luxury Handbag",
        category: "Bags",
        price: 150,
        image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=600&q=80"
    }
];

let cart = [];
let wishlist = [];

const productGrid = document.getElementById("productGrid");
const cartDrawer = document.getElementById("cartDrawer");
const wishlistDrawer = document.getElementById("wishlistDrawer");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const wishlistItems = document.getElementById("wishlistItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const toast = document.getElementById("toast");

function renderProducts(list = products) {
    productGrid.innerHTML = list.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <span class="product-badge">BESTSELLER</span>
                <button class="product-heart ${wishlist.includes(product.id) ? "active" : ""}"
                    onclick="toggleWishlist(${product.id})">
                    ${wishlist.includes(product.id) ? "♥" : "♡"}
                </button>
            </div>

            <div class="product-info">
                <p class="product-category">${product.category}</p>
                <h3>${product.name}</h3>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <button class="add-btn" onclick="addToCart(${product.id})">
                    ADD TO BAG
                </button>
            </div>
        </div>
    `).join("");
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({...product, quantity: 1});
    }

    updateCart();
    showToast(`${product.name} added to your bag!`);
}

function updateCart() {
    cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);

    cartItems.innerHTML = cart.length ? cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-details">
                <h3>${item.name}</h3>
                <p>$${item.price.toFixed(2)}</p>
                <div class="quantity-controls">
                    <button onclick="changeQuantity(${item.id}, -1)">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">
                    Remove
                </button>
            </div>
        </div>
    `).join("") : "<p>Your bag is empty.</p>";

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    cartTotal.textContent = "$" + total.toFixed(2);
}

function changeQuantity(id, amount) {
    const item = cart.find(item => item.id === id);
    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== id);
    }

    updateCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

function toggleWishlist(id) {
    if (wishlist.includes(id)) {
        wishlist = wishlist.filter(item => item !== id);
        showToast("Removed from wishlist");
    } else {
        wishlist.push(id);
        showToast("Added to wishlist ♥");
    }

    renderProducts();
    renderWishlist();
}

function renderWishlist() {
    wishlistItems.innerHTML = wishlist.length ? wishlist.map(id => {
        const product = products.find(p => p.id === id);

        return `
            <div class="wishlist-item">
                <img src="${product.image}" alt="${product.name}">
                <div class="cart-item-details">
                    <h3>${product.name}</h3>
                    <p>$${product.price.toFixed(2)}</p>
                    <button class="add-btn" onclick="addToCart(${product.id})">
                        ADD TO BAG
                    </button>
                    <button class="remove-btn" onclick="toggleWishlist(${product.id})">
                        Remove
                    </button>
                </div>
            </div>
        `;
    }).join("") : "<p>Your wishlist is empty.</p>";
}

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("active");

    setTimeout(() => toast.classList.remove("active"), 2500);
}

function openDrawer(drawer) {
    closeDrawers();
    drawer.classList.add("active");
    overlay.classList.add("active");
}

function closeDrawers() {
    cartDrawer.classList.remove("active");
    wishlistDrawer.classList.remove("active");
    overlay.classList.remove("active");
}

document.getElementById("cartBtn").onclick = () => openDrawer(cartDrawer);
document.getElementById("closeCart").onclick = closeDrawers;

document.getElementById("wishlistBtn").onclick = () => {
    renderWishlist();
    openDrawer(wishlistDrawer);
};

document.getElementById("closeWishlist").onclick = closeDrawers;
overlay.onclick = closeDrawers;

document.getElementById("searchBtn").onclick = () => {
    document.getElementById("searchBox").classList.toggle("active");
};

document.getElementById("searchInput").addEventListener("input", function() {
    const search = this.value.toLowerCase();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(search) ||
        product.category.toLowerCase().includes(search)
    );

    renderProducts(filtered);
});

document.getElementById("categoryFilter").onchange = function() {
    const category = this.value;

    renderProducts(category === "All" ?
        products : products.filter(p => p.category === category));
};

document.getElementById("sortFilter").onchange = function() {
    let sorted = [...products];

    if (this.value === "low") {
        sorted.sort((a, b) => a.price - b.price);
    }

    if (this.value === "high") {
        sorted.sort((a, b) => b.price - a.price);
    }

    renderProducts(sorted);
};

document.querySelectorAll(".category-card").forEach(card => {
    card.addEventListener("click", () => {
        document.getElementById("categoryFilter").value = card.dataset.category;
        renderProducts(products.filter(p => p.category === card.dataset.category));
    });
});

document.getElementById("menuBtn").onclick = () => {
    document.querySelector(".nav").classList.toggle("active");
};

document.querySelectorAll(".nav a").forEach(link => {
    link.addEventListener("click", () => {
        document.querySelector(".nav").classList.remove("active");
    });
});

document.getElementById("newsletterForm").addEventListener("submit", function(e) {
    e.preventDefault();
    showToast("Thank you for subscribing!");
    this.reset();
});

document.getElementById("checkoutBtn").onclick = () => {
    if (cart.length === 0) {
        showToast("Your bag is empty!");
        return;
    }

    showToast("Demo checkout — order process is not connected yet.");
};

renderProducts();
updateCart();
renderWishlist();