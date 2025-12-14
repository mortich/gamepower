const SHIPPING_COST = 150;
const TAX_RATE = 0.20;

document.addEventListener("DOMContentLoaded", function() {
    renderCart();
    
    document.getElementById("checkoutBtn").addEventListener("click", function() {
        const cart = JSON.parse(localStorage.getItem("gamepower_cart")) || [];
        if (cart.length === 0) {
            alert("Кошик порожній!");
            return;
        }
        window.location.href = "checkout.html";
    });
});

function renderCart() {
    const cart = JSON.parse(localStorage.getItem("gamepower_cart")) || [];
    const cartItems = document.getElementById("cartItems");

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="text-center py-5" style="color: #B0E0E6;">
                <i class="fas fa-shopping-cart" style="font-size: 3rem; color: #00D4FF; margin-bottom: 20px;"></i>
                <p>Кошик порожній</p>
                <a href="catalog.html" class="btn btn-info mt-3">Перейти в каталог</a>
            </div>
        `;
        updateTotals(0);
        return;
    }

    let subtotal = 0;
    cartItems.innerHTML = cart.map(item => {
        const product = products.find(p => p.id === item.id);
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        return `
            <div class="cart-item mb-3 pb-3" style="border-bottom: 1px solid #00D4FF; display: flex; gap: 15px;">
                <div style="width: 100px; height: 100px; background: linear-gradient(135deg, #1a1f3a 0%, #0d1b2a 100%); border-radius: 5px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                    <div style="text-align: center; color: #B0E0E6; font-size: 0.8rem;">
                        <i class="fas fa-cube" style="font-size: 2rem; color: #00D4FF; display: block; margin-bottom: 3px;"></i>Фото
                    </div>
                </div>
                
                <div style="flex: 1; color: #B0E0E6;">
                    <h6 class="fw-bold text-info">${item.name}</h6>
                    <p class="text-secondary small mb-2">${product.specs.cpu} • ${product.specs.gpu}</p>
                    
                    <div class="d-flex align-items-center gap-2 mb-2">
                        <button class="btn btn-sm btn-outline-info px-2" onclick="updateQuantity(${item.id}, -1)">−</button>
                        <input type="number" value="${item.quantity}" min="1" max="10" style="width: 50px; text-align: center; background: #0a0e27; border: 1px solid #00D4FF; color: #00D4FF;">
                        <button class="btn btn-sm btn-outline-info px-2" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                
                <div style="text-align: right;">
                    <div class="fw-bold text-info" style="font-size: 1.1rem;">₴${itemTotal.toLocaleString("uk-UA")}</div>
                    <small class="text-secondary">₴${item.price.toLocaleString("uk-UA")} х ${item.quantity}</small>
                    <br>
                    <button class="btn btn-sm btn-danger mt-2" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
    }).join("");

    updateTotals(subtotal);
}

function updateQuantity(productId, change) {
    let cart = JSON.parse(localStorage.getItem("gamepower_cart")) || [];
    const item = cart.find(i => i.id === productId);
    
    if (item) {
        item.quantity += change;
        if (item.quantity < 1) item.quantity = 1;
        if (item.quantity > 10) item.quantity = 10;
    }
    
    localStorage.setItem("gamepower_cart", JSON.stringify(cart));
    renderCart();
}

function removeFromCart(productId) {
    let cart = JSON.parse(localStorage.getItem("gamepower_cart")) || [];
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem("gamepower_cart", JSON.stringify(cart));
    renderCart();
}

function updateTotals(subtotal) {
    const shipping = SHIPPING_COST;
    const tax = Math.round(subtotal * TAX_RATE);
    const total = subtotal + shipping + tax;

    document.getElementById("subtotal").textContent = `₴${subtotal.toLocaleString("uk-UA")}`;
    document.getElementById("tax").textContent = `₴${tax.toLocaleString("uk-UA")}`;
    document.getElementById("total").textContent = `₴${total.toLocaleString("uk-UA")}`;
}
