document.addEventListener("DOMContentLoaded", function() {
    renderOrderSummary();
    
    document.getElementById("submitBtn").addEventListener("click", function() {
        const form = document.getElementById("checkoutForm");
        if (form.checkValidity() === false) {
            form.reportValidity();
            return;
        }
        
        const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
        
        // Якщо обрана онлайн оплата
        if (paymentMethod === 'card' || paymentMethod === 'mono') {
            redirectToPayment(paymentMethod);
            return;
        }
        
        // Якщо готівка - завершити замовлення
        completeOrder();
    });
    
    // Обновити сповіщення при зміні способу оплати
    document.querySelectorAll('input[name="payment"]').forEach(radio => {
        radio.addEventListener('change', updatePaymentDetails);
    });
});

function updatePaymentDetails() {
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
    const alert = document.getElementById("paymentAlert");
    
    if (paymentMethod === 'card' || paymentMethod === 'mono') {
        alert.style.display = 'none';
    } else if (paymentMethod === 'cash-on-delivery') {
        alert.textContent = '⚠️ Комісія постачальника: ₴40-50 буде додана до суми при оформленні на пошті';
        alert.style.display = 'block';
    } else if (paymentMethod === 'cash-courier') {
        alert.textContent = '⚠️ Оплата готівкою кур\'єру можлива тільки у Київі та області';
        alert.style.display = 'block';
    } else if (paymentMethod === 'installment') {
        alert.textContent = '⚠️ Розстрочка доступна від ₴10,000. Буде необхідне заповнення додаткових даних';
        alert.style.display = 'block';
    }
}

function redirectToPayment(method) {
    const cart = JSON.parse(localStorage.getItem("gamepower_cart")) || [];
    let subtotal = 0;
    cart.forEach(item => subtotal += item.price * item.quantity);
    
    const shipping = 150;
    const tax = Math.round(subtotal * 0.20);
    const total = subtotal + shipping + tax;
    
    // Зберегти інформацію про платіж
    const paymentData = {
        method: method,
        amount: total,
        timestamp: new Date().toISOString()
    };
    
    localStorage.setItem("gamepower_payment_pending", JSON.stringify(paymentData));
    window.location.href = "payment.html";
}

function completeOrder() {
    const cart = JSON.parse(localStorage.getItem("gamepower_cart")) || [];
    const order = {
        id: Math.floor(Math.random() * 1000000),
        date: new Date().toLocaleString("uk-UA"),
        items: cart,
        status: "confirmed",
        paymentMethod: document.querySelector('input[name="payment"]:checked').value
    };
    
    let orders = JSON.parse(localStorage.getItem("gamepower_orders")) || [];
    orders.push(order);
    localStorage.setItem("gamepower_orders", JSON.stringify(orders));
    localStorage.removeItem("gamepower_cart");
    
    // Try to send email notification (if configured)
    try {
        sendOrderEmail(order);
    } catch (e) {
        console.warn('sendOrderEmail error', e);
    }

    showModal(order);
}

function sendOrderEmail(order){
    // email-config.json must be present and have emailEnabled=true and emailjs credentials
    const cfg = window.emailConfig || { emailEnabled: false };
    if(!cfg.emailEnabled) return;
    if(!window.emailjs){ console.warn('EmailJS SDK not loaded'); return; }
    const ecfg = cfg.emailjs || {};
    if(!ecfg.serviceID || !ecfg.templateID) { console.warn('EmailJS config missing IDs'); return; }

    // Build template params
    const itemsText = (order.items || []).map(i => `${i.name} × ${i.quantity} — ₴${i.price.toLocaleString('uk-UA')}`).join('\n');
    const templateParams = {
        order_id: order.id,
        order_date: order.date,
        order_total: document.getElementById('summaryTotal') ? document.getElementById('summaryTotal').textContent : '',
        order_items: itemsText,
        to_email: cfg.toEmail || ''
    };

    // Send via EmailJS
    emailjs.send(ecfg.serviceID, ecfg.templateID, templateParams)
        .then(function(response) {
            console.log('Order email sent', response.status, response.text);
        }, function(error) {
            console.error('Order email failed', error);
        });
}

function renderOrderSummary() {
    const cart = JSON.parse(localStorage.getItem("gamepower_cart")) || [];
    const summary = document.getElementById("orderSummary");
    
    let subtotal = 0;
    summary.innerHTML = cart.map(item => {
        const product = products.find(p => p.id === item.id);
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        
        return `
            <div class="mb-3 pb-2" style="border-bottom: 1px solid #00D4FF;">
                <p class="mb-1" style="font-size: 0.9rem;"><strong>${item.name}</strong></p>
                <p class="mb-0 text-secondary" style="font-size: 0.85rem;">₴${item.price.toLocaleString("uk-UA")} × ${item.quantity}</p>
            </div>
        `;
    }).join("");
    
    const shipping = 150;
    const tax = Math.round(subtotal * 0.20);
    const total = subtotal + shipping + tax;
    
    document.getElementById("summarySubtotal").textContent = `₴${subtotal.toLocaleString("uk-UA")}`;
    document.getElementById("summaryTax").textContent = `₴${tax.toLocaleString("uk-UA")}`;
    document.getElementById("summaryTotal").textContent = `₴${total.toLocaleString("uk-UA")}`;
}

function showModal(order) {
    const modal = document.createElement("div");
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
    `;
    
    modal.innerHTML = `
        <div style="
            background: #1a1f3a;
            border: 2px solid #00FF88;
            border-radius: 10px;
            padding: 40px;
            text-align: center;
            max-width: 500px;
            animation: slideUp 0.3s ease-in-out;
        ">
            <i class="fas fa-check-circle" style="font-size: 4rem; color: #00FF88; margin-bottom: 20px;"></i>
            <h3 class="fw-bold mb-3" style="color: #00D4FF;">ЗАМОВЛЕННЯ УСПІШНО!</h3>
            <p style="color: #B0E0E6; margin-bottom: 10px;">Номер замовлення: <strong style="color: #FF006E;">#${order.id}</strong></p>
            <p style="color: #B0E0E6; margin-bottom: 20px;">На вашу пошту надійде підтвердження замовлення</p>
            <button onclick="window.location.href='index.html'" class="btn btn-info w-100">
                <i class="fas fa-home me-2"></i>На головну
            </button>
        </div>
    `;
    
    document.body.appendChild(modal);
}
