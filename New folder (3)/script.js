// Cart data store karne ke liye array
let cart = [];

// DOM Elements
const cartItemsContainer = document.getElementById('cart-items');
const totalPriceElement = document.getElementById('total-price');
const checkoutBtn = document.getElementById('checkout-btn');

// Add to cart buttons par listener lagana
document.querySelectorAll('.add-to-cart-btn').forEach(button => {
    button.addEventListener('click', (e) => {
        const productCard = e.target.closest('.product-card');
        const id = productCard.getAttribute('data-id');
        const name = productCard.getAttribute('data-name');
        const price = parseFloat(productCard.getAttribute('data-price'));

        addToCart(id, name, price);
    });
});

// Cart me item add karne ka function
function addToCart(id, name, price) {
    // Check agar item pehle se cart me hai
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id, name, price, quantity: 1 });
    }

    updateCartUI();
}

// Cart UI ko refresh/update karne ka function
function updateCartUI() {
    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-msg">Your cart is empty.</p>';
        checkoutBtn.disabled = true;
        totalPriceElement.innerText = '0.00';
        return;
    }

    checkoutBtn.disabled = false;
    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const itemElement = document.createElement('div');
        itemElement.classList.add('cart-item');
        itemElement.innerHTML = `
            <div class="item-details">
                <h4>${item.name}</h4>
                <p>$${item.price} x ${item.quantity}</p>
            </div>
            <div class="quantity-controls">
                <input type="number" min="1" value="${item.quantity}" onchange="changeQuantity('${item.id}', this.value)">
                <button class="remove-btn" onclick="removeItem('${item.id}')">Remove</button>
            </div>
        `;
        cartItemsContainer.appendChild(itemElement);
    });

    totalPriceElement.innerText = total.toFixed(2);
}

// Quantity change karne ka function
window.changeQuantity = function(id, quantity) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity = parseInt(quantity) || 1;
        updateCartUI();
    }
}

// Item remove karne ka function
window.removeItem = function(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
}

// Checkout button click handler
checkoutBtn.addEventListener('click', () => {
    alert('Thank you for your purchase! Total Order value: $' + totalPriceElement.innerText);
    cart = [];
    updateCartUI();
});