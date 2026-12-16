// User tabs functionality
const tabs = document.querySelectorAll('.tab');
const restaurantForm = document.getElementById('restaurant-form');
const driverForm = document.getElementById('driver-form');
const editRestaurantForm = document.getElementById('edit-restaurant-form');
const editDriverForm = document.getElementById('edit-driver-form');
const addNewBtn = document.getElementById('add-new-btn');
const addNewContainer = document.getElementById('add-new-container');
const restaurantTable = document.getElementById('restaurant-table');
const driverTable = document.getElementById('driver-table');
const customerTable = document.getElementById('customer-table');
        
// Hide all forms initially
restaurantForm.style.display = 'none';
driverForm.style.display = 'none';
editRestaurantForm.style.display = 'none';
editDriverForm.style.display = 'none';
        
// Show restaurant table by default
restaurantTable.style.display = 'block';
driverTable.style.display = 'none';
customerTable.style.display = 'none';
        
tabs.forEach(tab => {
    tab.addEventListener('click', function() {
        tabs.forEach(t => t.classList.remove('active'));
        this.classList.add('active');
                
        const tabType = this.classList[1].split('-')[1];
                
        // Hide all forms and tables first
        restaurantForm.style.display = 'none';
        driverForm.style.display = 'none';
        editRestaurantForm.style.display = 'none';
        editDriverForm.style.display = 'none';
        restaurantTable.style.display = 'none';
        driverTable.style.display = 'none';
        customerTable.style.display = 'none';
                
        // Show the selected table
        if (tabType === 'restaurant') {
            restaurantTable.style.display = 'block';
            addNewContainer.style.display = 'flex';
        } else if (tabType === 'driver') {
            driverTable.style.display = 'block';
            addNewContainer.style.display = 'flex';
        } else if (tabType === 'customer') {
            customerTable.style.display = 'block';
            // Hide Add New button for customers
            addNewContainer.style.display = 'none';
        }
    });
});
        
// Add New button functionality
addNewBtn.addEventListener('click', function() {
    const activeTab = document.querySelector('.tab.active');
    const tabType = activeTab.classList[1].split('-')[1];
            
    // Hide tables and show appropriate form
    restaurantTable.style.display = 'none';
    driverTable.style.display = 'none';
    customerTable.style.display = 'none';
    addNewContainer.style.display = 'none';
            
    if (tabType === 'restaurant') {
        restaurantForm.style.display = 'block';
    } else if (tabType === 'driver') {
        driverForm.style.display = 'block';
    }
});
        
// Cancel buttons
document.getElementById('cancel-restaurant').addEventListener('click', function() {
    restaurantForm.style.display = 'none';
    restaurantTable.style.display = 'block';
    addNewContainer.style.display = 'flex';
});
        
document.getElementById('cancel-driver').addEventListener('click', function() {
    driverForm.style.display = 'none';
    driverTable.style.display = 'block';
    addNewContainer.style.display = 'flex';
});
        
// Cancel edit buttons
document.getElementById('cancel-edit-restaurant').addEventListener('click', function() {
    editRestaurantForm.style.display = 'none';
    restaurantTable.style.display = 'block';
});
        
document.getElementById('cancel-edit-driver').addEventListener('click', function() {
    editDriverForm.style.display = 'none';
    driverTable.style.display = 'block';
});
        
// Form submissions
const restaurantFormElement = document.getElementById('restaurant-add-form');
const driverFormElement = document.getElementById('driver-add-form');
const restaurantEditFormElement = document.getElementById('restaurant-edit-form');
const driverEditFormElement = document.getElementById('driver-edit-form');
        
restaurantFormElement.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Restaurant added successfully!');
    this.reset();
    restaurantForm.style.display = 'none';
    restaurantTable.style.display = 'block';
    addNewContainer.style.display = 'flex';
});
        
driverFormElement.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Driver added successfully!');
    this.reset();
    driverForm.style.display = 'none';
    driverTable.style.display = 'block';
    addNewContainer.style.display = 'flex';
});
        
restaurantEditFormElement.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Restaurant updated successfully!');
    this.reset();
    editRestaurantForm.style.display = 'none';
    restaurantTable.style.display = 'block';
});
        
driverEditFormElement.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Driver updated successfully!');
    this.reset();
    editDriverForm.style.display = 'none';
    driverTable.style.display = 'block';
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
        
// Detail Panel functionality
const detailPanel = document.getElementById('detail-panel');
const overlay = document.getElementById('detail-overlay');
const closePanelBtn = document.getElementById('close-panel');
const panelTitle = document.getElementById('panel-title');
const panelContent = document.getElementById('panel-content');
        
// View Details click handler
document.querySelectorAll('.view-details').forEach(item => {
    item.addEventListener('click', function(e) {
        e.preventDefault();
        const type = this.getAttribute('data-type');
        const id = this.getAttribute('data-id');
                
        showDetailsPanel(type, id);
    });
});
        
// Edit user click handler
document.querySelectorAll('.edit-user').forEach(item => {
    item.addEventListener('click', function(e) {
        e.preventDefault();
        const type = this.getAttribute('data-type');
        const id = this.getAttribute('data-id');
                
        showEditForm(type, id);
    });
});
        
// Close panel
closePanelBtn.addEventListener('click', closePanel);
overlay.addEventListener('click', closePanel);
        
function closePanel() {
    detailPanel.classList.remove('active');
    overlay.classList.remove('active');
}
        
function showDetailsPanel(type, id) {
    // Set title based on type
    if (type === 'restaurant') {
        panelTitle.textContent = 'Restaurant Details';
    } else if (type === 'driver') {
        panelTitle.textContent = 'Driver Details';
    } else if (type === 'customer') {
        panelTitle.textContent = 'Customer Details';
    }
            
    // Generate content based on type and id
    let content = '';
            
    if (type === 'restaurant') {
        content = `
            <div class="detail-section">
                <h3>Basic Information</h3>
                <div class="detail-item">
                    <div class="detail-label">Name:</div>
                    <div class="detail-value" id="detail-name">Ocean Bistro</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Owner:</div>
                    <div class="detail-value" id="detail-owner">Michael Chen</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Email:</div>
                    <div class="detail-value" id="detail-email">info@oceanbistro.com</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Phone:</div>
                    <div class="detail-value" id="detail-phone">+1 (555) 123-4567</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Cuisine:</div>
                    <div class="detail-value" id="detail-cuisine">Seafood</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Branch:</div>
                    <div class="detail-value" id="detail-branch">Downtown</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Status:</div>
                    <div class="detail-value" id="detail-status"><span class="status status-active">Active</span></div>
                </div>
            </div>
            <div class="detail-section">
                <h3>Address</h3>
                <div class="detail-item">
                    <div class="detail-value">123 Ocean Avenue, Downtown, City, 10001</div>
                </div>
            </div>
            <div class="detail-section">
                <h3>Statistics</h3>
                <div class="detail-item">
                    <div class="detail-label">Total Orders:</div>
                    <div class="detail-value">245</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Rating:</div>
                    <div class="detail-value">4.7/5 (128 reviews)</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Joined:</div>
                    <div class="detail-value">15 March 2023</div>
                </div>
            </div>
        `;
    } else if (type === 'driver') {
        content = `
            <div class="detail-section">
                <h3>Basic Information</h3>
                <div class="detail-item">
                    <div class="detail-label">Name:</div>
                    <div class="detail-value">David Wilson</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Email:</div>
                    <div class="detail-value">david.wilson@example.com</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Phone:</div>
                    <div class="detail-value">+1 (555) 234-5678</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Vehicle:</div>
                    <div class="detail-value">Motorcycle</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">License:</div>
                    <div class="detail-value">DL-789456</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Branch:</div>
                    <div class="detail-value">Downtown</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Status:</div>
                    <div class="detail-value"><span class="status status-active">Active</span></div>
                </div>
            </div>
            <div class="detail-section">
                <h3>Performance</h3>
                <div class="detail-item">
                    <div class="detail-label">Total Deliveries:</div>
                    <div class="detail-value">156</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Rating:</div>
                    <div class="detail-value">4.8/5 (142 reviews)</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Avg. Delivery Time:</div>
                    <div class="detail-value">28 minutes</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Joined:</div>
                    <div class="detail-value">10 April 2023</div>
                </div>
            </div>
        `;
    } else if (type === 'customer') {
        content = `
            <div class="detail-section">
                <h3>Basic Information</h3>
                <div class="detail-item">
                    <div class="detail-label">Name:</div>
                    <div class="detail-value">Emma Thompson</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Email:</div>
                    <div class="detail-value">emma.thompson@example.com</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Phone:</div>
                    <div class="detail-value">+1 (555) 234-5678</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Status:</div>
                    <div class="detail-value"><span class="status status-active">Active</span></div>
                </div>
            </div>
            <div class="detail-section">
                <h3>Order History</h3>
                <div class="detail-item">
                    <div class="detail-label">Total Orders:</div>
                    <div class="detail-value">42</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Total Spent:</div>
                    <div class="detail-value">$1,245.75</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Last Order:</div>
                    <div class="detail-value">3 days ago</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Favorite Cuisine:</div>
                    <div class="detail-value">Italian</div>
                </div>
            </div>
            <div class="detail-section">
                <h3>Account Details</h3>
                <div class="detail-item">
                    <div class="detail-label">Registered:</div>
                    <div class="detail-value">05 May 2023</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Last Login:</div>
                    <div class="detail-value">Yesterday, 15:42</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Payment Method:</div>
                    <div class="detail-value">Credit Card (****1234)</div>
                </div>
            </div>
        `;
    }
            
    panelContent.innerHTML = content;
    detailPanel.classList.add('active');
    overlay.classList.add('active');
}
        
function showEditForm(type, id) {
    // Hide tables and show appropriate edit form
    restaurantTable.style.display = 'none';
    driverTable.style.display = 'none';
    customerTable.style.display = 'none';
            
    if (type === 'restaurant') {
        // Populate form with data (in a real app, this would come from a database)
        document.getElementById('edit-restaurant-id').value = id;
        document.getElementById('edit-restaurant-name').value = 'Ocean Bistro';
        document.getElementById('edit-restaurant-owner').value = 'Michael Chen';
        document.getElementById('edit-restaurant-email').value = 'info@oceanbistro.com';
        document.getElementById('edit-restaurant-phone').value = '+1 (555) 123-4567';
        document.getElementById('edit-restaurant-address').value = '123 Ocean Avenue, Downtown, City, 10001';
        document.getElementById('edit-restaurant-cuisine').value = 'Seafood';
        document.getElementById('edit-restaurant-branch').value = 'downtown';
        document.getElementById('edit-restaurant-status').value = 'active';
                
        editRestaurantForm.style.display = 'block';
    } else if (type === 'driver') {
        // Populate form with data (in a real app, this would come from a database)
        document.getElementById('edit-driver-id').value = id;
        document.getElementById('edit-driver-name').value = 'David Wilson';
        document.getElementById('edit-driver-email').value = 'david.wilson@example.com';
        document.getElementById('edit-driver-phone').value = '+1 (555) 234-5678';
        document.getElementById('edit-driver-vehicle').value = 'motorcycle';
        document.getElementById('edit-driver-license').value = 'DL-789456';
        document.getElementById('edit-driver-branch').value = 'downtown';
        document.getElementById('edit-driver-status').value = 'active';
                
        editDriverForm.style.display = 'block';
    }
}