// Sample order data (in a real app, this would come from a server)
const orderData = {
    "ORD-1287": {
        customer: {
            name: "Emma Wilson",
            phone: "+1 (555) 123-4567",
            email: "emma.wilson@example.com",
            address: "123 Main St, Apt 4B, New York, NY 10001"
        },
        date: "12 Nov 2023, 12:30 PM",
        status: "Pending",
        paymentMethod: "Credit Card",
        branch: "Downtown",
        items: [
            { name: "Grilled Salmon", quantity: 1, price: 18.50 },
            { name: "Caesar Salad", quantity: 1, price: 9.00 },
            { name: "Chocolate Cake", quantity: 1, price: 8.00 }
        ],
        subtotal: 35.50,
        deliveryFee: 5.00,
        tax: 2.00,
        total: 42.50,
        deliveryAddress: "123 Main St, Apt 4B, New York, NY 10001",
        deliveryInstructions: "Please ring the bell twice",
        estimatedDelivery: "12:45 PM - 1:00 PM"
    },
    "ORD-1286": {
        customer: {
            name: "Michael Brown",
            phone: "+1 (555) 987-6543",
            email: "michael.brown@example.com",
            address: "456 Oak Ave, Los Angeles, CA 90001"
        },
        date: "12 Nov 2023, 11:45 AM",
        status: "Confirmed",
        paymentMethod: "PayPal",
        branch: "Uptown",
        items: [
            { name: "BBQ Chicken Pizza", quantity: 1, price: 16.75 },
            { name: "Garlic Bread", quantity: 2, price: 4.50 },
            { name: "Coca-Cola", quantity: 1, price: 2.50 },
            { name: "Greek Salad", quantity: 1, price: 10.50 },
            { name: "Tiramisu", quantity: 1, price: 7.50 }
        ],
        subtotal: 62.75,
        deliveryFee: 4.00,
        tax: 2.00,
        total: 68.75,
        deliveryAddress: "456 Oak Ave, Los Angeles, CA 90001",
        deliveryInstructions: "Leave at front door",
        estimatedDelivery: "12:15 PM - 12:30 PM"
    },
    "ORD-1285": {
        customer: {
            name: "Sarah Johnson",
            phone: "+1 (555) 456-7890",
            email: "sarah.johnson@example.com",
            address: "789 Pine Rd, Chicago, IL 60601"
        },
        date: "12 Nov 2023, 10:20 AM",
        status: "Preparing",
        paymentMethod: "Cash on Delivery",
        branch: "Westside",
        items: [
            { name: "Veggie Burger", quantity: 1, price: 12.99 },
            { name: "French Fries", quantity: 1, price: 4.50 }
        ],
        subtotal: 17.49,
        deliveryFee: 5.00,
        tax: 2.50,
        total: 24.99,
        deliveryAddress: "789 Pine Rd, Chicago, IL 60601",
        deliveryInstructions: "Call upon arrival",
        estimatedDelivery: "11:00 AM - 11:15 AM"
    },
    "ORD-1284": {
        customer: {
            name: "David Miller",
            phone: "+1 (555) 234-5678",
            email: "david.miller@example.com",
            address: "321 Elm St, Miami, FL 33101"
        },
        date: "12 Nov 2023, 09:15 AM",
        status: "Out for Delivery",
        paymentMethod: "Credit Card",
        branch: "Eastside",
        items: [
            { name: "Spaghetti Carbonara", quantity: 1, price: 14.50 },
            { name: "Bruschetta", quantity: 1, price: 8.00 },
            { name: "Minestrone Soup", quantity: 1, price: 6.50 },
            { name: "Red Wine", quantity: 1, price: 15.00 }
        ],
        subtotal: 44.00,
        deliveryFee: 5.00,
        tax: 3.30,
        total: 52.30,
        deliveryAddress: "321 Elm St, Miami, FL 33101",
        deliveryInstructions: "Gate code: 2846",
        estimatedDelivery: "09:45 AM - 10:00 AM"
    },
    "ORD-1283": {
        customer: {
            name: "Jennifer Lee",
            phone: "+1 (555) 876-5432",
            email: "jennifer.lee@example.com",
            address: "654 Maple Dr, Seattle, WA 98101"
        },
        date: "11 Nov 2023, 08:45 PM",
        status: "Delivered",
        paymentMethod: "Credit Card",
        branch: "Downtown",
        items: [
            { name: "Chicken Tikka Masala", quantity: 1, price: 16.95 },
            { name: "Naan Bread", quantity: 2, price: 3.50 },
            { name: "Mango Lassi", quantity: 1, price: 4.50 }
        ],
        subtotal: 28.45,
        deliveryFee: 5.00,
        tax: 5.00,
        total: 38.45,
        deliveryAddress: "654 Maple Dr, Seattle, WA 98101",
        deliveryInstructions: "Please don't ring the bell, baby is sleeping",
        estimatedDelivery: "09:15 PM - 09:30 PM"
    },
    "ORD-1282": {
        customer: {
            name: "Robert Davis",
            phone: "+1 (555) 345-6789",
            email: "robert.davis@example.com",
            address: "987 Cedar Ln, Boston, MA 02101"
        },
        date: "11 Nov 2023, 07:30 PM",
        status: "Cancelled",
        paymentMethod: "Credit Card",
        branch: "Uptown",
        items: [
            { name: "Margherita Pizza", quantity: 1, price: 12.99 }
        ],
        subtotal: 12.99,
        deliveryFee: 3.00,
        tax: 0.00,
        total: 15.99,
        deliveryAddress: "987 Cedar Ln, Boston, MA 02101",
        deliveryInstructions: "Call when 5 minutes away",
        estimatedDelivery: "08:00 PM - 08:15 PM",
        cancellationReason: "Customer requested to cancel"
    }
};

// DOM elements
const modal = document.getElementById('orderDetailsModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const printInvoiceBtn = document.getElementById('printInvoice');
const closeModalButton = document.querySelector('.close-modal');
const viewDetailsLinks = document.querySelectorAll('.view-details');

// Open modal when View Details is clicked
viewDetailsLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const orderId = this.getAttribute('data-order-id');
        showOrderDetails(orderId);
    });
});

// Close modal when X button is clicked
closeModalButton.addEventListener('click', closeModal);
        
// Close modal when Close button is clicked
closeModalBtn.addEventListener('click', closeModal);
        
// Close modal when clicking outside the modal content
modal.addEventListener('click', function(e) {
    if (e.target === modal) {
        closeModal();
    }
});
        
// Print invoice button
printInvoiceBtn.addEventListener('click', function() {
    alert('Invoice printing functionality would be implemented here.');
    // In a real application, this would open a print dialog or generate a PDF
});

// Function to show order details
function showOrderDetails(orderId) {
    const order = orderData[orderId];
            
    if (!order) {
        alert('Order details not found!');
        return;
    }
            
    // Update modal header with order ID
    document.getElementById('modalOrderId').textContent = `#${orderId}`;
            
    // Update customer information
    document.getElementById('customerName').textContent = order.customer.name;
    document.getElementById('customerPhone').textContent = order.customer.phone;
    document.getElementById('customerEmail').textContent = order.customer.email;
    document.getElementById('customerAddress').textContent = order.customer.address;
            
    // Update order information
    document.getElementById('orderDate').textContent = order.date;
            
    // Create status element with appropriate class
    const statusSpan = document.createElement('span');
    statusSpan.textContent = order.status;
    statusSpan.className = `status status-${order.status.toLowerCase().replace(' ', '-')}`;
            
    const orderStatusElement = document.getElementById('orderStatus');
    orderStatusElement.innerHTML = '';
    orderStatusElement.appendChild(statusSpan);
            
    document.getElementById('paymentMethod').textContent = order.paymentMethod;
    document.getElementById('orderBranch').textContent = order.branch;
            
    // Update order items
    const itemsContainer = document.getElementById('orderItems');
    itemsContainer.innerHTML = '';
            
    order.items.forEach(item => {
        const row = document.createElement('tr');
    row.innerHTML = `
        <td>${item.name}</td>
        <td>${item.quantity}</td>
        <td>$${item.price.toFixed(2)}</td>
        <td>$${(item.quantity * item.price).toFixed(2)}</td>
        `;
    itemsContainer.appendChild(row);
});
            
// Update totals
document.getElementById('subtotal').textContent = `$${order.subtotal.toFixed(2)}`;
document.getElementById('deliveryFee').textContent = `$${order.deliveryFee.toFixed(2)}`;
document.getElementById('tax').textContent = `$${order.tax.toFixed(2)}`;
document.getElementById('orderTotal').textContent = `$${order.total.toFixed(2)}`;
            
// Update delivery information
document.getElementById('deliveryAddress').textContent = order.deliveryAddress;
document.getElementById('deliveryInstructions').textContent = order.deliveryInstructions || '-';
document.getElementById('estimatedDelivery').textContent = order.estimatedDelivery || '-';
            
// Show the modal
modal.style.display = 'flex';
}

// Function to close the modal
function closeModal() {
    modal.style.display = 'none';
}

// Notification bell click
const notification = document.querySelector('.notification');
notification.addEventListener('click', function() {
    alert('You have 5 unread notifications');
});
        
// Action dropdowns
const actionButtons = document.querySelectorAll('.action-btn');
actionButtons.forEach(button => {
    button.addEventListener('click', function() {
        const menu = this.nextElementSibling;
        const isVisible = menu.style.display === 'block';
                
        // Close all other menus
        document.querySelectorAll('.action-menu').forEach(m => {
            m.style.display = 'none';
    });
                
// Toggle this menu
menu.style.display = isVisible ? 'none' : 'block';
});
});
        
// Close dropdowns when clicking elsewhere
document.addEventListener('click', function(e) {
    if (!e.target.matches('.action-btn')) {
        document.querySelectorAll('.action-menu').forEach(menu => {
            menu.style.display = 'none';
    });
}
});