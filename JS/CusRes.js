// Cart functionality
const cart = [];
const cartButton = document.getElementById('cart-button');
const cartSidebar = document.getElementById('cart-sidebar');
const closeCart = document.getElementById('close-cart');
const overlay = document.getElementById('overlay');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const cartCount = document.querySelector('.cart-count');
        
// Add to cart buttons
const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
        
// Category filter buttons
const categoryButtons = document.querySelectorAll('.category-btn');
        
// Toggle cart sidebar
cartButton.addEventListener('click', (e) => {
    e.preventDefault();
cartSidebar.classList.add('open');
overlay.classList.add('active');
});
        
closeCart.addEventListener('click', () => {
    cartSidebar.classList.remove('open');
overlay.classList.remove('active');
});
        
overlay.addEventListener('click', () => {
    cartSidebar.classList.remove('open');
overlay.classList.remove('active');
});
        
// Add to cart functionality
addToCartButtons.forEach(button => {
    button.addEventListener('click', () => {
        const id = button.getAttribute('data-id');
const img = button.getAttribute('data-img');
const name = button.getAttribute('data-name');
const price = parseFloat(button.getAttribute('data-price'));
                
// Check if item already in cart
const existingItem = cart.find(item => item.id === id);
                
if (existingItem) {
    existingItem.quantity += 1;
} else {
    cart.push({
        id,
        img,
        name,
        price,
        quantity: 1
    });
}
                
updateCart();
                
// Show cart sidebar when adding an item
cartSidebar.classList.add('open');
overlay.classList.add('active');
});
});
        
// Update cart display
function updateCart() {
    // Clear cart items
    cartItems.innerHTML = '';

    let total = 0;
    let count = 0;

    // Add items to cart
    cart.forEach(item => {
        const itemTotal = parseInt(item.price) * item.quantity;
    total += itemTotal;
    count += item.quantity;

    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    cartItem.innerHTML = `
        <div class="cart-item-img">
            <img src="${item.img}" alt="${item.name}">
        </div>
        <div class="cart-item-details">
            <div class="cart-item-title">${item.name}</div>
            <div class="cart-item-price">${item.price} MMK</div>
            <div class="cart-item-controls">
                <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                <span>${item.quantity}</span>
                <button class="quantity-btn increase" data-id="${item.id}">+</button>
            </div>
        </div>
        `;

    cartItems.appendChild(cartItem);
});

// Update total and count
cartTotal.textContent = `${total} MMK`;
cartCount.textContent = count;

// Add event listeners to quantity buttons
document.querySelectorAll('.decrease').forEach(button => {
    button.addEventListener('click', () => {
        const id = button.getAttribute('data-id');
const item = cart.find(item => item.id === id);

if (item.quantity > 1) {
    item.quantity -= 1;
} else {
    const index = cart.findIndex(item => item.id === id);
    cart.splice(index, 1);
}

updateCart();
});
});

document.querySelectorAll('.increase').forEach(button => {
    button.addEventListener('click', () => {
        const id = button.getAttribute('data-id');
const item = cart.find(item => item.id === id);
item.quantity += 1;
updateCart();
});
});
}

        
// Category filter functionality
categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        categoryButtons.forEach(btn => btn.classList.remove('active'));
                
// Add active class to clicked button
button.classList.add('active');
                
const category = button.getAttribute('data-category');
const menuItems = document.querySelectorAll('.menu-item');
                
menuItems.forEach(item => {
    if (category === 'all' || item.getAttribute('data-category') === category) {
        item.style.display = 'block';
} else {
    item.style.display = 'none';
}
});
});
});

// Checkout button click
document.getElementById('checkout-btn').addEventListener('click', () => {
    // Save cart to localStorage
    localStorage.setItem("cart", JSON.stringify(cart));
localStorage.setItem("cartTotal", cartTotal.textContent);

// Redirect to order page
window.location.href = "Order.aspx";
});
