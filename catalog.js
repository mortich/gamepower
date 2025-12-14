let currentCategory = "all";
let currentSort = "price-low";

document.addEventListener("DOMContentLoaded", function() {
    renderProducts();
    setupEventListeners();
    updateCartBadge();
});

function renderProducts() {
    const grid = document.getElementById("productsGrid");
    let filteredProducts = products;

    // Фільтр по категорії
    if (currentCategory !== "all") {
        filteredProducts = filteredProducts.filter(p => p.category === currentCategory);
    }

    // Пошук
    const searchTerm = document.getElementById("searchInput").value.toLowerCase();
    if (searchTerm) {
        filteredProducts = filteredProducts.filter(p => 
            p.name.toLowerCase().includes(searchTerm) || 
            p.description.toLowerCase().includes(searchTerm)
        );
    }

    // Сортування
    filteredProducts.sort((a, b) => {
        switch(currentSort) {
            case "price-high":
                return b.price - a.price;
            case "name":
                return a.name.localeCompare(b.name);
            case "newest":
                return b.id - a.id;
            default: // price-low
                return a.price - b.price;
        }
    });

    grid.innerHTML = filteredProducts.map(product => `
        <div class="col-md-6 col-lg-4 mb-4">
            <div class="listing-card h-100" style="border: 2px solid #00D4FF; border-radius: 10px; overflow: hidden; transition: all 0.3s;">
                <div class="listing-image position-relative" style="height: 250px; background: linear-gradient(135deg, #1a1f3a 0%, #0d1b2a 100%); display: flex; align-items: center; justify-content: center;">
                    <div style="text-align: center; color: #B0E0E6;">
                        <i class="fas fa-cube" style="font-size: 3rem; color: #00D4FF; margin-bottom: 10px;"></i>
                        <p style="margin: 0;">Фото товару<br>у розробці</p>
                    </div>
                    <div class="position-absolute top-0 end-0 p-2">
                        <span class="badge" style="background: #FF006E;">${product.series}</span>
                    </div>
                    <div class="listing-price position-absolute bottom-0 end-0 m-3" style="background: #00D4FF; color: #0a0e27; padding: 8px 12px; border-radius: 5px; font-weight: bold;">
                        ₴${product.price.toLocaleString("uk-UA")}
                    </div>
                    <button class="btn btn-sm position-absolute top-0 start-0 m-2" style="background: rgba(0, 212, 255, 0.2); border: 1px solid #00D4FF;" onclick="toggleWishlist(${product.id})">
                        <i class="far fa-heart" style="color: #FF006E;"></i>
                    </button>
                </div>
                <div class="p-3" style="background: #1a1f3a; color: #B0E0E6;">
                    <h6 class="fw-bold text-info mb-2">${product.name}</h6>
                    <p class="text-secondary small mb-3">${product.description}</p>
                    
                    <div class="specs-mini mb-3" style="font-size: 0.85rem;">
                        <p class="mb-1"><i class="fas fa-microchip me-2" style="color: #00FF88;"></i>${product.specs.cpu}</p>
                        <p class="mb-1"><i class="fas fa-fan me-2" style="color: #00FF88;"></i>${product.specs.gpu}</p>
                        <p class="mb-1"><i class="fas fa-memory me-2" style="color: #00FF88;"></i>${product.specs.ram}</p>
                    </div>
                    
                    <div class="d-grid gap-2">
                        <a href="listing-detail.html?id=${product.id}" class="btn btn-outline-info btn-sm">
                            <i class="fas fa-eye me-2"></i>Деталі
                        </a>
                        <button class="btn btn-info btn-sm" onclick="addToCart(${product.id}, '${product.name}', ${product.price})">
                            <i class="fas fa-shopping-cart me-2"></i>Купити
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join("");
}

function setupEventListeners() {
    // Категорії
    document.querySelectorAll(".category-btn").forEach(btn => {
        btn.addEventListener("click", function() {
            document.querySelectorAll(".category-btn").forEach(b => b.classList.remove("active"));
            this.classList.add("active");
            currentCategory = this.dataset.category;
            renderProducts();
        });
    });

    // Пошук
    document.getElementById("searchInput").addEventListener("input", renderProducts);

    // Сортування
    document.getElementById("sortSelect").addEventListener("change", function() {
        currentSort = this.value;
        renderProducts();
    });
}

function addToCart(productId, productName, productPrice) {
    let cart = JSON.parse(localStorage.getItem("gamepower_cart")) || [];
    
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id: productId, name: productName, price: productPrice, quantity: 1 });
    }
    
    localStorage.setItem("gamepower_cart", JSON.stringify(cart));
    updateCartBadge();
    
    // Показати сповіщення
    showToast(`${productName} додано до кошика!`);
}

function toggleWishlist(productId) {
    let wishlist = JSON.parse(localStorage.getItem("gamepower_wishlist")) || [];
    
    const index = wishlist.indexOf(productId);
    if (index > -1) {
        wishlist.splice(index, 1);
    } else {
        wishlist.push(productId);
    }
    
    localStorage.setItem("gamepower_wishlist", JSON.stringify(wishlist));
}

function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem("gamepower_cart")) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    const badge = document.getElementById("cartBadge");
    if (totalItems > 0) {
        badge.textContent = totalItems;
        badge.style.display = "inline-block";
    }
}

function showToast(message) {
    const toast = document.createElement("div");
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #00D4FF;
        color: #0a0e27;
        padding: 15px 20px;
        border-radius: 5px;
        z-index: 1000;
        animation: slideIn 0.3s ease-in-out;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => toast.remove(), 3000);
}
